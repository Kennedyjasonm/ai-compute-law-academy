// Simulation only. Each entry records one irreversible decision in a run.
const dealClock = (() => {
  const titles=['Full reservation','Phased reservation','Metered evaluation','Decline and escalate'];
  const origins=['Provider form · readiness billing','Objective acceptance · no fee until pass','Paid pilot · 64 hosts only'];
  const priorFees=[383385.60,0,47923.20];
  const times=['Monday 09:00','Monday 09:00','Monday 10:00','Monday 12:00','Monday 15:00','Tuesday 09:00','Tuesday 16:00','Tuesday 17:00'];
  const amount=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
  const read=()=>state.economics||{};
  const current=()=>read().run||[];
  const options=[
    origins,
    ['Book the synthetic test now','Wait for the final serial list'],
    ['Keep diagnostics entirely in-house','Require signed subprocessor terms and evidence','Accept the AE’s assurance'],
    ['Submit a lender and deal desk exception packet','Rely on the account executive’s refund email'],
    ['Spend $180,000 to hold the phased offer exclusively','Release the phased offer and retain other eligible quotes'],
    titles,
    ['Authorize signature on the cleared scope','Stop signing and notify the board']
  ];
  const deadlines=[
    'Confirm a Week 1 file. Your previous choice carries forward if available. Without one, choose a hypothetical starting point.',
    'At 10 the testing slot closes. Either instruction uses an hour. Reserving staff permits only synthetic testing, without customer data.',
    'It takes two hours to review the data path. The subprocessor evidence queue closes at noon.',
    'The lender takes one exception packet before 13:00. Each path consumes three hours of review. A sales email skips the filing window.',
    'The option expires at 15:15. Instructions bind overnight. A paid premium is lost even if you later walk away.',
    'Send one package for execution by 09:30. Drafting and approvals take seven hours. All other quotes expire.',
    'One hour to sign. A new quote or new lender approval cannot be secured in time.'
  ];
  const notes=[
    [],
    ['Hold the eight-hour shift. Reconcile serials in the room.','Reduce mismatch risk but lose the only shift before signing.'],
    ['Isolated support is permitted on full and phased service only.','Request the actual flow-down, access list, deletion controls and incident deadlines.','No signed evidence. Security will block remote tickets.'],
    ['Request escrow for qualifying refunds and consent from the secured lender.','The board requires executed protection to approve the full term.'],
    ['Locks 365 hours and a call right for 292 more. Both other quotes lapse.','No premium. No right to call the additional guaranteed block.'],
    ['730 fleet-hours at $3.90 per GPU-hour. Buyer bears idle time.','365 hours at $4 and a 292-hour call at $5.20, plus the premium.','146 hours at $5.20. Evaluation only, with a disclosed launch shortfall.','No replacement order. Prepare an alternative procurement plan.'],
    ['Sign only the agreed schedules and scope.','No production allocation. The premium, if paid, is sunk.']
  ];
  function closed(r,p){
    const [start,test,privacy,desk,hold,chosen]=r, reasons=[];
    if(p===0){
      if(priorFees[start]+11661312>11900000)reasons.push('Week 1 readiness billing consumed your $11.9M fixed-charge authority.');
      if(test===1)reasons.push('You missed the 10:00 booking. The full-cluster report will arrive too late.');
      if(desk===1)reasons.push('You missed lender review. The full reservation requires signed escrow protection.');
      if(hold===0)reasons.push('Your exclusive phased option released the full-month slot.');
    }
    if(p===1&&hold===1)reasons.push('You released the phased block on Monday. Another buyer took it.');
    if(p===2){
      if(privacy===0)reasons.push('Your local-only instruction excludes the metered support path.');
      if(privacy===2)reasons.push('The AE could not establish signed flow-down obligations.');
      if(hold===0)reasons.push('Your exclusive option surrendered the metered quote.');
    }
    if(chosen!==undefined&&chosen!==p&&p!==3)reasons.push('You sent another instruction for closing. Pricing has expired.');
    return reasons;
  }
  function blocks(r){
    return `<div class="option-ledger"><h3>Your options</h3>${titles.slice(0,3).map((t,i)=>{
      const why=closed(r,i);
      const status=why.length?'Closed':r.length===7?(r[6]===0?'Signed':'Declined'):r.length>5?'In documentation':r.length<5?'Conditional':'Available';
      return `<p><b>${t} · ${status}</b>${why.map(x=>`<br>${x}`).join('')}</p>`;
    }).join('')}</div>`;
  }
  function exposure([start,,,,hold,chosen,sign]){
    return priorFees[start]+(hold===0?180000:0)+(sign===0?[11661312,12199526.4,3109683.2][chosen]:0);
  }
  function mail(r){
    const [start,test,security,desk,hold,plan,sign]=r;
    const letters=[
      ()=>['General counsel','We sign tomorrow by five',
       'The original order remains binding unless amended. Following the disputed trial, the parties signed a standstill and a mutual release effective if no replacement is signed by Tuesday 17:00. Day-one charges survive. All later charges are paused until the replacement period. This new release is a negotiated concession. Neither side had a general right to walk away.'],
      ()=>['Infrastructure engineering','We need eight hours with all 512 hosts',
       'Two hours for H200 serials, firmware and memory verification, four for cross-rack collectives and two to restore and retest. Only today’s 10:00 shift can finish before signing. The next begins tomorrow at noon. The full reservation needs the passing report before execution. The phased rider permits testing before billing after signature. Metered evaluation uses an isolated sandbox.',
       origins[start]+' leaves '+amount(priorFees[start])+' payable for commissioning. Add the fixed month and you reach '+amount(priorFees[start]+11661312)+' against $11.9M signing authority. The CFO has a separate $6.5M variable envelope. Neither can subsidize the other.'],
      ()=>['Security & privacy','Who receives the diagnostic bundle?',
       'The fictional Cedar Trace support team could see account identifiers, job names and stack traces. Verify location, scope, deletion and breach escalation in the downstream agreement. Full and phased service allow isolated support. Metered service requires Cedar Trace. Our internal policy prohibits unapproved onward access.',
       test===0?'You booked today’s team. Only synthetic data is cleared for testing. Verifying a hardware processor does not approve a data processor.':'You waited for serials. Tomorrow’s shift ends at 20:00, three hours after cutoff. The full reservation is closed.'],
      ()=>['Commercials · forwarded AE email','“You have our refund guarantee”',
       'The AE promises a full cash refund for any missed launch. The draft offers future credits. Deal desk confirms the AE has no delegated amendment authority. Receivables are pledged. Our board requires escrow for unused advances following uncured provider non-delivery on the full reservation. Other forms are postpaid.',
       ['You barred external access. Metered support is unavailable.','You filed before noon. Security is verifying the signed downstream terms.','You relied on an email. Security blocked the external support path when the documentation window expired.'][security]],
      ()=>['Deal desk · finance and privacy copied','The phased offer expires in fifteen minutes',
       'The CFO forecasts 438 fleet-hours. A nonrefundable $180,000 premium holds the 365-hour block and a guaranteed call for up to 292 additional hours at $5.20. It releases the other quotes. Declining gives up that entire phased package.',
       (desk===0?'You escalated. Lender consent and an executed escrow rider cover unused advances following uncured non-delivery. No lost-profit guarantee or unilateral setoff. ':'You chose the sales route. The lender filing window closed without consent. ')+(security===1?'Security verified signed flow-downs, US-only named users, 24-hour incident escalation, 30-day deletion and audit rights. Remote access approved.':'Only isolated support is permitted.')],
      ()=>['Tuesday · CTO and finance','New customer award. We need 657 hours.',
       'The launch now requires 657 contiguous fleet-hours. Metered supply has fallen to 146 hours, enough for evaluation only. The board permits that fallback if you disclose the 511-hour gap. Submit your instruction.',
       (test===0?'The booked team corrected a firmware mismatch. All five trials now pass. ':'There is no passing report. Phased billing must await acceptance. ')+(hold===0?'You preserved the call. It can cover all 292 additional hours if exercised now.':'The phased block you released is gone. A higher demand forecast cannot revive the expired quote.')],
      ()=>['Closing counsel','One hour left',
       plan===3?'Procurement is preparing a contingency plan. You cannot sign a quote you released.':'The execution copy reflects your election. '+notes[5][plan]+' '+['Escrow and the test certificate are attached.','The call notice is attached. Acceptance still controls billing.','The scope expressly excludes a production launch.'][plan],
       'You chose “'+titles[plan]+'”. The remaining quotes expired during documentation. '+(desk===0?'Only the signed escrow wording controls eligible refunds.':'The sales promise never made it into the documents.')],
      ()=>['Investment committee','Closing record',
       sign===1?'No replacement signed. The release took effect. Start a new procurement.':['Full month signed. Track utilization and qualifying refunds.','Phased package signed. Verify acceptance before billing.','Evaluation signed. Do not promise a production launch.'][plan],
       'Day-one exposure carries through. '+(hold===0?'You also spent the $180,000 option fee. ':'You paid no premium. ')+'Modeled total assuming contracted delivery, including prior charges, is '+amount(exposure(r))+'.']
    ];
    const [from,subject,text,why]=letters[r.length]();
    return `<section class="pm-letter"><div class="eyebrow">${from}</div><h2>${subject}</h2><p>${text}</p>${why?`<div class="consequence"><strong>Why this happened</strong> ${why}</div>`:''}</section>`;
  }
  const dispatchKey=(stage,run=(read().archive||[]).length)=>'dispatch'+run+'-'+stage;
  const writing=[
    '',
    'Write to Infrastructure. Specify the test scope, evidence and latest delivery time.',
    'Instruct Security. Which access must stay blocked and what would clear it?',
    'Write to Commercials. Identify who can bind the supplier, what the refund covers and what you need from the lender.',
    'Advise Finance. Quantify the price of holding the option and name the alternatives lost.',
    'Brief the signatory. State the deliverable, spend and any uncovered demand.',
    'Draft a release instruction or a stop notice. List the documents and conditions supporting it.'
  ];
  function history(r,run){
    return `<details><summary>Sent instructions and replies · ${r.length}</summary>${r.map((choice,i)=>`<p><b>${times[i]} · ${options[i][choice]}</b></p>${read()[dispatchKey(i,run)]?'<blockquote>'+esc(read()[dispatchKey(i,run)])+'</blockquote>':''}${mail(r.slice(0,i+1))}`).join('')}</details>`;
  }
  function screen(field){
    const run=current(), n=run.length, inherited=state.meridian?.deal;
    const carry=n===0 && origins[inherited]!==undefined;
    return `<div class="case-clock"><b>${times[n]}</b><span>Sign by Tuesday 17:00 ET</span></div>
      <small>Fictional inbox · Only sending an instruction advances time. No real messages are sent. Reading and drafting take no deal time.</small>
      ${n?history(run):''}${mail(run)}${n?blocks(run):''}
      ${n===7?`<button data-week="2" data-open-tab="incident" class="primary">Read the follow-up →</button>
        <button data-replay>Archive and replay</button>`:`<h3>${n===0?'Establish the file':'Your instruction'}</h3>
        <p>${deadlines[n]}</p>
        ${carry?`<p>Your Week 1 election follows you. <button data-week="1" data-open-tab="bargain">Review Week 1</button></p>`:''}
        ${n?field(dispatchKey(n),writing[n]+' Optional. Your selected instruction controls the outcome.',4):''}
        ${options[n].map((text,i)=>{
          if(carry && i!==inherited)return '';
          const reason=n===5?closed(run,i).join(' '):n===6 && i===0 && run[5]===3?'No package is on the table.':'';
          return `<section class="instruction"><h3>${text}</h3><p>${reason||notes[n][i]||'Day-one charge · '+amount(priorFees[i])}</p>
           <button data-send="${i}" data-stage="${n}" ${reason?'disabled':''}>${reason?'Closed':n===0?'Confirm file →':'Send instruction →'}</button></section>`;
        }).join('')}`}
      ${(read().archive||[]).map((a,i)=>`<details><summary>Archived negotiation ${i+1} · ${amount(exposure(a))}</summary>${history(a,i)}${blocks(a)}</details>`).join('')}`;
  }
  $('app').addEventListener('click',e=>{
    const b=e.target.closest('[data-send],[data-replay]');
    if(!b||b.disabled||week!==2)return;
    const run=current(), i=Number(b.dataset.send);
    if(b.hasAttribute('data-replay')){
      if(run.length!==7||!confirm('Archive this decision record and replay? Written notes and assessment scores are shared across runs.'))return;
      state.economics.archive=[...(read().archive||[]),run];
      state.economics.run=[];
      state.economics['done-bargain']=false;
      state.economics['done-incident']=false;
    }else{
      const n=run.length;
      if(Number(b.dataset.stage)!==n||!options[n]?.[i]||(n===5&&closed(run,i).length)||(n===6&&run[5]===3&&i===0))return;
      if(!confirm(options[n][i]+'? This locks your choice for this run. Simulated time will be '+times[n+1]+'.'))return;
      state.economics??={};
      state.economics.run=[...run,i];
    }
    save();render();
    const clock=document.querySelector('.case-clock');
    clock.tabIndex=-1;
    clock.focus({preventScroll:true});
    clock.scrollIntoView({block:'start'});
  });
  return {current,screen,mail,blocks,amount,closed,titles,priorFees,exposure,options,dispatchKey};
})();
