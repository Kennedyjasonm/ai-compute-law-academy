// Fictional exercises. Each verdict addresses only the narrow instruction given.
const reviews = [
  [
    "Preserve a rejection right if the GPUs cannot operate as one cluster.",
    "Provider shall deliver 128 GPUs of the named model. Acceptance occurs upon successful login to each node.",
    false,
    "Login proves access. It leaves the interconnect untested, so a fragmented deployment could pass and start billing.",
    "Condition acceptance on a reproducible collective communications test across all nodes at the scheduled throughput. Require logs, cure and a retest before fees start.",
    "Half the nodes sit behind a slower switch. Which test would expose it?"
  ],
  [
    "Exclude provider downtime from a 1,000 GPU-hour monthly floor, dollar for dollar at the fixed rate.",
    "The monthly floor equals 1,000 GPU-hours less each reserved GPU-hour unavailable due to Provider, measured by joint logs, floored at zero. Invoice the greater of actual usage or adjusted floor at the fixed rate.",
    true,
    "The adjustment reduces the minimum itself. With 200 unavailable hours and 700 used, the invoice covers 800 hours. A usage discount alone could leave the floor intact.",
    "Keep the formula. Specify a clock and a log dispute process if measurements diverge.",
    "What if the provider also charges a separate reservation fee?"
  ],
  [
    "Secure 10 MW for IT equipment at peak cooling load.",
    "Operator guarantees continuous facility capacity of 10 MW, inclusive of all cooling and electrical overhead.",
    false,
    "At a facility-to-IT power ratio of 1.25, 10 MW supports only 8 MW of IT load. The operator could perform exactly as promised and still leave a shortfall.",
    "Specify 10 MW net at the IT distribution point under agreed peak conditions, with metering and a shortfall remedy.",
    "Does annual average PUE prove peak deliverability?"
  ],
  [
    "Allow exit if the site misses the fixed financing deadline, even for utility delays.",
    "Delivery is extended for delays beyond Developer’s reasonable control. Customer may terminate 60 days after the extended delivery date.",
    false,
    "The moving date transfers utility schedule risk to the customer. Financing could expire while the termination right remains unavailable.",
    "Create a fixed outside date unaffected by extensions and require prompt deposit return on exit.",
    "The utility energizes one of four halls. Define delivery."
  ],
  [
    "Prevent rent starting before each rack can sustain 80 kW.",
    "Rent for each rack begins only after a witnessed 24-hour test at 80 kW on that rack with all contracted racks loaded simultaneously and inlet temperatures within Schedule A limits.",
    true,
    "The condition ties payment to sustained cooling and concurrent load. A room average could hide a local hot spot.",
    "Retain the condition. Add calibration records and a retest timetable for failed racks.",
    "Who bears delay if the customer skips the witnessed test?"
  ],
  [
    "Protect against one excavation cutting both circuits.",
    "Carrier shall procure redundant circuits from two unrelated network providers.",
    false,
    "Separate carriers may lease the same conduit. Supplier diversity leaves a physical single point of failure.",
    "Require documented disjoint routes, separate building entries and approval before rerouting through a shared duct.",
    "Both routes cross the same bridge. Which exceptions would you accept?"
  ],
  [
    "Reject unapproved substitutions even if advertised compute speed improves.",
    "Seller may substitute any accelerator with equal or greater peak floating-point performance.",
    false,
    "Peak arithmetic speed says little about memory fit or software compatibility. The permission defeats the approval right.",
    "Require prior written consent after memory, driver and workload validation at seller expense.",
    "The original SKU is discontinued. Add a long-stop remedy."
  ],
  [
    "Preserve relocation rights under the lease between these parties for moves between two listed sites.",
    "Lessor consents to moves between Sites A and B on ten days’ prior notice without additional consent or fee. Lessee maintains transit insurance and updates the serial-number register on arrival.",
    true,
    "The lessor gives advance consent and makes notice sufficient. Serial tracking protects collateral identification. This promise binds only the contracting parties.",
    "Keep the permission and independently check third-party liens and site access restrictions.",
    "A lender has a separate negative covenant. What additional document is needed?"
  ],
  [
    "Ensure access to workloads during a provider insolvency.",
    "Customer may immediately terminate upon Provider filing for bankruptcy and demand all data within thirty days.",
    false,
    "Termination does not keep workloads running. In a US bankruptcy, an insolvency trigger may also face limits under 11 USC § 365(e), subject to scope and exceptions.",
    "Arrange continuous customer-controlled exports, recovery drills and direct access arrangements before distress. Check stay and executory contract issues with bankruptcy counsel.",
    "The backup encryption keys remain with the debtor. Can you restore?"
  ],
  [
    "Exclude concurrent third-party use of the physical host.",
    "Customer receives a dedicated virtual environment with logically isolated storage.",
    false,
    "Tenant isolation can coexist with shared processors. A dedicated environment does not reserve a physical machine.",
    "Reserve named hosts exclusively, prohibit co-tenancy and require inventory attestations through replacements.",
    "Does the restriction also cover the management plane?"
  ],
  [
    "Prevent deemed acceptance while material benchmark failures remain open.",
    "Silence for ten business days after receipt of the complete test report constitutes acceptance only if no material Schedule B test remains failed. Any such failure restarts the period upon delivery of a complete passing retest report.",
    true,
    "Both the report and passing condition matter. A failed benchmark blocks acceptance even if counsel misses the notice window.",
    "Keep the restart. Confirm Schedule B identifies material tests and the evidence required for a pass.",
    "The provider omits failed runs from its report. How will you audit completeness?"
  ],
  [
    "Protect jobs requiring all 128 nodes at once.",
    "Availability shall equal aggregate available node-minutes divided by contracted node-minutes, with a 99% target.",
    false,
    "A single node down all month yields 127/128 or 99.22% availability. The target passes while the full job never runs.",
    "Measure minutes with all required interconnected nodes simultaneously schedulable. Set credits and a chronic-failure exit.",
    "The scheduler can substitute a warm spare in two minutes. When does downtime end?"
  ],
  [
    "Give the buyer a direct remedy against its reseller for upstream outages.",
    "Reseller will use reasonable efforts to obtain upstream credits and remit all recoveries to Customer.",
    false,
    "Efforts and pass-through obligations can yield zero when the upstream vendor denies a claim. The buyer bears the recovery risk.",
    "Make reseller credits independently payable against buyer-facing metrics, with an offset against duplicate recoveries.",
    "The upstream contract excludes planned maintenance. Should yours?"
  ],
  [
    "Avoid double recovery when reserved capacity is resold after early exit.",
    "Remaining committed fees are reduced by net receipts from resale of the same capacity for overlapping periods. Only documented incremental resale costs are deductible. Supplier provides quarterly statements and refunds overpayments within 15 days.",
    true,
    "Matching capacity and periods identifies overlap. The deduction rule and refund deadline make later recoveries count. This does not settle enforceability of the exit charge.",
    "Keep the credit. Consider an audit right and a duty to market unused capacity.",
    "The supplier transfers capacity to an affiliate below market. How should value be measured?"
  ],
  [
    "Preserve damages for a separate confidentiality breach during an outage.",
    "Service credits are Customer’s exclusive remedy for all claims arising from or related to an availability incident.",
    false,
    "Related-to language invites an argument that a simultaneous disclosure is swept into the exclusive remedy even if it violates a separate duty.",
    "Limit exclusivity to failure of the uptime metric alone and expressly preserve confidentiality claims. Reconcile the damages cap and exclusions.",
    "Would the cost of notifying affected users be recoverable?"
  ],
  [
    "Require approval of routine orchestrator upgrades that can evict jobs.",
    "Provider shall give prior notice of all scheduled updates affecting active workloads.",
    false,
    "Notice allows the provider to proceed over objection. A scheduler drain can destroy progress even if hardware stays online.",
    "Require affirmative approval of the maintenance window, verified checkpoints and rollback criteria. Narrow emergency exceptions.",
    "An actively exploited vulnerability demands immediate patching. Define emergency authority."
  ],
  [
    "Avoid paying twice for compute lost after a provider-caused interruption.",
    "Provider credits verified GPU-hours repeated solely to return to the last completed training step before a Provider-caused interruption, at the original rate, against the next invoice or in cash at term end.",
    true,
    "The baseline is the pre-failure step. Replaying from checkpoint 800 to step 950 qualifies, while fresh training beyond 950 does not.",
    "Keep the replay measure. Agree on checkpoint logs and reconcile any overlapping downtime credit.",
    "The checkpoint is corrupt because customer code failed. How does causation change?"
  ],
  [
    "Prevent use of customer examples to improve any other model.",
    "Customer owns all inputs and outputs. Provider may use service data for product improvement.",
    false,
    "Ownership can coexist with a broad license. If service data includes examples, the improvement permission may defeat the restriction.",
    "Exclude inputs, outputs and derivatives from improvement rights and prohibit training, tuning and evaluation for other models, including by subprocessors.",
    "Does the restriction cover human preference labels?"
  ],
  [
    "Protect interactive users from slow first responses.",
    "Average generation speed shall exceed 50 tokens per second after generation begins.",
    false,
    "The clock starts after queuing and prompt processing. Fast generation can follow a long silent wait, and an average can hide outliers.",
    "Set a p95 time-to-first-token limit from gateway receipt by region and prompt band, counting timeouts as failures.",
    "Streaming begins with an empty event. What counts as the first token?"
  ],
  [
    "Exclude duplicate token charges on automatic provider retries.",
    "For each request ID, bill input once and only output tokens delivered to Customer, counted once by sequence position. Provider retries must preserve the original ID. Itemized logs accompany each invoice.",
    true,
    "Stable IDs group attempts and sequence positions prevent duplicate streamed output charges. Repeating a word at a new position still counts.",
    "Keep the rule. Specify delivery evidence and a reconciliation period.",
    "The client retries with a new ID after a timeout. Is it covered?"
  ],
  [
    "Stop an agent from committing customer funds without human approval.",
    "The agent shall seek confirmation before making material purchases.",
    false,
    "Seeking permission does not require receiving it. Materiality also leaves small recurring charges outside the control.",
    "Block payment calls until an authorized human approves the specific payee, amount and transaction. Expire approvals and log execution.",
    "Can the agent split one order across several transactions?"
  ],
  [
    "Obtain early warning of suspected unauthorized access within 24 hours of awareness.",
    "Provider shall notify Customer within 24 hours after confirming a reportable personal data breach.",
    false,
    "Confirmation and reportability delay the clock. Access to confidential model weights alone might never trigger it.",
    "Start at awareness of reasonably suspected unauthorized access to covered systems or data. Require initial facts and rolling updates independent of statutory reporting.",
    "A subprocessor sees the alert first. Whose awareness counts?"
  ],
  [
    "Leave at least five business days to pass a customer claim upstream. Both clocks start at the same event and use the same calendar.",
    "Customer must notify Reseller within ten business days. Supplier accepts corresponding notices from Reseller through business day fifteen, including provisional notices pending quantification.",
    true,
    "A day-ten claim leaves days eleven through fifteen for onward notice. Provisional filing preserves the window while losses are calculated.",
    "Keep the timing and confirm both agreements bind the relevant parties and use identical receipt rules.",
    "Supplier starts its clock at occurrence while Customer starts at discovery. Does the buffer survive?"
  ],
  [
    "Keep migration feasible after the compute term ends.",
    "Provider will make 10 decimal PB available for download for 30 days at up to 10 Gbps, then delete all copies.",
    false,
    "Even uninterrupted transfer at the ceiling takes 80 million gigabits divided by 10, or about 93 days. The maximum rate offers no minimum throughput.",
    "Require tested sustained capacity, sufficient time plus retry margin, continued key access and deletion only after verified transfer subject to applicable retention limits.",
    "Effective utilization falls to 70%. Recalculate the minimum window and allocate extension fees."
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
  return M.find(m=>!complete(m.n)) || M[23];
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
  if (!d) return message('I couldn’t match that to a course passage. Try a term like GPU, PUE or indemnity.');
  topic=d.m.n;
  message(d.title+' — '+d.body+'\n\nConsider the client’s objective: '+reviews[topic-1][0]+' What evidence would you request?',d);
}
$('ask').onclick=()=>{
  topic=page==='week'?week:nextModule().n;
  $('log').replaceChildren();
  message('Week '+topic+' · '+M[topic-1].title+'\nAsk about a course term or choose a prompt. I’ll use your latest work for this week.');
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
