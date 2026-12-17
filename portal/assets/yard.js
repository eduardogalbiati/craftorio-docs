/* Compact yard. The upper tracks are initiatives, the lower ones are actual execution slots. */
window.Yard=(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let focusId,classic=false,mode='map';
  function render(f,lang,plan){
    const root=$(plan?'yard-plan':'yard-now'), board=f.board;
    const en=lang==='en', t=(a,b)=>en?b:a;
    const available=!!board?.items && !f.release && f.slots.length===3;
    const enabled=available&&(plan||!classic);
    if(!plan||enabled)document.body.classList.toggle('yard-on',enabled&&!plan);
    root.hidden=!enabled;
    root.parentElement.classList.toggle('yard-active',enabled);
    if(!plan){
      const back=$('yard-return');back.hidden=!available||!classic;
      back.textContent=t('\u2190 Voltar ao p\u00e1tio','\u2190 Back to yard');
      back.onclick=()=>{classic=false;mode='map';render(f,lang,false)};
    }
    if(!enabled)return false;
    const names={'#898':t('Contas','Accounts'),'#998':t('Eventos','Events'),'#1034':t('Correções','Fixes')};
    const key=x=>names[x.epic]||x.epic||(x.bug?t('Correções','Fixes'):t('Outras','Other'));
    const rows=[],byId=new Map();
    function add(n,item,slot){
      const x={...(board.items[n]||{}),n,item,slot,title:slot?.title||item?.t||f.titles?.[n]||n};
      if(!byId.has(n))rows.push(x);
      byId.set(n,x);
    }
    for(const slot of f.slots)if(slot)add(slot.n,null,slot);
    for(const s of f.yard.stages||[])for(const item of s.items){
      if(['done','skipped'].includes(item.s))continue;
      for(const n of item.n)if(!byId.has(n))add(n,item,null);
    }
    const wait=x=>x.waits?.length?x.waits:x.item?.wait||[];
    const blocked=x=>x.held||['failed','question'].includes(x.refine)||['issue','gate','branch'].includes(x.item?.why);
    const refine=x=>({pending:t('↻ Ao iniciar','↻ On pull'),active:t('Refinando','Refining'),failed:t('Falha no refino','Refinement failed'),question:t('Há uma dúvida','Question'),ready:t('✓ Refinada','✓ Refined')})[x.refine]||'';
    const desc=x=>{
      if(x.slot)return x.slot.gate?t('Aguarda decisão humana','Waiting for approval'):x.slot.label;
      if(['active','failed','question'].includes(x.refine))return refine(x);
      if(x.review)return t('Revisar arquivos','Review files');
      if(blocked(x))return (wait(x).length?t('Espera ','Waiting for ')+wait(x).join(', '):t('Bloqueada','Blocked'))+(x.files?.length?' · '+x.files.join(', '):'');
      if(x.item?.s==='running')return t('Em andamento','In progress');
      return x.item?.why==='stage'?t('Etapa futura','Later stage'):t('Na fila','Queued');
    };
    const label=x=>key(x)+(x.epic&&x.epic!==key(x)?' · '+x.epic:'');
    const link=n=>'<a href="https://github.com/eduardogalbiati/craftorio/issues/'+Number(String(n).slice(1))+'" target="_blank" rel="noopener">'+esc(n)+'</a>';
    const deps=x=>x.deps?.map(link).join(' · ')||(x.deps?t('Nenhuma','None'):'—');
    const groups=[...new Set([t('Contas','Accounts'),t('Eventos','Events'),t('Correções','Fixes'),...rows.map(key)])];
    const active=rows.filter(x=>x.slot),queue=rows.filter(x=>!x.slot);
    const selected=byId.get(focusId)||queue.find(blocked)||active[0]||queue[0];
    const action=(name,title,pressed=false)=>'<button type="button" data-action="'+name+'" aria-pressed="'+pressed+'">'+title+'</button>';
    const cap=board.capacity;
    const count=cap?cap.used+'/'+cap.max+t(' em código',' coding')+' · '+cap.onCi+t(' em CI',' in CI'):active.length+' / '+f.slots.length+t(' slots ocupados',' slots occupied');
    const stale=Date.now()-Date.parse(f.updatedAt)>120000;
    const stamp=new Date(f.updatedAt).toLocaleTimeString(en?'en-GB':'pt-BR',{hour:'2-digit',minute:'2-digit'});
    const title=plan?t('Roadmap por frente','Roadmap by initiative'):t('Pátio e execução','Yard and execution');
    const header='<div class="yd-head"><div><strong>'+title+'</strong><small>'+ (f.status==='off'?t('Sem atividade','Inactive'):board.paused?t('Pausado','Paused'):count)+' · '+(stale?t('Última leitura ','Last read '):'')+esc(stamp)+'</small></div><div class="yd-buttons">'+(plan?'':action('map',t('Mapa','Map'),mode==='map')+action('list',t('Dependências','Dependencies'),mode==='list'))+'</div></div>';
    function table(){
      return '<div class="yd-list">'+groups.map(g=>{
        const subset=rows.filter(x=>key(x)===g);
        if(!subset.length)return '';
        return '<h3>'+esc(g)+' · '+subset.length+'</h3>'+subset.map(x=>
          '<article><div>'+link(x.n)+' <b>'+esc(x.title)+'</b></div><div class="'+(blocked(x)?'yd-bad':'')+'">'+esc(desc(x))+(refine(x)&&desc(x)!==refine(x)?' · '+esc(refine(x)):'')+'</div><small>'+esc(label(x))+(x.stage?' · '+t('Etapa ','Stage ')+x.stage:'')+' · '+t('Depende de ','Requires ')+deps(x)+'</small></article>').join('');
      }).join('')+'</div>';
    }
    function train(x,pos,run){
      const chain=!run&&(['stage','dep','branch'].includes(x.item?.why)||x.deps?.some(d=>byId.has(d)));
      const busy=!run&&x.refine==='active';
      const state=run?(x.slot.gate?'gate':'moving'):busy?'busy':blocked(x)?'blocked':'';
      const txt=run?'':busy?refine(x):blocked(x)?(wait(x)[0]?'\u23f3 '+wait(x)[0]:'!'):x.refine==='pending'?'↻':x.refine==='ready'?'✓':'';
      return '<button type="button" data-issue="'+esc(x.n)+'" class="yd-car '+state+(chain?' coupled':'')+'" aria-pressed="'+(x===selected)+'" aria-label="'+esc(x.n+' '+x.title+' '+desc(x)+' '+refine(x))+'" style="top:'+pos+'%"><i></i><span>'+esc(x.n)+'<small>'+esc(txt)+'</small></span></button>';
    }
    function map(){
      const refining=queue.filter(x=>x.refine==='active').length;
      const legend='<div class="yd-legend"><span><b>━</b> '+t('Sequência','Sequence')+'</span><span><em>●</em> '+t('Bloqueio','Blocked')+'</span><span>↻ '+(refining?refining+t(' refinando',' refining'):t('Ao iniciar','On pull'))+'</span>'+action('help',t('Legenda ⓘ','Key ⓘ'))+'</div>';
      const tracks=groups.slice(0,3).map(g=>{
        const q=queue.filter(x=>key(x)===g);
        const row=active.find(x=>key(x)===g)||q[0];
        const sub=esc(row?.epic||t('Sem \u00e9pico','No epic'))+(q.length>4?' '+action('list','+'+(q.length-4)+' \u2191'):'');
        return '<div class="yd-track"><div class="yd-name">'+esc(g)+'<small>'+sub+'</small></div><div class="yd-line">'+q.slice(0,4).map((x,k)=>train(x,85-24*k,false)).join('')+(!q.length?'<small class="yd-none">'+t('Sem fila','No queue')+'</small>':'')+'</div></div>';
      }).join('');
      const remaining=f.slots.map((slot,i)=>({slot,i}));
      const order=groups.slice(0,3).map(g=>{
        const idx=remaining.findIndex(v=>v.slot&&key(byId.get(v.slot.n))===g);
        return idx<0?null:remaining.splice(idx,1)[0];
      });
      const lanes=order.map(v=>v||remaining.shift()).map(({slot,i})=>{
        const row=slot&&byId.get(slot.n);
        const machine=f.lanes?.machine||0;
        const slotName=i<machine?'Slot '+(i+1):'PR '+(i-machine+1);
        return '<div class="yd-track"><div class="yd-line">'+f.stages.map((s,j)=>'<i class="yd-dot" style="top:'+(10+j*20)+'%"></i>').join('')+(row?train(row,10+20*Math.min(4,Math.max(0,slot.stage||0)),true):'')+'</div><div class="yd-name">'+slotName+' \u00b7 '+(row?esc(key(row)):t('Livre','Free'))+'</div></div>';
      }).join('');
      const stops=f.stages.map((s,j)=>'<span style="top:'+(10+j*20)+'%">'+esc(en?['Plan','Code','Review','Tests','Merge'][j]:s)+'</span>').join('');
      const x=selected;
      const detail=x?'<div class="yd-detail"><div>'+link(x.n)+' <b>'+esc(x.title)+'</b></div><small>'+esc(label(x))+' · '+t('Depende de ','Requires ')+deps(x)+'</small><div class="'+(blocked(x)?'yd-bad':'')+'">'+(refine(x)&&desc(x)!==refine(x)?'<span class="yd-ref">'+esc(refine(x))+'</span> \u00b7 ':'')+esc(desc(x))+'</div></div>':'';
      return legend+'<div class="yd-tracks">'+tracks+'</div><div class="yd-switch"><span>'+t('Agora','Now')+'</span></div><div class="yd-tracks yd-run">'+lanes+'<div class="yd-stops">'+stops+'</div></div>'+detail;
    }
    const prev=root.querySelector('.yd-list')?.scrollTop||0;
    const old=root.querySelector('dialog')?.open;
    const activeButton=root.contains(document.activeElement)?document.activeElement.dataset:null;
    const help='<dialog><div class="yd-head"><strong>'+t('Como ler os trilhos','Reading the tracks')+'</strong>'+action('close','×')+'</div>'+ (en?['Above Now, trains are grouped by initiative. The lowest train is first.','━ Yellow bar · dependency or later stage','● Red · blocked. Select a train to see why.','↻ On pull · the PO will review the issue before dispatch. A blue spinner means refinement is in progress, without using a slot.','✓ Refined · other checks still apply.','Below Now, each track is a slot. Green means running, yellow means human approval.']:['Acima de Agora, cada trilho é uma frente. O trem mais baixo é o primeiro da fila.','━ Barra amarela · depende de outra entrega ou de uma etapa anterior.','● Vermelho · bloqueio. Selecione o trem para ver o motivo.','↻ Ao iniciar · o PO vai revisar a issue. O anel azul girando indica refinamento em andamento, sem ocupar slot.','✓ Refinada · ainda pode haver outras esperas.','Abaixo de Agora, cada trilho é uma vaga. Verde indica execução e amarelo indica decisão humana.']).map(s=>'<p>'+s+'</p>').join('')+action('classic',t('Mapa completo e replay de 48 h →','Full map and 48h replay →'))+'</dialog>';
    root.innerHTML=header+(plan||mode==='list'?table():map())+help;
    if(prev&&root.querySelector('.yd-list'))root.querySelector('.yd-list').scrollTop=prev;
    if(old)root.querySelector('dialog').showModal();
    if(activeButton)Array.from(root.querySelectorAll('button')).find(b=>activeButton.issue?b.dataset.issue===activeButton.issue:b.dataset.action===activeButton.action)?.focus({preventScroll:true});
    root.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      const a=b.dataset.action,d=root.querySelector('dialog');
      if(a==='help')return d.showModal();
      if(a==='close')return d.close();
      if(a==='classic'){d.close();classic=true;render(f,lang,false);window.dispatchEvent(new Event('yard-classic'));return}
      if(a)mode=a;else focusId=b.dataset.issue;
      render(f,lang,plan);
    };
    return true;
  }
  return {render};
})();
