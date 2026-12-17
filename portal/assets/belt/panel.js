window.mountBelt=function(){
 const by=id=>document.getElementById('belt-'+id)
 const element=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el}
 const dialog=by('dialog'),view=by('view'),motion=by('motion')
 let latest,scene,loading,selection,paused=false,previous,lang,drawKey,receiptKey,stockKey
 const t=(pt,en)=>lang==='en'?en:pt
 const stage=g=>g.num==null?'':'S'+g.num+' · E'+g.run+'/'+g.total+'   '
 const time=ms=>new Date(ms).toLocaleString(lang==='en'?'en-GB':'pt-BR',{weekday:'short',hour:'2-digit',minute:'2-digit'})
 const labels=()=>lang==='en'?['PO','Plan','Code','Review','Tests / CI','Merge']:['PO','Plano','Código','Revisão','Testes / CI','Merge']
 const stock=new Map(),receipts=new Map()
 const tip=element('div','')
 tip.id='belt-tip';tip.hidden=true;tip.setAttribute('role','tooltip');view.append(tip)
 let anchor,pinned=false
 function hide(){
  anchor?.removeAttribute('aria-describedby')
  anchor=null;pinned=false;tip.hidden=true
 }
 function describe(n,g){
  const x=latest.model.items[n]||{}
  const refine=({pending:t('Refinar ao iniciar','Refine on start'),active:t('PO refinando','PO refining'),failed:t('Falha no refinamento','Refinement failed'),question:t('PO com dúvida','PO has a question'),ready:t('Refinada','Refined')})[x.refine]
  const state=g.gate?t('Aguarda decisão humana','Human gate'):g.phase?(g.station||labels()[g.phase]):g.state==='done'?t('Entregue','Delivered'):t('Na fila','Queued')
  const data=[stage(g)+state,g.levels[g.ids.indexOf(n)]&&t('Complexidade ','Complexity ')+g.levels[g.ids.indexOf(n)],x.epic&&t('Épico ','Epic ')+x.epic,refine]
  if(x.deps?.length)data.push(t('Depende de ','Depends on ')+x.deps.join(', '))
  if(x.delivered?.length)data.push(t('Dependências entregues ','Delivered dependencies ')+x.delivered.join(', '))
  if(x.conflict)data.push(t('Conflito de arquivos','File conflict')+' '+(x.files||[]).join(', '))
  const wait=x.waits?.length?x.waits:g.wait
  if(wait?.length&&wait.join()!==x.deps?.join())data.push(t('Aguarda ','Waiting for ')+wait.join(', '))
  else if(x.held)data.push(t('Bloqueada','Blocked'))
  return data.filter(Boolean).join(' · ')
 }
 function show(el){
  const n=el.dataset.issue,g=latest.model.active.concat(latest.model.queue).find(run=>run.ids.includes(n))
  if(!g)return hide()
  anchor?.removeAttribute('aria-describedby')
  anchor=el;el.setAttribute('aria-describedby',tip.id)
  const name=latest.f.titles?.[n]||g.title||''
  tip.replaceChildren(element('strong',n),element('span',name),element('small',describe(n,g)))
  tip.hidden=false
  const box=el.getBoundingClientRect(),parent=view.getBoundingClientRect()
  tip.style.left=Math.max(6,Math.min(parent.width-tip.offsetWidth-6,box.left-parent.left+(box.width-tip.offsetWidth)/2))+'px'
  const above=box.top-parent.top-tip.offsetHeight-9
  tip.style.top=(above>4?above:box.bottom-parent.top+9)+'px'
 }
 view.addEventListener('pointerover',e=>{
  if(e.pointerType==='mouse'&&e.target.dataset.issue&&!pinned)show(e.target)
 })
 view.addEventListener('pointerout',e=>{if(e.target===anchor&&!pinned&&document.activeElement!==anchor)hide()})
 view.addEventListener('focusin',e=>{if(e.target.dataset.issue)show(e.target)})
 view.addEventListener('focusout',hide)
 view.addEventListener('click',e=>{
  if(!e.target.dataset.issue||pinned&&anchor===e.target)return hide()
  show(e.target);pinned=true
 })
 document.addEventListener('pointerdown',e=>{if(anchor&&!view.contains(e.target))hide()})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 const roadmap=element('div','')
 roadmap.className='belt-roadmap'
 const readyBox=element('button','')
 readyBox.className='belt-ready'
 const lanes=element('div','')
 lanes.className='belt-legend'
 view.append(roadmap,readyBox)
 view.after(lanes)
 const plan=BeltExamples.plan
 let feedKey,page=0,position=0,completed=new Map()
 function resetDeliveries(index=0){
  completed=BeltExamples.deliveriesBefore(index)
 }
 function showReady(count){
  for(const [id,at] of completed)if(Date.now()-at>=86400000)completed.delete(id)
  readyBox.replaceChildren(element('strong',latest.r?t('No replay','In replay'):t('Prontas · 24 h','Done · 24 h')),element('b',(count??completed.size)+' issues'),element('span',t('Ver entregas','View deliveries')+' ↗'))
 }
 readyBox.onclick=()=>{
  if(!example)return by('history').click()
  showReady()
  details([...completed].reverse().map(([id,at])=>({ids:[id],receipt:true,title:time(at)+' · '+t('Entrega simulada','Simulated delivery')})))
 }
 function selectStage(index){
  position=index
  const f=BeltExamples.example('stage165',lang==='en',position)
  latest={f,r:null,connected:true,model:BeltData.snapshot(f)}
  selection=null;hide();paint(true)
 }
 function roadmapView(demo,m,count){
  const rows=demo?plan.slice(position+1).map((runs,i)=>({num:166+position+i,count:runs.flat().length})):BeltData.backlog(m.queue)
  const total=rows.reduce((sum,row)=>sum+row.count,0)
  const visible=rows.slice(0,7)
  const key=JSON.stringify([demo,position,lang,!!latest.r,rows.length,total,visible,count])
  if(key===feedKey)return visible.map(row=>row.count)
  feedKey=key
  const heading=element('button','Roadmap · '+total+t(' na fila',' queued'))
  heading.onclick=()=>demo?selectDemo(0):details(latest.model.queue)
  heading.title=demo?t('Reiniciar simulação','Restart simulation'):t('Ver fila','View queue')
  roadmap.replaceChildren(heading)
  function selectDemo(i){resetDeliveries(i);selectStage(i)}
  visible.forEach(({num,count,runs},i)=>{
   const btn=element('button',num!=null?'S'+num:t((i+1)+'º','P'+(i+1)))
   btn.setAttribute('aria-label',(demo?t('Simular etapa ','Simulate stage '):t('Ver etapa ','View stage '))+(num??i+1)+' · '+count+' issues')
   btn.onclick=()=>demo?selectDemo(position+i+1):details(runs)
   roadmap.append(btn)
  })
  const extra=element('button','')
  extra.className='belt-extra'
  extra.hidden=true
  extra.onclick=()=>details(latest.model.queue)
  roadmap.append(extra)
  roadmap.onVisibleStages=shown=>{
   const remaining=rows.length-shown
   if(remaining<=0){extra.hidden=true;return}
   if(!extra.hidden&&extra.textContent==='+'+remaining)return
   extra.hidden=false
   extra.textContent='+'+remaining
   extra.title=remaining+(remaining===1?t(' etapa fora da tela',' more stage'):t(' etapas fora da tela',' more stages'))+t(' · Ver fila completa',' · View full queue')
   extra.setAttribute('aria-label',extra.title)
  }
  showReady(count)
  return visible.map(row=>row.count)
 }
 const sim=by('sim'),scenario=by('scenario')
 let example='',source,initial=new URLSearchParams(location.search).get('sim')
 function setExample(key){
  if(key==='stage165'&&example!==key){position=0;resetDeliveries()}
  example=key
  const url=new URL(location.href)
  if(key)url.searchParams.set('sim',key)
  else url.searchParams.delete('sim')
  if(url.href!==location.href)history.replaceState(history.state,'',url)
  document.documentElement.classList.toggle('belt-demo',!!key)
  sim.setAttribute('aria-pressed',String(!!key))
  by('examples').hidden=!key
  document.getElementById('f-mode').querySelector('[data-m="live"]').setAttribute('aria-checked',String(!key))
  document.getElementById('f-mode').querySelector('[data-m="live"]').classList.toggle('on',!key)
  selection=null;hide()
  latest=source
  if(key){
   const f=BeltExamples.example(key,lang==='en',position)
   latest={f,r:null,connected:true,model:BeltData.snapshot(f)}
   by('note').textContent=key==='stage165'?t('Escolha uma etapa no Roadmap ou acompanhe a sequência automática. Cada bandeja representa uma execução e cada caixa, uma issue.','Choose a stage or watch the automatic sequence. Each tray is a run and each box an issue.'):f.note
   scenario.value=key;scenario.dataset.lang=lang
  }
  paint(true)
 }
 scenario.onchange=()=>setExample(scenario.value)
 function details(rows){
  const list=by('list')
  list.replaceChildren()
  for(const g of rows){
   const item=element('div','')
   item.append(element('strong',stage(g)+g.ids.join(' + ')),element('span',g.title||''))
   if(g.state)item.append(element('small',({waiting:t('Na fila','Queued'),running:t('Em execução','Running'),done:t('Concluída','Done')})[g.state]||g.state))
   g.ids.forEach((n,i)=>{
    if(!g.receipt)item.append(element('small',n+' · '+describe(n,g)))
   })
   list.append(item)
  }
  by('title').textContent=rows[0]?.receipt?by('history').textContent:by('totals').textContent
  if(!rows.length)list.textContent=t('Fila vazia','Empty queue')
  dialog.showModal();list.scrollTop=0
 }
 by('close').onclick=()=>dialog.close()
 by('more').onclick=()=>details(latest.model.runs.length?latest.model.runs:latest.model.queue)
 by('history').onclick=()=>details(latest.model.delivered.map(e=>({receipt:true,ids:[e.id],levels:[],title:e.t?time(e.t):latest.f.titles?.[e.id]})))
 motion.onclick=()=>{paused=!paused;paint()}
 function paint(reset=false){
  const {model:m,f,r,connected}=latest
  const en=lang==='en',names=labels(),release=f.release&&!f.release.ok
  const focus=m.active.find(g=>g.ids.includes(selection))||m.active[0]
  sim.textContent=example?t('Sair da simulação','Exit simulation'):t('Simular','Simulate')
  const demo=example==='stage165',multi=demo||(!example&&connected)
  const count=demo?completed.size:r?m.delivered.length:(f.delivered.today??m.delivered.length)
  const pages=Math.max(1,Math.ceil(m.active.length/3))
  if(reset||page>=pages)page=0
  roadmap.hidden=readyBox.hidden=lanes.hidden=!multi
  if(!multi)feedKey=null
  const incoming=multi?roadmapView(demo,m,count):[]
  by('view').classList.toggle('multi',multi)
  by('view').parentNode.classList.toggle('multi-panel',multi)
  const groups=multi?m.active.slice(page*3,page*3+3):r?(focus?[focus]:[]):[...m.active]
  if(!multi&&!r)m.queue.slice(0,3).forEach((g,i)=>groups.push({...g,queueIndex:i,states:g.ids.map(n=>{const x=m.items[n]||{};return x.refine==='active'?'refine':x.conflict?'conflict':x.held||x.waits?.length?'held':''})}))
  const issueText=g=>g.ids.map((n,i)=>n+(g.levels[i]?' C'+g.levels[i]:'')).join(' + ')
  const title=by('focus')
  title.textContent=demo?t('Etapa ','Stage ')+(165+position)+' · '+m.active.length+(m.active.length===1?t(' execução',' run'):t(' execuções',' runs'))+' · '+m.issues+' issues':!connected?t('Aguardando dados da fábrica','Waiting for factory data'):
    release?'Release '+f.release.version+' · '+f.release.label:
    focus?stage(focus)+issueText(focus)+' · '+(names[focus.phase]||focus.label)+(focus.gate?t(' · Aguarda aprovação',' · Awaiting approval'):''):
    f.status==='off'?t('Fábrica desligada','Factory offline'):t('Sem execução ativa','No active run')
  const picker=by('pick'),key=JSON.stringify([lang,multi,m.active.map(g=>g.ids)])
  if(key!==drawKey){
   picker.replaceChildren(...m.active.map(g=>new Option(g.ids.join(' + '),g.ids[0])))
   if(multi)picker.replaceChildren(...Array.from({length:pages},(_,i)=>new Option(t('Execuções ','Runs ')+(i*3+1)+'–'+Math.min(i*3+3,m.active.length),i)))
   picker.hidden=multi?pages===1:m.active.length<2
   picker.setAttribute('aria-label',t('Acompanhar execução','Follow run'))
   drawKey=key
  }
  if(multi&&!demo&&groups.length>1)title.textContent=groups.length+t(' execuções · ',' runs · ')+groups.flatMap(g=>g.ids).join(' · ')
  if(multi)picker.value=page
  else if(focus)picker.value=focus.ids[0]
  picker.onchange=()=>{if(multi){page=Number(picker.value);paint();return}selection=picker.value;paint(true)}
  motion.hidden=!!r
  motion.textContent=paused?t('Retomar animação','Resume animation'):t('Pausar animação','Pause animation')
  by('more').textContent=t('Ver fila','View queue')+' ('+m.queue.length+')'
  by('history').textContent=t('Entregas','Deliveries')+(r?'':' · 24 h')+'   '+(r?m.delivered.length:f.delivered.today??m.delivered.length)
  by('close').textContent=t('Fechar','Close')
  by('totals').textContent=m.stages?m.stages+' '+(m.stages===1?'stage':'stages')+' · '+m.runs.length+' '+(en?(m.runs.length===1?'run':'runs'):(m.runs.length===1?'execução':'execuções'))+' · '+m.issues+(m.issues===1?' issue':' issues'):t('Fila de issues','Issue queue')
  by('key').textContent=r?t('Horários de primeira observação · Uma issue por vez','First observed times · One issue at a time'):t('Uma caixa por issue · C1 a C5 indicam complexidade','One box per issue · C1 to C5 indicate complexity')
  const queueKey=JSON.stringify([lang,m.queue.slice(0,10).map(g=>[g.ids,g.num,g.run,g.total,g.ids.map(n=>describe(n,g))])])
  if(stockKey!==queueKey){
   stockKey=queueKey;stock.clear()
   const row=by('stock');row.replaceChildren()
   m.queue.slice(0,10).forEach((g,i)=>{
    const button=element('button',stage(g)+g.ids.join(' + '))
    const meta=m.items[g.ids[0]]||{}
    if(meta.refine==='active')button.dataset.state=t('↻ Refinando','↻ Refining')
    else if(meta.conflict)button.dataset.state=t('△ Conflito','△ Conflict')
    else if(meta.waits?.length)button.dataset.state=t('Aguarda ','Waiting for ')+meta.waits.join(', ')
    button.onclick=()=>details([latest.model.queue[i]])
    stock.set(g.ids[0],button);row.append(button)
   })
   if(!m.queue.length)row.textContent=t('Fila vazia','Empty queue')
  }
  const first=m.delivered.slice(0,10),rk=JSON.stringify([lang,first])
  if(receiptKey!==rk){
   receiptKey=rk;receipts.clear()
   const row=by('out');row.replaceChildren()
   first.forEach(e=>{
    const el=element('span',e.id+(e.t?' · '+time(e.t):''))
    receipts.set(e.id,el);row.append(el)
   })
   if(!first.length)row.textContent=t('Nenhuma entrega registrada','No deliveries recorded')
  }
  if(demo)by('history').textContent=t('Prontas · 24 h','Done · 24 h')
  if(scene)scene({groups,multi,demo,incoming,lanes,readyCount:count,readyIds:demo?[...completed.keys()]:m.delivered.map(e=>e.id),
   delivered:ids=>{for(const id of ids)completed.set(id,Date.now());showReady()},
   advance:()=>{if(example!=='stage165')return;const next=(position+1)%plan.length;if(!next)resetDeliveries();selectStage(next)},
labels:demo?(en?['PO','Tests','Develop','Review','Validate','Merge']:['PO','Testes','Desenvolver','Revisão','Validar','Merge']):names,
   phaseChanged:(i,j,name)=>{groups[i].station=name;if(anchor)show(anchor)},stopped:!!(r?!r.play:paused),receipts,stock,reset})
  else if(!loading){
   loading=true
   const ready=window.createBeltScene||document.readyState==='complete'
    ?Promise.resolve():new Promise(resolve=>window.addEventListener('load',resolve,{once:true}))
   ready.then(()=>window.createBeltScene(view)).then(fn=>{scene=fn;paint(true)}).catch(err=>{
    console.warn('Factory 3D',err)
    view.replaceChildren(element('span',t('3D indisponível. Consulte a fila ou abra o mapa anterior.','3D unavailable. View the queue or open the previous map.')))
    view.classList.add('unavailable')
   })
  }
 }
 function render(f,r,l,connected,seek){
  if(lang!==l){
   lang=l
   by('demo-label').textContent=t('Simulação · Dados fictícios','Simulation · Sample data')
   scenario.replaceChildren(...BeltExamples.options.map(([id,pt,en])=>new Option(t(pt,en),id)))
  }
  const reset=previous!==r||seek||latest?.connected!==connected
  if(reset)selection=null
  previous=r
  if(!connected)f={slots:[],yard:{ready:{free:[],chain:[]}},delivered:{}}
  source={f,r,connected,model:BeltData.snapshot(f,r)}
  if(initial){
   const key=initial;initial=null
   if(BeltExamples.options.some(option=>option[0]===key))return setExample(key)
  }
  if(example){
   if(scenario.dataset.lang!==l)setExample(example)
   scenario.dataset.lang=l
   return
  }
  latest=source
  paint(reset)
  if(anchor){if(anchor.isConnected)show(anchor);else hide()}
 }
 return {render,toggleExample:()=>setExample(example?'':'stage165'),exitExample:()=>{if(example)setExample('')},sync:()=>{if(latest)paint()}}
}
