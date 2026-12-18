import {topics} from './archive.js'
import {setupPreview} from './citations.js'
import {animateIn} from './motion.js'

const normalize = text => text.toLocaleLowerCase('tr-TR').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
const batch=12

export function setupReferences(sources,syncScene){
  const $=selector=>document.querySelector(selector)
  const query=$('#query'), kind=$('#kind'), topic=$('#topic')
  const refs=$('#refs'), expand=$('#expand')
  const rows=[...refs.children]
  const index=sources.map(s=>normalize([s.title,s.type,s.author,s.note,new URL(s.url).hostname].join(' ')))
  let selected='', limit=batch, back, timer, highlighted
  const groups={'Tümü':rows.map((_,i)=>i+1),...topics}
  for(const [name,ids] of Object.entries(groups)){
    const button=document.createElement('button')
    button.value=name==='Tümü'?'':name
    button.textContent=name+' ('+ids.length+')'
    button.onclick=()=>{
      selected=button.value
      filter()
      button.scrollIntoView({inline:'nearest',block:'nearest'})
    }
    topic.append(button)
  }
  for(const type of [...new Set(sources.map(s=>s.type))].sort((a,b)=>a.localeCompare(b,'tr'))){
    kind.add(new Option(type,type))
  }
  function measure(){
    const visible=rows.filter(row=>!row.hidden)
    const clipped=visible.map(row=>{
      const note=row.querySelector('p')
      return note.classList.contains('full')||note.scrollHeight>note.clientHeight+1
    })
    visible.forEach((row,i)=>row.querySelector('button').hidden=!clipped[i])
  }
  new ResizeObserver(measure).observe(refs)
  document.fonts.ready.then(measure)
  refs.addEventListener('click',event=>{
    const btn=event.target.closest('.readMore')
    if(!btn)return
    const full=btn.previousElementSibling.classList.toggle('full')
    btn.setAttribute('aria-expanded',full)
    btn.textContent=full?'kısalt':'devamını oku'
  })
  function render(){
    const words=normalize(query.value.trim()).split(/\s+/)
    const allowed=topics[selected]
    const hits=rows.filter((row,i)=>
      (!kind.value||sources[i].type===kind.value)&&
      (!allowed||allowed.includes(i+1))&&words.every(term=>index[i].includes(term)))
    const visible=new Set(hits.slice(0,limit))
    rows.forEach(row=>row.hidden=!visible.has(row))
    for(const btn of topic.children)btn.setAttribute('aria-pressed',btn.value===selected)
    $('#count').textContent=hits.length+' / '+sources.length+' kaynak'
    $('#clear').hidden=!(query.value||kind.value||selected)
    $('#loaded').textContent=visible.size+' / '+hits.length
    expand.hidden=visible.size>=hits.length
    expand.textContent=Math.min(batch,hits.length-visible.size)+' kaynak daha göster'
    requestAnimationFrame(measure)
    return [...visible]
  }
  function reset(){
    selected=query.value=kind.value=''
  }
  function filter(){
    limit=batch
    if(location.hash.startsWith('#ref-'))history.replaceState(null,'','#kaynaklar')
    back?.remove()
    render()
  }
  query.oninput=kind.onchange=filter
  $('#clear').onclick=()=>{reset();filter();query.focus({preventScroll:true})}
  expand.onclick=()=>{
    const start=limit
    limit+=batch
    const added=render().slice(start)
    added.forEach((row,i)=>animateIn(row,i*25))
    added[0]?.focus({preventScroll:true})
  }
  function reveal(hash,origin){
    if(!/^#ref-\d+$/.test(hash))return
    const row=$(hash)
    const position=rows.indexOf(row)
    if(position<0)return
    const saved={q:query.value,type:kind.value,selected,limit}
    const scrollPosition=scrollY
    clearTimeout(timer)
    highlighted?.classList.remove('highlight')
    back?.remove()
    reset()
    limit=Math.ceil((position+1)/batch)*batch
    render()
    if(origin){
      const section=origin.closest('main>section')
      const paragraph=origin.closest('p,.ratio,article[id^=ref-]')||
        origin.closest('.citations')?.previousElementSibling||origin.closest('article')
      back=document.createElement('a')
      back.className='return'
      back.href='#'+section.id
      back.textContent='↩ Metne dön'
      back.onclick=event=>{
        event.preventDefault()
        history.replaceState(null,'',back.hash)
        query.value=saved.q
        kind.value=saved.type
        selected=saved.selected
        limit=saved.limit
        back.remove()
        render()
        const story=origin.closest('.pinned')
        if(story){
          window.scrollTo({top:scrollPosition,behavior:'instant'})
          // Activate the original step before focusing a potentially inert chip.
          syncScene(story)
        }else{
          (paragraph?.isConnected?paragraph:section).scrollIntoView({block:'center'})
        }
        origin.dataset.returning=''
        origin.focus({preventScroll:true})
        delete origin.dataset.returning
      }
      row.querySelector('.publication').append(back)
    }
    measure()
    row.focus({preventScroll:true})
    row.scrollIntoView({behavior:'instant',block:'start'})
    highlighted=row
    row.classList.add('highlight')
    timer=setTimeout(()=>row.classList.remove('highlight'),2000)
  }
  setupPreview(reveal)
  window.addEventListener('hashchange',()=>reveal(location.hash))
  render()
  reveal(location.hash)
}
