// Build a view of the original records. Only personal notes are edited here.
const notebook=(()=>{
  const weeks=Object.keys(seminars).map(Number);
  const title=n=>seminars[n].data.name||'Compute fundamentals';
  const categories=['All entries','Notes','Drafts','Decisions','Reflections','Study'];
  let activeWeek=1, filter='All entries';
  const weekOptions=()=>weeks.map(n=>`<option value="${n}">${wk(n)} · ${esc(title(n))}</option>`).join('');

  function entries(n){
    const seminar=seminars[n],s=seminar.read(),rows=[];
    function add(type,heading,text,section){
      if(typeof text==='string'&&text.trim())rows.push({type,heading,text,section});
    }
    add('Notes','Study notes',state.notes[n]);
    const fields=[
      ['request','Study','Diligence requests','brief'],
      ['mandate','Study','Opening mandate','brief'],
      ['classification','Study','Research record','lecture'],
      ['labnote','Study','Lab analysis','lab'],
      ['terms','Study','Questions for the CTO','lab'],
      ['redline','Drafts','Proposed redline','order'],
      ['conflicts','Drafts','Conflicting provisions','order'],
      ['counter','Drafts','Counterproposal',n===1?'bargain':'order'],
      ['opening','Drafts','Opening position','bargain'],
      ['trade','Reflections','Negotiation tradeoffs',n<=2?'bargain':'incident'],
      ['power','Drafts','Power diligence request','incident'],
      ['closing','Decisions','Tranche approvals','memo'],
      ['memo','Drafts',n===24?'Board resolution':n===1?'Board memorandum':'CFO memorandum','memo'],
      ['reflection','Reflections','What I would change','memo']
    ];
    fields.forEach(([key,type,heading,section])=>add(type,heading,s[key],section));
    seminar.data.chapters.forEach(([name],i)=>add('Study',name,s['study'+i],'lecture'));
    seminar.data.challenges.forEach(([goal],i)=>{
      const verdict=s['choice'+i];
      add('Drafts',`AI review ${i+1} · ${goal}`,[verdict,s['why'+i]].filter(Boolean).join('\n'),'drafts');
      add('Drafts',`Revision ${i+1} · ${goal}`,s['fix'+i],'drafts');
    });
    if(n%6===0)readings.exams[n/6-1].tasks.forEach((task,i)=>add('Study',task,s['integrated'+i],'memo'));

    // Archive labels use the fee and instructions locked for that run.
    function negotiation(turns,texts,labels,heading){
      const decisions=turns.map((choice,i)=>[labels[i]?.[choice],texts[i]].filter(Boolean).join('\n'));
      add('Decisions',heading,decisions.join('\n\n'),'bargain');
      add('Drafts','Unsent instruction',texts[turns.length],'bargain');
    }
    if(n===1){
      const [routes,packages]=seminar.decisionLabels();
      add('Decisions','Negotiation strategy',routes[s.route],'bargain');
      add('Decisions','Signed package',packages[s.deal],'bargain');
      packages.forEach((label,i)=>add('Drafts','Notice · '+label,s['notice'+i],'incident'));
    }else if(n===2){
      const labels=seminar.decisionLabels();
      function run(turns,index,heading){
        const texts=labels.map((_,stage)=>s[dealClock.dispatchKey(stage,index)]);
        negotiation(turns,texts,labels,heading);
      }
      run(s.run||[],undefined,'Deal inbox');
      (s.archive||[]).forEach((turns,i)=>run(turns,i,'Archived negotiation '+(i+1)));
      dealClock.titles.forEach((label,i)=>add('Drafts','CFO reply · '+label,s['notice'+i],'incident'));
    }else{
      negotiation(s.turns||[],[s.send0,s.send1,s.send2,s.send3],seminar.decisionLabels(),'Deal inbox');
      (s.archive||[]).forEach((a,i)=>negotiation(a.turns,a.notes,seminar.decisionLabels(a.fee),'Archived negotiation '+(i+1)));
    }

    // Preserve access to work written in the original core modules too.
    const practice=state.answers[n]||{},review=state.reviews?.[n];
    const core=section=>n===1?section:undefined;
    add('Study','Case analysis',practice.case,core('practice'));
    add('Drafts','Drafting clinic',practice.draft,core('practice'));
    add('Decisions','Negotiation position',practice.negotiation,core('practice'));
    add('Drafts','Clause review',review?.reason,core('review'));
    add('Drafts','Clause revision',review?.revision,core('review'));
    const course=n===1?DATA:readings;
    course.masterclasses.filter(c=>c.week===n).forEach((c,i)=>add('Study',c.title,state.deep?.[n+'-'+i],core('deep')));
    course.cases?.filter(c=>c.week===n).forEach(c=>add('Study',c.title,state.casework?.[c.id]));
    return rows;
  }

  function results(query='',scope=0){
    const q=query.trim().toLowerCase();
    let count=0;
    const groups=weeks.filter(n=>!scope||scope===n).map(n=>{
      const name=wk(n)+' · '+title(n);
      const rows=entries(n).filter(r=>(filter==='All entries'||filter===r.type)&&
        ['Week '+n,name,r.heading,r.type,r.text].some(value=>value.toLowerCase().includes(q)));
      count+=rows.length;
      if(!rows.length)return '';
      return `<section class="nb-group"><h2><button data-week="${n}">${esc(name)} →</button></h2>
        ${rows.map(r=>{
          const pos=q?r.text.toLowerCase().indexOf(q):-1;
          const start=Math.max(0,pos-60);
          const snippet=r.text.slice(start,start+150);
          const preview=(start?'…':'')+snippet+(start+snippet.length<r.text.length?'…':'');
          const action=r.type==='Notes'?`<button data-edit-note="${n}">Edit note</button>`:
            r.section?`<button data-week="${n}" data-open-tab="${r.section}">Open session →</button>`:'';
          return `<details class="nb-entry">
            <summary><span class="nb-tag nb-${r.type}">${r.type}</span><span class="nb-caption">
              <strong>${esc(r.heading)}</strong><span>${esc(preview)}</span></span></summary>
            <div class="nb-body"><p>${esc(r.text)}</p>${action}</div></details>`;
        }).join('')}</section>`;
    }).join('');
    const narrowed=q||filter!=='All entries'||scope;
    return `<div class="nb-count"><span role="status">${count} ${count===1?'entry':'entries'}</span>
      ${narrowed?'<button id="nb-clear">Clear filters</button>':''}</div>`+
      (groups||`<div class="nb-empty">${narrowed?
        '<h2>No matching entries</h2><p>Try a different search or clear the filters to see all your work.</p>':
        `<svg viewBox="0 0 180 122" aria-hidden="true" fill="none" stroke="#202035" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="91" cy="61" r="54" stroke="none" fill="#ffda68"/>
          <g transform="rotate(-10 81 62)">
            <rect x="50" y="17" width="69" height="91" rx="8" fill="#a496ff"/>
            <rect x="45" y="12" width="69" height="91" rx="8" fill="white"/>
            <path d="M60 12v91M67 34h32M67 46h32M67 58h26M67 70h17" stroke="#a99bfc"/>
            <path d="M40 25h11m-11 16h11m-11 16h11m-11 16h11m-11 16h11"/>
          </g>
          <g transform="rotate(37 115 68)"><path d="M107 35h16v57l-8 14-8-14z" fill="#ff966f"/>
          <path d="M107 92h16l-8 14z" fill="#fff"/><path d="M115 44v48M107 44h16"/><rect x="107" y="26" width="16" height="10" rx="3" fill="#6bdbc1"/></g>
          <path fill="#b2a3ff" d="M153 55q0 12 10 12-10 0-10 12 0-12-10-12 10 0 10-12Z"/>
          <path d="M20 34l8 5m-1-17 5 8" stroke="#6857de" stroke-width="3"/></svg><h2>Your notebook is ready</h2><p>Write a note for any week. Your drafts, decisions, reflections and study answers will appear here as you complete the course.</p>`}</div>`);
  }

  const localStatus=()=>storageOK?'Saved in this browser.':'Storage unavailable. Export before leaving.';
  function view(){
    filter='All entries';
    return `<div id="notebook">
      <div class="nb-heading">
        <div><div class="eyebrow">Library &nbsp; / &nbsp; Project Meridian</div><h1>My <em>Notebook</em></h1></div>
        <button class="primary" data-edit-note="">＋ Write a note</button>
      </div>
      <div class="nb-tools">
        <input type="search" id="nb-query" aria-label="Search notebook" placeholder="Search your notes and course work…">
        <select id="nb-week" aria-label="Filter by week"><option value="0">All weeks</option>${weekOptions()}</select>
      </div>
      <div class="nb-filters" role="group" aria-label="Filter by type">${categories.map(type=>
        `<button data-type="${type}" aria-pressed="${type===filter}">${type}</button>`).join('')}</div>
      <div id="nb-results">${results()}</div>
      <p class="nb-local">${localStatus()} Use fictional facts only. <button data-nav="grades">Back up your work →</button></p>
    </div>`;
  }

  function refresh(){
    document.querySelector('.nb-local').firstChild.textContent=localStatus()+' Use fictional facts only. ';
    $('nb-results').innerHTML=results($('nb-query').value,Number($('nb-week').value));

  }

  const editor=document.createElement('dialog');
  editor.id='nb-editor';
  editor.setAttribute('aria-labelledby','nb-label');
  editor.innerHTML=`<div class="eyebrow">My Notebook</div><h2 id="nb-label">Study notes</h2>
    <select id="nb-target" aria-label="Note week">${weekOptions()}</select>
    <label for="nb-text">One page per week · Use fictional facts only.</label>
    <textarea id="nb-text" rows="9" placeholder="What do you want to remember or revisit?"></textarea>
    <form method="dialog"><small id="nb-status" role="status"></small><button class="primary">Done</button></form>`;
  document.body.append(editor);
  function status(saved){
    $('nb-status').textContent=storageOK?(saved?'Saved in this browser':'Changes save automatically in this browser.'):
      'Storage unavailable. Export your progress before leaving.';
  }
  function loadNote(){
    activeWeek=Number($('nb-target').value);
    $('nb-text').value=state.notes[activeWeek]||'';
    status(false);
  }
  $('nb-target').onchange=loadNote;
  $('nb-text').oninput=()=>{
    state.notes[activeWeek]=$('nb-text').value;
    save();
    status(true);
  };
  editor.onclose=()=>{
    $('nb-text').value='';
    if(page==='notebook')refresh();
  };
  $('app').addEventListener('click',e=>{
    const b=e.target.closest('#notebook button');
    if(!b)return;
    if(b.hasAttribute('data-edit-note')){
      $('nb-target').value=Number(b.dataset.editNote)||Number($('nb-week').value)||activeWeek;
      loadNote();
      editor.showModal();
      $('nb-text').focus();
      return;
    }
    if(b.id==='nb-clear'){
      $('nb-query').value='';
      $('nb-week').value='0';
      $('nb-query').focus();
      filter='All entries';
    }else if(b.dataset.type)filter=b.dataset.type;
    else return;
    document.querySelectorAll('.nb-filters button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.type===filter)));
    refresh();
  });
  $('app').addEventListener('input',e=>{if(e.target.id==='nb-query')refresh()});
  $('app').addEventListener('change',e=>{if(e.target.id==='nb-week')refresh()});
  return {view,start(n){activeWeek=n}};
})();
