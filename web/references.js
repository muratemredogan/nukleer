import {topics} from './archive.js'
import {animateIn} from './motion.js'

const normalize = text => text.toLocaleLowerCase('tr-TR').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')

export function setupReferences(sources){
  const $ = selector => document.querySelector(selector)
  const query=$('#query'), kind=$('#kind'), topic=$('#topic')
  const refs=$('#refs'), pages=$('#pages')
  const rows=[...refs.children]
  const perPage=6
  const searchIndex=sources.map(s=>normalize([s.title,s.type,s.author,s.note].join(' ')))
  $('#total').textContent=sources.length
  for(const type of [...new Set(sources.map(s=>s.type))].sort((a,b)=>a.localeCompare(b,'tr'))){
    kind.add(new Option(type,type))
  }
  for(const [name,ids] of Object.entries(topics))topic.add(new Option(name+' ('+ids.length+')',name))

  const expand=$('#expand')
  let expanded=false, timer, returnLink
  function showLibrary(){
    expanded=true
    expand.hidden=true
    $('#filters').hidden=false
  }
  expand.onclick=()=>{
    showLibrary()
    render(0,false)
    $('#kaynaklar').scrollIntoView()
    query.focus({preventScroll:true})
  }
  function render(page=0,transition=true){
    const terms=normalize(query.value).trim().split(/\s+/)
    const allowed=topics[topic.value]
    const hits=rows.filter((row,i)=>
      (!kind.value||sources[i].type===kind.value)&&
      (!allowed||allowed.includes(i+1))&&
      terms.every(term=>searchIndex[i].includes(term)))
    const start=page*perPage
    const visible=hits.slice(start,start+perPage)
    rows.forEach(row=>row.hidden=!visible.includes(row))
    const range=hits.length>perPage ? (start+1)+'–'+(start+visible.length)+' / ' : ''
    $('#count').textContent=hits.length ? range+hits.length+' kaynak' : 'Eşleşen kaynak bulunamadı.'
    if(location.hash.startsWith('#ref-')&&!visible.some(row=>'#'+row.id===location.hash)){
      history.replaceState(null,'','#kaynaklar')
    }
    $('#clear').hidden=!(kind.value||topic.value||query.value)
    pages.replaceChildren()
    const total=Math.ceil(hits.length/perPage)
    if(expanded&&total>1){
      function button(i,label,description){
        const btn=document.createElement('button')
        btn.textContent=label
        btn.setAttribute('aria-label',description)
        btn.disabled=i<0||i>=total
        if(i===page)btn.setAttribute('aria-current','page')
        btn.onclick=()=>{
          if(i===page)return
          render(i)
          $('#kaynaklar').scrollIntoView()
          visibleFocus()
        }
        pages.append(btn)
      }
      button(page-1,'‹','Önceki kaynak sayfası')
      const start=Math.min(Math.max(page-1,0),Math.max(0,total-3))
      let gap=false
      for(let i=0;i<total;i++){
        if(total>5&&i!==0&&i!==total-1&&(i<start||i>start+2)){
          if(!gap)pages.append('…')
          gap=true
          continue
        }
        gap=false
        button(i,i+1,'Kaynaklar, sayfa '+(i+1))
      }
      button(page+1,'›','Sonraki kaynak sayfası')
    }
    if(transition)visible.forEach((row,i)=>animateIn(row,i*45))
  }
  function visibleFocus(){
    refs.querySelector('article:not([hidden]) a')?.focus({preventScroll:true})
  }
  function clear(){
    query.value=kind.value=topic.value=''
  }
  query.oninput=()=>render(0,false)
  kind.onchange=topic.onchange=()=>render()
  $('#clear').onclick=()=>{clear();render();query.focus({preventScroll:true})}
  function reveal(hash,origin){
    if(!/^#ref-\d+$/.test(hash))return
    const index=rows.indexOf($(hash))
    if(index<0)return
    const saved=[query.value,kind.value,topic.value]
    const oldPage=Number(pages.querySelector('[aria-current]')?.textContent??1)-1
    showLibrary()
    clear()
    render(Math.floor(index/perPage),false)
    const row=rows[index]
    clearTimeout(timer)
    refs.querySelector('.highlight')?.classList.remove('highlight')
    returnLink?.remove()
    if(origin){
      const section=origin.closest('main>section')
      returnLink=document.createElement('a')
      returnLink.href='#'+section.id
      returnLink.className='return'
      returnLink.textContent='↩ Metne dön'
      returnLink.onclick=event=>{
        event.preventDefault()
        history.replaceState(null,'',returnLink.hash)
        if(refs.contains(origin)){
          query.value=saved[0]
          kind.value=saved[1]
          topic.value=saved[2]
          render(oldPage,false)
        }
        const dest=origin.isConnected?origin:section
        dest.scrollIntoView({block:'center'})
        dest.focus({preventScroll:true})
      }
      row.querySelector('div').append(returnLink)
    }
    row.scrollIntoView({block:'center'})
    row.classList.add('highlight')
    timer=setTimeout(()=>row.classList.remove('highlight'),2000)
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#ref-"]')
    if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    if(location.hash!==link.hash)history.pushState(null,'',link.hash)
    reveal(link.hash,link)
    $(link.hash).querySelector('a').focus({preventScroll:true})
  })
  window.addEventListener('hashchange',()=>reveal(location.hash))
  if(/^#ref-\d+$/.test(location.hash)&&$(location.hash))reveal(location.hash)
  else render(0,false)
}
