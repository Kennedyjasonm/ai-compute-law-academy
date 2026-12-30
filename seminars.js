// Graduate seminar content shared by the permanent expansion and the capstone.
const fmt=x=>x.toLocaleString('en-US',{maximumFractionDigits:4});
const wk=n=>'Week '+String(n).padStart(2,'0');
const guides=['Meridian-Study-Guide.pdf','Infrastructure.pdf','Operations.pdf','Platforms.pdf','Commercialization.pdf'];
const volume=n=>n<=2?0:Math.ceil(n/6);
const guideLink=n=>`<a href="${guides[volume(n)]}" download="${guides[volume(n)]}">Study guide · ${['Weeks 1–2','Weeks 3–6','Weeks 7–12','Weeks 13–18','Weeks 19–24'][volume(n)]} · PDF</a>`;
const opening=n=>n<=6?'Permanent site diligence':n<=12?'Equipment and operations':n<=18?'Platform and training schedules':n<=23?'Commercial launch review':'Final authorization';
function courseSources(d,m,clinics){
  const source=([id,task])=>{
    const [,title,url]=readings.resources[id];
    return [title,url,task];
  };
  const cite=[d.cite,readings.resources[d.ref]?.[2]||d.ref,'Find the relevant text or decision. Explain its scope, one limitation and how it affects the proposed rider.'];
  const [title,reference,question]=sourceProblems[d.n];
  return [[title,readings.resources[reference]?.[2]||reference,question],cite,source(m.read),...clinics.flatMap(c=>c.reading.map(source)),...m.media.map(source)];
}
function seminarData(d) {
  const {n}=d, m=readings.weeks[n], [position,rebuttal,compromise]=responses[n];
  const clinics=readings.masterclasses.filter(c=>c.week===n);
  const independent=readings.cases.filter(c=>c.week===n);
  const [objective,clause,adequate,why,edit,twist]=m.review;
  const result=x=>fmt(d.compute(x))+' '+d.unit;
  const worked=`Use ${d.equation}, where x represents ${d.axis.toLowerCase()}. At ${d.base}, the result is ${result(d.base)}. At ${d.max}, it is ${result(d.max)}.\n\n${d.method}`;
  const lessons=[
    ...instruction[n],
    ['Identify the bargain',m.theory+'\n\n'+d.request,'Identify a business assumption that requires proof. Which item should counsel request before signing?', 'Obtain '+d.proof+'. '+rebuttal+' '+compromise],
    ['Read the controlling text',m.law+'\n\n'+d.analysis,'Apply the cited material to the client request. Give the counterparty its best argument and identify an unresolved issue.',position+'\n\n'+rebuttal+'\n\n'+d.caveat],
    ['Reconstruct the engineering record',m.engineering+'\n\n'+d.method,`Rebuild the model using ${d.equation}. Change ${d.axis} from ${d.base} to ${d.max}. State the unit and one way an operational test could falsify your assumptions.`,worked.split('\n\n')[0]+' Check the direction and unit of the result. '+d.caveat],
    ['Argue the other side',m.negotiate+'\n\nCommercials proposes the following position. “'+position+'”','Write a four-sentence response. Preserve one economic benefit for the provider and a measurable protection for the buyer.',rebuttal+'\n\n'+compromise+'\n\n'+d.strong],
    ['Draft against failure','The business instruction is to '+d.goal.toLowerCase()+'. The first turn reads “'+d.weak+'”\n\n'+m.draft,'Mark the phrase that creates the exposure. Replace it and identify an unresolved dependency.',d.failure+'\n\n“'+d.strong+'”\n\n'+d.caveat],
    ['Transfer problem · independent facts',m.case,'Apply the rule to this separate hypothetical. Quantify what the record supports and identify the missing evidence.',m.key],
    ...clinics.map(c=>[c.title,[c.lecture,c.tech,c.law].join('\n\n'),c.exercise,c.answer]),
    ...independent.map(c=>[c.title,c.facts,c.tasks.join(' '),c.guide])
  ];
  const [authority,,dispute,outline]=sourceProblems[n];
  lessons.splice(4,0,['Source workshop · '+authority,'Open the first link in the research record. Read the operative language in context. For a case, identify the court, facts, issue, disposition and reasoning. For a specification, identify the tested system, version and exclusions. Compare the strongest reading for each party and record the limiting fact. Verify current law separately.',dispute,outline]);
  const challenges=[
    [objective,clause,adequate,why+' '+edit,twist],
    [d.goal,d.weak,false,d.failure,d.caveat],
    [d.goal,d.strong,true,'The revision addresses the identified failure. '+d.failure+' '+d.caveat,'The provider asks to remove the last protection. What would you trade?'],
    ['Condition release of the expanded scope on the specified evidence',
      n%2?'Before release the parties shall discuss obtaining '+d.proof+'.':'Release of the expanded scope requires delivery of '+d.proof+' and written approval by Customer Legal. Silence is insufficient.',
      n%2===0,n%2?'A duty to discuss leaves release possible without delivery. State a condition and bar deemed approval.':'Delivery and approval are cumulative. Confirm authenticity, signatories and scope before relying on either.','The account team offers to certify compliance by email.']
  ];
  if(n%2)challenges.reverse();
  const terms=m.terms.map(([name,definition])=>[name,definition,definition+' Apply it to the supporting record.']);
  const heading=d.title.includes(' ')?d.title:'Site '+d.title.toLowerCase();
  const split=heading.lastIndexOf(' ');
  return {name:m.title,heading:heading.slice(0,split)+' <em>'+heading.slice(split+1)+'</em>',art:'illustrations/'+n+'.svg',
    question:m.question,intro:opening(n)+' · Counsel for Applied Compute. '+d.request,
    titles:['Opening file','Law & engineering','Evidence lab','Contract rider','AI drafting review','Deal inbox','After the deadline','Examination',n===24?'Board resolution':'Advice to the CFO'],
    prompts:[d.axis+' changes. Which assumption in '+d.equation+' needs field verification?',d.cite+' · Which threshold question must you resolve before applying this authority?',position+' What would you tell the commercial team?'],
    chapters:lessons.map(([title,body,task])=>[title,body+'\n\nExercise • '+task]),lessonKeys:lessons.map(l=>l[3]),
    research:m.read[1]+' Compare with '+d.cite+'. Cite two sources with pinpoints and distinguish binding rules from technical guidance.',
    sources:courseSources(d,m,clinics),terms,challenges,exam:buildExam(d,m),
    orderTitle:'Meridian · '+d.title+' rider',
    order:[['Scope',d.weak,d.failure],['Evidence','Provider may substitute an account team certification for '+d.proof+'.','Identify the verifying party and preserve access to the underlying record. '+rebuttal],
      ['Commercial release','Any operational use starts the entire minimum. Service credits are the sole remedy for any breach of this rider.','Exclude validation use. Identify the affected unit, preserve independent claims and resolve conflicts with the master agreement.'],
      ['Fallback','On failure of the primary conditions, the parties may by mutual signed election '+d.limit+'.',d.loss+' Agree price, duration and the right to stop.']],
    memo:[['Decision',compromise+' If the required evidence cannot be secured, determine whether the buyer can '+d.limit+'. '+d.loss],
      ['Record and economics',worked],['Legal analysis',d.analysis],['Proposed change',d.strong+' '+d.caveat],['Opposing view',position+' '+rebuttal]],
    screens:helpers=>workstream(d,m,helpers,worked),closed:()=>sealed(n)
  };
}

// Fixed permutations keep answers stable across refresh and export.
function buildExam(d,m){
  const {n}=d, q=[];
  function add(group,prompt,values,right,reason){
    const options=values.slice(),offset=(n+q.length*5+Math.floor(q.length/3))%options.length;
    options.push(...options.splice(0,offset));
    q.push([group,prompt,options,options.indexOf(values[right]),reason]);
  }
  const prior=(group,item,context='')=>add(group,context+item.q,item.options,item.correct,item.explanation);
  for(const item of m.quiz)prior('Foundations',item,item.q.includes('in the case')?m.case+' ':'');
  add('Foundations',d.question,[d.answer,d.wrong,d.other],0,d.because);
  const names=m.terms.map(t=>t[0]);
  for(const j of [0,1,2])add('Evidence',m.terms[j][1]+' Which term fits?',[names[j],names[j+1],names[j+2]],0,names[j]+' · '+m.terms[j][1]);
  for(const x of [d.base,Math.max(1,Math.floor(d.base/2))]){
    const y=d.compute(x),delta=Math.max(1,Math.abs(y)*0.15);
    add('Evidence',`Use ${d.equation}. If ${d.axis} is ${x}, what is the result in ${d.unit}?`,[y,y+delta,y-delta].map(fmt),0,'Substituting '+x+' yields '+fmt(y)+' '+d.unit+'. '+d.method.split('. ')[0]+'.');
  }
  const [goal,text,ok,why]=m.review;
  add('Drafting',goal+' “'+text+'”',['Meets this narrow instruction','Leaves a gap in this instruction'],ok?0:1,why);
  add('Drafting','Which revision most directly addresses this objective? '+d.goal,[d.strong,d.weak,'An annual status meeting shall consider the available alternatives.'],0,d.failure);
  add('Drafting','What defect should you raise against “'+d.weak+'”?',[d.failure,'The clause grants a broader protection than the client requested.','The requested protection already follows from ordinary invoicing.'],0,d.strong);
  const pool=readings.advancedQuizzes[n]||[];
  for(let i=0;i<2;i++){
    if(i===0){
      const [owner,prompt,a,b,key]=interventions[n];
      add('Drafting',d.request+' '+d.news+' '+owner+' asks, “'+prompt+'”',[a,b],preferredTurn[n-3],key);
    }else if(pool[i])prior('Drafting',pool[i]);
    else add('Drafting','Which record supports authorization of the expanded '+d.title.toLowerCase()+' package?',[d.proof,matters[n===3?4:n-1].proof,'a forecast approved by the sales account team'],0,d.request);
  }
  // Spiral review deliberately revisits earlier problems in a different context.
  const earlier=[meridianMaterial,economics,...Object.values(readings.weeks).filter(w=>w.n<n)];
  for(let i=0;i<5;i++){
    const k=(n-2-i%(n-1)),source=earlier[k],context=wk(k+1)+' review · ';
    if(source.quiz){
      const item=source.quiz[i===0?3:(n+i)%3];
      prior('Recall',item,context+(item.q.includes('in the case')?source.case+' ':''));
    }else{
      const [,prompt,options,key,why]=source.exam[(n*3+i)%20];
      add('Recall',context+prompt,options,key,why);
    }
  }
  return q;
}
