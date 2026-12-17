'use strict';
// Only enrich public issue numbers already present on the board. No raw logs,
// user text from the engine, local paths or credentials belong in this projection.
const publicFiles=item=>(item.waitFiles?.files||[]).map(f=>String(f.path||f).split('/').pop()).filter(f=>/^[\w-]+\.(?:js|cjs|mjs|css|ts|json|md|html)$/.test(f));
function attachYard(factory,roadmap,backlog,startable) {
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
    const files=publicFiles(item);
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
  for(const m of Object.values(meta)){
    m.delivered=m.deps.filter(id=>index.get(+id.slice(1))?.item.status==='done');
  }
  // Preview the first future train per initiative against running work only.
  // The scheduler annotates candidates in place, so never pass the live roadmap.
  const seen=new Set();
  if(startable && ['running','paused'].includes(roadmap.state)){
    const copy=structuredClone(roadmap);
    const current=copy.stages.findIndex(s=>!s.disabled&&s.items.some(i=>!['done','skipped'].includes(i.status)));
    for(const [k,s] of copy.stages.entries()){
      if(s.disabled)continue;
      for(const item of s.items){
        const id='#'+item.number,m=meta[id];
        if(!m||item.status!=='planned'||item.runId)continue;
        const group=m.epic||(m.bug?'bug':'other');
        if(seen.has(group))continue;
        seen.add(group);
        if(k<=current||m.held)continue;
        startable(copy,{items:[item]},{open:n=>issues.get(+n)?.state==='open',closed:n=>issues.get(+n)?.state==='closed'});
        const other='#'+item.waitFiles?.waitsFor;
        if(meta[other]&&index.get(+other.slice(1))?.item.status==='running'){
          m.predicted={issue:other,files:publicFiles(item)};
        }
      }
    }
  }
  return {...factory,board:{items:meta,paused:roadmap.state==='paused'}};
}
module.exports={attachYard};
