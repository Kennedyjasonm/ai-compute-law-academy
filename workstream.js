// Later files snapshot the preceding approval, so replay never rewrites a signed file.
const fileFor=n=>state['file'+n]||{};
const sealed=n=>fileFor(n).turns?.length===4;
const outcomes=['Expanded rider','Limited scope','Deferred'];
function inherited(n){
  if(n===3){
    const r=dealClock.current();
    if(r.length===7){
      const kind=r[6]?2:r[5]===2?1:0;
      return {kind,source:'Week 2 · '+(r[6]?'No bridge':dealClock.titles[r[5]])+' · '+dealClock.amount(dealClock.exposure(r))+' modeled prior exposure. '+['The bridge is time-limited.','Evaluation covers only 146 hours.','No capacity carries forward.'][kind]};
    }
  }else if(sealed(n-1)){
    const last=fileFor(n-1),kind=last.turns[3];
    return {kind,source:wk(n-1)+' · '+matters[n-1].title+' · '+outcomes[kind]+'. '+(kind===0?matters[n-1].strong:kind===1?matters[n-1].loss:'That workstream remains unsigned.')};
  }
  return {kind:1,source:'Standalone exercise · No completed preceding file. Assume limited authority for planning.'};
}
function workstream(d,m,{read,write,field,disclosure,link,dollars},worked){
  const {n}=d;
  const [reviewer,decision,left,right,rationale]=interventions[n];
  const correct=preferredTurn[n-3];
  const money=x=>dollars(x*1000);
  const turns=()=>read().turns||[];
  const prior=()=>read().prior||inherited(n);
  const fee=()=>[0,25,60][prior().kind];
  const letter=(sender,title,body)=>`<section class="pm-letter"><div class="eyebrow">${sender}</div><h2>${title}</h2><p>${body}</p></section>`;
  const carry=()=>`<div class="consequence"><strong>${turns().length?'Locked starting file':'Starting file'}</strong>${esc(prior().source)}
    <p>${['The previous approval includes expedited review at no surcharge.','Limited scope needs a $25,000 supplemental review for expansion.','Deferral requires a new $60,000 expedited mandate for expansion.'][prior().kind]} Prior restrictions remain in force. This workstream cannot waive them.</p></div>`;
  const fund=()=>`<p>Board policy · A separate $120,000 diligence budget expires Tuesday at 17:00 ET. The technical file costs $40,000 plus any supplemental review. A signed rider costs $35,000 in diligence. A quote hold costs $10,000. These are nonrefundable process costs outside the capacity price.</p>`;
  function brief(){
    return letter('Monday 08:00 · '+d.owner,d.title,d.request)+carry()+fund()+
      '<p>Applied Compute is reviewing separate schedules for a permanent expansion with CoreWeave and its suppliers. Each week has its own signing window. Earlier limitations survive until separately cured. If you enter out of order, the first instruction freezes the starting assumptions.</p>'+
      disclosure('Commercials · Request for advice','<p>'+responses[n][0]+'</p><p>'+m.negotiate+'</p>')+
      field('request','What should '+d.owner+' produce before you rely on that position? Assign an owner and deadline.',5)+
      field('mandate','State your opening recommendation, what could reverse it and the limits of your authority.',5)+
      link('lecture','Study the issues →','primary');
  }
  const output=x=>`<h3>${fmt(d.compute(x))} ${d.unit}</h3><p>${d.equation} &nbsp; · &nbsp; x = ${x}</p><p>Change from baseline · ${fmt(d.compute(x)-d.compute(d.base))} ${d.unit}</p>`;
  function lab(){
    const x=read().trial??d.base;
    return literalLab(x)+field('labnote','Derive the baseline and change one assumption. Explain the unit, the constraint and a validation test.',5)+
      disclosure('Calculation and engineering limits','<p>'+worked.split('\n\n').join('</p><p>')+'</p>')+
      '<h2>Working vocabulary</h2>'+m.terms.map(([term,def],i)=>`<div class="pm-turn"><label>${esc(def)}
      <select data-term="${i}"><option value="">Choose a term</option>${m.terms.map(t=>t[0]).sort().map(t=>`<option ${read()['term'+i]===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
      <p role="status">${read()['term'+i]?(read()['term'+i]===term?'Correct. ':'Try again. ')+esc(def):''}</p></div>`).join('');
  }
  function literalLab(x){
    return `<h2>${d.axis}</h2><p>${d.method}</p><label class="pm-range">${d.axis} · <b>${x}</b><input type="range" data-trial min="1" max="${d.max}" value="${x}"></label>
    <div id="trial-output" class="pm-result" aria-live="polite">${output(x)}</div><p>Test a baseline of ${d.base} and the boundary at ${d.max}. This independent model does not change your deal.</p>`;
  }
  $('app').addEventListener('input',e=>{
    if(week!==n||!e.target.matches('[data-trial]'))return;
    const x=e.target.valueAsNumber;
    write('trial',x);
    e.target.previousElementSibling.textContent=x;
    $('trial-output').innerHTML=output(x);
  });
  function order(){
    return '<p>Negotiating draft · Read all provisions together before consulting the annotations.</p>'+contract(true)+field('redline',m.draft,8)+field('counter',m.negotiate,6)+field('conflicts','Which term overrides a protection elsewhere? Propose an order of precedence and a specific exception.',4);
  }
  const contract=(notes=false)=>seminars[n].data.order.map(([a,b,c],i)=>`<h3>${i+1}. ${a}</h3><p>${b}</p>${notes?disclosure('Instructor annotation','<p>'+c+'</p>'):''}`).join('');
  const cost=([a,b],surcharge=fee())=>(a===0?40+surcharge:a===1?10:0)+(b===0?35:0);
  const times=['Monday 09:00','Monday 13:00','Tuesday 09:00','Tuesday 16:00','Tuesday 17:00'];
  const choices=(surcharge=fee())=>[
    [['Reserve evidence review · '+money(40+surcharge),'Commission '+d.proof+'. The discount window closes.'],['Lock the limited quote · $10,000','Save 8% on the limited scope only. The technical review slot will expire.']],
    [['File the rider · $35,000','Secure written conditions and lender review before 14:00. This route is needed for expansion.'],['Keep the standard form','Preserve the remaining diligence budget. Only the limited addendum can survive.']],
    [[left,'Submit to '+reviewer+' for final clearance.'],[right,'Submit to '+reviewer+' for final clearance.']],
    [[outcomes[0],d.strong],[outcomes[1],'Authorize only this fallback · '+d.limit+'.'],[outcomes[2],'No new authorization. Lose this slot. Any later expedited review requires a fresh mandate.']]
  ];
  function blocked(r,i){
    if(r.length===1&&i===0&&cost([...r,i])>120)return 'The prior deferral raised review cost to $100,000. Only $20,000 remains for a $35,000 filing.';
    if(r.length===3&&i===0)return [r[2]!==correct?'The reviewing team rejected your instruction. The correction window has closed.':'',r[0]?'You held the discount instead of securing '+d.proof+'.':'',r[1]?'You released the 14:00 filing window. The standard form cannot authorize expansion.':''].filter(Boolean).join(' ');
    return '';
  }
  function mail(r,surcharge=fee()){
    if(!r.length)return letter(d.owner,'One review slot remains',d.request+' We can obtain '+d.proof+' or hold the limited quote before 10:00.');
    if(r.length===1)return letter('Commercials · AE copied','Deal desk needs instructions',responses[n][0]+' '+(r[0]?'Your quote is locked. The evidence team has been reassigned.':'The evidence team is working. The 8% discount expired.')+' Treasury confirms the AE cannot waive our approval conditions.');
    if(r.length===2)return letter(d.owner+' · Legal and finance copied','New facts before signature',d.news+' '+(r[1]?'The exception queue closed.':'Deal desk cleared the conditional rider subject to the technical file.')+' '+(r[0]?'We have no verified evidence.':'The file arrived. Preserve the conditions on any future release.'));
    if(r.length===3)return letter(reviewer,r[2]===correct?'Technical and legal response cleared':'Clearance denied',rationale+' '+(r[2]===correct?'The other approval conditions still apply.':'Only an independently cleared fallback or deferral remains.'))+'<div class="consequence"><strong>Why this happened</strong>'+esc(choices()[2][r[2]][0])+'. '+(blocked(r,0)||'You secured the evidence, rider and approval needed for the expanded scope.')+'</div>';
    return letter('Closing counsel',outcomes[r[3]]+' · '+d.title,[d.strong+' '+d.caveat,'We may only '+d.limit+'. '+d.loss,'No new instrument. '+d.loss][r[3]]+' Diligence spent · '+money(cost(r,surcharge))+'. '+(r[0]&&r[3]===1?'The 8% discount applies.':'No discount applies.'));
  }
  function history(r,notes,surcharge=fee()){
    return r.map((v,j)=>mail(r.slice(0,j),surcharge)+`<b>${times[j]} · ${esc(choices(surcharge)[j][v][0])}</b><p>${esc(notes[j])}</p>`).join('');
  }
  const notes=()=>[0,1,2,3].map(i=>read()['send'+i]||'');
  function bargain(){
    const r=turns(),j=r.length;
    return `<div class="case-clock"><b>${times[j]}</b><span>Sign by Tuesday 17:00 ET</span></div>
      <p>Simulated mail · Reading takes no deal time. Confirming a choice locks it for this run. Your written advice is private and self-assessed.</p>${carry()}${fund()}
      <strong>Remaining · ${money(120-cost(r))}</strong>
      ${j?disclosure('Sent instructions · '+j,history(r,notes())):''}${mail(r)}
      ${j===4?link('incident','Read the debrief →','primary')+' <button data-again>Archive and replay</button>':
        field('send'+j,['Reply to '+d.owner+'. Specify the records and what remains unverified.','Advise deal desk on authority, the concession and the required signatories.',decision+' Explain your reasoning to '+reviewer+'.','Issue a reasoned signing or stop instruction. Address the new facts and any lost option.'][j],5)+
        choices()[j].map(([a,b],i)=>`<section class="instruction"><h3>${a}</h3><p>${blocked(r,i)||b}</p><button data-action="${i}" data-step="${j}" ${blocked(r,i)?'disabled':''}>${blocked(r,i)?'Closed':'Send instruction →'}</button></section>`).join('')}
      ${(read().archive||[]).map((a,i)=>disclosure('Archived run '+(i+1),'<p>'+esc(a.source)+'</p>'+history(a.turns,a.notes,a.fee)+mail(a.turns,a.fee))).join('')}`;
  }
  $('app').addEventListener('click',e=>{
    if(week!==n||tab!=='bargain')return;
    const b=e.target.closest('[data-action],[data-again]');
    if(!b||b.disabled)return;
    const r=turns(),s=read(),i=+b.dataset.action;
    if(b.hasAttribute('data-again')){
      if(!sealed(n)||!confirm('Archive these instructions? Later locked files keep their original starting facts. Study notes and scores stay.'))return;
      s.archive=[...(s.archive||[]),{fee:fee(),source:prior().source,turns:r,notes:notes()}];
      for(const key of ['prior','send0','send1','send2','send3','done-incident','done-bargain','done-memo'])delete s[key];
      write('turns',[]);
    }else{
      if(r.length!==+b.dataset.step||!choices()[r.length]?.[i]||blocked(r,i))return;
      if(!confirm(choices()[r.length][i][0]+'? Lock choice and advance to '+times[r.length+1]+'?'))return;
      if(!r.length)write('prior',inherited(n));
      write('turns',[...r,i]);
    }
    render();document.querySelector('.case-clock').scrollIntoView();
  });
  function incident(){
    const r=turns();
    if(!sealed(n))return '<p>Finish the inbox to receive the closing record.</p>'+link('bargain','Return to inbox →');
    return mail(r)+carry()+field('trade','The CFO asks why the broader or cheaper option was lost. Identify the earliest decision that mattered and the next cure.',6)+
    disclosure('Instructor debrief · Reconstruct the decision',`<p>${r[0]?'Locking price removed the evidence route. A later filing cannot replace verification.':'You gave up the discount to obtain proof. '+d.caveat} ${r[1]?'The rider window closed without written approval.':'Filing reserved commercial clearance only.'}</p>
    <p>${responses[n][1]} ${responses[n][2]}</p><p>${r[3]===0?'You obtained a conditional right. Verify satisfaction before relying on it.':r[3]===1?d.loss:'You preserved the option to renegotiate but signed no new rights.'} ${n===24?'A framework is distinct from clearance to launch.':'The next expedited review surcharge is '+money([0,25,60][r[3]])+'.'}</p>`)+
    (n<24?'<p>Next file · '+matters[n+1].request+'</p>':'<p>Reconcile the closing index in the board resolution.</p>');
  }
  const decisionLabels=surcharge=>choices(surcharge).map(list=>list.map(row=>row[0]));
  return {brief,order,lab,bargain,incident,decisionLabels,memo:()=>finalMemo(d,m,{field,disclosure,link,read},sealed(n)?mail(turns()):'',contract())};
}


function finalMemo(d,m,{field,disclosure,link,read},report,contract){
  const {n}=d,s=read();
  const cap=n===24, major=n%6===0?readings.exams[n/6-1]:null;
  const rubric=['Decision and delegated authority','Legal basis and limits','Calculation and operational evidence','Draft language and fallback','Consequences and surviving obligations'];
  const index=cap?'<h2>Live closing index</h2><p>Review each file. A missing file remains open. An earlier replay may differ from a later frozen file. Reconcile discrepancies before recommending a draw.</p>'+
    [meridian,seminars[2]].map((sem,i)=>linkTo(i+1,['bargain','incident'][i],i===0?['Provider form','Objective gate','Paid pilot'][sem.read().deal]||'Open':dealClock.current().length===7?(dealClock.current()[6]?'Declined':dealClock.titles[dealClock.current()[5]]):'Open')).join('')+
    Object.values(matters).slice(0,-1).map(a=>disclosure(wk(a.n)+' · '+a.title+' · '+(sealed(a.n)?outcomes[fileFor(a.n).turns[3]]:'Open'),'<p>'+esc(fileFor(a.n).prior?.source)+'</p><p>'+esc(fileFor(a.n).send3||'No written instruction')+'</p>'+linkTo(a.n,'incident','Inspect file'))).join('')+
    field('closing','List approvals still missing by tranche. Name the obligor, permitted waiver, blocking effect and deadline.',10):'';
  return (report||link('bargain','Complete the inbox to attach a record →'))+index+
    disclosure('Review proposed rider',contract)+disclosure('Your working notes',['request','mandate','classification','labnote','counter','redline','trade','send2','send3'].map(k=>s[k]?'<p>'+esc(s[k])+'</p>':'').join('')||'No notes yet.')+
    '<p>Write 600–900 words. Distinguish the advice justified on Monday from Tuesday’s outcome. Cite authority, compute the exposure and supply operative language. '+(cap?'State the maximum delegated commitment, any refused waivers and who may announce launch.':'Address the next dependency before authorizing release.')+'</p>'+
    field('memo',cap?'Proposed investment committee resolution':'Recommendation to the CFO',15)+'<small id="pm-count">'+(s.memo?.match(/\S+/g)?.length||0)+' words</small>'+
    disclosure('Model analysis · Compare after writing',seminars[n].data.memo.map(([a,b])=>'<h3>'+a+'</h3><p>'+b+'</p>').join(''))+
    '<h2>Self-assessment</h2><p>One point for identifying each issue and one more for supporting it with evidence. Target 8/10.</p>'+
    rubric.map((a,i)=>`<label class="pm-rubric">${a}<select data-mark="mark${i}">${[0,1,2].map(v=>`<option ${s['mark'+i]===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')+
    '<p id="pm-total" role="status">'+rubric.reduce((sum,a,i)=>sum+(+s['mark'+i]||0),0)+' / 10</p>'+
    field('reflection','Which sentence changed after your review and why?')+
    (major?disclosure(major.title+' · Additional cumulative exercise','<p>Independent facts · '+esc(major.time)+'</p><p>'+esc(major.facts)+'</p>'+major.tasks.map((t,j)=>field('integrated'+j,t,5)).join('')+disclosure('Faculty outline','<p>'+esc(major.key)+'</p>')):'');
}
function linkTo(n,k,title){return `<button data-week="${n}" data-open-tab="${k}">${wk(n)} · ${esc(title)} →</button>`;}
