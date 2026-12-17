// Local, illustrative snapshots. Never change the factory, roadmap or recording.
(function(root){
 const options=[
  ['stage165','Roadmap · Esteiras por etapa','Roadmap · Conveyors by stage'],
  ['parallel','Execuções paralelas','Parallel runs'],
  ['gate','Aguarda decisão humana','Human gate'],
  ['refine','PO refinando','PO refining'],
  ['chain','Issues encadeadas','Issue dependencies'],
  ['conflict','Conflito de arquivos','File conflict'],
  ['shared','Mesma estação','Same station'],
  ['done','Entrega parcial','Partial delivery']
 ]
 const plan=[
  [['#927','#928','#929'],['#1010'],['#1008']],
  [['#1101','#1102'],['#1103']],
  [['#1104','#1105']],
  [['#1106'],['#1107','#1108'],['#1109']],
  [['#1110'],['#1111']]
 ]
 function example(key,en,index=0){
  const t=(a,b)=>en?b:a
  if(key==='stage165'){
   const titles={'#927':'Put the whole factory on one account from its menu','#928':'Make it clear that exclusive use is on','#929':'Use accounts and distribution comfortably','#1010':"Record failures that reach the app’s channels and notices",'#1008':'Record when the previous engine stopped'}
   const groups=plan[index]
   for(const n of groups.flat())titles[n]??=t('Issue de exemplo ','Sample issue ')+n
   const items=Object.fromEntries(Object.keys(titles).map((id,i)=>[id,{complexity:[3,2,2,3,2][i],refine:'ready'}]))
   return {titles,board:{items},yard:{stages:[{roadmapStage:165+index,items:groups.map(n=>({n,s:'running',t:titles[n[0]]}))}]},
    slots:groups.map(([n],i)=>({n,stage:[1,2,3][i]})),delivered:{numbers:[],today:0},
    note:t('O PO organiza as issues em uma única fila de etapas. A etapa 165 libera três execuções em paralelo. A 166 aguarda as três terminarem.','The PO organizes issues into a single queue of stages. Stage 165 starts three parallel runs. Stage 166 waits for all three.')}
  }
  const titles={
   '#101':t('Gerar o PDF do relatório mensal','Generate the monthly report PDF'),
   '#102':t('Manter os filtros no PDF','Preserve filters in the PDF'),
   '#103':t('Autorizar o download por perfil','Authorize downloads by role'),
   '#104':t('Definir o período padrão do relatório','Set the default reporting period'),
   '#105':t('Adicionar o botão de download','Add the download button'),
   '#106':t('Registrar o download no histórico','Log downloads in history')
  }
  const items={}
  Object.keys(titles).forEach((id,i)=>items[id]={complexity:[3,2,4,2,3,1][i],epic:'#100',deps:[],refine:'ready'})
  const run=(ids,s)=>({n:ids,t:titles[ids[0]],s})
  const runs=[run(['#101','#102'],'running'),run(['#103'],'running'),run(['#104'],'waiting'),run(['#105'],'waiting'),run(['#106'],'waiting')]
  const slots=[{n:'#101',stage:1},{n:'#103',stage:2}]
  let note=t('Duas bandejas em andamento. A primeira leva duas issues e a segunda leva uma.','Two runs are active. The first carries two issues and the second carries one.')
  const delivered={numbers:[],today:0}
  if(key==='gate'){
   slots[0].gate=true
   note=t('A bandeja amarela aguarda uma pessoa decidir se os filtros podem aparecer no PDF. A revisão de #103 continua.','The yellow tray waits for approval to show filters in the PDF. Review of #103 continues.')
  }
  if(key==='refine'){
   items['#104'].refine='active'
   note=t('O PO confere os critérios de #104 antes da execução. O refinamento não ocupa uma vaga de desenvolvimento.','The PO checks #104 before it starts. Refinement takes no development slot.')
  }
  if(key==='chain'){
   for(const [id,dep] of [['#104','#101'],['#105','#104'],['#106','#105']])Object.assign(items[id],{deps:[dep],waits:[dep],held:true})
   note=t('A #104 espera pela #101. Depois vêm #105 e #106, cada uma dependente da anterior.','Issue #104 waits for #101. Next come #105 and #106, each depending on the preceding issue.')
  }
  if(key==='conflict'){
   Object.assign(items['#104'],{conflict:true,held:true,waits:['#101'],files:['reports/filters.ts']})
   note=t('A #104 espera pela #101 porque ambas alteram reports/filters.ts.','Issue #104 waits for #101 because both change reports/filters.ts.')
  }
  if(key==='shared'){
   slots[1].stage=1
   note=t('As duas execuções estão em Código. Cada bandeja mantém suas próprias caixas.','Both runs are coding. Each tray keeps its own boxes.')
  }
  if(key==='done'){
   slots.shift();runs[0].s='done';delivered.numbers=[101,102];delivered.today=2
   note=t('A primeira bandeja entregou #101 e #102. O stage 42 segue aberto com #103 em revisão e outras issues na fila.','The first tray delivered #101 and #102. Stage 42 remains open with #103 in review and other issues queued.')
  }
  return {slots,board:{items},titles,yard:{stages:[{roadmapStage:42,items:runs}]},delivered,note}
 }
 // Jumping to a stage reconstructs the deliveries from the preceding stages.
 function deliveriesBefore(index,now=Date.now()){
  const history=new Map(Array.from({length:8},(_,i)=>['#'+(916+i),now-(8-i)*2*3600000]))
  plan.slice(0,index).forEach((runs,i)=>{
   for(const id of runs.flat())history.set(id,now-(index-i)*60000)
  })
  return history
 }
 root.BeltExamples={options,example,plan,deliveriesBefore}
})(typeof window==='undefined'?module.exports:window)
