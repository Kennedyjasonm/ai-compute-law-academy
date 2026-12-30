// Each seminar stores its own work and assessment record in the existing progress backup.
function createSeminar(data, number, storage) {
  const label='Week '+String(number).padStart(2,'0');
  const followUp=number>1;
  const units = [
    ['brief','Client kickoff',45,brief],
    ['lecture','Law & engineering',105,lecture],
    ['lab','Inside the cluster',80,lab],
    ['order','Order form 01',70,order],
    ['drafts','AI drafting review',60,drafts],
    ['bargain','Negotiation',65,bargain],
    ['incident','Delivery dispute',55,incident],
    ['exam','Examination',60,exam],
    ['memo','Board memorandum',90,memo]
  ];
  if(followUp) {
    units.forEach((u,i)=>u[1]=data.titles[i]);
    const screens = data.screens({read:()=>read(),field:(...args)=>field(...args),disclosure:(...args)=>disclosure(...args),link:(...args)=>link(...args),dollars:v=>dollars(v),write,render});
    for(const unit of units) if(screens[unit[0]])unit[3]=screens[unit[0]];
  }
  const read = () => state[storage] || {};
  const num = i => String(i+1).padStart(2,'0');
  const dollars = v => v.toLocaleString('en-US',{style:'currency',currency:'USD'});
  const link = (key,label,style='') => `<button class="${style}" data-week="${number}" data-open-tab="${key}">${esc(label)}</button>`;
  const field = (name,label,rows=3) => `<label class="pm-field">${esc(label)}<textarea rows="${rows}" data-pm-field="${name}" placeholder="Use fictional facts only.">${esc(read()[name])}</textarea></label>`;
  const disclosure = (summary,html) => `<details><summary>${esc(summary)}</summary>${html}</details>`;
  const paragraphs = text => text.split('\n\n').map(p=>`<p>${esc(p).replaceAll('\n','<br>')}</p>`).join('');
  const disclaimer = 'Fictional simulation · Applied Compute and CoreWeave are named for teaching only. All dealings, terms and statements are invented.';
  const completeUnits = () => units.filter(([key])=>read()['done-'+key]).length;
  function write(name,value) {
    state[storage] ??= {};
    state[storage][name]=value;
    save();
    if ($('pm-save')) $('pm-save').textContent=saveLabel();
  }
  function saveLabel(){
    return storageOK?'Work saves in this browser. Use only fictional facts.':'Storage unavailable. Export progress in Gradebook before leaving.';
  }
  function score(answers) {
    return data.exam.filter((q,i)=>answers[i]===q[3]).length;
  }
  function record() {
    const s=read();
    return `<section class="assignment"><div><div class="eyebrow">${label} · ${data.name||'Project Meridian'}</div>
      <h2>${completeUnits()} of 9 sessions complete</h2>
      <p>Graduate exam · ${s.submitted?score(s.submitted)+' / 20':'Ungraded'}</p></div>
      ${link('project','Open matter →')}</section>`;
  }
  // Simple line icons match the session order above.
  const icons=[
    'M4 4h16v12H9l-5 4z M8 9h8 M8 12h5',
    'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
    'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    'M5 2h9l5 5v15H5z M14 2v6h5M9 12h6m-6 4h6',
    'M10 3Q10 11 2 12q8 1 8 9 1-8 8-9-7-1-8-9 M19 2v6m-3-3h6',
    'M3 8h18l-5-5m5 13H3l5 5',
    'M12 3v18m-5 0h10M4 7h16M6 7l-4 8q4 4 8 0zm12 0-4 8q4 4 8 0z',
    'M8 4H4v18h16V4h-4M8 2h8v4H8z M8 13l3 3 5-6',
    'M3 21l2-6L17 3q2-2 4 0t0 4L9 19zM15 5l4 4M5 15l4 4M13 21h8'
  ];
  function icon(i){
    return `<span class="pm-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg></span>`;
  }
  function sessionLinks(){
    return units.map(([key,title],i)=>`<button data-week="${number}" data-open-tab="${key}" ${page==='week'&&tab===key?'aria-current="page"':''}><span>${num(i)}</span>${title}</button>`).join('');
  }
  function sessionMap(key) {
    const s=read();
    const nav=`<nav class="pm-map" aria-label="Project Meridian sessions">${units.map(([k,title,time],j)=>`<button data-week="${number}" data-open-tab="${k}" ${k===key?'aria-current="step"':''}>
      ${icon(j)}<span>${title}<small><b>${s['done-'+k]?'✓':num(j)}</b> &nbsp; · &nbsp; ${time} min</small></span></button>`).join('')}</nav>`;
    return nav;
  }
  function view(key) {
    const i=units.findIndex(u=>u[0]===key);
    const s=read();
    const resume=units.find(([k])=>!s['done-'+k])||units[8];
    const landing=i<0;
    const header=`<div class="pm-strip"><span class="eyebrow">${label} &nbsp; / &nbsp; Graduate seminar</span>
      ${followUp&&key!=='bargain'?link('bargain','Deal inbox →'):''}${link('project','← Matter file')}</div>`;
    const nav=sessionMap(key);
    const info=`<p class="pm-note">${disclaimer}</p>`;
    if(landing) return `<div id="pm">
      <section class="pm-cover">
        <div class="eyebrow">${label} &nbsp; · &nbsp; Graduate seminar</div>
        <h1>${data.heading||'Project <em>Meridian</em>'}</h1>
        <p>${data.question||'Can your client be charged for 4,096 GPUs before they can run a single training job together?'}</p>
        ${link(resume[0],(completeUnits()?'Resume':'Start')+' · '+resume[1]+' →','primary')}
        <img src="${data.art||'orbit.svg'}" alt="">
      </section>
      <div class="course-line"><h2>Seminar sessions</h2><span>${completeUnits()} of 9 complete &nbsp; · &nbsp; 10½ hours</span></div>
      <nav class="tabs" aria-label="${label}"><button class="active" aria-current="page" data-week="${number}">Project Meridian</button>${followUp?link('lecture','Study guide')+link('bargain','Deal inbox'):link('lesson','Core materials')}</nav>
      <p>${data.intro||'Represent Applied Compute in a proposed CoreWeave reservation. Interview the team, test the engineering and negotiate both sides before advising the board.'}</p>
      ${info}
      ${nav}
      <p><small>Log each session below its exercise. Project progress and the 20-question exam appear under Progress.</small></p>
      <p id="pm-save">${saveLabel()}</p></div>`;
    const [,title,time,body]=units[i];
    const pending=number===2?dealClock.current().length!==7:number>2&&!data.closed();
    return `<div id="pm">${header}
      <div class="pm-heading"><div class="eyebrow">Project Meridian &nbsp; / &nbsp; ${num(i)} of 09 &nbsp; / &nbsp; ${time} min</div><h1>${icon(i)}${title}</h1></div>
      ${info}${disclosure('Session index · '+completeUnits()+' of 9 complete',nav)}
      <div id="pm-save">${saveLabel()}</div>
      <article>${body()}</article>
      ${number===1 && ['incident','memo'].includes(key) && state.meridian?.deal!=null?'<button data-week="2">Carry this package into Week 2 →</button>':''}
      <div class="pm-bottom">
      ${pending&&['bargain','incident','memo'].includes(key)?'Complete the inbox before marking this session.':key==='exam'?'Exam completion is recorded on submission.':`<label><input type="checkbox" data-pm-done="${key}" ${s['done-'+key]?'checked':''}> I completed this session</label>`}
      ${i<8?link(units[i+1][0],'Next · '+units[i+1][1]+' →','primary'):number<24?linkTo(number+1,'project','Next seminar'):'<button data-nav="grades">Review progress →</button>'}</div></div>`;
  }

  function brief() {
    const asked=data.interviews.filter((_,i)=>read()['ask'+i]).length;
    return `<section class="pm-letter">
      <div class="eyebrow">Monday &nbsp; 08:14 &nbsp; / &nbsp; General counsel to deal team</div>
      <h2>Can we sign before Friday?</h2>
      <p>We have a slot for 512 eight-GPU servers for three years. Finance sees a $420 million decision. Engineering keeps asking whether the machines will run as one. Procurement thinks we can solve that after we sign.</p>
      <p>Please tell me what we’re buying, when our payment obligation starts and the one protection you would refuse to trade. I need a recommendation for the investment committee, including a fallback if we lose this slot.</p>
      ${link('order','Attachment · Proposed order 01 →')}</section>
      <h2>Run the kickoff meeting</h2>
      <p>Budget 10 minutes for your opening questions, 20 for interviews and 15 for a diligence list. Pick your first three questions before opening the rest. Each answer changes the drafting instructions.</p>
      <div id="interviews">${data.interviews.map(([who,q,a,note],i)=>`<section class="pm-turn"><div class="eyebrow">${who}</div>
      <button data-interview="${i}" aria-expanded="${!!read()['ask'+i]}">${q}</button>
      <div ${read()['ask'+i]?'':'hidden'}><p>${a}</p>${disclosure('Counsel’s follow-up',paragraphs(note))}</div></section>`).join('')}</div>
      <p id="asked" role="status">${asked} of 6 interviews opened</p>
      ${field('request','Diligence tracker · For each open issue, name the owner, document, deadline and impact on signing.',6)}
      ${field('mandate','In three sentences, state your mandate, your walk-away condition and one point you can concede.') }`;
  }
  function lecture() {
    return `${guideLink(number)}
      ${number>2?'<div class="pm-result"><strong>Reading plan</strong><p>Begin with the two lectures. Apply the governing text in the source workshop, then test your answer against a different set of facts in the transfer problem. Lessons after 09 are additional clinics.</p><a target="_blank" rel="noopener noreferrer" href="'+esc(data.sources[0][1])+'">'+esc(data.sources[0][0])+' →</a></div>':''}
      <p>Allow 105 minutes for the core reading, research and first draft. Schedule extra time for the independent clinics. Try each problem before opening the worked answer. Then revise one sentence of your analysis and name the fact that changed it.</p>
      ${data.chapters.map(([title,text],i)=>disclosure(num(i)+' · '+title,`<div class="pm-prose">${paragraphs(text)}${field('study'+i,'Your analysis',5)}
        ${disclosure('Compare with a worked answer','<div class="pm-key">'+paragraphs(data.lessonKeys[i])+'</div>')}</div>`)).join('')}
      <h2>Research record</h2>
      <p>Use the enacted version in force on the assumed transaction date. Verify current treatment and subsequent history in your legal research service. Search links lead to case results. These sources do not document the fictional deal.</p>
      ${data.sources.map(([title,url,task])=>`<p><a href="${url}" rel="noopener noreferrer" target="_blank">${title} →</a><br>${task}</p>`).join('')}
      ${field('classification',data.research||'Cite two primary authorities with pinpoints. Argue the alternative characterization and identify one fact that could change your conclusion.',7)}`;
  }

  const layers=[
    ['GPU & HBM','One accelerator has local working memory. A larger model can fail to fit even when theoretical arithmetic throughput improves. Require a memory profile and device inventory.'],
    ['Host','Eight accelerators share local interconnects. A local collective tests those paths. Require host-level results and a map of devices to workers.'],
    ['Fabric','Hosts cross switches to exchange gradients. Healthy hosts can share an overloaded uplink. Request a full-group trace and switch counters under load.'],
    ['Scheduler','The scheduler must place 512 hosts concurrently. Ask for a job allocation log and a right to repeat the launch.']
  ];
  function diagram(){
    return `<svg viewBox="0 0 620 300" role="img" aria-label="Two example eight-GPU servers connected by a shared switch under a scheduler">
      <g class="part3"><rect x="223" y="8" width="174" height="40" rx="3"/><text x="310" y="34">Scheduler</text></g>
      <g class="part2"><path d="M310 48V74 M150 152V94H235 M470 152V94H385"/><rect x="235" y="74" width="150" height="40" rx="3"/><text x="310" y="100">Fabric switch</text></g>
      ${[0,320].map((x,i)=>`<g transform="translate(${x},0)">
        <g class="part1"><rect x="12" y="152" width="276" height="139" rx="5"/><text x="150" y="177">Host ${i+1} · 8 GPUs</text></g>
        <g class="part0">${Array.from({length:8},(_,j)=>`<g transform="translate(${25+64*(j%4)},${190+45*Math.floor(j/4)})"><rect width="58" height="38" rx="3"/><text x="29" y="25">${j+1}</text></g>`).join('')}</g>
      </g>`).join('')}</svg>`;
  }
  function calculation() {
    const lost=Number(read().lost??1);
    const trials=[102,104,107,109,Number(read().trial??132)].sort((a,b)=>a-b);
    const available=(512-lost)/512;
    return `<div class="pm-values"><div>Aggregate availability<b>${(available*100).toFixed(3)}%</b>${available>=.995?'Meets':'Misses'} 99.5%</div>
      <div>Full job window<b>${lost?'0':'100'}%</b>${lost?'Blocked':'All hosts available'}</div>
      <div>Missing host adjustment<b>${dollars(lost*8*730*3.9)}</b>Illustrative only</div></div>
      <p>With ${lost} hosts down for the month, ${512-lost} ÷ 512 remain. The full order costs ${dollars(4096*730*3.9)}. Subtracting only the missing GPU-hours would leave ${dollars((512-lost)*8*730*3.9)} payable. Order 01 contains no such automatic adjustment.</p>
      <h3>Independent acceptance test · all hosts restored</h3>
      <p>Five full-group batch times in ms, sorted · ${trials.join(' / ')}. Baseline 100 ms.</p>
      <p><b>${trials[2]<=110&&trials[4]<=125?'Pass':'Reject'}</b> · Median ${trials[2]} ms (limit 110) · Maximum ${trials[4]} ms (limit 125). Both conditions must hold.</p>`;
  }
  function lab(){
    const s=read();
    return `<h2>Trace a training step</h2>
      <p>20 min · Select each layer in this simplified cutaway of two of the 512 hosts. Sketch where you would collect evidence of delay.</p>
      <div class="pm-diagram" data-layer="0">${diagram()}</div>
      <div class="pm-picks">${layers.map(([title],i)=>`<button data-layer-index="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>
      <p id="layer-result" aria-live="polite">${layers[0][1]}</p>
      <h2>Measure two failure modes</h2>
      <p>30 min · Find the smallest outage that breaks the job but passes the SLA. Then find the first outage that also fails the SLA. Assume constant outages, 730 hours, no spares and an indivisible 512-host job.</p>
      ${[['lost','Unavailable hosts',0,8,1],['trial','Fifth trial after restoration (ms)',90,150,132]].map(([key,label,min,max,v])=>`<label class="pm-range">${label} · <b>${esc(s[key]??v)}</b><input type="range" min="${min}" max="${max}" value="${esc(s[key]??v)}" data-range="${key}"></label>`).join('')}
      <div class="pm-result" id="calculation" aria-live="polite">${calculation()}</div>
      ${field('labnote','List the boundary cases and propose one billing rule that would change the result.')}
      ${disclosure('Check your reasoning','<p>One lost host blocks launch. Two lost hosts still yield 99.609%. Three leave 99.414% and miss the target. A full-group fee suspension with a limited spare substitution window assigns the risk differently.</p>')}
      <h2>Vocabulary lab</h2><p>30 min · Select the concept that best explains each observation. For each missed term, write a question you would ask the CTO.</p>
      ${data.terms.map(([term,q,why],i)=>`<div class="pm-turn"><label>${q}
      <select data-term="${i}"><option value="">Choose a term</option>${data.terms.map(t=>t[0]).sort().map(t=>`<option ${s['term'+i]===t?'selected':''}>${t}</option>`).join('')}</select></label>
      <p role="status">${termResult(i)}</p></div>`).join('')}
      ${field('terms','Questions for the CTO')}`;
  }
  function termResult(i){
    const choice=read()['term'+i];
    return !choice?'':choice===data.terms[i][0]?'Correct. '+data.terms[i][2]:'Try again. '+data.terms[i][2];
  }
  function clauses(annotate) {
    return `<div class="pm-letter"><div class="eyebrow">Draft · Subject to negotiation · Fictional terms</div>
      <h2>${data.orderTitle||'Capacity reservation order 01'}</h2><p>Applied Compute (Customer) &nbsp; / &nbsp; CoreWeave (Provider)</p>
      ${data.order.map(([title,body,comment],i)=>`<h3>${i+1}. ${title}</h3><p>${body}</p>
        ${annotate?disclosure('Counsel’s annotation',paragraphs(comment)):''}`).join('')}</div>`;
  }
  function order(){
    return `<p>Spend 15 minutes reading cleanly, 35 drafting changes and 20 comparing annotations. This is a proposed order excerpt. No separate master terms are supplied. Flag missing dependencies explicitly.</p>
      ${clauses(true)}
      ${field('redline','Redraft §§ 3 and 4 together. Define a test, evidence, deadline, objection route, cure, retest, payment trigger and exit.',9)}
      ${field('conflicts','Cross-check §§ 1, 2, 5 and 6. Identify three clauses that could undo your amendment.',5)}
      ${disclosure('Check the CFO’s estimate',paragraphs('4,096 × $3.90 × 730 × 36 = $419,807,232. The actual number changes with calendar hours and adjustments. At 80% utilization the effective rate per used GPU-hour is $4.875 before extras.'))}`;
  }
  function drafts(){
    return `<p>Spend 15 minutes on each independent AI suggestion. Evaluate only the stated objective. Enter your analysis before comparing answers. Written work is self-assessed.</p>
      ${data.challenges.map(([goal,text,good,reason,twist],i)=>{
        const s=read(), choice=s['choice'+i];
        return `<section class="pm-turn"><div class="eyebrow">Draft ${num(i)} · Client objective</div><h2>${goal}</h2>
        <blockquote>“${text}”</blockquote>
        ${choice?`<p><strong>You chose ${esc(choice)} · ${(choice==='Adequate')===good?'Agreed':'Reconsider'}</strong></p>
          ${disclosure('Your rationale',paragraphs(String(s['why'+i]||'')))}
          <div class="pm-result"><h3>${good?'Adequate for this objective':'Inadequate'}</h3>${paragraphs(reason)}</div>
          ${field('fix'+i,twist+' Revise or defend the language.')}
          <button data-redo="${i}">Reopen verdict</button>`:
          `${field('why'+i,'Quote the controlling words and test them against an adverse fact.')}
          <div class="pm-picks"><button data-verdict="${i}">Adequate</button><button data-verdict="${i}">Inadequate</button></div>
          <small role="alert"></small>`}</section>`;
      }).join('')}`;
  }

  const routes=[
    ['Demand buyer sign-off with no deemed acceptance','We cannot carry debt service against an open-ended customer veto. Offer a fixed review period and a neutral expert for disputed measurements.'],
    ['Offer a conditional five-day objection period','We can work with a fixed clock. We need objective triggers, access to replicate failures and relief for demonstrable customer delay.'],
    ['Accept billing on login in return for priority delivery','We will prioritize provisioning on that basis. Priority covers access only. We will not guarantee the training start date.']
  ];
  const versions=[
    ['Keep the provider form','Full fees start at readiness. Any use accepts. Aggregate SLA only. No fixed long-stop.'],
    ['Trade a firm term for objective acceptance','Term and fees start on acceptance. Acceptance requires written approval or five business days without specific objection following both working access and a complete passing report. Validation use is excluded. Five correct consecutive full-scale trials must have median ≤110 ms and maximum ≤125 ms. Cure and full retest within 48 hours. Buyer may exit for non-delivery on day ten. After acceptance, fees suspend for proven provider-caused loss of the full group exceeding two hours, retroactive to loss.'],
    ['Carve out a paid pilot','Customer elects immediate paid use of 64 hosts for evaluation at the order rate, without accepting any other capacity. The remaining 448 hosts and term await written acceptance after all 512 pass the five-trial median ≤110 ms and maximum ≤125 ms gates. Retest in 48 hours. Day-ten exit covers both groups prospectively. Aggregate SLA survives acceptance.']
  ];
  function buttons(key,options) {
    return `<div class="pm-picks">${options.map(([label],i)=>`<button data-pick="${key}" data-option="${i}" aria-pressed="${read()[key]===i}">${label}</button>`).join('')}</div>`;
  }
  function bargain(){
    const s=read();
    return `<p>15 min opening · 20 min provider response · 30 min closing. Answers are scripted. Test alternative packages before carrying one into the dispute.</p>
      ${disclosure('Consult the unsigned order',clauses(false))}
      <h2>01 &nbsp; Open for the buyer</h2>
      ${field('opening','Draft a three-sentence opening position on acceptance. Then choose the closest strategy.')}
      ${buttons('route',routes)}
      ${routes[s.route]?`<section class="pm-letter"><div class="eyebrow">Provider response · Simulation</div><p>${routes[s.route][1]}</p></section>
        <h2>02 &nbsp; Switch sides</h2>
        <p>You represent the operator. The fleet is financed and a bespoke cluster cannot be redeployed overnight. The buyer controls its own model code. Protect predictable cash flow without asking the buyer to bear your network failures.</p>
        ${field('counter','Write a counterproposal. Address objective tests, customer delay and the evidence needed to attribute fault.',5)}
        ${disclosure('Compare the provider’s position',paragraphs('Offer redacted logs and an independent retest against the agreed image. Extend the deadline only to the extent documented delay is caused by the buyer. Trade full commitment after acceptance for replacement capacity and short cure periods. Reject a warranty that customer training converges.'))}
        <h2>03 &nbsp; Return to the buyer</h2>
        <p>At the final call the supplier offers three packages. Select one as the assumed signed text. Switching packages changes the dispute facts. Your written notes remain yours to revise.</p>
        ${versions.map(([title,position],i)=>`<section class="pm-turn"><h3>${title}</h3><p>${position}</p>
          <button data-pick="deal" data-option="${i}" aria-pressed="${s.deal===i}">${s.deal===i?'Selected for dispute':'Choose package '+(i+1)}</button></section>`).join('')}
        ${field('trade','What did you concede? Identify the internal approval required and your fallback if it is denied.') }`:''}`;
  }
  function incident(){
    const s=read();
    const questions=s=>data.interviews.filter((_,i)=>!s['ask'+i]).map(a=>a[0]);
    if(!versions[s.deal]) return `<p>Choose a negotiated package to generate the invoice and dispute record.</p>${link('bargain','Open negotiation →','primary')}`;
    const amount=dealClock.priorFees[s.deal];
    const missed=questions(s);
    return `<section class="pm-letter"><div class="eyebrow">Day 01 · 09:00 · Disputed delivery</div>
      <h2>The fleet is online. Can we reject?</h2><p>Readiness was declared exactly 24 hours ago. We logged in and ran validation on all hosts. The report shows five correct trial times of 102, 104, 107, 109 and 132 ms. No production jobs ran. The supplier invoiced $383,385.60. Please respond before noon.</p>
      <strong>Signed variation · ${versions[s.deal][0]}</strong><p>${versions[s.deal][1]}</p></section>
      <p>${missed.length?'Your file lacks interviews with '+missed.join(', ')+'.':'You opened all six interviews. Check the backup reservation deadline.'} ${link('brief','Revisit kickoff')}</p>
      <p>Allow 15 minutes to reconstruct the record, 25 for the notice and 15 to compare the other outcomes.</p>
      ${field('notice'+s.deal,'Write the notice under this package. Identify controlling text, failed condition, proper charge, cure and the next escalation. Flag missing notice details.',7)}
      ${disclosure('Compare the invoice and legal position',`<h3>Illustrative accrued reservation · ${dollars(amount)}</h3>
        <p>${[
          'The original wording makes any use acceptance and starts billing on readiness. There is no binding 125 ms condition in this form. Preserve objections and investigate other express representations. Do not assume the engineering failure authorizes rejection or nonpayment.',
          'The median is 107 ms but the last run exceeds 125 ms. No passing report starts the clock. Request cure and full retest within 48 hours and dispute the entire invoice through the agreed channel. Preserve the day-ten exit.',
          '64 × 8 × 24 × $3.90 accrues for the pilot. The 132 ms result blocks full acceptance. Dispute the excess, request a retest and confirm that finance authorized the pilot despite the initial instruction.'
        ][s.deal]}</p><p>Verify the notice address and delivery method. Preserve rank logs, escalate by day seven and confirm rights before withholding fees.</p>`)}
      ${link('bargain','Compare a different package →')}<div class="pm-result"><h3>Handoff to Week 2</h3><p>Under this package, ${dollars(amount)} is the first-day position. A new signed standstill in Week 2 settles that amount, pauses future accrual and creates a limited window to negotiate a bridge. The original dispute alone does not release the buyer.</p><p>${state.economics?.run?.length?'Your Week 2 record is already locked. A different Week 1 selection will apply only when you start another run.':'Confirm your file in the Week 2 inbox to lock this decision for that run.'}</p></div>`;
  }

  function exam(){
    const s=read(), answers=s.submitted;
    const tracks=[...new Set(data.exam.map(q=>q[0]))];
    return `<p>Allow 60 minutes. Closed notes on the first pass. Target 18 of 20. Selections save as you go. Written reasoning is assessed in the next session.</p>
      ${answers?`<div class="pm-result"><h2>${score(answers)} / 20 · ${score(answers)>=18?'Target met':'Review recommended'}</h2>
        ${tracks.map((name,i)=>link(['lecture','lab','order',number>2?'lecture':followUp?'bargain':'drafts'][i],name+' '+data.exam.filter((q,j)=>q[0]===name&&q[3]===answers[j]).length+'/5')).join(' ')}
        <p>Best score · ${esc(s.best)} / 20</p><button data-retake>Retake exam</button></div>`:''}
      <form id="pm-exam">${data.exam.map(([domain,q,options,right,why],i)=>`<fieldset><legend>${num(i)} &nbsp; ${q}</legend>
        ${options.map((option,j)=>`<label><input type="radio" required name="pm${i}" value="${j}" ${(answers?answers[i]:s['pm'+i])===j?'checked':''} ${answers?'disabled':''}> ${option}</label>`).join('')}
        ${answers?`<p><b>${answers[i]===right?'Correct':'Review · '+options[right]}</b> — ${why}</p>`:''}</fieldset>`).join('')}
      ${answers?'':'<button class="primary">Grade all 20 questions →</button>'}</form>`;
  }
  function memo(){
    const s=read();
    const recipient=followUp?'the CFO':'the investment committee';
    const notice='notice'+(followUp?dealClock.current()[5]:s.deal);
    const rubric=followUp?['Closing outcome and timeline','Legal authority and lender consent','Concurrent supply and test evidence','Fixed, variable and sunk amounts','Revised clause and lost alternative']:['Commercial recommendation and deadline','Legal classification and authority','Technical failure and trace','Exposure and mitigation','Operative language and fallback'];
    return `<p>Spend 60 minutes writing 600–900 words for ${recipient} and 30 minutes comparing and revising. ${followUp?'Defend your decision using the record at each deadline.':'Recommend sign, condition or walk away.'}</p>
      ${disclosure('Original proposal',clauses(false))}
      ${data.summary?data.summary():''}
      ${disclosure('Matter notes', ['mandate','request','classification','redline','counter','trade',notice,'labnote','conflicts','power'].map(k=>s[k]?paragraphs(String(s[k])):'').join('')||'<p>No notes recorded yet.</p>')}
      <p>${data.assignment||'Return to the unsigned order. Incorporate the 132 ms pilot outlier, classification, a replacement clause, exposure and one concession. Identify what you would do before the alternate reservation expires.'}</p>
      ${field('memo','To '+recipient,15)}<small id="pm-count">${wordCount(s.memo)} words</small>
      ${disclosure(followUp?'Model memorandum · One phased scenario':'Model memorandum · Compare after writing',data.memo.map(([heading,text])=>`<h3>${heading}</h3>${paragraphs(text)}`).join(''))}
      <h2>Self-assessment</h2><p>Award one point for identifying the issue and one for supporting your resolution with evidence. Target 8/10.</p>
      ${rubric.map((skill,i)=>`<label class="pm-rubric">${skill}<select data-mark="mark${i}">${[0,1,2].map(v=>`<option ${s['mark'+i]===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}
      <p id="pm-total" role="status">${total()}</p>${field('reflection','What would you change before sending this recommendation?')}`;
  }
  const total=()=>[0,1,2,3,4].reduce((sum,i)=>sum+(Number(read()['mark'+i])||0),0)+' / 10';
  const wordCount=value=>String(value||'').match(/\S+/g)?.length||0;
  function refresh(selector) {
    render();
    const target=document.querySelector('#pm '+selector);
    if(target){
      target.tabIndex=-1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center'});
    }
  }
  $('app').addEventListener('input',e=>{
    const t=e.target;
    if(week!==number||!t.closest('#pm')) return;
    const {pmField,range}=t.dataset;
    if(pmField){
      write(pmField,t.value);
      if(pmField==='memo') $('pm-count').textContent=wordCount(t.value)+' words';
    }
    if(range){
      write(range,t.valueAsNumber);
      t.previousElementSibling.textContent=t.value;
      $('calculation').innerHTML=calculation();
    }
  });
  $('app').addEventListener('change',e=>{
    const t=e.target;
    if(week!==number||!t.closest('#pm')) return;
    const {pmDone,term,mark}=t.dataset;
    if(pmDone){
      write('done-'+pmDone,t.checked);
      $('pm').querySelector('details summary').textContent='Session index · '+completeUnits()+' of 9 complete';
      const step=$('pm').querySelector('[aria-current="step"] b');
      step.textContent=t.checked?'✓':num(units.findIndex(u=>u[0]===pmDone));
    }
    if(term!==undefined){
      write('term'+term,t.value);
      t.closest('label').nextElementSibling.textContent=termResult(term);
    }
    if(mark){
      write(mark,Number(t.value));
      $('pm-total').textContent=total();
    }
    if(t.form?.id==='pm-exam') write(t.name,Number(t.value));
  });
  $('app').addEventListener('click',e=>{
    const b=e.target.closest('#pm button');
    if(week!==number||!b)return;
    const {interview,layerIndex,verdict,redo,pick,option,retake}=b.dataset;
    if(interview!==undefined){
      write('ask'+interview,true);
      const panel=b.nextElementSibling;
      panel.hidden=!panel.hidden;
      b.setAttribute('aria-expanded',String(!panel.hidden));
      $('asked').textContent=data.interviews.filter((_,i)=>read()['ask'+i]).length+' of 6 interviews opened';
    }
    if(layerIndex!==undefined){
      document.querySelector('.pm-diagram').dataset.layer=layerIndex;
      b.parentNode.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      $('layer-result').textContent=layers[layerIndex][1];
    }
    if(verdict!==undefined){
      if(!String(read()['why'+verdict]||'').trim()){
        b.parentNode.nextElementSibling.textContent='Enter your rationale before choosing a verdict.';
        return;
      }
      write('choice'+verdict,b.textContent);
      refresh('[data-pm-field="fix'+verdict+'"]');
    }
    if(redo!==undefined){
      write('choice'+redo,null);
      refresh('[data-pm-field="why'+redo+'"]');
    }
    if(pick){
      write(pick,Number(option));
      refresh('[data-pick="'+pick+'"][aria-pressed="true"]');
    }
    if(retake!==undefined && confirm('Clear this attempt? Your best score will remain.')){
      data.exam.forEach((_,i)=>delete state[storage]['pm'+i]);
      delete state[storage].submitted;
      write('done-exam',false);
      refresh('h1');
    }
  });
  $('app').addEventListener('submit',e=>{
    if(week!==number||e.target.id!=='pm-exam')return;
    e.preventDefault();
    const form=new FormData(e.target);
    const answers=data.exam.map((_,i)=>Number(form.get('pm'+i)));
    state[storage]??={};
    state[storage].best=Math.max(read().best||0,score(answers));
    state[storage]['done-exam']=true;
    write('submitted',answers);
    refresh('.pm-result');
  });
  function coachPrompt(query) {
    const s=read();
    const respond=(section,text)=>message(text,{m:{n:number},section,title:units.find(u=>u[0]===section)[1]});
    if (/review my work|study next/i.test(query)) {
      const missed=s.submitted && data.exam.find((q,i)=>q[3]!==s.submitted[i]);
      if(missed) return respond('exam','Revisit '+missed[0].toLowerCase()+'. '+missed[1]+'\n\n'+missed[4]);
      const weak=data.challenges.findIndex((c,i)=>s['choice'+i] && (s['choice'+i]==='Adequate')!==c[2]);
      if(weak>=0) return respond('drafts','Reconsider draft '+(weak+1)+'. '+data.challenges[weak][3]);
      const remaining=units.find(([k])=>!s['done-'+k]);
      return respond(remaining?.[0]||'memo',remaining?'Next unfinished session · '+remaining[1]+'. What evidence will support your recommendation?':'Review your memo from the provider’s perspective. Which concession costs the most and what could the buyer offer in return?');
    }
    if(followUp) {
      const idx=/teach the engineering/i.test(query)?0:/legal angle/i.test(query)?1:2;
      return respond(['lab','lecture','bargain'][idx],data.prompts[idx]);
    }
    if (/teach the engineering/i.test(query)) return respond('lab','A host is one server with eight GPUs here. All 512 must join the same job. Try taking a single host offline. Why might a dashboard still show a passing monthly average?');
    if (/legal angle/i.test(query)) return respond('lecture','Who can exclude others, move the machines and substitute equipment? Use those facts to distinguish possession from permission to submit jobs. How would your remedy change if you cannot rely on Article 2?');
    if (/challenge me/i.test(query)) return respond('bargain',versions[s.deal]?'Defend this choice to the CFO: '+versions[s.deal][0]+'. Which fact would prompt you to reopen the deal?':'The supplier wants predictable revenue even if your customer delays validation. Draft a narrow extension that requires evidence of causation.');
  }
  return {data,read,view,record,sessionMap,sessionLinks,completeUnits,coachPrompt,has:key=>key==='project'||units.some(u=>u[0]===key)};
 }
const meridian=createSeminar(meridianMaterial,1,'meridian');
const seminars={1:meridian,2:createSeminar(economics,2,'economics')};

for(const item of Object.values(matters)) seminars[item.n]=createSeminar(seminarData(item),item.n,'file'+item.n);
