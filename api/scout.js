// Survey Scout API. One Vercel function: POST /api/scout with {action, ...}.
// action "check": classify one question against the source list (same prompt and validation as the prototype).
// action "find": web search for published student AI surveys; every URL comes from the search results.
// The key is read only from process.env.ANTHROPIC_API_KEY.

// Model and tool type checked on platform.claude.com (docs.claude.com redirects there), 2026-11-30:
// https://platform.claude.com/docs/en/about-claude/models/overview
// https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
const MODEL = 'claude-sonnet-5-5';
const SEARCH_TOOL = { type: 'web_search_20250305', name: 'web_search', max_uses: 5 };

const BIN = { compare: 'Compare', new: 'New', skip: 'Skip, cite instead', context: 'Context' };
const TYPES = ['single', 'multi', 'likert', 'open'];
const MAX_Q = 1000;
const MAX_BODY = 100000;
const J = x => JSON.stringify(x);

class UserError extends Error {
  constructor(status, message) { super(message); this.status = status; this.friendly = true; }
}

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return parseJSON(req.body);
    if (Buffer.isBuffer(req.body)) return parseJSON(req.body.toString('utf8'));
    return req.body;
  }
  let size = 0; const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BODY) throw new UserError(413, 'That request is too large.');
    chunks.push(c);
  }
  return parseJSON(Buffer.concat(chunks).toString('utf8'));
}
function parseJSON(s) {
  if (s.length > MAX_BODY) throw new UserError(413, 'That request is too large.');
  try { return JSON.parse(s || '{}'); } catch (e) { throw new UserError(400, 'The request was not valid JSON.'); }
}

// Input checks. Strings are trimmed to a safe length; the question text is rejected if too long.
const str = (v, max) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, max);
function cleanSources(list) {
  if (list == null) return [];
  if (!Array.isArray(list)) throw new UserError(400, 'The source list was not readable.');
  return list.slice(0, 40).filter(s => s && typeof s === 'object').map(s => ({
    id: str(s.id, 100), org: str(s.org, 300), title: str(s.title, 300), sample: str(s.sample, 300),
    when: str(s.when, 100), url: str(s.url, 500),
    finds: (Array.isArray(s.finds) ? s.finds : []).slice(0, 10).map(f => str(f, 400))
  })).filter(s => s.id);
}
function cleanQuestion(q) {
  if (!q || typeof q !== 'object') throw new UserError(400, 'Send a question to check.');
  if (typeof q.text !== 'string' || !q.text.trim()) throw new UserError(400, 'The question text is empty.');
  if (q.text.length > MAX_Q) throw new UserError(400, 'Keep the question under 1,000 characters.');
  return {
    text: q.text.trim(),
    type: TYPES.includes(q.type) ? q.type : 'single',
    options: (Array.isArray(q.options) ? q.options : []).slice(0, 20).map(o => str(o, 300)),
    note: str(q.note, 500)
  };
}

// Same wording as the prototype's srcBrief(), checkPrompt() and clean().
function srcBrief(srcs) { return srcs.map(s => '- id "' + s.id + '": ' + s.org + ', ' + s.title + ' (' + s.sample + ', ' + s.when + '). Measured: ' + s.finds.join('; ')).join('\n'); }
function checkPrompt(q, rq, pop, srcs) { return 'You review survey questions for an undergraduate research project.\nResearch question: ' + rq + '\nPopulation: ' + pop + '\n\nPublished surveys already available:\n' + srcBrief(srcs) + '\n\nQuestion to review: ' + J({ text: q.text, type: q.type, options: q.options, note: q.note || '' }) + '\n\nClassify it:\n- "skip": a published survey above already measured this for this exact population, so cite it instead of asking.\n- "compare": a survey above measured this for a different population; keep the wording close so results can be compared.\n- "new": none of the surveys above measured this.\nThen check the wording for: asking two things at once, leading or loaded language, a missing "not sure" option where one is needed, an unbalanced scale, length, jargon, and anything an IRB would flag as sensitive. Only use the surveys listed; never invent one.\nReply with JSON only: {"bin":"compare"|"new"|"skip","source":"<id from the list or null>","reason":"<one plain sentence>","flags":["<short phrase>"],"rewrite":"<better question text, or null if it is fine>"}'; }
function clean(r, srcs) { r = r && typeof r === 'object' ? r : {}; return { bin: BIN[r.bin] ? r.bin : 'new', source: srcs.some(s => s.id === r.source) ? r.source : null, reason: String(r.reason || ''), flags: Array.isArray(r.flags) ? r.flags.slice(0, 5).map(String) : [], rewrite: r.rewrite ? String(r.rewrite) : null }; }

function findPrompt(srcs) {
  return 'Use web search to find up to 5 published surveys of college or university students about generative AI use or AI policy, from 2023 to 2026, that are NOT these:\n' + srcBrief(srcs) +
    '\nOnly include surveys that appear in your search results. Copy each url exactly from a search result, preferring the publisher’s report page.' +
    '\nAfter searching, reply with JSON only: [{"title":"","org":"","year":"","url":"<a URL from your search results>","measures":"<one sentence on what it asked students>"}]';
}

// Pull the JSON out of Claude's text, allowing for code fences or a sentence around it.
function parseReply(text, open, close) {
  const t = String(text).replace(/```(json)?/g, '').trim();
  const a = t.indexOf(open), b = t.lastIndexOf(close);
  if (a < 0 || b < a) throw new UserError(502, 'Claude’s reply could not be read. Try again.');
  try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { throw new UserError(502, 'Claude’s reply could not be read. Try again.'); }
}
const textOf = blocks => blocks.filter(b => b.type === 'text').map(b => b.text).join('');

function urlKey(u) {
  try {
    const x = new URL(String(u));
    if (x.protocol !== 'https:' && x.protocol !== 'http:') return null;
    return x.hostname.toLowerCase().replace(/^www\./, '') + x.pathname.replace(/\/+$/, '') + x.search;
  } catch (e) { return null; }
}

let client = null;
function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) throw new UserError(503, 'Claude is not set up on this server yet.');
  if (!client) {
    let sdk;
    try { sdk = require('@anthropic-ai/sdk'); } catch (e) { throw new UserError(503, 'Claude is not set up on this server yet.'); }
    const Anthropic = sdk.default || sdk;
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1 });
  }
  return client;
}

async function doCheck(body) {
  const q = cleanQuestion(body.question);
  const srcs = cleanSources(body.sources);
  const rq = str(body.rq, 1000), pop = str(body.pop, 1000);
  const msg = await getClient().messages.create({
    model: MODEL,
    max_tokens: 4096,
    messages: [{ role: 'user', content: checkPrompt(q, rq, pop, srcs) }]
  }, { timeout: 60000 });
  return clean(parseReply(textOf(msg.content), '{', '}'), srcs);
}

async function doFind(body) {
  const srcs = cleanSources(body.sources);
  const messages = [{ role: 'user', content: findPrompt(srcs) }];
  const found = new Map(); // normalized URL -> URL exactly as returned by the search
  let msg;
  for (let i = 0; i < 4; i++) {
    msg = await getClient().messages.create({
      model: MODEL,
      max_tokens: 8192,
      tools: [SEARCH_TOOL],
      messages
    }, { timeout: 120000 });
    for (const b of msg.content) {
      if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) {
        for (const r of b.content) { const k = r && r.url && urlKey(r.url); if (k && !found.has(k)) found.set(k, r.url); }
      }
    }
    if (msg.stop_reason !== 'pause_turn') break;
    messages.push({ role: 'assistant', content: msg.content });
  }
  if (!found.size) throw new UserError(502, 'The web search came back empty. Try again in a minute.');
  const list = parseReply(textOf(msg.content), '[', ']');
  const haveUrl = new Set(srcs.map(s => urlKey(s.url)).filter(Boolean));
  const haveTitle = new Set(srcs.map(s => s.title.trim().toLowerCase()).filter(Boolean));
  const out = [], seen = new Set();
  for (const x of Array.isArray(list) ? list : []) {
    if (!x || typeof x !== 'object') continue;
    const k = urlKey(x.url);
    if (!k || !found.has(k) || haveUrl.has(k) || seen.has(k)) continue; // URL must come from the search results
    const title = str(x.title, 300).trim();
    if (!title || haveTitle.has(title.toLowerCase())) continue;
    const year = str(x.year, 20).trim(), y = (year.match(/\b(19|20)\d{2}\b/) || [])[0];
    if (y && (+y < 2023 || +y > 2026)) continue;
    seen.add(k);
    out.push({ title, org: str(x.org, 300).trim(), year, url: found.get(k), measures: str(x.measures, 500).trim() });
    if (out.length === 5) break;
  }
  return out;
}

function apiError(e) {
  if (e && e.friendly) return [e.status, e.message];
  const s = e && typeof e.status === 'number' ? e.status : 0;
  if (s === 429 || s === 529) return [429, 'Claude is busy. Wait a minute and try again.'];
  if (s === 401 || s === 403) return [503, 'Claude is not set up on this server yet.'];
  if (e && (e.name === 'APIConnectionTimeoutError' || /timed? ?out/i.test(String(e.message)))) return [504, 'Claude took too long. Try again.'];
  return [502, 'Claude could not finish that check.'];
}

module.exports = async function handler(req, res) {
  try {
    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { error: 'Use POST.' }); }
    const body = await readBody(req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new UserError(400, 'The request was not readable.');
    if (body.action === 'check') return send(res, 200, await doCheck(body));
    if (body.action === 'find') return send(res, 200, await doFind(body));
    throw new UserError(400, 'Unknown action.');
  } catch (e) {
    const [status, message] = apiError(e);
    if (!(e && e.friendly)) console.error('scout error:', e && e.status, e && e.name, e && e.message);
    return send(res, status, { error: message });
  }
};
