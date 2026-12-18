import {remaining,isotopes} from './model.js'
import {fraction,stops,milestone} from './curves.js'

const $=selector=>document.querySelector(selector)
const clamp=x=>Math.max(0,Math.min(1,x))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const nativeTimeline=CSS.supports('animation-timeline: view()')
const yearLabel=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:1}).format

function setupCurve(){
  const slider=$('#year'), cursor=$('#cursor'), mask=$('#curveWindow rect')
  const values=[...document.querySelectorAll('#ratios b')]
  const circles=[...cursor.querySelectorAll('circle')]
  const transfer=$('#sendYear'), label=$('#duration'), stop=$('#stop')
  const graph=$('#curve')
  let manual=false, previous=-1, scrollYear=20
  function paint(t,staticMode=false){
    const x=55+t*4.6
    const marker=stops.find(year=>Math.abs(year-t)<.05)
    transfer.classList.toggle('ready',staticMode||manual||t===100)
    if(t===previous && !staticMode)return
    previous=t
    slider.value=String(t)
    label.textContent=yearLabel(t)+' yıl'
    slider.setAttribute('aria-valuetext',label.textContent)
    cursor.style.transform='translateX('+x+'px)'
    mask.style.transform='translateX('+(staticMode?0:x-540)+'px)'
    isotopes.forEach(({half},i)=>{
      values[i].textContent=fraction(t,half)
      circles[i].style.transform='translateY('+(215*(remaining(20,half)-remaining(t,half)))+'px)'
    })
    stop.textContent=marker?milestone(marker):''
    transfer.href=t>=1?'#uygulamalar':'#omur'
    transfer.toggleAttribute('hidden',t<1)
  }
  function change(){
    manual=true
    paint(+slider.value,!$('#lifeStory').classList.contains('pinned'))
  }
  slider.oninput=change
  slider.onkeydown=event=>{
    if(event.key==='Enter')change()
    if(event.key==='Escape'){
      manual=false
      paint(scrollYear,!$('#lifeStory').classList.contains('pinned'))
    }
  }
  function scrub(event){
    const x=new DOMPoint(event.clientX,event.clientY).matrixTransform(graph.getScreenCTM().inverse()).x
    slider.value=String(100*clamp((x-55)/460))
    change()
  }
  // A vertical swipe across the chart must not count as a manual choice.
  graph.onclick=scrub
  graph.onpointerdown=event=>{
    if(event.pointerType==='mouse')graph.setPointerCapture(event.pointerId)
  }
  graph.onpointermove=event=>{
    if(event.pointerType==='mouse'&&graph.hasPointerCapture(event.pointerId))scrub(event)
  }
  transfer.onclick=()=>{
    $('#years').value=slider.value.replace('.',',')
    $('#years').dispatchEvent(new Event('input',{bubbles:true}))
  }
  // Hold exact milestones over a short scroll interval.
  const keys=[[0,0],[.04,0],[.16,stops[0]],[.26,stops[0]],[.33,20],[.43,20],[.88,100],[1,100]]
  return {
    leave(){manual=false},
    reset(){manual=false;previous=-1;scrollYear=20;paint(scrollYear,true)},
    update(p){
      const i=keys.findIndex(([end],j)=>j>0&&end>=p)
      const [a,start]=keys[i-1], [b,end]=keys[i]
      scrollYear=Math.round(10*(start+(end-start)*(p-a)/(b-a)))/10
      if(!manual)paint(scrollYear)
    }
  }
}

function stepper(container,items,change){
  let last=-1
  function show(index){
    if(last===index)return
    last=index
    container.dataset.step=index
    items.forEach((item,i)=>{
      item.inert=index>=0&&index!==i
      item.classList.toggle('shown',i===index)
    })
    change(index)
  }
  return {
    reset(){show(-1)},
    update(p){show(Math.min(items.length-1,Math.floor(p*items.length)))}
  }
}

export function setupScenes(){
  const facts=$('#factStory'), life=$('#lifeStory'), plan=$('#planStory')
  const phaseLinks=[...document.querySelectorAll('#timeline a')]
  const phaseSteps=stepper(plan,[...$('#phases').children],index=>{
    phaseLinks.forEach((a,i)=>{
      if(i===index)a.setAttribute('aria-current','step')
      else a.removeAttribute('aria-current')
    })
  })
  const controllers=new Map([
    [facts,stepper(facts,[...$('#facts').children],()=>{})],
    [life,setupCurve()],
    [plan,phaseSteps]
  ])
  const header=$('header')
  const active=new Set()
  let frame=0
  function sync(story){
    const distance=story.offsetHeight-story.firstElementChild.offsetHeight
    const p=clamp((header.offsetHeight-story.getBoundingClientRect().top)/Math.max(1,distance))
    controllers.get(story).update(p)
    if(story===plan&&!nativeTimeline)story.style.setProperty('--fill',clamp((p-.125)/.75))
  }
  function draw(){
    frame=0
    active.forEach(sync)
  }
  function request(){
    if(active.size&&!frame)frame=requestAnimationFrame(draw)
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!target.classList.contains('pinned'))continue
      if(isIntersecting)active.add(target)
      else{
        active.delete(target)
        controllers.get(target).leave?.()
      }
    }
    request()
  })
  function goToPhase(hash){
    if(!/^#phase-[0-3]$/.test(hash))return
    if(!plan.classList.contains('pinned')){
      $(hash).scrollIntoView({behavior:'instant'})
      return
    }
    const index=Number(hash.slice(-1))
    const distance=plan.offsetHeight-plan.firstElementChild.offsetHeight
    const top=scrollY+plan.getBoundingClientRect().top-header.offsetHeight
    window.scrollTo({top:top+distance*(index+.5)/4,behavior:'instant'})
    phaseSteps.update((index+.5)/4)
  }
  $('#timeline').onclick=event=>{
    const a=event.target.closest('a')
    if(!a)return
    event.preventDefault()
    history.pushState(null,'',a.hash)
    goToPhase(a.hash)
  }
  function configure(){
    observer.disconnect()
    active.clear()
    const available=innerHeight-header.offsetHeight
    for(const [story,controller] of controllers){
      controller.reset()
      story.classList.toggle('pinned',!reduced.matches)
      if(story.firstElementChild.scrollHeight>Math.min(available,story.firstElementChild.clientHeight)+2)story.classList.remove('pinned')
      if(story.classList.contains('pinned')){
        controller.update(0)
        observer.observe(story)
      }
    }
  }
  configure()
  document.fonts.ready.then(()=>{
    if(!reduced.matches&&[...controllers.keys()].some(el=>!el.classList.contains('pinned')))configure()
    goToPhase(location.hash)
  })
  const size=matchMedia('(max-width: 800px)')
  let width=innerWidth
  window.addEventListener('resize',()=>{
    if(width===innerWidth&&size.matches)return
    width=innerWidth
    configure()
  })
  reduced.addEventListener('change',configure)
  addEventListener('scroll',request,{passive:true})
  addEventListener('hashchange',()=>goToPhase(location.hash))
  if(location.hash.startsWith('#phase-'))requestAnimationFrame(()=>goToPhase(location.hash))
  return sync
}
