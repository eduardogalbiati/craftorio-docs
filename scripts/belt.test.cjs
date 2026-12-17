const test=require('node:test')
const assert=require('node:assert/strict')
const {snapshot,history}=require('../portal/assets/belt/data').BeltData
const empty=()=>({yard:{stages:[],ready:{free:[],chain:[]}},slots:[],delivered:{},board:{items:{}}})
test('Roadmap order, local execution numbers, individual complexity and dependencies',()=>{
 const f=empty()
 f.yard.stages=[{n:1,roadmapStage:170,items:[{n:['#927','#928','#929'],cx:5,s:'running'},{n:['#1010'],s:'done'},{n:['#1008'],s:'waiting'}]}]
 f.board.items={'#927':{complexity:3,deps:['#925'],epic:'#898',refine:'pending'},'#928':{complexity:2},'#929':{complexity:2}}
 f.slots=[{n:'#927',stage:1}]
 const m=snapshot(f)
 assert.deepEqual([m.stages,m.runs.length,m.issues],[1,3,5])
 assert.deepEqual(m.active[0].levels,[3,2,2])
 assert.deepEqual([m.active[0].phase,m.active[0].num,m.queue[0].run],[2,170,3])
 assert.deepEqual(m.items['#927'],f.board.items['#927'])
 assert.deepEqual(snapshot(f,{events:[],T:0}).active[0].ids,['#927'])
})
test('Empty, offline and reconnected with 35 stages and large trays',()=>{
 const f=empty()
 assert.equal(snapshot(f).queue.length,0)
 f.yard.stages=Array.from({length:35},(_,i)=>({n:i+1,items:[{n:Array.from({length:6},(_,j)=>'#'+(6*i+j+1)),s:'waiting'}]}))
 assert.equal(snapshot(f).issues,210)
 assert.equal(snapshot(f).queue[34].num,undefined)
 f.slots=[{stage:2,n:'#1'}];f.yard.stages[0].items[0].s='running'
 f.status='off';assert.equal(snapshot(f).active.length,0)
 f.status='running';assert.equal(snapshot(f).active[0].ids.length,6)
})
test('Replay excludes baseline and duplicates, including list fallback and backward seeks',()=>{
 const events=history([{t:1,d:{delivered:{numbers:[9]}}},{t:2,d:{}},{t:3,d:{delivered:{numbers:[10,9]}}},{t:4,d:{delivered:{numbers:[],list:[{n:'#10'},{n:'#11'}]}}}],1)
 assert.deepEqual(events,[{id:'#10',t:3},{id:'#11',t:4}])
 assert.equal(snapshot(empty(),{events,T:4}).delivered.length,2)
 assert.equal(snapshot(empty(),{events,T:2}).delivered.length,0)
})
const {options,example}=require('../portal/assets/belt/examples').BeltExamples
test('Each simulation keeps grouped, parallel and waiting issues separate',()=>{
 for(const [key] of options){
  const m=snapshot(example(key,false))
  if(key==='stage165'){
   assert.equal(m.stages,1)
   assert.equal(m.issues,5)
   assert.deepEqual(m.active.map(g=>g.ids),[['#927','#928','#929'],['#1010'],['#1008']])
   assert.ok(m.active.every(g=>g.num===165))
   continue
  }
  assert.equal(m.issues,6)
  assert.equal(m.runs.length,5)
  assert.equal(m.queue.length,3)
  assert.deepEqual(m.active.flatMap(g=>g.ids),key==='done'?['#103']:['#101','#102','#103'])
  if(key==='gate')assert.ok(m.active[0].gate&&!m.active[1].gate)
  if(key==='shared')assert.equal(m.active[0].phase,m.active[1].phase)
  if(key==='refine')assert.equal(m.items['#104'].refine,'active')
  if(key==='chain')assert.deepEqual(m.items['#105'].deps,['#104'])
  if(key==='conflict')assert.equal(m.items['#104'].conflict,true)
  if(key==='done')assert.equal(m.delivered.length,2)
 }
})

test('Roadmap assigns one conveyor per run and counts individual deliveries on stage jumps',()=>{
 const {plan,deliveriesBefore}=require('../portal/assets/belt/examples').BeltExamples
 const stages=plan.map((_,i)=>snapshot(example('stage165',false,i)))
 assert.deepEqual(stages.map(m=>m.active.length),[3,2,1,3,2])
 const history=deliveriesBefore(0)
 assert.equal(history.size,8)
 stages.forEach((m,i)=>{
  assert.deepEqual(m.active.map(g=>g.ids),plan[i])
  for(const id of m.active.flatMap(g=>g.ids)){
   assert.ok(!history.has(id))
   history.set(id,0)
  }
  assert.deepEqual([...deliveriesBefore(i+1).keys()],[...history.keys()])
 })
})

test('The feed keeps waiting runs together, even without roadmapStage in older publications',()=>{
 const {backlog}=require('../portal/assets/belt/data').BeltData
 const f=empty()
 f.yard.stages=[{items:[{n:[1],s:'running'},{n:[2,3],s:'waiting'},{n:[4],s:'waiting'}]},
  {roadmapStage:202,items:[{n:[5],s:'done'},{n:[6],s:'waiting'}]}]
 assert.deepEqual(backlog(snapshot(f).queue).map(x=>[x.num,x.count,x.runs.length]),[[undefined,3,2],[202,1,1]])
})
test('Delivery bin adds rows beyond 24 issues, then scales the parcels to fit',()=>{
 const {capacity}=require('../portal/assets/belt/data').BeltData
 assert.ok(capacity(13).depth>capacity(12).depth)
 assert.equal(capacity(30).rows,8)
 assert.ok(capacity(60).scale<1)
})
