{
const BIN={compare:'Compare',new:'New',skip:'Skip, cite instead',context:'Context'};
const BINCOL={compare:'#3cc3cb',new:'#ffd84a',skip:'#9db2b4',context:'rgba(255,255,255,.45)'};
const PARTS={A:'How you use AI',B:'What you have seen',C:'How clear the rules are',D:'Student voice',E:'About you'};
const LIK=['Strongly agree','Agree','Neither agree nor disagree','Disagree','Strongly disagree'];
const SRC0=[
 {id:'dec',org:'Digital Education Council',title:'Global AI Student Survey 2024',sample:'3,800+ students in 16 countries',when:'July 2024',url:'https://www.digitaleducationcouncil.com/post/what-students-want-key-results-from-dec-global-ai-student-survey-2024',finds:['86% of students use AI regularly in their studies, and 54% use it weekly','Only 5% are fully aware of their university’s AI guidelines and find them complete'],ok:true},
 {id:'hepi',org:'HEPI and Kortext',title:'Student Generative AI Survey 2025',sample:'1,041 full-time UK undergraduates',when:'December 2024',url:'https://www.hepi.ac.uk/reports/student-generative-ai-survey-2025/',finds:['92% use some AI tool, and 88% used generative AI for assessed work','Top uses: explaining concepts, summarizing articles, suggesting research ideas','53% are put off by fear of being accused of cheating, 51% by false answers','80% say their institution’s AI policy is clear'],ok:true},
 {id:'ihe',org:'Inside Higher Ed and Generation Lab',title:'Student Voice survey on AI',sample:'5,025 students (the policy item: 817)',when:'Published September 2024',url:'https://insidehighered.com/node/161636',finds:['31% did not know or were unsure when or how they could use AI for coursework','Of students who knew, 31% learned from faculty and 16% from a published college policy'],ok:true},
 {id:'stolaf',org:'St. Olaf College',title:'2026 Generative AI Use and Perceptions Student Survey',sample:'529 students, 34% of those invited',when:'2026',url:'https://wp.stolaf.edu/iea/files/2026/05/Generative-AI-Usage-in-Education-Infographic.pdf',finds:['90% said their professors included an AI policy statement','13% use AI often or very often, 28% have never used it'],ok:true}
];
const Q0=[
 {id:'q1',part:'A',type:'single',text:'This semester, how often have you used an AI tool for your coursework?',options:['Never','Once or twice','About once a month','About once a week','Daily or almost daily'],bin:'compare',src:'dec',bench:'86% of students use AI regularly, and 54% weekly.'},
 {id:'q2',part:'A',type:'multi',text:'Which of these have you used AI for in your coursework this semester?',note:'Select all that apply.',options:['Explaining a concept I did not understand','Summarizing readings','Brainstorming or choosing a topic','Outlining','Writing text that I turned in','Editing grammar or wording','Code, math or data work','Studying or making practice questions','Something else','I have not used AI for coursework'],bin:'compare',src:'hepi',bench:'Top uses are explaining concepts, summarizing articles and suggesting research ideas; 88% used AI for assessed work.'},
 {id:'q3',part:'A',type:'single',text:'What holds you back most from using AI in your classes?',note:'Select one.',options:['Worry about being accused of cheating','Not knowing what is allowed','Worry that its answers are wrong','Wanting to learn the material myself','My professors do not allow it','It is not useful for my classes','Nothing holds me back'],bin:'compare',src:'hepi',bench:'53% are put off by fear of being accused of cheating, and 51% by false answers.'},
 {id:'q4',part:'B',type:'single',text:'Before today, did you know that Eckerd has an AI Student Council?',options:['Yes','No','Not sure'],bin:'new'},
 {id:'q5',part:'B',type:'single',text:'Have you seen Eckerd’s campus web page about AI use and AI policies?',options:['Yes, and I read it','Yes, but I only skimmed it','No','Not sure'],bin:'new'},
 {id:'q6',part:'B',type:'single',text:'How many of your syllabi this semester include a statement about AI use?',options:['All of them','Most of them','Some of them','None of them','Not sure'],bin:'compare',src:'stolaf',bench:'90% said their professors included an AI policy statement.'},
 {id:'q7',part:'B',type:'single',text:'Some Eckerd syllabi include a standard AI section that explains general AI rules and what counts as plagiarism when using AI. Have you seen this section in any of your syllabi?',options:['Yes','No','Not sure'],bin:'new'},
 {id:'q8',part:'C',type:'likert',text:'How much do you agree: “I understand Eckerd’s rules on using AI in my coursework.”',options:LIK.concat(['I did not know Eckerd had rules on AI']),bin:'compare',src:'hepi',bench:'80% of UK students say their policy is clear, yet globally only 5% are fully aware of their university’s guidelines (Digital Education Council).'},
 {id:'q9',part:'C',type:'single',text:'In how many of your classes this semester do you know exactly what AI use is allowed?',options:['All of them','Most of them','About half','A few','None of them'],bin:'compare',src:'ihe',bench:'31% did not know or were unsure when or how they could use AI for coursework.'},
 {id:'q10',part:'C',type:'single',text:'When AI rules were different from one class to another, how confusing was that for you?',options:['Very confusing','Somewhat confusing','Not confusing','My classes had the same rules'],bin:'new'},
 {id:'q11',part:'C',type:'single',text:'Where did you learn the most about what AI use is allowed?',note:'Select one.',options:['My professors or syllabi','Eckerd’s campus AI page','Other students','The AI Student Council','Orientation, a workshop or an advisor','I have not learned it anywhere'],bin:'compare',src:'ihe',bench:'Of students who knew the rules, 31% learned them from faculty and 16% from a published college policy.'},
 {id:'q12',part:'C',type:'single',text:'If you have seen the campus AI page or the standard syllabus section, did it make the AI rules clearer for you?',options:['Much clearer','Somewhat clearer','Made no difference','Less clear','I have not seen either one'],bin:'new'},
 {id:'q13',part:'D',type:'likert',text:'How much do you agree: “Students have a real say in Eckerd’s decisions about AI.”',options:LIK.slice(),bin:'new'},
 {id:'q14',part:'D',type:'likert',text:'How much do you agree: “I am more likely to follow AI rules that students helped write.”',options:LIK.slice(),bin:'new'},
 {id:'q15',part:'D',type:'open',text:'What is one thing Eckerd should change or explain better about its AI rules?',note:'Optional. Please do not include names of professors, courses or other students.',options:[],bin:'context'},
 {id:'q16',part:'E',type:'single',text:'What is your class year?',options:['First-year','Sophomore','Junior','Senior','Other','Prefer not to say'],bin:'context'}
];
const SCREEN=[
 {id:'s1',text:'Are you currently an undergraduate student at Eckerd College?',yes:'Yes',no:'No'},
 {id:'s2',text:'Are you 18 years of age or older?',yes:'Yes',no:'No'},
 {id:'s3',text:'Do you agree to take part in this survey?',yes:'I agree',no:'I do not agree'}
];
const fresh=()=>({title:'Student AI Survey',rq:'Did the AI Student Council’s campus AI page and syllabus section make AI rules clearer for Eckerd students?',pop:'Eckerd undergraduates, 18 or older',qs:JSON.parse(JSON.stringify(Q0)),srcs:JSON.parse(JSON.stringify(SRC0)),contact:{me:'',mentor:'',irb:''},filter:'all'});
const KEY='survey-scout-v1';
let S=fresh(), pv={step:0,a:{},out:false,err:''}, editing=null, aiRes={}, adding=null, leads=null, lastDel=null, flash=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const main=document.getElementById('main');

function lint(q){
 const f=[],w=q.text.trim().split(/\s+/).length;
 if(w>30)f.push('Long question ('+w+' words)');
 if(/\b(obviously|clearly|surely|don't you|wouldn't you|isn't it)\b/i.test(q.text))f.push('May lead the reader');
 if(/\b(always|never|every)\b/i.test(q.text.replace(/“[^”]*”|"[^"]*"/g,'')))f.push('Absolute word in the question');
 if(q.options.some(o=>/agree/i.test(o))){const a=q.options.filter(o=>/\bagree\b/i.test(o)&&!/disagree|neither/i.test(o)).length,d=q.options.filter(o=>/disagree/i.test(o)&&!/neither/i.test(o)).length;if(a!==d)f.push('Agree and disagree sides are not balanced')}
 if(q.type!=='open'&&q.options.length<2)f.push('Needs at least two answers');
 if(q.type!=='open'&&new Set(q.options).size!==q.options.length)f.push('An answer is repeated');
 return f;
}
function mins(){let s=25+SCREEN.length*5;S.qs.forEach(q=>s+=q.type==='open'?45:q.type==='multi'?20:12);return Math.max(1,Math.ceil(s/60))}
function counts(){const c={compare:0,new:0,skip:0,context:0};S.qs.forEach(q=>c[q.bin]=(c[q.bin]||0)+1);return c}
function head(){
 const c=counts(),n=S.qs.length,max=Math.max(1,...Object.values(c));
 document.getElementById('tn').textContent=n;
 document.getElementById('tt').textContent=(n===1?'question':'questions')+', about '+mins()+' minutes to take';
 document.getElementById('bars').innerHTML=['compare','new','skip','context'].map(b=>'<div class="row"><span>'+BIN[b].split(',')[0]+'</span><div class="track"><div class="fill" style="width:'+(100*c[b]/max)+'%;background:'+BINCOL[b]+'"></div></div><b>'+c[b]+'</b></div>').join('');
}
const srcOf=id=>S.srcs.find(s=>s.id===id);
function card(q,i){
 const fl=lint(q),s=srcOf(q.src),r=aiRes[q.id];
 let h='<article class="q" data-id="'+q.id+'"><div class="qhead"><span class="num">'+(i+1)+'</span><span class="stamp s-'+q.bin+(flash===q.id?' thunk':'')+'">'+BIN[q.bin]+'</span><span class="part">Part '+q.part+': '+esc(PARTS[q.part])+'</span></div>';
 if(editing===q.id)return h+editForm(q)+'</article>';
 h+='<p class="qt">'+esc(q.text)+'</p>'+(q.note?'<p class="note">'+esc(q.note)+'</p>':'');
 h+=q.type==='open'?'<ul class="opts"><li>Open text box</li></ul>':'<ul class="opts">'+q.options.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>';
 if(q.bin==='compare'&&s)h+='<p class="bench"><b>Compare with </b>'+(s.url&&/^https:\/\//.test(s.url)?'<a href="'+esc(s.url)+'">'+esc(s.org)+'</a>':esc(s.org))+': '+esc(q.bench||s.finds[0])+'</p>';
 if(fl.length)h+='<ul class="flags">'+fl.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
 h+='<div class="acts"><button class="btn" data-a="check">Check with Claude</button><button class="btn" data-a="edit">Edit</button><button class="btn ghost" data-a="up" aria-label="Move question '+(i+1)+' up">Up</button><button class="btn ghost" data-a="down" aria-label="Move question '+(i+1)+' down">Down</button><button class="btn ghost" data-a="del">Remove</button></div>';
 if(r)h+=aiBox(r,q.id);
 return h+'</article>';
}
function aiBox(r,id){
 if(r.busy)return '<div class="ai" aria-live="polite"><p>Claude is checking this question against the published surveys…</p></div>';
 if(r.err)return '<div class="ai"><p class="warn">'+esc(r.err)+'</p></div>';
 const s=r.source&&srcOf(r.source);
 let h='<div class="ai" aria-live="polite"><p><b>Claude says: '+esc(BIN[r.bin]||r.bin)+'.</b> '+esc(r.reason||'')+(s?' Closest match: '+esc(s.org)+'.':'')+'</p>';
 if(r.flags&&r.flags.length)h+='<p class="warn">'+r.flags.map(esc).join(' · ')+'</p>';
 if(r.rewrite)h+='<p><b>Suggested wording:</b> '+esc(r.rewrite)+'</p>';
 if(id){h+='<div class="acts">'+(BIN[r.bin]?'<button class="btn" data-a="applybin">Stamp it '+esc(BIN[r.bin])+'</button>':'')+(r.rewrite?'<button class="btn" data-a="applyrw">Use the suggested wording</button>':'')+'<button class="btn ghost" data-a="closeai">Dismiss</button></div>'}
 return h+'</div>';
}
function editForm(q){
 const so=S.srcs.map(s=>'<option value="'+esc(s.id)+'"'+(q.src===s.id?' selected':'')+'>'+esc(s.org)+(s.ok?'':' (unverified)')+'</option>').join('');
 return '<div class="edit"><label class="small" for="e-text">Question</label><textarea class="in" id="e-text">'+esc(q.text)+'</textarea>'+
 '<label class="small" for="e-note">Note under the question (optional)</label><input class="in" id="e-note" value="'+esc(q.note||'')+'">'+
 '<div class="two"><div><label class="small" for="e-type">Answer type</label><select class="in" id="e-type">'+[['single','Pick one'],['multi','Pick all that apply'],['likert','Agree scale'],['open','Open text']].map(([v,l])=>'<option value="'+v+'"'+(q.type===v?' selected':'')+'>'+l+'</option>').join('')+'</select></div>'+
 '<div><label class="small" for="e-part">Part</label><select class="in" id="e-part">'+Object.keys(PARTS).map(p=>'<option value="'+p+'"'+(q.part===p?' selected':'')+'>'+p+': '+esc(PARTS[p])+'</option>').join('')+'</select></div>'+
 '<div><label class="small" for="e-bin">Stamp</label><select class="in" id="e-bin">'+Object.keys(BIN).map(b=>'<option value="'+b+'"'+(q.bin===b?' selected':'')+'>'+BIN[b]+'</option>').join('')+'</select></div>'+
 '<div><label class="small" for="e-src">Compare with</label><select class="in" id="e-src"><option value="">None</option>'+so+'</select></div></div>'+
 '<label class="small" for="e-opts">Answers, one per line</label><textarea class="in" id="e-opts" rows="5">'+esc(q.options.join('\n'))+'</textarea>'+
 '<label class="small" for="e-bench">Published number to compare with (optional)</label><input class="in" id="e-bench" value="'+esc(q.bench||'')+'">'+
 '<div class="acts"><button class="btn pri" data-a="saveedit">Save</button><button class="btn" data-a="canceledit">Cancel</button></div></div>';
}
function build(){
 const f=S.filter,c=counts();
 const list=S.qs.map((q,i)=>[q,i]).filter(([q])=>f==='all'||q.bin===f);
 let h='<section class="view"><h2>Questions, stamped</h2><p class="intro">Compare questions reuse wording from a published survey so Eckerd’s answers can sit beside national numbers. New questions ask what no published survey has. Click Check with Claude on any question for a second opinion.</p>';
 h+='<div class="chips" role="group" aria-label="Filter by stamp">'+[['all','All',S.qs.length],['compare','Compare',c.compare],['new','New',c.new],['skip','Skip',c.skip],['context','Context',c.context]].map(([k,l,n])=>'<button class="chip" data-f="'+k+'" aria-pressed="'+(f===k)+'">'+l+' '+n+'</button>').join('')+'</div>';
 h+=list.length?list.map(([q,i])=>card(q,i)).join(''):'<p class="intro">No questions have this stamp yet.</p>';
 h+='<div class="panel"><h3>Scout a new question</h3><p class="small">Write a draft. Claude checks it against the published surveys, stamps it, and flags wording problems before you add it.</p>';
 h+='<label class="small" for="a-text">Draft question</label><textarea class="in" id="a-text" placeholder="Example: Do you think AI should be allowed on take-home exams?">'+esc(adding?.text||'')+'</textarea>';
 h+='<div class="edit"><div class="two"><div><label class="small" for="a-part">Part</label><select class="in" id="a-part">'+Object.keys(PARTS).map(p=>'<option value="'+p+'"'+((adding?.part||'C')===p?' selected':'')+'>'+p+': '+esc(PARTS[p])+'</option>').join('')+'</select></div><div><label class="small" for="a-type">Answer type</label><select class="in" id="a-type">'+[['single','Pick one'],['multi','Pick all that apply'],['likert','Agree scale'],['open','Open text']].map(([v,l])=>'<option value="'+v+'"'+((adding?.type||'likert')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></div></div></div>';
 h+='<div class="acts" style="margin-top:10px"><button class="btn pri" data-a="scout">Scout it with Claude</button><button class="btn" data-a="addraw">Add without checking</button></div>';
 if(adding?.res)h+=aiBox(adding.res,null)+(adding.res.busy||adding.res.err?'':'<div class="acts" style="margin-top:8px"><button class="btn pri" data-a="addres">Add with Claude’s stamp'+(adding.res.rewrite?' and wording':'')+'</button><button class="btn" data-a="addraw">Add my wording</button></div>');
 h+='</div><p class="small" style="margin-top:18px"><button class="btn ghost" data-a="reset">Reset to the FURC demo</button> Edits save in this browser only.</p></section>';
 return h;
}
function sources(){
 const used={};S.qs.forEach((q,i)=>{if(q.bin==='compare'&&q.src)(used[q.src]=used[q.src]||[]).push(i+1)});
 let h='<section class="view wide"><h2>Published surveys that already asked</h2><p class="intro">These four sources were opened and checked by hand. A Compare question names the source its wording lines up with, so the poster can set Eckerd’s result beside theirs.</p><div class="srcs">';
 h+=S.srcs.map(s=>'<article class="src"><span class="stamp '+(s.ok?'s-compare':'s-new')+'">'+(s.ok?'Checked':'Unverified lead')+'</span><h3>'+(s.url&&/^https:\/\//.test(s.url)?'<a href="'+esc(s.url)+'">'+esc(s.title)+'</a>':esc(s.title))+'</h3><div class="meta">'+esc(s.org)+' · '+esc(s.sample)+' · '+esc(s.when)+'</div><ul>'+s.finds.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="meta">'+(used[s.id]?'Matched to question'+(used[s.id].length>1?'s ':' ')+used[s.id].join(', '):'Not matched to a question yet')+'</div>'+(s.ok?'':'<div class="acts" style="margin-top:8px"><button class="btn" data-a="verify" data-s="'+esc(s.id)+'">I opened it and checked it</button><button class="btn ghost" data-a="dropsrc" data-s="'+esc(s.id)+'">Remove</button></div>')+'</article>').join('');
 h+='</div><div class="panel"><h3>Find more with Claude</h3><p class="small">Claude searches the web for other published student AI surveys. Every lead links to a page the search actually found, and stays marked unverified until you open it and confirm it.</p><div class="acts"><button class="btn pri" data-a="leads">Suggest more surveys</button></div>';
 if(leads){if(leads.busy)h+='<p aria-live="polite">Claude is looking…</p>';else if(leads.err)h+='<p class="err">'+esc(leads.err)+'</p>';else h+=leads.list.length?'<ul>'+leads.list.map((l,i)=>'<li style="margin:8px 0"><b>'+esc(l.title)+'</b>, '+esc(l.org)+(l.year?' ('+esc(l.year)+')':'')+'. '+esc(l.measures||'')+' '+(l.url&&/^https:\/\//.test(l.url)?'<a href="'+esc(l.url)+'">Open</a> ':'')+'<button class="btn" data-a="addlead" data-i="'+i+'">Add as a lead</button></li>').join('')+'</ul>':'<p>No new leads this time.</p>'}
 return h+'</div></section>';
}
const shown=()=>Object.keys(PARTS).filter(p=>S.qs.some(q=>q.part===p));
function consentHTML(){
 const c=S.contact,v=(x,l)=>x?esc(x):'<i class="small">'+l+' (add it under Export)</i>';
 return '<div class="consent"><p>You are invited to take part in a short research survey about how Eckerd students use AI and how they understand the college’s AI rules. Carmine Zimmerelli, an Eckerd undergraduate, is running this study with faculty mentor Dr. Alexis Ramsey-Tobienne. Results may be presented at the Florida Undergraduate Research Conference.</p><p>The survey takes about '+mins()+' minutes. It does not ask for your name, email, student ID or the names of your courses or professors, and your answers cannot be traced back to you. Results are reported only as group totals.</p><p>Taking part is voluntary. You may skip any question or stop at any time with no penalty. Your answers will not affect your grades or your standing at Eckerd. There are no known risks beyond those of everyday life.</p><p>Questions about the study: '+v(c.me,'Carmine’s email')+' or Dr. Ramsey-Tobienne at '+v(c.mentor,'her email')+'. Questions about your rights as a participant: '+v(c.irb,'the Eckerd IRB contact')+'.</p></div>';
}
function inputHTML(q){
 const a=pv.a[q.id];
 if(q.type==='open')return '<textarea class="in" id="p-'+q.id+'" data-q="'+q.id+'">'+esc(a||'')+'</textarea>';
 const multi=q.type==='multi';
 return q.options.map((o,i)=>{const on=multi?(a||[]).includes(o):a===o;return '<label class="opt" for="p-'+q.id+'-'+i+'"><input type="'+(multi?'checkbox':'radio')+'" name="p-'+q.id+'" id="p-'+q.id+'-'+i+'" data-q="'+q.id+'" value="'+esc(o)+'"'+(on?' checked':'')+'><span>'+esc(o)+'</span></label>'}).join('');
}
function preview(){
 const parts=shown(),total=parts.length+2;
 let h='<section class="view"><div class="irb"><b>Preview only.</b> Answers stay on this screen and are never saved. Real responses start after the IRB approves the survey.</div><div class="sheet"><div class="prog" aria-hidden="true"><div style="width:'+(100*Math.min(pv.step,total-1)/(total-1))+'%"></div></div>';
 if(pv.out)return h+'<h2>Thank you</h2><p>This survey is only for Eckerd undergraduates who are 18 or older and agree to take part, so it ends here.</p><button class="btn" data-a="restart">Start the preview over</button></div></section>';
 if(pv.step===0){
  h+='<h2>'+esc(S.title)+'</h2>'+consentHTML();
  h+=SCREEN.map(s=>'<fieldset><legend>'+esc(s.text)+'</legend>'+[s.yes,s.no].map((o,i)=>'<label class="opt" for="p-'+s.id+'-'+i+'"><input type="radio" name="p-'+s.id+'" id="p-'+s.id+'-'+i+'" data-q="'+s.id+'" value="'+esc(o)+'"'+(pv.a[s.id]===o?' checked':'')+'><span>'+esc(o)+'</span></label>').join('')+'</fieldset>').join('');
  if(pv.err)h+='<p class="err">'+esc(pv.err)+'</p>';
  return h+'<div class="navbtns"><span></span><button class="btn pri" data-a="next">Start the survey</button></div></div></section>';
 }
 if(pv.step>parts.length){
  const qn=S.qs.length,an=S.qs.filter(q=>{const a=pv.a[q.id];return Array.isArray(a)?a.length:a}).length;
  return h+'<h2>Survey finished</h2><p>You answered '+an+' of '+qn+' questions. In the real survey this is where the response would be submitted. Nothing was saved here.</p><div class="navbtns"><button class="btn" data-a="back">Back</button><button class="btn pri" data-a="restart">Start over</button></div></div></section>';
 }
 const p=parts[pv.step-1];
 h+='<p class="small">Page '+(pv.step+1)+' of '+total+'</p><h2>Part '+p+': '+esc(PARTS[p])+'</h2>';
 S.qs.forEach((q,i)=>{if(q.part!==p)return;h+='<fieldset><legend>'+(i+1)+'. '+esc(q.text)+'</legend>'+(q.note?'<p class="note">'+esc(q.note)+'</p>':'')+(q.type==='open'?'<label class="small" for="p-'+q.id+'">Your answer</label>':'')+inputHTML(q)+'</fieldset>'});
 return h+'<div class="navbtns"><button class="btn" data-a="back">Back</button><button class="btn pri" data-a="next">'+(pv.step===parts.length?'Finish':'Next')+'</button></div></div></section>';
}
const J=x=>JSON.stringify(x);
function consentPlain(){const c=S.contact;return 'You are invited to take part in a short research survey about how Eckerd students use AI and how they understand the college’s AI rules. Carmine Zimmerelli, an Eckerd undergraduate, is running this study with faculty mentor Dr. Alexis Ramsey-Tobienne. Results may be presented at the Florida Undergraduate Research Conference.\n\nThe survey takes about '+mins()+' minutes. It does not ask for your name, email, student ID or the names of your courses or professors, and your answers cannot be traced back to you. Results are reported only as group totals.\n\nTaking part is voluntary. You may skip any question or stop at any time with no penalty. Your answers will not affect your grades or your standing at Eckerd. There are no known risks beyond those of everyday life.\n\nQuestions about the study: '+(c.me||'ADD CARMINE’S EMAIL')+' or Dr. Ramsey-Tobienne at '+(c.mentor||'ADD HER EMAIL')+'. Questions about your rights as a participant: '+(c.irb||'ADD THE IRB CONTACT')+'.'}
function gas(){
 const L=['// Survey Scout export. Builds this survey as a Google Form in your own Google account.','// Run createSurvey once, then open the links printed in the Execution log.','function createSurvey() {','  var form = FormApp.create('+J(S.title)+');','  form.setDescription('+J(consentPlain())+');','  form.setProgressBar(true);','  form.setShowLinkToRespondAgain(false);'];
 SCREEN.forEach((s,i)=>{if(i)L.push('  form.addPageBreakItem();');L.push('  gate(form, '+J(s.text)+', '+J(s.yes)+', '+J(s.no)+');')});
 shown().forEach(p=>{L.push('  form.addPageBreakItem().setTitle('+J('Part '+p+': '+PARTS[p])+');');S.qs.filter(q=>q.part===p).forEach(q=>{const hp=q.note?'.setHelpText('+J(q.note)+')':'';if(q.type==='open')L.push('  form.addParagraphTextItem().setTitle('+J(q.text)+')'+hp+'.setRequired(false);');else L.push('  form.add'+(q.type==='multi'?'CheckboxItem':'MultipleChoiceItem')+'().setTitle('+J(q.text)+')'+hp+'.setChoiceValues('+J(q.options)+').setRequired(false);')})});
 L.push("  Logger.log('Edit the form: ' + form.getEditUrl());","  Logger.log('Preview link: ' + form.getPublishedUrl());",'}','','// A screening question on its own page. The second answer ends the survey.','function gate(form, title, yes, no) {','  var item = form.addMultipleChoiceItem().setTitle(title).setRequired(true);','  item.setChoices([','    item.createChoice(yes, FormApp.PageNavigationType.CONTINUE),','    item.createChoice(no, FormApp.PageNavigationType.SUBMIT)','  ]);','}');
 return L.join('\n');
}
function plain(){
 let t=S.title+'\n\n'+consentPlain()+'\n\nScreening\n'+SCREEN.map(s=>'- '+s.text+' ('+s.yes+' / '+s.no+')').join('\n');
 shown().forEach(p=>{t+='\n\nPart '+p+': '+PARTS[p];S.qs.forEach((q,i)=>{if(q.part!==p)return;t+='\n\n'+(i+1)+'. '+q.text+(q.note?' ('+q.note+')':'')+(q.type==='open'?'\n   [open text box]':'\n'+q.options.map(o=>'   - '+o).join('\n'))})});
 return t;
}
function exportV(){
 const c=S.contact;
 return '<section class="view"><h2>Export to Google Forms</h2><div class="irb">Build it now so Professor Ramsey-Tobienne can review the real form, but do not send it to students until the IRB approves.</div>'+
 '<p class="intro">Fill in the contacts for the consent screen, then copy the script. It builds every page, question and screening rule in one run.</p>'+
 '<div class="edit"><div class="two"><div><label class="small" for="c-me">Your email</label><input class="in" id="c-me" data-c="me" value="'+esc(c.me)+'" placeholder="you@gmail.com"></div><div><label class="small" for="c-mentor">Dr. Ramsey-Tobienne’s email</label><input class="in" id="c-mentor" data-c="mentor" value="'+esc(c.mentor)+'"></div><div><label class="small" for="c-irb">IRB contact</label><input class="in" id="c-irb" data-c="irb" value="'+esc(c.irb)+'"></div></div></div>'+
 '<ol class="steps"><li>Open <a href="https://script.google.com/home/projects/create">script.google.com</a> signed in to your <b>personal</b> Google account.</li><li>Delete the starter code, paste the script, and click Run on <code>createSurvey</code>.</li><li>Approve the permission prompt. It only lets the script make a form in your Drive.</li><li>Open View, then Execution log, for the edit and preview links.</li><li>In the form, check Settings, then Responses: email collection should be off so answers stay anonymous.</li></ol>'+
 '<div class="acts"><button class="btn pri" data-a="copygas">Copy the script</button><span class="small" id="cmsg" aria-live="polite"></span></div><pre id="gas"><code>'+esc(gas())+'</code></pre>'+
 '<h2 style="margin-top:28px">Plain text for email</h2><p class="intro">The whole survey as text, for pasting into an email or the IRB form.</p><div class="acts"><button class="btn" data-a="copytxt">Copy the text</button><span class="small" id="tmsg" aria-live="polite"></span></div><pre id="txt"><code>'+esc(plain())+'</code></pre></section>';
}
function route(){return ['build','sources','preview','export'].includes(location.hash.slice(1))?location.hash.slice(1):'build'}
function render(){
 head();
 const r=route();
 ['build','sources','preview','export'].forEach(k=>{const a=document.getElementById('n-'+k);if(k===r)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 main.innerHTML=r==='sources'?sources():r==='preview'?preview():r==='export'?exportV():build();
 flash=null;
}
function toast(msg,undo){const t=document.getElementById('toast');t.innerHTML='<span>'+esc(msg)+'</span>'+(undo?'<button data-a="undo">Undo</button>':'');t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>{t.hidden=true},6000)}
// Claude calls go to the server function. Only question wording and the source list are sent, never preview answers.
async function ask(body){
 let r,d=null;
 try{r=await fetch('/api/scout',{method:'POST',headers:{'Content-Type':'application/json'},body:J(body)})}catch(e){throw {message:'Could not reach Claude. Check your connection and try again.'}}
 try{d=await r.json()}catch(e){}
 if(!r.ok||!d||d.error)throw {code:r.status===429?'rate_limited':'',message:d&&d.error};
 return d;
}
const errMsg=e=>e&&e.code==='not_granted'?'Claude checks were not allowed for this page.':e&&e.code==='rate_limited'?'Claude is busy. Wait a minute and try again.':(e&&e.message)||'Claude could not finish that check.';
const ctx=()=>({rq:S.rq,pop:S.pop,sources:S.srcs.map(s=>({id:s.id,org:s.org,title:s.title,sample:s.sample,when:s.when,url:s.url,finds:s.finds}))});
const checkBody=q=>Object.assign({action:'check',question:{text:q.text,type:q.type,options:q.options,note:q.note||''}},ctx());
function clean(r){r=r&&typeof r==='object'?r:{};return {bin:BIN[r.bin]?r.bin:'new',source:S.srcs.some(s=>s.id===r.source)?r.source:null,reason:String(r.reason||''),flags:Array.isArray(r.flags)?r.flags.slice(0,5).map(String):[],rewrite:r.rewrite?String(r.rewrite):null}}
function readEdit(q){
 q.text=document.getElementById('e-text').value.trim()||q.text;q.note=document.getElementById('e-note').value.trim();
 q.type=document.getElementById('e-type').value;q.part=document.getElementById('e-part').value;q.bin=document.getElementById('e-bin').value;
 q.src=document.getElementById('e-src').value||null;q.bench=document.getElementById('e-bench').value.trim();
 q.options=q.type==='open'?[]:document.getElementById('e-opts').value.split('\n').map(x=>x.trim()).filter(Boolean);
 if(q.type==='likert'&&!q.options.length)q.options=LIK.slice();
}
function newQ(text,part,type){const id='q'+Date.now().toString(36);return {id,part,type,text,options:type==='likert'?LIK.slice():type==='open'?[]:['Yes','No','Not sure'],bin:'new'}}
main.addEventListener('click',async e=>{
 const fb=e.target.closest('[data-f]');if(fb){S.filter=fb.dataset.f;save();render();return}
 const b=e.target.closest('[data-a]');if(!b)return;
 const a=b.dataset.a,card=b.closest('.q'),id=card&&card.dataset.id,i=S.qs.findIndex(q=>q.id===id),q=S.qs[i];
 if(a==='edit'){editing=id;render();document.getElementById('e-text')?.focus();return}
 if(a==='canceledit'){editing=null;render();return}
 if(a==='saveedit'){readEdit(q);editing=null;flash=id;save();render();return}
 if(a==='up'&&i>0){[S.qs[i-1],S.qs[i]]=[S.qs[i],S.qs[i-1]];save();render();return}
 if(a==='down'&&i<S.qs.length-1){[S.qs[i+1],S.qs[i]]=[S.qs[i],S.qs[i+1]];save();render();return}
 if(a==='del'){lastDel={q,i};S.qs.splice(i,1);save();render();toast('Removed question '+(i+1)+'.',true);return}
 if(a==='check'){aiRes[id]={busy:true};render();try{aiRes[id]=clean(await ask(checkBody(q)))}catch(err){aiRes[id]={err:errMsg(err)}}render();return}
 if(a==='applybin'){const r=aiRes[id];q.bin=r.bin;if(r.source)q.src=r.source;flash=id;delete aiRes[id];save();render();return}
 if(a==='applyrw'){q.text=aiRes[id].rewrite;aiRes[id].rewrite=null;flash=id;save();render();return}
 if(a==='closeai'){delete aiRes[id];render();return}
 if(a==='scout'||a==='addraw'||a==='addres'){
  const text=document.getElementById('a-text').value.trim(),part=document.getElementById('a-part').value,type=document.getElementById('a-type').value;
  if(!text){document.getElementById('a-text').focus();return}
  if(a==='scout'){adding={text,part,type,res:{busy:true}};render();try{adding.res=clean(await ask(checkBody({text,type,options:type==='likert'?LIK:[]})))}catch(err){adding.res={err:errMsg(err)}}render();return}
  const nq=newQ(a==='addres'&&adding?.res?.rewrite?adding.res.rewrite:text,part,type);
  if(a==='addres'){nq.bin=adding.res.bin;nq.src=adding.res.source}
  S.qs.push(nq);adding=null;flash=nq.id;S.filter='all';save();render();toast('Added as question '+S.qs.length+'.');return}
 if(a==='reset'){const keep=S.contact;S=fresh();S.contact=keep;aiRes={};editing=null;save();render();toast('Back to the FURC demo.');return}
 if(a==='leads'){leads={busy:true};render();try{const r=await ask(Object.assign({action:'find'},ctx()));leads={list:(Array.isArray(r)?r:[]).slice(0,5).map(x=>({title:String(x.title||''),org:String(x.org||''),year:String(x.year||''),url:x.url?String(x.url):'',measures:String(x.measures||'')})).filter(x=>x.title)}}catch(err){leads={err:errMsg(err)}}render();return}
 if(a==='addlead'){const l=leads.list[+b.dataset.i];S.srcs.push({id:'lead'+Date.now().toString(36),org:l.org||'Unknown publisher',title:l.title,sample:'Sample not checked',when:l.year||'Year not checked',url:l.url,finds:[l.measures||'What it measured is not checked yet'],ok:false});leads.list.splice(+b.dataset.i,1);save();render();return}
 if(a==='verify'){const s=srcOf(b.dataset.s);if(s)s.ok=true;save();render();return}
 if(a==='dropsrc'){S.srcs=S.srcs.filter(s=>s.id!==b.dataset.s);S.qs.forEach(q=>{if(q.src===b.dataset.s)q.src=null});save();render();return}
 if(a==='next'){if(pv.step===0){const miss=SCREEN.some(s=>!pv.a[s.id]);if(miss){pv.err='Please answer all three questions to continue.';render();return}pv.err='';if(SCREEN.some(s=>pv.a[s.id]===s.no)){pv.out=true;render();return}}pv.step++;render();try{window.scrollTo({top:main.offsetTop-60})}catch(err){}return}
 if(a==='back'){pv.step=Math.max(0,pv.step-1);render();return}
 if(a==='restart'){pv={step:0,a:{},out:false,err:''};render();return}
 if(a==='copygas'||a==='copytxt'){const txt=a==='copygas'?gas():plain(),m=document.getElementById(a==='copygas'?'cmsg':'tmsg');try{await navigator.clipboard.writeText(txt);m.textContent='Copied.'}catch(err){const r=document.createRange();r.selectNodeContents(document.getElementById(a==='copygas'?'gas':'txt'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);m.textContent='Selected. Press Ctrl+C or Cmd+C to copy.'}return}
});
main.addEventListener('change',e=>{
 const t=e.target,qid=t.dataset.q;
 if(qid){if(t.type==='checkbox'){const v=new Set(pv.a[qid]||[]);t.checked?v.add(t.value):v.delete(t.value);pv.a[qid]=[...v]}else pv.a[qid]=t.value;return}
 if(t.dataset.c){S.contact[t.dataset.c]=t.value.trim();save();const g=document.getElementById('gas'),x=document.getElementById('txt');if(g)g.firstChild.textContent=gas();if(x)x.firstChild.textContent=plain()}
});
main.addEventListener('input',e=>{const t=e.target;if(t.tagName==='TEXTAREA'&&t.dataset.q)pv.a[t.dataset.q]=t.value});
document.getElementById('toast').addEventListener('click',e=>{if(e.target.dataset.a==='undo'&&lastDel){S.qs.splice(lastDel.i,0,lastDel.q);lastDel=null;save();render();document.getElementById('toast').hidden=true}});
const rq=document.getElementById('rq'),pop=document.getElementById('pop');
rq.addEventListener('input',()=>{S.rq=rq.value;save()});
pop.addEventListener('input',()=>{S.pop=pop.value;save()});
window.addEventListener('hashchange',()=>{editing=null;render();main.focus?.()});
function start(d){
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&Array.isArray(saved.qs))S=Object.assign(fresh(),saved)}catch(e){}
 if(d&&d.S&&Array.isArray(d.S.qs)){S=Object.assign(fresh(),d.S);if(d.pv)pv=d.pv}
 rq.value=S.rq;pop.value=S.pop;render();
}
}
