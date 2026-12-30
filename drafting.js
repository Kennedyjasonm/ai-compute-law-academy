// Each editing session starts from a single answer. No service or API key is needed.
const drafting = (() => {
  const panel = document.createElement('dialog');
  panel.id = 'drafting';
  panel.setAttribute('aria-labelledby','draft-heading');
  panel.innerHTML = `
    <div class="row spread"><div class="eyebrow">Week 1 · Writing practice</div>
      <button id="leave-draft" aria-label="Close drafting help">×</button></div>
    <h2 id="draft-heading">Drafting help</h2>
    <p id="draft-mode" role="status"></p>
    <button id="install-model" hidden>Download browser AI model (several GB)</button>
    <p class="notice">Use fictional facts only. Check wording, numbers and authorities. Only “Use revision” changes your answer.</p>
    <label>Working copy<textarea id="working-copy" rows="5" spellcheck="false"></textarea></label>
    <label id="direction-label" hidden>What would you like to change?
      <input id="direction" type="text" maxlength="400" autocomplete="off" placeholder="For example, preserve the buyer’s right to retest.">
    </label>
    <div class="row" id="draft-tools">
      <button data-mode="hint">Give me a hint</button>
      <button data-mode="review">Critique</button>
      <button data-mode="tighten">Tighten wording</button>
    </div>
    <div id="draft-feedback" role="status"></div>
    <button id="adopt" hidden>Try this wording in working copy</button>
    <details><summary>Original answer</summary><p id="original-copy"></p></details>
    <div class="row"><button class="primary" id="apply-draft">Use revision</button>
      <button id="undo-draft">Restore original</button></div>`;
  document.body.append(panel);
  const copy=$('working-copy'), result=$('draft-feedback'), adopt=$('adopt');
  let target, model, generation=0, editor=0, suggestion='', useModel=false;

  function attach(){
    for(const field of $('app').querySelectorAll('textarea')){
      const help=document.createElement('button');
      help.type='button';
      help.className='draft-help';
      help.textContent='✧ Drafting help';
      help.setAttribute('aria-haspopup','dialog');
      help.onclick=()=>open(field);
      (field.closest('label')||field).after(help);
    }
  }
  function resetSuggestions(){
    generation++;
    model?.destroy();
    model=null;
    result.textContent='';
    suggestion='';
    adopt.hidden=true;
    $('apply-draft').disabled=!copy.value.trim() || copy.value===target.value;
  }
  function mode(active){
    useModel=active;
    $('direction-label').hidden=!active;
    $('draft-mode').textContent=active
      ? 'On-device AI · Uses this exercise and working copy in your browser. Suggestions can be wrong.'
      : 'Guided practice · Rule-based checks are available. No ready on-device AI model was detected in this browser.';
  }
  async function open(field){
    target=field;
    panel.querySelector('.eyebrow').textContent='Week '+week+' · Writing practice';
    copy.value=field.value;
    $('original-copy').textContent=field.value||'No answer yet.';
    $('direction').value='';
    resetSuggestions();
    mode(false);
    $('install-model').hidden=true;
    panel.showModal();
    panel.scrollTop=0;
    const id=++editor;
    try{
      const available=await window.LanguageModel?.availability?.(modelOptions);
      if(id===editor && panel.open){
        mode(available==='available');
        $('install-model').hidden=available!=='downloadable';
      }
    }catch{ /* The guided checks work without a browser model. */ }
  }
  $('install-model').onclick=async()=>{
    const id=editor;
    $('install-model').hidden=true;
    $('draft-mode').textContent='Downloading the on-device AI model. Your browser manages this download. Guided checks are available meanwhile.';
    try{
      const ready=await LanguageModel.create(modelOptions);
      ready.destroy();
      if(panel.open && id===editor)mode(true);
      $('localAI').hidden=false;
    }catch{
      if(panel.open && id===editor)mode(false);
    }
  };
  function context(){
    const key=target.dataset.pmField||target.dataset.answer||target.id;
    const label=target.closest('label')?.firstChild.textContent||target.getAttribute('aria-label')||'Week '+week+' response';
    const chapter=/^study(\d+)$/.exec(key);
    const facts=chapter ? seminars[week].data.chapters[Number(chapter[1])][1].split('Exercise •').pop()
      : target.closest('.pm-turn')?.querySelector('blockquote')?.textContent
        || target.closest('.file')?.querySelector('blockquote')?.textContent
        || (key.startsWith('dispatch')?document.querySelector('article > .pm-letter')?.innerText:'')
        || (tab==='incident'?document.querySelector('.pm-letter')?.innerText:'')
        || (tab==='order'||tab==='memo'?seminars[week].data.order.map(row=>row[1]).join(' '):'')
        || (tab==='practice'?M[0].case:'');
    return {key,label,facts};
  }
  function guided(action,text){
    const {key,facts}=context();
    if(action==='hint'||!text){
      if(week>2){
        const d=matters[week];
        if(key.startsWith('study'))return facts;
        if(key==='labnote')return 'Test '+d.equation+' at '+d.base+'. What assumption makes the result usable?';
        if(key==='classification')return d.cite+' · Does this apply directly, by analogy or as technical guidance?';
        if(key.startsWith('why')||key.startsWith('fix'))return 'Quote the controlling phrase. Can someone comply literally and still defeat the stated objective?';
        return 'Address '+d.owner+'. What evidence would you require, and what must stay off limits if it never arrives?';
      }
      if(week===2){
        if(key.startsWith('study'))return facts;
        if(key.startsWith('dispatch'))return 'Tell the recipient what to do now, which document you expect back and what becomes impossible if the deadline slips.';
        if(key.startsWith('why')||key.startsWith('fix'))return [
          'Apply the credit, then recalculate the minimum. How much does the buyer keep?',
          'Who can refuse the next block once the notice is received?',
          'Identify the obligor. What must actually be paid if approval never arrives?',
          'Could an unapproved contractor see the bundle while a request is pending?'
        ][Number(key.slice(3))];
        return economics.hints[key]||'Name the decision you made, the deadline you lost, and the evidence required to restore authority. Who can actually bind the supplier?';
      }
      const hints={
        request:'Choose a missing fact. Who can verify it, by what date and with which record? What changes if it arrives late?',
        mandate:'Lead with the decision you need. Name one condition for signing and one concession you could offer.',
        memo:'Start with the decision. Then quantify one day of exposure, identify the failed trial and tell the board when the backup option expires.',
        counter:'Write for the operator. What evidence separates a buyer-caused delay from a network outage?',
        labnote:'Compare one failed host with three. What does the availability denominator omit?',
        classification:'Who controls and possesses the machines? Which statutory element turns on that fact?',
        redline:'Put billing and acceptance side by side. Would a failed trial still start the payment clock?'
      };
      if(key.startsWith('study'))return 'Start with this exercise. '+facts+' Identify a fact that would reverse your conclusion.';
      return hints[key] || (key.startsWith('notice')?'Identify the agreed test, the outlier, the amount disputed and the deadline to cure.':'Quote the operative words. Imagine the provider follows them literally. Can the customer still lose the benefit it expected?');
    }
    if(action==='tighten'){
      suggestion=text.replace(/\bin order to\b/gi,'to').replace(/\bin the event that\b/gi,'if')
        .replace(/\bat such time as\b/gi,'when').replace(/\bfor the purpose of\b/gi,'for')
        .replace(/\bdue to the fact that\b/gi,'because').replace(/\bprior to\b/gi,'before')
        .replace(/(^|[.!?]\s+)(if|to|when|for|because|before)\b/g,match=>match.replace(/[a-z]/,v=>v.toUpperCase()));
      if(suggestion===text){
        suggestion='';
        return 'No stock phrases to shorten. Try a separate sentence for the obligation, its trigger and the remedy. Keep exceptions with the promise they qualify.';
      }
      return 'Possible wording · Review for changes in meaning.\n\n'+suggestion;
    }
    const checks=[
      [/\b(buyer|customer|operator|provider|party|supplier|client)\b/i,'Name the party who must act.'],
      [/\b(if|when|after|before|within|upon|until|unless|day|days|hours)\b/i,'What event starts the obligation or deadline?'],
      [/\b(report|logs?|evidence|test|tests|record|trace|benchmark|notice)\b/i,'Which evidence could establish compliance?'],
      [/\b(cure|reject|retest|refund|exit|credit|terminate|dispute|withhold)\b/i,'What can the affected party do if performance fails?']
    ];
    const gaps=checks.filter(([rule])=>!rule.test(text)).map(([,hint])=>'• '+hint);
    return 'Keyword checks only. Consider what applies to this exercise.\n'+(gaps.join('\n')||'Try the strongest opposing interpretation. Which phrase would you change to rule it out?');
  }
  async function suggest(action){
    resetSuggestions();
    const id=generation, text=copy.value;
    if(!useModel){
      result.textContent=guided(action,text);
      adopt.hidden=!suggestion;
      return;
    }
    const instructions={
      hint:'Ask one helpful Socratic question. Do not give the answer.',
      review:'Critique the reasoning and wording in two specific bullets. Identify uncertain facts. Do not assign a grade.',
      tighten:'Return only revised prose. Preserve the writer’s position, defined terms, amounts, exceptions, deadlines and obligations. Do not add facts.'
    };
    if(!text.trim() && action!=='hint'){
      result.textContent='Write a first attempt or choose “Give me a hint”.';
      return;
    }
    result.textContent='Working on this device…';
    let current, started=false;
    try{
      current=await LanguageModel.create({...modelOptions,initialPrompts:[{role:'system',content:
        'Act as a writing coach for a fictional law course. Do not invent law, citations or facts. Use plain text. '+instructions[action]}]});
      if(id!==generation)return;
      model=current;
      started=true;
      const reply=await current.prompt(JSON.stringify({exercise:context(),draft:text,request:$('direction').value}));
      if(id!==generation)return;
      result.textContent=reply;
      if(action==='tighten' && reply.trim()){
        suggestion=reply;
        adopt.hidden=false;
      }
    }catch{
      if(id!==generation)return;
      mode(false);
      result.textContent='AI unavailable. '+guided(action,text);
      adopt.hidden=!suggestion;
    }finally{
      if(current && current===model){current.destroy();model=null;}
      else if(current && !started)current.destroy();
    }
  }
  copy.oninput=resetSuggestions;
  $('direction').oninput=resetSuggestions;
  $('draft-tools').onclick=e=>{if(e.target.dataset.mode)suggest(e.target.dataset.mode);};
  adopt.onclick=()=>{copy.value=suggestion;resetSuggestions();copy.focus();};
  $('undo-draft').onclick=()=>{copy.value=target.value;resetSuggestions();copy.focus();};
  $('apply-draft').onclick=()=>{
    target.value=copy.value;
    target.dispatchEvent(new Event('input',{bubbles:true}));
    panel.close();
    target.focus();
  };
  $('leave-draft').onclick=()=>panel.close();
  panel.onclose=()=>{
    resetSuggestions();
    copy.value=$('original-copy').textContent=$('direction').value='';
  };
  return {attach};
})();
