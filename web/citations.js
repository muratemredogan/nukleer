import {sources as first} from './data.js'
import {library} from './library.js'
import {archive} from './archive.js'

export const sources = [...first, ...library, ...archive]
const years = {
  2:2025, 3:2025, 4:2023, 5:2024, 11:2026, 15:2026, 18:2021,
  20:2017, 21:2019, 23:2026, 35:2025, 36:2024, 37:2025, 38:2023,
  44:2026, 58:2026, 62:2015, 63:2026, 64:2026, 66:2025
}
export const yearFor = index => years[index+1] || ''
export function chip(id,info=false){
  const {author,title}=sources[id-1]
  const icon=info ? '<circle cx="10" cy="10" r="8"/><path d="M10 9v5m0-9v.5"/>' :
    '<path d="M4 2h8l4 4v12H4zM12 2v5h4M7 10h6m-6 4h5"/>'
  return `<a class="source ${info?'info':'chip'}" href="#ref-${id-1}" aria-label="Kaynak: ${author}, ${title}" aria-haspopup="dialog" aria-expanded="false"><svg viewBox="0 0 20 20" aria-hidden="true">${icon}</svg>${info?'':author}</a>`
}

export function chips(ids){
  if(ids.length<=3)return ids.map(id=>chip(id)).join('')
  return ids.slice(0,2).map(id=>chip(id)).join('')+
    `<button class="chip moreSources" aria-expanded="false">+${ids.length-2} kaynak</button><span hidden>${ids.slice(2).map(id=>chip(id)).join('')}</span>`
}
export function setupPreview(reveal){
  const panel=document.createElement('dialog')
  panel.id='preview'
  panel.setAttribute('aria-labelledby','previewTitle')
  panel.innerHTML=`<button aria-label="Kapat">×</button><small></small>
    <h3 id="previewTitle"></h3><a target="_blank" rel="noopener">Özgün yayına git ↗</a>
    <a class="locate">Kaynak listesinde gör</a>`
  document.body.append(panel)
  const mobile=matchMedia('(max-width: 760px), (hover: none)')
  const locate=panel.querySelector('.locate')
  const publication=panel.querySelector('a')
  let origin, timer, restoring=false
  function close(restore=false){
    clearTimeout(timer)
    if(!origin)return
    const trigger=origin
    origin=null
    trigger.setAttribute('aria-expanded','false')
    restoring=true
    panel.close()
    if(restore)trigger.focus({preventScroll:true})
    restoring=false
  }
  function open(trigger){
    clearTimeout(timer)
    if(restoring||origin===trigger)return
    close()
    origin=trigger
    const index=Number(trigger.hash.slice(5))
    const src=sources[index]
    panel.querySelector('small').textContent=[src.type,yearFor(index)].filter(Boolean).join(' · ')
    panel.querySelector('h3').textContent=src.title
    publication.href=src.url
    locate.href=trigger.hash
    trigger.setAttribute('aria-expanded','true')
    if(mobile.matches){
      panel.showModal()
    }else{
      // Non-modal previews leave keyboard focus on the trigger until Tab.
      panel.setAttribute('open','')
      position()
    }
  }
  function position(){
    if(mobile.matches||!origin)return
    if(origin.closest('[inert]'))return close()
    const box=origin.getBoundingClientRect()
    if(box.bottom<0||box.top>innerHeight)return close()
    const fits=box.bottom+panel.offsetHeight+12<innerHeight
    panel.style.left=Math.max(10,Math.min(box.left,innerWidth-panel.offsetWidth-10))+'px'
    panel.style.top=Math.max(8,fits?box.bottom+5:box.top-panel.offsetHeight-5)+'px'
  }
  function scheduleClose(){
    clearTimeout(timer)
    timer=setTimeout(()=>{if(!panel.contains(document.activeElement))close()},180)
  }
  document.addEventListener('pointerover',event=>{
    const trigger=event.target.closest('.source')
    if(trigger&&!mobile.matches)open(trigger)
  })
  document.addEventListener('pointerout',event=>{
    if(!mobile.matches&&origin?.contains(event.target))scheduleClose()
  })
  panel.onpointerenter=()=>clearTimeout(timer)
  panel.onpointerleave=()=>{if(!mobile.matches)scheduleClose()}
  document.addEventListener('focusin',event=>{
    if(panel.contains(event.target))return
    if(!mobile.matches&&event.target.matches('.source')&& !event.target.hasAttribute('data-returning'))open(event.target)
    else if(origin!==event.target)close()
  })
  document.addEventListener('keydown',event=>{
    if(!origin)return
    if(event.key==='Escape'){
      event.preventDefault()
      close(true)
    }else if(event.key==='Tab'&&event.target===origin&&!event.shiftKey){
      event.preventDefault()
      publication.focus()
    }else if(!mobile.matches&&event.key==='Tab'&&
      ((event.target===locate&&!event.shiftKey)||(event.target===publication&&event.shiftKey))){
      close(true)
    }
  })
  document.addEventListener('click',event=>{
    const more=event.target.closest('.moreSources')
    if(more){
      const next=more.nextElementSibling
      next.hidden=!next.hidden
      more.setAttribute('aria-expanded',!next.hidden)
      more.textContent=next.hidden?'+'+next.children.length+' kaynak':'−'
      more.setAttribute('aria-label',next.hidden?more.textContent:'Ek kaynakları gizle')
    }
    const link=event.target.closest('.source')
    if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
      event.preventDefault()
      open(link)
    }else if(!panel.contains(event.target))close()
  })
  panel.querySelector('button').onclick=()=>close(true)
  panel.onclick=event=>{if(event.target===panel)close(true)}
  panel.oncancel=()=>close(true)
  locate.onclick=event=>{
    event.preventDefault()
    const from=origin
    close()
    if(location.hash!==from.hash)history.pushState(null,'',from.hash)
    reveal(from.hash,from)
  }
  window.addEventListener('scroll',position,{passive:true})
  mobile.onchange=()=>close()
}

function family(type){
  if(/makale|bildiri|Tez|Derleme/.test(type))return 'academic'
  if(type.startsWith('Üretici'))return 'vendor'
  if(type.startsWith('Patent'))return 'patent'
  if(/haber|söyleşi/.test(type))return 'news'
  return 'institution'
}
export function record({author,title,note,url,type},i){
  const domain=new URL(url).hostname.replace(/^www\./,'')
  const related=Array.from(note.matchAll(/\[(\d\d)\]/g),match=>chip(+match[1]))
  return `<article id="ref-${i}" tabindex="-1">
    <div class="publisher"><b>${author}</b><small class="${family(type)}">${type}</small></div>
    <div class="publication"><h3><a href="${url}" target="_blank" rel="noopener">${title} <svg class="ne" aria-hidden="true"><use href="#arrow"/></svg></a></h3>
    <p>${note.replace(/ *\[\d\d\]/g,'')}</p><button hidden class="readMore" aria-expanded="false">devamını oku</button>
    ${related.join('')}</div>
    <div class="metadata"><span>${yearFor(i)}</span><span>${domain}</span></div></article>`
}
