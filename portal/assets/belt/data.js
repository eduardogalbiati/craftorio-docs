// One snapshot per publication. Stage numbers and slot phases are unrelated.
(function(root){
  const id=n=>'#'+String(n).replace(/^#/,'')
  function deliveries(d){
    return [...new Set((d?.numbers?.length?d.numbers:(d?.list||[]).map(x=>x.n??x)).filter(Boolean).map(id))]
  }
  function history(frames,start){
    const seen=new Set(),events=[]
    frames.forEach(({t,d},i)=>{
      for(const n of deliveries(d.delivered).reverse()){
        if(seen.has(n))continue
        seen.add(n)
        if(i && t>start)events.push({id:n,t})
      }
    })
    return events
  }
  function snapshot(f,replay){
    const stages=f.yard.stages||[],items=f.board?.items||{}
    const runs=stages.flatMap((s,index)=>s.items.map((item,i)=>{
      const ids=item.n.map(id)
      return {ids,order:index+1,num:s.roadmapStage,run:i+1,total:s.items.length,state:item.s,title:item.t,wait:item.wait,
        levels:ids.map(n=>{const c=items[n]?.complexity;return Number.isInteger(c)&&c>=1&&c<=5?c:null})}
    }))
    const single=n=>({ids:[n],levels:[null]})
    const active=[],used=new Set()
    if(f.status!=='off'&&(!f.release||f.release.ok))for(const slot of f.slots.filter(Boolean)){
      const n=id(slot.n),run=!replay&&runs.find(g=>g.ids.includes(n)&&g.state==='running')
      if(used.has(run||n))continue
      used.add(run||n)
      active.push({...run||single(n),phase:slot.stage+1,label:slot.label,title:slot.title,gate:!!slot.gate})
    }
    const queue=runs.length?runs.filter(g=>!['running','done','skipped'].includes(g.state)):
      [...f.yard.ready.free,...f.yard.ready.chain].map(n=>single(id(n)))
    const delivered=replay?replay.events.filter(e=>e.t<=replay.T).reverse():deliveries(f.delivered).map(id=>({id}))
    return {active,queue,delivered,runs,items,stages:stages.length,issues:new Set(runs.flatMap(g=>g.ids)).size}
  }
  function backlog(queue){
    const stages=new Map()
    for(const run of queue){
      const key=run.order??run.ids[0]
      if(!stages.has(key))stages.set(key,{num:run.num,runs:[],count:0})
      const row=stages.get(key)
      row.runs.push(run)
      row.count+=run.ids.length
    }
    return [...stages.values()]
  }
  function capacity(count){
    const rows=Math.max(2,Math.ceil(Math.min(count,48)/4))
    return {rows,depth:rows*.88+.42,scale:Math.min(1,Math.sqrt(48/Math.max(1,count)))}
  }
  root.BeltData={history,snapshot,deliveries,backlog,capacity}
})(typeof window==='undefined'?module.exports:window)
