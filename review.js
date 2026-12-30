// Fictional exercises. Each verdict addresses only the narrow instruction given.
const reviews = [
  [
    "Preserve a rejection right if the GPUs cannot operate as one cluster.",
    "Provider shall deliver 128 GPUs of the named model. Acceptance occurs upon successful login to each node.",
    false,
    "Login proves access. It leaves the interconnect untested, so a fragmented deployment could pass and start billing.",
    "Condition acceptance on a reproducible collective communications test across all nodes at the scheduled throughput. Require logs, cure and a retest before fees start.",
    "Half the nodes sit behind a slower switch. Which test would expose it?"
  ]
];

function reviewPage(n) {
  const [brief, clause, adequate, why, edit, twist] = reviews[n-1];
  const record = state.reviews?.[n];
  return `<section class="card file">
    <div class="eyebrow">Counsel’s desk &nbsp; / &nbsp; Fictional transaction</div>
    <h2>${esc(brief)}</h2>
    <blockquote><small>AI-suggested language</small>“${esc(clause)}”</blockquote>
    ${record ? `<div id="opinion" tabindex="-1">
      <div class="eyebrow">${record.choice===adequate?'Agreed':'Reconsider'} · You chose ${record.choice?'adequate':'inadequate'}</div>
      <h2>${adequate?'Adequate for this brief':'Inadequate as drafted'}</h2>
      <p>${esc(why)}</p><h3>Drafting recommendation</h3><p>${esc(edit)}</p>
      <details><summary>Your analysis</summary><p>${esc(record.reason)}</p></details>
      <h3>Changed facts</h3><p>${esc(twist)}</p>
      <label>Revise the language and explain any residual risk.
      <textarea id="revision">${esc(record.revision)}</textarea></label>
      <small>Saved on this device. Check your revision for a measurable trigger, responsible party, evidence and remedy.</small>
      <p><button id="again">Retry review</button> <button data-tab="media">Check sources →</button></p></div>` :
    `<form id="review">
      <fieldset><legend>Does this meet the client’s objective?</legend>
      <label><input required type="radio" name="decision" value="yes"> Adequate</label>
      <label><input type="radio" name="decision" value="no"> Inadequate</label></fieldset>
      <label>Explain your advice. Cite a phrase, test a failure scenario and propose an edit or defend the wording.
      <textarea required minlength="10" id="reason" placeholder="Use fictional facts only."></textarea></label>
      <button class="primary">Compare with analysis →</button>
    </form>`}
  </section>`;
}

document.addEventListener('submit', e => {
  if (e.target.id !== 'review') return;
  e.preventDefault();
  const reason = $('reason').value.trim();
  if (reason.length < 10) return $('reason').focus();
  state.reviews ??= {};
  state.reviews[week] = {choice:e.target.elements.decision.value==='yes', reason};
  save();
  render();
  $('opinion').focus();
});
document.addEventListener('input', e => {
  if (e.target.id === 'revision') {
    state.reviews[week].revision = e.target.value;
    save();
  }
});
document.addEventListener('click', e => {
  if (e.target.id === 'again' && confirm('Clear your analysis and revision for this week?')) {
    delete state.reviews[week];
    save();
    render();
  }
});

// Local retrieval tutor. No external requests or persistent chat transcripts.
function nextModule() {
  return M.find(m=>!complete(m.n)) || M[M.length-1];
}
function tokens(sentence) {
  return [...new Set(sentence.toLowerCase().match(/[a-z0-9]+/g) || [])]
    .filter(w=>!('a an and how what does do i is of the why it in for can my this to me explain are about on with'.split(' ').includes(w)));
}
const library = M.flatMap(m => [
  ...m.terms.map(([term,def])=>[term,def,'terms']),
  ['Legal analysis',m.law,'lesson'], ['Engineering',m.engineering,'lesson'],
  ['Economics',m.theory,'lesson']
].map(([title,body,section])=>({m,title,body,section,words:tokens(title+' '+body)})));

function lookup(query,n) {
  const words = tokens(query);
  const weights = words.map(w=>Math.log((library.length+1)/(1+library.filter(d=>d.words.includes(w)).length)));
  let best=0, match;
  for (const d of library) {
    const score = words.reduce((s,w,i)=>s+weights[i]*(tokens(d.title).includes(w)?3:d.words.includes(w)?1:0),0)
      * (d.m.n===n?1.35:1) / Math.pow(d.words.length,0.18);
    if (score>best) {best=score; match=d;}
  }
  return match;
}
let topic;
function message(body,source,student=false) {
  const p=document.createElement('div');
  p.className=student?'student':'reply';
  p.textContent=body;
  if (source) {
    const b=document.createElement('button');
    b.textContent='Week '+source.m.n+' · '+source.title+' →';
    b.onclick=()=>{ $('tutor').close(); go('week',source.m.n,source.section); };
    p.append(b);
  }
  $('log').append(p);
  $('log').scrollTop=$('log').scrollHeight;
}
function coach(query) {
  message(query,null,true);
  if ($('pm') && /review my work|study next|teach the engineering|legal angle|challenge me/i.test(query)) {
    return meridian.coachPrompt(query);
  }
  const m=M[topic-1], answer=state.answers[topic];
  const missed=answer?.graded && m.quiz.find((q,i)=>answer.quiz[i]!==q.correct);
  const attempt=state.reviews?.[topic];
  if (/review my work|study next/i.test(query)) {
    if (missed) return message('Revisit this question you missed: '+missed.q+'\n\n'+missed.explanation,{m,title:'Quiz',section:'quiz'});
    if (attempt) return message((attempt.choice===reviews[topic-1][2]?'Your verdict matched. Test it again. ':'Your verdict differed. '+reviews[topic-1][3]+'\n')+reviews[topic-1][5],{m,title:'Clause review',section:'review'});
    return message('Try the client brief. '+reviews[topic-1][0]+' Which words make performance verifiable?',{m,title:'Clause review',section:'review'});
  }
  if (/teach the engineering|legal angle|challenge me/i.test(query)) {
    const challenge=/challenge me/i.test(query);
    return message(challenge?m.negotiate:(/legal angle/i.test(query)?m.law:m.engineering)+'\n\nApply it: '+m.question,{m,title:m.title,section:challenge?'practice':'lesson'});
  }
  const d=lookup(query,topic);
  if (!d) return message('I couldn’t match that to a course passage. Try a term like GPU, HBM or cluster.');
  topic=d.m.n;
  message(d.title+' — '+d.body+'\n\nConsider the client’s objective: '+reviews[topic-1][0]+' What evidence would you request?',d);
}
$('ask').onclick=()=>{
  topic=page==='week'?week:nextModule().n;
  $('log').replaceChildren();
  if ($('pm')) message('Project Meridian · Fictional simulation\nChoose a study prompt for this matter or type a term to search the course. I can flag missed questions and verdicts. Written work is self-assessed.');
  else message('Week '+topic+' · '+M[topic-1].title+'\nAsk about a course term or choose a prompt. I’ll use your latest work for this week.');
  $('tutor').showModal();
};
$('dismiss').onclick=()=>$('tutor').close();
$('prompts').onclick=e=>{if(e.target.tagName==='BUTTON') coach(e.target.textContent);};
$('chat').onsubmit=e=>{
  e.preventDefault();
  const query=$('query').value.trim();
  if(query && !e.target.querySelector('button').disabled){if($('useAI').checked){message(query,null,true);askModel(query);}else coach(query);}
  $('query').value='';
};

// Use only an already installed browser model. Never download or call a remote model.
let session;
const modelOptions = {expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]};
if (window.LanguageModel?.availability) {
  LanguageModel.availability(modelOptions).then(status=>{
    if(status==='available') $('localAI').hidden=false;
  }).catch(()=>{});
}
function endChat(){
  session?.destroy();
  session=null;
  $('chat').querySelector('button').disabled=false;
}
$('tutor').onclose=endChat;
$('useAI').onchange=endChat;
async function askModel(query){
  const button=$('chat').querySelector('button');
  button.disabled=true;
  const d=lookup(query,topic);
  const n=topic;
  const progress=state.scores[n]??'ungraded';
  const marker=document.createElement('small');
  marker.textContent='Thinking on this device…';
  $('log').append(marker);
  const current=()=>marker.isConnected && $('tutor').open && $('useAI').checked;
  try {
    if(!session){
      const created=await LanguageModel.create({...modelOptions,initialPrompts:[{role:'system',content:'Teach transactional law through Socratic questions. Explain engineering in plain English. Use supplied course excerpts only. State uncertainty. Never invent authorities or give legal advice. Keep answers under 120 words.'}]});
      if(!current()) return created.destroy();
      session=created;
    }
    const response=await session.prompt(JSON.stringify({question:query,week:n,scoreOutOfFour:progress,lesson:M[n-1].law,engineering:M[n-1].engineering,related:d?.body}));
    if(current()) message(response,d);
  } catch {
    if(current()) message('Local AI unavailable. Switch off on-device AI to search lessons.');
  } finally {
    marker.remove();
    button.disabled=false;
  }
}
