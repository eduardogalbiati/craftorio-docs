// Craftorio Esteira Reta. The renderer interpolates reported positions only.
window.createBeltScene=async function(view){
const keys=['po','escritor','desenvolvimento','revisao','teste','seguranca','pacote']
const assets=Object.fromEntries(await Promise.all(keys.map(async key=>[key,await (await fetch('assets/belt/'+key+'.json')).json()])))
const T=THREE,loader=new T.ObjectLoader()
const metal='#294367',steel='#5b789b',ink='#132b4a',snow='#f3f8ff',colors=['#3975fa','#00a589','#ff682d','#814ed4','#1291b7'],mint='#47f2ce'
const scene=new T.Scene(),cam=new T.OrthographicCamera(-8,8,3,-3,.1,120),r=new T.WebGLRenderer({alpha:true,antialias:true})
view.prepend(r.domElement);r.domElement.setAttribute('role','img')
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
const hemi=new T.HemisphereLight(0xf8fbff,0xcedfff,1.92),sun=new T.DirectionalLight(0xfff2da,2.12)
sun.position.set(-5,14,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-18,right:18,top:20,bottom:-16,near:.1,far:55});sun.shadow.normalBias=.018;scene.add(hemi,sun,sun.target)
const cube=new T.BoxGeometry(),materials={}
function mat(c){return materials[c]??=new T.MeshStandardMaterial({color:c,roughness:.74})}
function group(parent=scene,x=0,y=0,z=0){let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
function block(parent,x,y,z,w,h,d,c,shadow=true){let o=new T.Mesh(cube,typeof c==='string'?mat(c):c);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function glow(c){return new T.MeshBasicMaterial({color:c})}
function sign(parent,x,y,z,w,h,message,fg,bg){
 let a=document.createElement('canvas');a.width=512;a.height=Math.round(512*h/w);let ctx=a.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,a.height);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+Math.min(a.height*.69,430/(message.length*.63))+'px sans-serif';ctx.fillText(message,256,a.height*.52)
 const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;let mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
const shadow=o=>o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
const clone=k=>loader.parse(assets[k])
const flat=new T.ShadowMaterial({opacity:.18})
const sizes=[.63,.78,.94,1.11,1.28],names=['PO','Plano','Código','Revisão','Testes / CI','Merge'],palette=['#16bc60','#2974ed','#019d9b','#f5681b','#e5a011','#195581']
const icon='<svg viewBox="0 0 32 32"><path fill="#1fcba4" d="M2 8 16 1 30 8V24L16 31 2 24Z"/><path fill="#fff" opacity=".35" d="M2 8 16 1 30 8 16 15Z"/><path fill="#001838" opacity=".26" d="M16 15 30 8V24L16 31Z"/><path fill="#fff" d="M8 11 22 4 25 5.5 11 12.5V20L8 18.5Z"/></svg>'
let mobile=false,W=0,H=0,clock=0,last=0,trays=[],robots=[],world=group(),gate,slats=[]
let laneCount=1,finish,advanceStage,bin=new Map(),stored=0
let demo=false,incoming=[],crateDepth=0,crateParts=[],multi=false,laneTags=[],phaseChanged,stationNames,elapsed=0
const depth=i=>multi?(i-(laneCount-1)/2)*(mobile?5.6:8.85):0
function lanePoint(u,i,sideOffset=depth(i)){
 if(!multi)return pt(u)
 // A shared infeed up to u=1, then a fan-out into the active runs.
 const split=T.MathUtils.smoothstep(u,1,2.72)*(1-T.MathUtils.smoothstep(u,7.16,8.85))
 const side=sideOffset*split
 const along=u<1?-9.4+(u-1)*3.2:u<3?-9.4+(u-1)*2.8:u<7?-3.8+(u-3)*2.48:6.12+(u-7)*3.15
 const p=mobile?new T.Vector3(side,0,along):new T.Vector3(along,0,.65+side)
 return p
}
const pin=Array.from({length:18},(_,i)=>names[i%6]).map(name=>{let el=document.createElement('div');view.append(el);el.className='pin';el.textContent=name;return el})
function pt(u){u=u<=2?u:u<7?2+(u-2)*.8:u-1;return mobile?new T.Vector3(0,0,(u-3.96)*3.25):new T.Vector3((u-3.6)*3.14,0,.65)}
const glowPane=glow('#e2effb');materials.pane=glowPane
const nightColors={
 '#c4d1df':'#1c2739','#96acc1':'#2c3b51','#839db7':'#1c2e45','#95abc1':'#263851',
 '#506681':'#364d69','#b2c5da':'#405978','#adc1d2':'#405978','#58718e':'#344b69',
 '#455f78':'#293e57','#718ba2':'#425572','#6a829f':'#374d68','#859db4':'#324663',
 '#667f99':'#455f7b','#5a7892':'#203044','#fff1ae':'#786532','#fff6c4':'#806836'
}
function paintFactory(){
 const dark=document.documentElement.dataset.tema==='escuro'
 glowPane.color.set(dark?'#263e5d':'#e2effb')
 for(const [day,night] of Object.entries(nightColors))mat(day).color.set(dark?night:day)
 dirty=true
}
window.addEventListener('factory-theme',paintFactory)
// Seven pallets end just before the PO gate. Leave room for the departing trays.
const feedCenter=-17,feedPitch=1.92
let pallets=[]
function feedX(i){
 if(mobile)return ((Math.min(4,incoming.length)-1)/2-i)*3.3
 const last=moving.length-1
 const travel=elapsed-last*1.43
 const tail=demo&&last>=0&&!reducedMotion.matches?lanePoint(travel<0?.38+travel*.51:.38+2.62*travel/3.25,last).x-moving[last].tray.scale.x*(moving[last].buttons.length*.91+.18)/2:0
 return Math.min(feedPitch*3,tail-feedCenter-1.07)-i*feedPitch
}
const green=new T.Color('#0bb393')
function releaseBox(box){
 scene.remove(box)
 box.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
}
// Keep delivered meshes outside the rebuilt floor and the disposable run trays.
function receive(id,entry,lane,approach=0){
 if(bin.has(id))return
 const box=entry?.b||clone('pacote')
 let flight=null
 if(entry){
  const u=box.parent.userData.u
  const offset=box.position.x*box.parent.scale.x
  scene.attach(box)
  flight={start:box.position.clone(),scale:box.scale.x,base:box.children[0].material.color.clone(),at:clock,approach,u,lane,offset,side:depth(lane)}
  entry.hit.hidden=true
 }else{
  box.children[0].material=mat('#0bb393').clone()
  shadow(box);scene.add(box)
 }
 bin.set(id,{box,flight})
}
function syncBin(ids,count,animate){
 const wanted=new Set(ids)
 for(let i=ids.length;i<count;i++)wanted.add('unknown-'+i)
 for(const [id,entry] of bin){
  if(!wanted.has(id)){releaseBox(entry.box);bin.delete(id)}
  else if(!animate&&entry.flight){entry.flight=null;entry.box.children[0].material.color.copy(green)}
 }
 if(animate)for(const [lane,m] of moving.entries()){
  for(const entry of m.buttons){
   const id=entry.hit.dataset.issue
   if(wanted.has(id)&&entry.b.parent===m.tray)receive(id,entry,lane,1.45)
  }
 }
 for(const id of wanted)receive(id)
 stored=bin.size
}
function arrange(dt,still){
 const {depth,scale}=BeltData.capacity(stored)
 const target=(mobile?1.12:1)*depth
 crateDepth=still||!crateDepth||Math.abs(target-crateDepth)<.01?target:crateDepth+(target-crateDepth)*Math.min(1,dt*7)
 for(const {part,factor,stretch} of crateParts){
  part.position.z=crateDepth*factor
  if(stretch)part.scale.z=crateDepth
 }
 const cols=Math.ceil(4/scale),rows=Math.max(2,Math.ceil(stored/cols))
 let i=0
 const center=lanePoint(9.72,0)
 for(const parcel of bin.values()){
  const {box,flight}=parcel
  const size=Math.min(3.1/cols,(crateDepth-.28)/rows)*1.13
  const x=((i%cols+.5)/cols-.5)*3.05,z=((Math.floor(i/cols)+.5)/rows-.5)*(crateDepth-.22)
  const slot=new T.Vector3(center.x+(mobile?-z:x),.67,center.z+(mobile?x:z))
  i++
  if(!flight){
   // Make room for a new row without snapping the previous parcels into place.
   const blend=still||!parcel.placed?1:Math.min(1,dt*10)
   box.position.lerp(slot,blend);box.scale.setScalar(box.scale.x+(size-box.scale.x)*blend)
   parcel.placed=true
   continue
  }
  const {start,base,scale:initial,at,approach}=flight
  const age=clock-at
  const route=T.MathUtils.smoothstep(age,0,approach||1)
  const drop=T.MathUtils.smoothstep(age-approach,0,.84)
  const edge=lanePoint(9,0)
  edge.x+=flight.offset;edge.y=start.y
  if(approach){
   // A live receipt can skip intermediate publications. Start at the actual last pose.
   const path=lanePoint(flight.u+(9-flight.u)*route,flight.lane,flight.side)
   path.x+=flight.offset
   path.y=start.y
   box.position.copy(start).lerp(path,Math.min(1,route*5))
  }else box.position.copy(start)
  if(drop>0)box.position.copy(approach?edge:start).lerp(slot,drop)
  box.position.y+=4*drop*(1-drop)*.66
  box.scale.setScalar(initial+(size-initial)*drop)
  const tint=approach ? .82*T.MathUtils.smoothstep(flight.u+(9-flight.u)*route,7.3,9)+.18*drop : drop
  box.children[0].material.color.copy(base).lerp(green,tint)
  if(drop===1){parcel.flight=null;parcel.placed=true}
 }
 const roadmap=view.querySelector('.belt-roadmap')
 const buttons=roadmap.querySelectorAll('button:not(.belt-extra)')
 let shown=0
 buttons.forEach((el,i)=>{
  if(i>pallets.length){el.hidden=true;return}
  const dx=i?feedX(i-1):0
  if(i)pallets[i-1].position.x=dx
  const x=(mobile?-.65:feedCenter)+dx
  el.hidden=!mobile&&x<-23
  if(i&&!el.hidden)shown++
  const [l,t]=project(new T.Vector3(x,i?.24:3.72,mobile?(i?-15.9:-18.2):(i?2.18:.65)))
  el.style.left=l+'px';el.style.top=t+'px'
 })
 roadmap.onVisibleStages(shown)
 roadmap.lastElementChild.style.top=buttons[0].style.top
}
function build(){
 scene.remove(world)
 const used=new Set()
 world.traverse(o=>{if(o.geometry&&o.geometry!==cube)used.add(o.geometry);if(o.material&&!Object.values(materials).includes(o.material)&&o.material!==flat)used.add(o.material)})
 used.forEach(x=>{x.map?.dispose();x.dispose()});world=group();robots=[];slats=[]
 let floor=new T.Mesh(new T.PlaneGeometry(65,65),flat);floor.rotation.x=-Math.PI/2;floor.position.y=-.06;floor.receiveShadow=true;world.add(floor)
 // Rear windows, factory columns, safety rails and floor joints
 let far=mobile?(multi?-19.4:-13.1):multi?-13.5:-6.75
 block(world,0,-.17,0,55,.21,52,'#c4d1df',false)
 for(let i=-10;i<=10;i++){
 block(world,i*2.5,-.06,0,.014,.011,33,'#96acc1',false)
 block(world,0,-.06,i*2.5,52,.011,.014,'#96acc1',false)
 }
 block(world,0,3,far-.32,54,8,.3,'#839db7',false)
 block(world,0,.9,far,54,1.86,.3,'#95abc1',false)
 block(world,0,1.86,far+.06,54,.09,.38,'#506681',false)
 for(let i=-7;i<=7;i++){
 let x=i*3.55
 block(world,x,3.83,far-.12,3.39,3.8,.09,glowPane,false)
 block(world,x,3.83,far, .047,3.85,.07,'#b2c5da',false)
 block(world,x,3.33,far,3.44,.07,.09,'#adc1d2',false)
 block(world,x+1.77,2.6,far, .18,6,.33,'#58718e',false)
 block(world,x+1.77,.54,far+.04,.36,1.15,.48,'#455f78',false)
 block(world,x+1.77,1.11,far+.04,.36,.12,.48,'#ffac26',false)
 }
 for(let j=0;j<2;j++)block(world,0,.59+j*.22,far+.25,54,.092,.12,j?'#718ba2':'#6a829f',false)
 if(!mobile){
 for(let i=0;i<3;i++){
 let x=-11.7+i*1.36
 block(world,x,.7,far+1.88,1.27,1.4,1.12,'#859db4',false)
 block(world,x,1.4,far+1.88,1.31,.08,1.17,'#667f99',false)
 for(let j=0;j<4;j++)block(world,x,.45+j*.13,far+2.45,.77,.05,.04,'#5a7892',false)
 block(world,x+.36,1.13,far+2.45,.14,.11,.05,'#39dbb9',false)
 }
 for(let side of [-1,1]){
 let x=side*11.1
 for(let j=-2;j<=2;j++)block(world,x+j*.97,.42,multi?11.4:8.72,.074,.88,.08,'#486782',false)
 for(let j=0;j<2;j++)block(world,x,.49+j*.38,multi?11.4:8.72,4.05,.074,.09,'#ffb329',false)
 }
 if(!multi)for(let j=0;j<54;j++){
 let p=pt(-.4+j*.16);block(world,p.x,-.047,p.z+1.55,.33,.018,.066,'#fff6c4',false)
 }
 sign(world,10.1,3.14,far+.48,4.25,1.21,'C R A F T O R I O',snow,'#35526f')
 }else{
 for(let side of [-1,1])for(let j=0;j<34;j++)block(world,side*3.8,-.04,j*.69-11,.07,.02,.42,'#fff1ae',false)
 }
 if(multi&&laneCount>1){
  // A single raised transfer plate covers intersecting rollers at the exit.
  const end=lanePoint(8.73,0)
  const plate=group(world,end.x,.956,end.z)
  if(mobile)plate.rotation.y=-Math.PI/2
  const disc=new T.Mesh(new T.CylinderGeometry(1,1.02,.06,48),mat('#185755'))
  disc.scale.set(1.23,1,mobile?1.5:1.04);plate.add(disc)
  for(const x of [-.44,.12])for(const dir of [-1,1]){
   block(plate,x,.04,dir*.19,.59,.026,.09,mint,false).rotation.y=dir*.73
  }
  const joint=lanePoint(1.27,(laneCount-1)/2)
  const disk=new T.Mesh(new T.CylinderGeometry(mobile?1.65:1.14,mobile?1.65:1.14,.14,40),mat(metal))
  disk.position.set(joint.x,.89,joint.z);world.add(disk)
  const hub=group(world,joint.x,.975,joint.z)
  if(mobile)hub.rotation.y=-Math.PI/2
  for(const side of [-1,0,1]){
   const arrow=group(hub,.05,0,0)
   arrow.rotation.y=side*1.05
   block(arrow,.45,0,0,.65,.03,.08,mint,false)
   for(const dir of [-1,1])block(arrow,.68,0,dir*.1,.29,.03,.08,mint,false).rotation.y=dir*.76
  }
 }
 if(multi){
  // Hold grouped stage pallets on the input conveyor until the PO admits a run.
  pallets=[]
  const feed=group(world,mobile?-.65:feedCenter,0,mobile?-17.38:.65)
  const width=mobile?14:7*feedPitch
  block(feed,0,.55,0,width,.56,2.3,ink)
  for(let i=0;i<36;i++)block(feed,(i-17.5)*width/36,.88,0,width/40,.13,2.2,i%4?steel:'#9eafc4')
  for(const side of [-1,1])block(feed,0,.91,side*1.12,width,.16,.12,'#ffad27')
  incoming.slice(0,mobile?4:7).forEach((count,i)=>{
   const x=feedX(i)
   const rack=group(feed,x,1,0)
   pallets.push(rack)
   block(rack,0,0,0,mobile?2.8:1.65,.14,1.94,metal)
   const cols=mobile?4:2
   for(let k=0;k<Math.min(count,cols*6);k++){
    const box=clone('pacote')
    box.scale.setScalar(.78);box.children[0].material=mat(colors[i%colors.length])
    box.position.set((k%cols-(Math.min(cols,count)-1)/2)*.68,.36+Math.floor(k/(cols*2))*.56,count<=cols?0:.43-Math.floor(k/cols)%2*.86)
    rack.add(box)
   }
   shadow(rack)
  })
  const pos=lanePoint(9.72,0),crate=group(world,pos.x,0,pos.z)
  if(mobile)crate.rotation.y=-Math.PI/2
  crateParts=[];crateDepth=0
  const wall=(x,y,factor,w,h,d,color)=>{
   const part=block(crate,x,y,0,w,h,d||1,color)
   crateParts.push({part,factor,stretch:!d})
  }
  wall(0,.18,0,3.45,.36,0,ink)
  for(const side of [-1,1]){
   wall(0,.61,side/2,3.45,.88,.15,metal)
   wall(0,1.08,side/2,3.56,.12,.2,mint)
   wall(side*1.67,.62,0,.14,.91,0,metal)
   wall(side*1.67,1.08,0,.2,.12,0,mint)
  }
  shadow(crate)
 }
 for(let lane=0;lane<(multi?laneCount:1);lane++){
 const point=u=>lanePoint(u,lane)
 let start=multi?(lane===0?(mobile?-1.17:.72):1.05):mobile?.61:-.48,end=multi?(lane===0?9:8.82):8.28,n=multi?155:mobile?83:96,span=(end-start)/n
 let trackWidth=mobile?(multi?2.85:3.15):1.55
 for(let i=0;i<n;i++){
 let u=start+(i+.5)*span,p=point(u),q=point(u+span).sub(p),s=group(world,p.x,0,p.z)
 s.rotation.y=-Math.atan2(q.z,q.x)
 if(multi)s.position.y=-lane*.009-(i%2)*.002
 block(s,0,.56,0,q.length()*1.05,.51,trackWidth,ink,false)
 let sl=block(s,0,.877,0,q.length()*.91,.135,trackWidth-.1,i%4?'#859bb2':'#a9bace',false)
 slats.push([sl,q.length(),lane])
 for(let side of [-1,1]){
 block(s,0,.816,side*trackWidth*.5,q.length()*1.21,.17,.13,multi&&u>7.3?'#0eb898':u<2.5?'#ffae27':'#ff6028',false)
 if(i%5===0){block(s,0,.26,side*(trackWidth*.5-.1),.19,.55,.18,metal);block(s,0,.06,side*(trackWidth*.5-.1),.36,.1,.33,ink)}
 }
 }
 for(let i=0;i<names.length;i++){
 if(multi&&i===0&&lane!==0)continue
 let u=multi&&i===0?.36:i+2,p=point(u),dir=multi?-1:i%2?1:-1
 let x=mobile?p.x+dir*2.45:p.x,z=mobile?p.z-.05:p.z-1.61
 let stand=group(world,x,0,z)
 block(stand,0,.35,0,1.89,.68,1.51,metal);block(stand,0,.73,0,1.96,.13,1.59,palette[i])
 let bot=clone(['po','escritor','desenvolvimento','revisao','teste','seguranca'][i]);stand.add(bot);bot.position.y=.82;bot.scale.setScalar(i===0?1.27:mobile?1.04:1.12)
 let bits=bot.children.slice(),head=group(bot,0,1.44,0)
 for(let j of [3,4,5,8,11,12]){bits[j].position.y-=1.44;head.add(bits[j])}
 for(let j of [1,6,9,12])bits[j].material=mat(palette[i])
 bot.rotation.y=mobile?-dir*.93:.15
 shadow(stand)
 robots.push({bot,head,bits,x,z,index:lane*6+i})
 }
 if(multi&&lane!==0)continue
 let p=point(multi?.91:2.53),g=group(world,p.x,0,p.z);g.rotation.y=mobile?-Math.PI/2:0
 block(g,0,.99,trackWidth/2+.1,.32,1.95,.33,ink)
 gate=group(g,0,1.83,trackWidth/2+.1)
 block(gate,0,0,-trackWidth/2,.15,.17,trackWidth+.2,snow)
 for(let i=0;i<trackWidth;i+=.4)block(gate,0,0,-i,.16,.18,.2,'#fd552b')
 let lip=point(multi?9:8.31);block(world,lip.x,.74,lip.z,mobile?trackWidth+.06:.19,.33,mobile?.19:1.72,'#16c6ad')
}
}
function clearTrays(){
 for(let tray of trays){scene.remove(tray);tray.traverse(o=>{if(o.geometry&&o.geometry!==cube)o.geometry.dispose();if(o.material&&!Object.values(materials).includes(o.material)){o.material.map?.dispose();o.material.dispose()}})}
 trays=[]
}
let paused=true,visible=true,dirty=true,key='',moving=[],flights=[],stations=[],lastIds=[],origin=null
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
reducedMotion.addEventListener('change',()=>{dirty=true})
const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dirty=true})
observer.observe(view)
function load(groups,animate){
 const prev=new Map(trays.map(t=>[t.name,t.userData.u]))
 clearTrays()
 const hits=new Map([...view.querySelectorAll('.belt-hit')].map(el=>[el.dataset.issue,el]))
 moving=[]
 for(const g of groups){
  const tray=group(),count=g.ids.length,w=count*.91+.18
  tray.name=g.ids.join(',')
  // Compress the whole tray, keeping a separate labelled box for each issue.
  const peers=!multi&&g.phase?groups.filter(x=>x.phase===g.phase):[g]
  const span=(multi?3:2.4)/peers.length
  const offset=(peers.indexOf(g)-(peers.length-1)/2)*span
  tray.scale.setScalar(Math.min(1,(span-.08)/w))
  const buttons=[]
  block(tray,0,.069,0,w,.13,1.02,g.phase?'#12385b':'#324f78')
  block(tray,0,.076,.515,w,.074,.036,g.phase?'#00ffd0':'#8ca4be')
  g.ids.forEach((id,j)=>{
   const b=clone('pacote'),scale=sizes[(g.levels[j]||3)-1]
   const state=g.states?.[j]
   b.children[0].material=mat(state==='refine'?'#16bc60':state==='held'?'#814ed4':state==='conflict'?'#df4258':g.gate?'#edac18':g.phase?'#ff6924':'#5185e3')
   if(multi)b.children[0].material=b.children[0].material.clone()
   b.scale.setScalar(scale);b.position.set((j-(count-1)/2)*.91,.14+.348*scale,0)
   const hit=hits.get(id)||document.createElement('button')
   hits.delete(id)
   hit.type='button';hit.className='belt-hit';hit.dataset.issue=id
   hit.setAttribute('aria-label','Issue '+id)
   if(!hit.isConnected)view.append(hit)
   buttons.push({hit,b,base:b.children[0].material.color.clone()})
   tray.add(b);sign(b,0,-.02,.352,.65,.25,id,ink,snow)
  })
  shadow(tray);trays.push(tray)
  const target=g.phase?2+g.phase:2-g.queueIndex
  const from=animate?(prev.get(tray.name)??(multi&&g.phase?.35:g.phase===1?2:target)):target
  tray.userData.u=from
  moving.push({tray,buttons,offset,from,target,phase:g.phase,progress:from===target?1:0})
 }
 hits.forEach(el=>el.remove())
}
function project(p){p.project(cam);return [(p.x+1)*W/2,(1-p.y)*H/2]}
function fly(el,u,out){
 if(!el||!W||!visible||reducedMotion.matches||paused)return
 const bounds=el.getBoundingClientRect(),row=el.parentElement.getBoundingClientRect()
 if(bounds.left>=row.right||bounds.right<=row.left)return
 const dot=document.createElement('div')
 dot.className='belt-flight';dot.innerHTML=out?icon:icon.replace('#1fcba4','#5185e3')
 dot.setAttribute('aria-hidden','true');view.parentElement.append(dot)
 flights.push({dot,el,u,out,p:0})
}
function clearFlights(){flights.forEach(f=>f.dot.remove());flights=[]}
function draw(now){
 requestAnimationFrame(draw)
 if(!visible||document.hidden||now-last<33)return
 let dt=Math.min(.08,(now-last)/1000);last=now
 if(!view.clientWidth)return
 const still=paused||reducedMotion.matches
 if(W!==view.clientWidth||H!==view.clientHeight){
 W=view.clientWidth;H=view.clientHeight;mobile=innerWidth<=720
 r.setPixelRatio(Math.min(1.75,devicePixelRatio));r.setSize(W,H,false);build();paintFactory()
 let w=multi?(mobile?Math.max(18.4,28*W/H):Math.max(41,19*W/H)):mobile?Math.max(8.25,18.6*W/H):26.7,h=w*H/W
 Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix()
 const cx=multi?(mobile?-.65:-3.5):0
 cam.position.set(cx,mobile?30:multi?23:19,30);cam.lookAt(cx,mobile?1:2.13,0);cam.updateMatrixWorld()
 }
 if(!dirty&&still)return
 if(!dirty&&!stations.length&&!flights.length&&!moving.some(m=>m.progress<1)){
  const settled=!multi||crateDepth===BeltData.capacity(stored).depth*(mobile?1.12:1)
  if(settled&&![...bin.values()].some(p=>p.flight))return
 }
 dirty=false
 if(!still&&(!demo||!view.querySelector('.belt-hit[aria-describedby]'))){clock+=dt;elapsed+=dt}
 if(multi){
  arrange(dt,still)
  if(demo&&!still&&elapsed>16+(laneCount-1)*2.4){advanceStage();return}
  const target=lanePoint(9.72,0);target.y=1.7
  const [bx,by]=project(target)
  const out=view.querySelector('.belt-ready')
  out.style.left=Math.min(bx,W-out.offsetWidth/2-6)+'px';out.style.top=(mobile?by+W*.12:by+W*(.025+crateDepth*.007))+'px'
 }
 let lift=0
 for(const [lane,m] of moving.entries()){
  m.progress=still?1:Math.min(1,m.progress+dt/.53)
  let u=m.from+(m.target-m.from)*T.MathUtils.smoothstep(m.progress,0,1)
  if(demo){
   // Only the stage preview cycles. Real publications and replay keep their own clocks.
   const time=elapsed
   const departure=lane*1.43
   const travel=time-departure
   const step=1.66+lane*.18
   const progress=Math.max(0,(travel-3.25)/step)
   const fraction=progress%1
   const phase=reducedMotion.matches?m.phase:travel<3.25?0:Math.min(6,1+Math.floor(progress))
   if(reducedMotion.matches)u=2+phase
   else if(travel<3.25){
    // Trays enter the junction one by one without crossing on the common track.
    u=travel<0?.38+travel*.51:.38+2.62*(travel/3.25)
   }else u=Math.min(7,2+phase+T.MathUtils.smoothstep(fraction,.48,1))
   const exit=travel-3.25-step*5
   if(phase===6){
    u=7+2*T.MathUtils.smoothstep(exit,0,1.65)
    if(exit>=1.65&&!m.released){
     m.released=true
     for(const entry of m.buttons)receive(entry.hit.dataset.issue,entry,lane)
     stored=bin.size
     arrange(0,still)
    }
    if(m.released&&!m.done&&m.buttons.every(({hit})=>!bin.get(hit.dataset.issue)?.flight)){
     m.done=true
     finish(m.buttons.map(({hit})=>hit.dataset.issue))
    }
   }
   const current=phase
   const name=travel<0&&!reducedMotion.matches?(stationNames[1]==='Tests'?'Queued':'Na fila'):phase===6?(m.done?(stationNames[1]==='Tests'?'✓ Done':'✓ Pronta'):'Merge'):stationNames[current]
   if(stations[lane]!==current||laneTags[lane].lastChild.textContent!==name){
    stations[lane]=current
    laneTags[lane].lastChild.textContent=name
    phaseChanged(lane,current,name)
    r.domElement.setAttribute('aria-label',laneTags.map(el=>[...el.children].map(span=>span.textContent).join(' · ')).join(', '))
   }
  }
  m.tray.userData.u=u
  const p=lanePoint(u,lane)
  m.tray.position.set(p.x+(mobile?0:m.offset),.948,p.z+(mobile?m.offset:0))
  if(demo&&!m.released){
   const tint=.82*T.MathUtils.smoothstep(u,7.3,9)
   for(const {b,base} of m.buttons)b.children[0].material.color.copy(base).lerp(green,tint)
  }
  m.tray.visible=multi?!m.released:u>=(mobile?.92:-.07)
  for(const {hit,b} of m.buttons){
   hit.hidden=!m.tray.visible
   if(hit.hidden)continue
   const [x,y]=project(b.getWorldPosition(new T.Vector3()))
   const size=m.tray.scale.x*W/(cam.right-cam.left)
   hit.style.left=x+'px';hit.style.top=y+'px'
   hit.style.width=Math.max(12,size*.9)+'px';hit.style.height=Math.max(18,size*1.08)+'px'
  }
  if(m.from<=2&&m.target>2&&m.progress<1)lift=Math.max(lift,Math.sin(Math.min(1,m.progress*1.6)*Math.PI)*1.5)
 }
 gate.rotation.x=demo?(reducedMotion.matches?0:1.5*T.MathUtils.smoothstep(elapsed,0,.46)*(1-T.MathUtils.smoothstep(elapsed,1.48+(laneCount-1)*1.43,1.9+(laneCount-1)*1.43))):lift
 for(let [sl,d,lane] of slats)sl.position.x=(stations.length?clock*(multi?1.6+lane*.16:2)%1:0)*d
 robots.forEach(({bot,head,bits,x,z,index:j})=>{
 let active=multi?(j===0?stations.includes(0):stations[Math.floor(j/6)]===j%6):stations.includes(j),work=active&&!still,t=clock*5+j*.7
 head.rotation.x=active?.27:.02;head.rotation.y=work?.16*Math.sin(t):0
 for(let a of [6,9]){let angle=active?.93+(work?.34*Math.sin(t+(a===6?0:3)):0):.28
 let arm=bits[a],hand=bits[a+1];arm.rotation.x=-angle;arm.position.y=1.02-Math.cos(angle)*.275;arm.position.z=Math.sin(angle)*.275
 hand.position.y=1.02-Math.cos(angle)*.55;hand.position.z=Math.sin(angle)*.55}
 let [l,top]=project(new T.Vector3(x,mobile?.37:3.97,z+(mobile?.98:0)))
 let b=pin[j]
 if(multi&&j===0)b.textContent='PO'
 b.hidden=multi&&mobile&&j!==6;b.classList.toggle('on',active);b.style.left=l+'px';b.style.top=top+'px'
 })
 flights=flights.filter(f=>{
  f.p+=dt/.52
  if(still||f.p>=1||!f.el.isConnected){f.dot.remove();return false}
  const end=f.el.getBoundingClientRect(),rect=view.getBoundingClientRect(),base=view.parentElement.getBoundingClientRect()
  const point=pt(f.u);point.y=1.3
  const [x,y]=project(point),p=f.out?f.p:1-f.p
  const left=(rect.left+x)*(1-p)+(end.left+end.width/2)*p-base.left
  const top=(rect.top+y)*(1-p)+(end.top+end.height/2)*p-base.top
  f.dot.style.transform='translate('+(left-14)+'px,'+(top-14-30*Math.sin(p*Math.PI))+'px)'
  return true
 })
 r.render(scene,cam)
}
requestAnimationFrame(draw)
return function update({groups,labels,stopped,receipts,stock,reset,multi:parallel=false,phaseChanged:onPhase,demo:simulate,incoming:feed,lanes,delivered,advance,readyCount,readyIds}){
 const rebuild=demo!==simulate||incoming.join()!==feed.join()
 const continuous=parallel&&multi&&demo===simulate&&!reset
 if(!simulate||!continuous)syncBin(parallel?readyIds:[],parallel?readyCount:0,continuous&&!stopped&&!reducedMotion.matches)
 demo=simulate;incoming=feed
 if(parallel&&rebuild)W=0
 finish=delivered;advanceStage=advance
 if(parallel!==multi||parallel&&(reset||laneCount!==Math.max(1,groups.length)||laneTags.length!==groups.length||demo&&rebuild)){
  laneCount=parallel?Math.max(1,groups.length):1
  multi=parallel;W=0;elapsed=0;reset=true
  laneTags.forEach(tag=>tag.remove());laneTags=[]
  if(multi)groups.forEach((g,i)=>{
   const tag=document.createElement('div')
   tag.className='belt-lane'
   for(const text of ['E'+g.run,g.ids.join('  '),'']){
    const span=document.createElement('span');span.textContent=text;tag.append(span)
   }
   laneTags.push(tag);lanes.append(tag)
  })
 }
 stationNames=labels;phaseChanged=onPhase

 paused=stopped;dirty=true
 if(reset||paused)clearFlights()
 if(multi){
  stations=demo?[]:groups.map(g=>g.gate?-1:g.phase)
  if(!demo)groups.forEach((g,i)=>{
   const tag=laneTags[i],en=labels[1]==='Plan'
   tag.children[0].textContent=(g.num!=null?'S'+g.num+' · ':'')+'E'+(g.run??i+1)
   tag.children[1].textContent=g.ids.join(' ')
   tag.lastChild.textContent=g.gate?(en?'Human gate':'Aguarda aprovação'):labels[g.phase]||g.label
  })
 }
 else stations=groups.filter(g=>g.phase&&!g.gate).map(g=>g.phase)
 if(groups.some(g=>g.states?.includes('refine')))stations.push(0)
 pin.forEach((b,i)=>{b.hidden=multi?(i>=laneCount*6||i===6||i===12):i>=6;b.textContent=labels[i%6]})
 if(!demo)r.domElement.setAttribute('aria-label',labels.join(' → ')+' · '+groups.map(g=>g.ids.join(' + ')+(g.phase?' '+labels[g.phase]:'')).join(', '))
 const next=JSON.stringify(groups.map(g=>[g.ids,g.levels,g.phase,g.gate,g.states]))
 if(next!==key||reset){
  load(groups,!reset);key=next
  groups.filter(g=>!g.phase&&!lastIds.includes(g.ids[0])&&(!mobile||g.queueIndex<2)).forEach(g=>fly(stock.get(g.ids[0]),2-g.queueIndex,false))
  lastIds=groups.map(g=>g.ids[0])
 }
 if(!multi&&!reset&&origin){
  for(const [n,el] of receipts)if(!origin.has(n))fly(el,8.24,true)
 }
 origin=new Set(receipts.keys())
}
}
