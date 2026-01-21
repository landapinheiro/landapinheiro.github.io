(function(){
  const sidebar=document.getElementById('sidebar')
  const toggle=document.getElementById('sidebarToggle')
  const overlay=document.getElementById('sidebarOverlay')

  function setAria(open){
    toggle.setAttribute('aria-expanded',open)
    toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
  }

  function openSidebar(){
    sidebar.classList.add('open')
    overlay.classList.add('active')
    document.body.style.overflow='hidden'
    setAria(true)
  }

  function closeSidebar(){
    sidebar.classList.remove('open')
    overlay.classList.remove('active')
    document.body.style.overflow=''
    setAria(false)
  }

  toggle.addEventListener('click',()=>{
    sidebar.classList.contains('open')?closeSidebar():openSidebar()
  })

  overlay.addEventListener('click',closeSidebar)

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&sidebar.classList.contains('open')){
      closeSidebar()
      toggle.focus()
    }
  })

  function initRevealObserver(){
    const reveals=Array.from(document.querySelectorAll('.reveal'))
    if(!reveals.length) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(prefersReduced){
      reveals.forEach(r=> r.classList.add('is-visible'))
      return
    }

    const observer=new IntersectionObserver((entries, obs)=>{
      const entering = entries.filter(e => e.isIntersecting).map(e => e.target)
      if(!entering.length) return

      entering.forEach((el, i) => {
        const delay = i * 70
        el.style.transitionDelay = `${delay}ms`
        requestAnimationFrame(()=> el.classList.add('is-visible'))
        obs.unobserve(el)
      })
    }, { threshold: 0.15 })

    reveals.forEach(r=> observer.observe(r))
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', initRevealObserver)
  }else{
    initRevealObserver()
  }
})();