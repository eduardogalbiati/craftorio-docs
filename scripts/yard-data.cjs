'use strict';
// Only enrich public issue numbers already present on the board. No raw logs,
// user text from the engine, local paths or credentials belong in this projection.
function attachYard(factory,roadmap,backlog) {
  const issues=new Map(backlog.issues.filter(x=>Number.isInteger(x.number)&&x.url==="https://github.com/eduardogalbiati/craftorio/issues/"+x.number).map(x=>[x.number,x]));
  const stageItems=roadmap.stages.flatMap((s,k)=>s.items.map(item=>({item,k})));
  const index=new Map(stageItems.flatMap(({item,k})=>(item.issues||[item]).map(i=>[i.number,{item,k}])));
  const ids=new Set([...factory.yard.stages.flatMap(s=>s.items.flatMap(i=>i.n)),...factory.slots.filter(Boolean).map(s=>s.n)]);
  const meta={};
  for(const id of ids){
    if(!/^#\d+$/.test(id))continue;
    const n=Number(id.slice(1)), issue=issues.get(n), ref=index.get(n);
    if(!issue||!ref)continue;
    const {item,k}=ref;
    const epic=/^#\d+$/.test(issue.epic)&&issues.has(+issue.epic.slice(1))?issue.epic:null;
    const wait=item.waitReason||'';
    const files=(item.waitFiles?.files||[]).map(f=>String(f.path||f).split('/').pop()).filter(f=>/^[\w-]+\.(?:js|cjs|mjs|css|ts|json|md|html)$/.test(f));
    const state=item.issueRefresh?.state;
    const refine=['refreshing','correcting'].includes(state)?'active':
      ['failed','question'].includes(state)?state:
      item.labels?.some(l=>l.name==='refine-on-pull')?'pending':
      /Refined against the code on /i.test(item.body||'')?'ready':null;
    meta[id]={epic,stage:k+1,refine,bug:issue.labels?.some(l=>l.name==='bug'),
      deps:(issue.links?.dependsOn||[]).filter(d=>Number.isInteger(d)&&issues.has(d)).map(d=>'#'+d),
      waits:(item.waitFiles?.waitsFor?["#"+item.waitFiles.waitsFor]:wait.match(/#\d+/g)||[]).filter(d=>/^#\d+$/.test(d)&&issues.has(+d.slice(1))),files,held:!!wait,
      conflict:/same file/.test(wait),review:/files to review/.test(wait)};
  }
  return {...factory,board:{items:meta,paused:roadmap.state==='paused'}};
}
module.exports={attachYard};
