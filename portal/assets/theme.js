// Use the manual's saved choice before the first paint. Keep "system" distinct
// from its resolved colour so an OS change never overrides an explicit choice.
(()=>{
  const key='craftorio-manual-tema'
  const system=matchMedia('(prefers-color-scheme: dark)')
  const root=document.documentElement
  const valid=value=>['claro','escuro','sistema'].includes(value)?value:'sistema'
  let choice='sistema', select
  function label(){
    if(!select)return
    const value=select.selectedOptions[0].textContent
    select.parentElement.querySelector('span').textContent=value
    select.parentElement.title=(root.lang==='en'?'Theme · ':'Tema · ')+value
  }
  function paint(){
    const active=choice==='sistema'?(system.matches?'escuro':'claro'):choice
    if(select){select.value=choice;label()}
    if(root.dataset.tema===active)return
    root.dataset.tema=active
    window.dispatchEvent(new Event('factory-theme'))
  }
  function restore(){
    try{choice=valid(localStorage.getItem(key))}catch{}
    paint()
  }
  restore()
  system.addEventListener('change',()=>{if(choice==='sistema')paint()})
  addEventListener('storage',event=>{if(event.key===key||event.key===null)restore()})
  addEventListener('pageshow',event=>{if(event.persisted)restore()})
  addEventListener('DOMContentLoaded',()=>{
    select=document.getElementById('home-theme')
    select.onchange=()=>{
      choice=valid(select.value)
      try{localStorage.setItem(key,choice)}catch{}
      paint()
    }
    new MutationObserver(label).observe(select,{childList:true,characterData:true,subtree:true})
    paint()
  })
})()
