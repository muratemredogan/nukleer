const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const running=new Map()

export function animateIn(el,delay=0){
  if(reduced.matches||!el.animate)return
  running.get(el)?.cancel()
  const animation=el.animate([
    {opacity:0,transform:'translate3d(0,12px,0)'},
    {opacity:1,transform:'translate3d(0,0,0)'}
  ],{duration:220,delay:Math.min(delay,80),easing:'cubic-bezier(.2,.72,.23,1)',fill:'backwards'})
  running.set(el,animation)
  animation.finished.then(()=>{
    if(running.get(el)===animation)running.delete(el)
  },()=>{})
}

export function setupMotion(){
  const $=selector=>document.querySelector(selector)
  const header=$('header'), progress=$('#progress'), sky=$('.sky')
  const tint=$('#tint'), glow=$('#glow')
  const links=[...document.querySelectorAll('#nav a,header .ghost')]
  const starts=links.map(link=>$(link.hash))
  const zones=['#arastirma','#dosyalar','#omur','#uygulamalar','#plan','#kaynaklar','#iletisim'].map($)
  const tones=[.14,.92,.28,.98,.08,.76,0]
  const clamp=value=>Math.min(1,Math.max(0,value))
  const ease=x=>x*x*(3-2*x)
  let frame=0, current=-1
  function draw(){
    frame=0
    // Read geometry together before updating any styles.
    const y=scrollY, h=innerHeight, limit=document.documentElement.scrollHeight-h
    const anchors=starts.map(el=>el.getBoundingClientRect().top)
    const selected=y>=limit-2?links.length-1:anchors.findLastIndex(top=>top<=header.offsetHeight+26)
    const points=zones.map(el=>el.getBoundingClientRect().top)
    const i=Math.max(0,points.findLastIndex(top=>top<=h*.45))
    const mix=i+1<points.length?ease(clamp((h*.45-points[i])/(points[i+1]-points[i]))):0
    const amount=tones[i]+((tones[i+1]??0)-tones[i])*mix
    header.classList.toggle('solid',y>25)
    if(current!==selected){
      links.forEach((item,j)=>{
        item.classList.toggle('current',j===selected)
        if(j===selected)item.setAttribute('aria-current','location')
        else item.removeAttribute('aria-current')
      })
      current=selected
    }
    progress.style.transform='scaleX('+clamp(y/Math.max(1,limit))+')'
    if(reduced.matches)return
    tint.style.opacity=amount.toFixed(3)
    glow.style.opacity=ease(clamp(1-Math.abs(points[2]-h*.32)/(h*1.1))).toFixed(3)
    if(y<1.5*h&&!CSS.supports('animation-timeline: view()')){
      const fraction=clamp(y/h)
      sky.style.transform='scale('+(1+.06*fraction)+')'
      $('h1').style.transform='translateY('+(-32*fraction)+'px)'
      $('h1').style.opacity=1-fraction
    }
  }
  function requestDraw(){
    if(!frame)frame=requestAnimationFrame(draw)
  }
  addEventListener('scroll',requestDraw,{passive:true})
  addEventListener('resize',requestDraw)
  const sizes=new ResizeObserver(requestDraw)
  sizes.observe(document.body)
  const entrances=new IntersectionObserver(entries=>{
    const groups=new Map()
    for(const entry of entries){
      if(!entry.isIntersecting)continue
      const el=entry.target
      entrances.unobserve(el)
      if(!reduced.matches){
        const group=el.parentElement
        const order=groups.get(group)??0
        groups.set(group,order+1)
        el.style.setProperty('--delay',Math.min(order,5)*18+'ms')
        el.classList.add('enter')
      }
      el.classList.remove('pending')
    }
  })
  const elements=document.querySelectorAll('.directory a,.block>.label,.block>h2,.split>*,'+
    '.method,#chapters button,#chapter section,.model,.lab,'+
    '.steps article,.search,footer p,footer .button,footer .phone')
  function preference(){
    entrances.disconnect()
    for(const anim of running.values())anim.cancel()
    running.clear()
    elements.forEach(el=>{
      el.classList.remove('pending')
      if(reduced.matches)el.classList.remove('enter')
    })
    const orbit=$('.orbits')
    if(reduced.matches){
      orbit?.pauseAnimations()
      sky.style.transform='none'
      $('h1').style.removeProperty('transform')
      $('h1').style.removeProperty('opacity')
      tint.style.opacity='0'
      glow.style.opacity='0'
    }else{
      orbit?.unpauseAnimations()
      const upcoming=[...elements].filter(el=>el.isConnected&&el.getBoundingClientRect().top>innerHeight)
      for(const el of upcoming){
        el.classList.remove('enter')
        el.classList.add('pending')
        entrances.observe(el)
      }
    }
    requestDraw()
  }
  reduced.addEventListener('change',preference)
  preference()
}
