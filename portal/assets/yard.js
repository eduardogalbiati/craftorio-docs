/* Compact yard. The upper tracks are initiatives, the lower ones are actual execution slots. */
window.Yard=(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let focusId,mode='map';
  let dismiss=()=>{};
  function bindCards(root,html){
    let anchor,card,timer,pinned=false;
    function close(){
      clearTimeout(timer);
      anchor?.removeAttribute('aria-expanded');
      card?.remove();
      anchor=card=null;pinned=false;
    }
    function position(){
      if(!card)return;
      const r=anchor.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight;
      const x=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2));
      const y=r.top>h+12?r.top-h-4:r.bottom+4;
      card.style.left=x+'px';card.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px';
    }
    function show(b,pin=false){
      clearTimeout(timer);
      if(anchor===b){pinned=pinned||pin;return}
      close();anchor=b;pinned=pin;
      card=document.createElement('div');card.className='tpop on pin yd-pop';
      card.innerHTML=html(b.dataset.issue);
      b.setAttribute('aria-expanded','true');b.after(card);position();
      card.onpointerenter=()=>clearTimeout(timer);
      card.onpointerleave=later;
    }
    function later(){if(!pinned&&!card?.contains(document.activeElement))timer=setTimeout(close,250)}
    root.onpointerover=e=>{
      const b=e.target.closest('[data-issue]');
      if(b&&!pinned&&e.pointerType!=='touch')show(b);
    };
    root.onpointerout=e=>{if(anchor?.contains(e.target)&&!anchor.contains(e.relatedTarget))later()};
    root.onfocusin=e=>{if(e.target.matches('[data-issue]'))show(e.target)};
    root.onfocusout=e=>{if(anchor&&e.relatedTarget!==anchor&&!card.contains(e.relatedTarget))close()};
    const controller=new AbortController(),opts={signal:controller.signal};
    document.addEventListener('pointerdown',e=>{if(anchor&&!card.contains(e.target)&&!anchor.contains(e.target))close()},opts);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&anchor){anchor.focus({preventScroll:true});close()}},opts);
    window.addEventListener('resize',position,opts);
    window.addEventListener('scroll',position,opts);
    dismiss=()=>{controller.abort();close()};
    return show;
  }
  let desktop=window.innerWidth>=1024,classic=desktop;
  window.addEventListener('resize',()=>{
    if(desktop===(window.innerWidth>=1024))return;
    desktop=window.innerWidth>=1024;
    classic=desktop;
    mode='map';
    window.dispatchEvent(new Event('yard-layout'));
  });
  function render(f,lang,plan,replay=false){
    const root=$(plan?'yard-plan':'yard-now'), board=f.board;
    if(!plan)dismiss();
    const en=lang==='en', t=(a,b)=>en?b:a;
    const external=slot=>slot&&['testes no GitHub','merge do PR'].includes(slot.label);
    const available=!replay && !!board?.items && !f.release && f.slots.length>=3&&f.slots.filter(s=>s&&!external(s)).length<=3;
    const enabled=available&&(plan||!classic);
    if(!plan||enabled)document.body.classList.toggle('yard-on',enabled&&!plan);
    root.hidden=!enabled;
    root.parentElement.classList.toggle('yard-active',enabled);
    if(!plan){
      const back=$('yard-return');back.hidden=!available;
      back.textContent=classic?t('Pátio e execução','Yard and execution'):t('Mapa completo','Full map');
      back.onclick=()=>{
        classic=!classic;mode='map';render(f,lang,false);
        window.dispatchEvent(new Event('yard-classic'));
      };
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
    const items=new Map((f.yard.stages||[]).flatMap(s=>s.items.flatMap(i=>i.n.map(n=>[n,i]))));
    for(const slot of f.slots)if(slot){
      const item=items.get(slot.n);
      add(slot.n,item,slot);
      if(item?.t)byId.get(slot.n).title=item.t;
    }
    for(const s of f.yard.stages||[])for(const item of s.items){
      if(['done','skipped'].includes(item.s))continue;
      for(const n of item.n)if(!byId.has(n))add(n,item,null);
    }
    const wait=x=>x.waits?.length?x.waits:x.item?.wait||[];
    const blocked=x=>x.held||['failed','question'].includes(x.refine)||['issue','gate','branch'].includes(x.item?.why);
    const refine=x=>({pending:t('↻ Ao iniciar','↻ On pull'),active:t('Refinando','Refining'),failed:t('Falha no refino','Refinement failed'),question:t('Há uma dúvida','Question'),ready:t('✓ Refinada','✓ Refined')})[x.refine]||'';
    const forecast=x=>!x.slot&&!blocked(x)&&x.refine!=='active'&&x.predicted;
    const desc=x=>{
      if(x.slot)return x.slot.gate?t('Aguarda decisão humana','Waiting for approval'):x.slot.label;
      if(['active','failed','question'].includes(x.refine))return refine(x);
      if(x.review)return t('Revisar arquivos','Review files');
      if(x.conflict&&wait(x).length)return t('Conflito de arquivos com ','File conflict with ')+wait(x).join(', ')+(x.files?.length?' · '+x.files.join(', '):'');
      if(blocked(x))return (wait(x).length?t('Espera ','Waiting for ')+wait(x).join(', '):t('Bloqueada','Blocked'))+(x.files?.length?' · '+x.files.join(', '):'');
      if(forecast(x))return t('Etapa futura · Possível conflito com ','Later stage · Possible conflict with ')+x.predicted.issue+(x.predicted.files.length?' · '+x.predicted.files.join(', '):'');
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
    const header='<div class="yd-head"><div><strong>'+title+'</strong><small>'+ (f.status==='off'?t('Sem atividade','Inactive'):board.paused?t('Pausado','Paused')+' · '+count:count)+' · '+(stale?t('Última leitura ','Last read '):'')+esc(stamp)+'</small></div><div class="yd-buttons">'+(plan?'':action('map',t('Mapa','Map'),mode==='map')+action('list',t('Dependências','Dependencies'),mode==='list'))+'</div></div>';
    function table(){
      return '<div class="yd-list">'+groups.map(g=>{
        const subset=rows.filter(x=>key(x)===g);
        if(!subset.length)return '';
        return '<h3>'+esc(g)+' · '+subset.length+'</h3>'+subset.map(x=>
          '<article><div>'+link(x.n)+' <b>'+esc(x.title)+'</b></div><div class="'+(blocked(x)?'yd-bad':'')+'">'+esc(desc(x))+(refine(x)&&desc(x)!==refine(x)?' · '+esc(refine(x)):'')+'</div><small>'+esc(label(x))+(x.stage?' · '+t('Etapa ','Stage ')+x.stage:'')+' · '+t('Depende de ','Requires ')+deps(x)+'</small></article>').join('');
      }).join('')+'</div>';
    }
    const times=new Map((f.yard.plan?.cars||[]).flatMap(c=>c.n.map(n=>[n,Date.parse(c.a)])));
    const clock=ms=>new Date(ms).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});
    const eta=x=>Number.isFinite(times.get(x.n))?'~'+clock(times.get(x.n)):'';
    function train(x,pos,run){
      const chain=!run&&(['stage','dep','branch'].includes(x.item?.why)||x.deps?.some(d=>byId.has(d)));
      const busy=!run&&x.refine==='active';
      const state=run?(x.slot.gate?'gate':'moving'):busy?'busy':blocked(x)?'blocked':forecast(x)?'forecast':'';
      const txt=run?(external(x.slot)?(x.slot.stage===4?'Merge':'CI'):''):busy?refine(x):blocked(x)?(wait(x)[0]?t('Aguarda ','Waits for ')+wait(x)[0]:'!'):forecast(x)?(x.refine==='pending'?'↻ ':'')+'△ '+x.predicted.issue:x.refine==='pending'?'↻':x.refine==='ready'?'✓':'';
      return '<button type="button" data-issue="'+esc(x.n)+'" class="yd-car '+state+(chain?' coupled':'')+'" aria-pressed="'+(x===selected)+'" aria-label="'+esc(x.n+' '+x.title+' '+desc(x)+' '+refine(x))+'" style="top:'+pos+'%"><i></i><span>'+esc(x.n)+'<small'+(txt==='↻'?' class="yd-refine"':'')+'>'+esc(txt)+'</small>'+(!run&&!busy&&eta(x)?'<time>'+eta(x)+'</time>':'')+'</span></button>';
    }
    function map(){
      const refining=queue.filter(x=>x.refine==='active').length;
      const legend='<div class="yd-legend"><span><b>━</b> '+t('Sequência','Sequence')+'</span><span><em>●</em> '+t('Bloqueio','Blocked')+'</span><span><strong>↻</strong> '+(refining?refining+t(' refinando',' refining'):t('Ao iniciar','On pull'))+'</span>'+action('help',t('Legenda <strong>ⓘ</strong>','Key <strong>ⓘ</strong>'))+'</div>';
      const hour=3600000,now=Date.parse(f.updatedAt),limit=Math.ceil(now/hour)*hour+5*hour;
      const position=ms=>100*(limit-ms)/(limit-now);
      const ticks=Array.from({length:6},(_,j)=>limit-j*hour).filter(ms=>position(ms)<96&&position(ms)>1);
      const grid='<aside class="yd-grid">'+ticks.map(ms=>'<div style="top:'+position(ms)+'%"><time>'+clock(ms).slice(0,2)+'h</time></div>').join('')+'</div>';
      const end=Date.parse(f.yard.plan?.end);
      const horizon=Number.isFinite(end)&&end>now?(board.paused?t('Se retomar agora, até ','If resumed now, through '):t('Previsão até ','Estimate through '))+new Date(end).toLocaleDateString(en?'en-GB':'pt-BR',{day:'2-digit',month:'2-digit',timeZone:'America/Sao_Paulo'})+' · '+clock(end)+' BRT':'';
      function terminal(top){
        const value=(top?f.created:f.delivered)?.today??'—';
        const text=top?t('Issues criadas','Issues created'):t('Issues entregues','Issues delivered');
        const join='<svg viewBox="0 0 600 52" preserveAspectRatio="none" aria-hidden="true"><path d="M100 52 Q100 30 140 30 H260 Q300 30 300 0 M300 52 V0 M500 52 Q500 30 460 30 H340 Q300 30 300 0"/></svg>';
        return '<div class="yd-terminal '+(top?'entry':'exit')+'"><strong>'+value+'</strong>'+text+'<small>'+t('Últimas 24 horas','Last 24 hours')+'</small>'+join+'</div>';
      }
      const tracks=groups.slice(0,3).map(g=>{
        const q=queue.filter(x=>key(x)===g);
        const row=active.find(x=>key(x)===g&&!external(x.slot))||q[0];
        const cutoff=q.findIndex((x,j)=>j>0&&(times.get(x.n)>=limit||(!eta(x)&&j>=4)));
        const shown=q.slice(0,cutoff<0?7:Math.min(7,cutoff));
        let prev=106;
        const cars=shown.map((x,j)=>{
          const y=Math.max(7+(shown.length-j-1)*14,Math.min(prev-14,92,eta(x)?position(times.get(x.n)):92-j*20));
          prev=y;return train(x,y,false);
        }).join('');
        const sub=esc(row?.epic||t('Sem \u00e9pico','No epic'))+(q.length>shown.length?' '+action('list','+'+(q.length-shown.length)+t(' na fila',' queued')):'');
        return '<div class="yd-track"><div class="yd-name">'+esc(g)+'<small>'+sub+'</small></div><div class="yd-line">'+cars+(!q.length?'<small class="yd-none">'+t('Sem fila','No queue')+'</small>':'')+'</div></div>';
      }).join('');
      const outside=f.slots.filter(external).map(slot=>'<button type="button" data-issue="'+esc(slot.n)+'">'+esc(slot.n)+' · '+(slot.stage===4?'Merge':'CI')+' · '+esc(key(byId.get(slot.n)))+'</button>').join('');
      const remaining=f.slots.filter(s=>s&&!external(s)).map(slot=>({slot}));
      while(remaining.length<3)remaining.push({slot:null});
      const order=groups.slice(0,3).map(g=>{
        const idx=remaining.findIndex(v=>v.slot&&key(byId.get(v.slot.n))===g);
        return idx<0?null:remaining.splice(idx,1)[0];
      });
      const lanes=order.map(v=>v||remaining.shift()).map(({slot},i)=>{
        const row=slot&&byId.get(slot.n);
        const slotName=t('Vaga ','Slot ')+(i+1);
        const first=queue.find(x=>key(x)===groups[i]);
        const held=!row&&first&&blocked(first);
        const caption=row?esc(key(row)):held?esc(first.n)+t(' em espera',' waiting'):first?.refine==='active'?refine(first):first?.item?.why==='stage'||(first&&forecast(first))?t('Aguardando etapa','Waiting for stage'):first?t('Na fila','Queued'):t('Livre','Free');
        const step=row?Math.min(4,Math.max(0,slot.stage||0)):-1;
        const extra=active.filter(x=>external(x.slot)&&Math.max(0,groups.slice(0,3).indexOf(key(x)))===i);
        const progress=10+20*Math.max(step,...extra.map(x=>x.slot.stage));
        const trains=[...(row?[row]:[]),...extra].map((x,j,a)=>{
          const same=a.filter(y=>y.slot.stage===x.slot.stage);
          return train(x,10+20*x.slot.stage+(same.indexOf(x)-(same.length-1)/2)*10,true);
        }).join('');
        const moving=row&&!slot.gate&&f.status!=='off';
        const rail=row||extra.length?'<div aria-hidden="true" class="yd-rail'+(moving?' flowing':'')+'" style="--progress:'+progress+'%"><i></i></div>':'';
        const stations=f.stages.map((s,j)=>'<i class="yd-dot'+(j<step?' passed':'')+'" style="top:'+(10+j*20)+'%"></i>').join('');
        return '<div class="yd-track"><div class="yd-line">'+rail+stations+trains+'</div><div class="yd-name">'+slotName+' \u00b7 '+caption+'</div></div>';
      }).join('');
      const stops=f.stages.map((s,j)=>'<span style="top:'+(10+j*20)+'%">'+esc(j===3?t('Testes / CI','Tests / CI'):en?['Plan','Code','Review','Tests','Merge'][j]:s)+'</span>').join('');
      const x=selected;
      const detail=x?'<div class="yd-detail"><div>'+link(x.n)+' <b>'+esc(x.title)+'</b></div><small>'+esc(label(x))+' · '+t('Depende de ','Requires ')+deps(x)+'</small><div class="'+(blocked(x)?'yd-bad':'')+'">'+(refine(x)&&desc(x)!==refine(x)?'<span class="yd-ref">'+esc(refine(x))+'</span> \u00b7 ':'')+esc(desc(x))+'</div></div>':'';
      const waiting=outside?'<div class="yd-external">'+t('Fora das vagas','Outside slots')+outside+'</div>':'';
      return legend+terminal(true)+'<div class="yd-horizon">'+esc(horizon)+'</div><div class="yd-tracks yd-plan">'+tracks+grid+'</div><div class="yd-switch"><span>'+t('Agora','Now')+'</span></div><div class="yd-tracks yd-run">'+lanes+'<div class="yd-stops">'+stops+'</div></div>'+terminal(false)+waiting+detail;
    }
    const prev=root.querySelector('.yd-list')?.scrollTop||0;
    const old=root.querySelector('dialog')?.open;
    const activeButton=root.contains(document.activeElement)?document.activeElement.dataset:null;
    const help='<dialog><div class="yd-head"><strong>'+t('Como ler os trilhos','Reading the tracks')+'</strong>'+action('close','×')+'</div>'+ (en?['Above Now, trains are grouped by initiative. The lowest train is first.','━ Yellow bar · dependency or later stage','△ Possible file conflict if started now. Select the train for details.','● Red · blocked. Select a train to see why.','↻ On pull · the PO will review the issue before dispatch. A blue spinner means refinement is in progress, without using a slot.','✓ Refined · other checks still apply.','Below Now, each track is a slot. Green means running, yellow means human approval.']:['Acima de Agora, cada trilho é uma frente. O trem mais baixo é o primeiro da fila.','━ Barra amarela · depende de outra entrega ou de uma etapa anterior.','△ Possível conflito de arquivos se iniciar agora. Selecione o trem para ver os arquivos.','● Vermelho · bloqueio. Selecione o trem para ver o motivo.','↻ Ao iniciar · o PO vai revisar a issue. O anel azul girando indica refinamento em andamento, sem ocupar slot.','✓ Refinada · ainda pode haver outras esperas.','Abaixo de Agora, cada trilho é uma vaga. Verde indica execução e amarelo indica decisão humana.']).map(s=>'<p>'+s+'</p>').join('')+action('classic',t('Mapa completo →','Full map →'))+'</dialog>';
    const previous=new Map(Array.from(root.querySelectorAll('.yd-run .yd-car'),b=>[b.dataset.issue,b.style.top]));
    root.innerHTML=header+(plan||mode==='list'?table():map())+help;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(const car of root.querySelectorAll('.yd-run .yd-car')){
        const from=previous.get(car.dataset.issue),to=car.style.top;
        if(!from||from===to)continue;
        const motion={duration:850,easing:'ease-in-out'};
        car.animate([{top:from},{top:to}],motion);
        car.parentNode.querySelector('.yd-rail i').animate([{height:from},{height:to}],motion);
      }
    }
    const show=!plan&&mode==='map'&&bindCards(root,n=>{
      const x=byId.get(n);
      const dependencyRows=(x.deps||[]).map(id=>{
        const dep=byId.get(id),done=x.delivered?.includes(id)||items.get(id)?.s==='done';
        const state=done?t('Entregue','Delivered'):dep?.slot?desc(dep):dep?t('Na fila','Queued'):t('Sem status','Status unavailable');
        return '<span>'+link(id)+(state?' '+esc(state):'')+'</span>';
      }).join('');
      const chain=dependencyRows?'<div class="yd-deps"><b>'+t('Pré-requisitos','Prerequisites')+'</b>'+dependencyRows+'</div>':'';
      const status=[desc(x),refine(x),!x.slot&&eta(x)?t('Início estimado ','Estimated start ')+eta(x)+' BRT':''].filter((s,i,a)=>s&&a.indexOf(s)===i).join(' · ');
      return '<div class="tp-h"><b>'+esc(n)+'</b><span>'+esc(label(x))+'</span></div><p class="tp-t">'+esc(x.title)+'</p><div class="yd-state">'+esc(status)+'</div>'+chain+'<a class="tp-go" target="_blank" rel="noopener noreferrer" href="https://github.com/eduardogalbiati/craftorio/issues/'+Number(n.slice(1))+'">'+t('Abrir a issue no GitHub','Open issue on GitHub')+' ↗</a>';
    });
    if(!plan)root.showCard=show;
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
      if(!a&&b.dataset.issue){
        const next=Array.from(root.querySelectorAll('[data-issue]')).find(el=>el.dataset.issue===b.dataset.issue);
        if(next){next.focus({preventScroll:true});root.showCard(next,true)}
      }
    };
    return true;
  }
  return {render};
})();
