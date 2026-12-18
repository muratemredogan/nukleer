import {archive} from './archive.js'
import {setupReferences} from './references.js'
import {animateIn,setupMotion} from './motion.js'
import {library,dossiers} from './library.js'
import {budget,remaining,isotopes} from './model.js'
import {sources, findings, missions, phases} from './data.js'
sources.push(...library,...archive)

const $ = selector => document.querySelector(selector)
const arrow = '<svg class="ne" aria-hidden="true"><use href="#arrow"/></svg>'
const number = n => String(n+1).padStart(2,'0')
const fmt = n => n.toLocaleString('tr-TR',{maximumFractionDigits:4})

document.documentElement.classList.add('interactive')
$('#facts').innerHTML = findings.map(([value,unit,name,body],i) => `
  <article><div class="figure">${value} <small>${unit}</small></div><h3>${name}</h3><p>${body}</p>
  <a href="#ref-${i}">[${number(i)}] ${sources[i].author} ↓</a></article>`).join('')
$('#refs').innerHTML = sources.map((s,i) => `<article id="ref-${i}"><b>[${number(i)}] ${s.author}</b>
<div><h3><a href="${s.url}" target="_blank" rel="noopener">${s.title} ${arrow}</a></h3><p>${s.note.replace(/\[(\d\d)\]/g,(label,n)=>`<a class="noteRef" href="#ref-${Number(n)-1}">${label}</a>`)}</p></div><small>${s.type}</small></article>`).join('')
$('#timeline').innerHTML=phases.map(([title,date],i)=>`<li><a href="#phase-${i}"><b>${number(i)}</b>${title}<small>${date}</small></a></li>`).join('')
$('#timeline').onclick=event=>{
  const link=event.target.closest('a')
  if(link)$(link.hash).open=true
}
$('#phases').innerHTML = phases.map(([title,date,body,result],i)=>`<details id="phase-${i}" ${i===0?'open':''}>
<summary><span>${number(i)}</span><h3>${title}${i===0?'<small class="here">Şu an buradayız</small>':''}</h3><time>${date}</time></summary>
<div><p>${body}</p><p><b>Hedef çıktı</b> · ${result}</p></div></details>`).join('')

let active = 0
const slider = $('#interval')
const tabs = missions.map((mission,i)=>{
  const btn = document.createElement('button')
  btn.textContent = mission.name
  btn.onclick = () => select(i)
  $('#tabs').append(btn)
  return btn
})
const slides=missions.filter(m=>m.title)
let slide=0
$('#slideCount').textContent=number(slides.length-1)
$('#dots').innerHTML=slides.map(()=>'<i></i>').join('')
function showSlide(index){
  slide=(index+slides.length)%slides.length
  const m=slides[slide]
  document.querySelectorAll('.sky img').forEach((img,i)=>img.classList.toggle('selected',i===slide))
  document.querySelectorAll('#dots i').forEach((dot,i)=>dot.classList.toggle('selected',i===slide))
  $('h1').innerHTML=m.title.join('<br>')+'<span>.</span>'
  $('#copy p').textContent=m.intro
  $('#caption span').textContent=m.name
  $('#number').textContent=number(slide)
  animateIn($('#copy'))
}
function select(n){
  active=n
  const m=missions[n]
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===active))
  $('#task').textContent = m.task
  $('#detail').textContent = m.detail
  $('#scene').src = 'assets/'+(n===3?'sebeke':m.id)+'.webp'
  slider.value = m.minutes
  setup(m)
  if($('.model').getBoundingClientRect().top < innerHeight)animateIn($('.model article'))
}
slider.oninput = calculate
$('#next').onclick=()=>showSlide(slide+1)
$('#previous').onclick=()=>showSlide(slide-1)
showSlide(0)
const menu = $('#menu')
function toggle(open){
  $('header').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
}
menu.onclick = ()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click', e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown', e=>{if(e.key==='Escape' && $('header').classList.contains('open')){toggle(false);menu.focus()}})
const cite = n=>`<a href="#ref-${n-1}" title="${sources[n-1].title}">[${String(n).padStart(2,'0')}] ${sources[n-1].author}</a>`
function chapter(i){
  const [title,question,items]=dossiers[i]
  $('#chapter').innerHTML = `<div class="label">Dosya ${number(i)} / 06</div><h3>${question}</h3>`+
    items.map(([title,body,refs])=>`<section><h4>${title}</h4><p>${body}</p><div class="citations">${refs.map(cite).join('')}</div></section>`).join('')
  document.querySelectorAll('#chapters button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  if($('#chapter').getBoundingClientRect().top < innerHeight) $('#chapter').querySelectorAll('section').forEach((section,j)=>animateIn(section,65*j))
}
$('#chapters').innerHTML=dossiers.map(([name],i)=>`<button><span>${number(i)}</span>${name} ${arrow}</button>`).join('')
document.querySelectorAll('#chapters button').forEach((btn,i)=>btn.onclick=()=>{
  chapter(i)
  if(innerWidth<=800 || $('#chapter').getBoundingClientRect().top<100) $('#chapter').scrollIntoView()
})
chapter(0)

const chartColors=['#65f1cf','#86aeff','#ffcb78']
const x=t=>55+4.6*t
const y=p=>250-215*p
const coord=(t,h)=>x(t)+','+y(remaining(t,h))
$('#curve').innerHTML = [0,25,50,75,100].map(v=>`<path d="M55 ${y(v/100)}H515" stroke="#ffffff25"/><text x="43" y="${y(v/100)+5}" text-anchor="end">%${v}</text><text x="${x(v)}" y="280" text-anchor="middle">${v}</text>`).join('')+
  isotopes.map(({half},i)=>`<path class="series" pathLength="1" stroke="${chartColors[i]}" stroke-width="3" d="M${Array.from({length:101},(_,t)=>coord(t,half)).join(' L')}"/>`).join('')+
  '<g id="cursor"></g>'
function chart(){
  const t=Number($('#year').value)
  $('#duration').textContent=t+' yıl'
  $('#year').setAttribute('aria-valuetext',t+' yıl')
  $('#cursor').innerHTML=`<path stroke="#fff9" stroke-dasharray="3 5" d="M${x(t)} 25V250"/>`+
    isotopes.map(({half},i)=>`<circle cx="${x(t)}" cy="${y(remaining(t,half))}" r="5" fill="${chartColors[i]}" stroke="#071526"/>`).join('')
  $('#ratios').innerHTML=isotopes.map(({name,half,ref},i)=>`<a href="#ref-${ref-1}"><i style="background:${chartColors[i]}"></i>${name} <small>${fmt(half)} yıl [${String(ref).padStart(2,'0')}]</small><b>%${(100*remaining(t,half)).toLocaleString('tr-TR',{maximumFractionDigits:2})}</b></a>`).join('')
}
$('#year').oninput=chart
chart()

const fields=[
  ['base','Bekleme · µW',0,10000],['pulse','Olay enerjisi · µJ',.01,1e7],
  ['loss','Sabit kayıp · µW',0,10000,0],['efficiency','Güç dönüşümü · %',1,100,80],
  ['years','Hedef süre · yıl',1,100,20],['start','İlk kaynak gücü · µW',.001,10000,.5],
  ['capacity','Pil kapasitesi · Ah',.001,100,2.6],['voltage','Pil gerilimi · V',.1,48,3.6],
  ['usable','Kullanılabilir pay · %',1,100,70],['harvest','Ortalama hasat · µW',0,10000,1]
]
const groups=[
 ['Yük profili',['base','pulse','loss','efficiency']],
 ['Görev',['years','isotope']],
 ['Kaynaklar',['start','capacity','voltage','usable','harvest']]
]
function control(id){
 if(id==='isotope')return '<label>Bozunma modeli<select id="isotope">'+isotopes.map(({name},i)=>`<option value="${i}">${name}</option>`).join('')+'</select></label>'
 const [,label]=fields.find(field=>field[0]===id)
 return `<label>${label}<input type="text" inputmode="decimal" id="${id}" required autocomplete="off"></label>`
}
$('#inputs').innerHTML=groups.map(([title,ids])=>`<fieldset><legend>${title}</legend><div class="inputs">${ids.map(control).join('')}</div></fieldset>`).join('')
const strip=$('#summaryStrip')
const small=matchMedia('(max-width:900px)')
let formVisible=false
function updateStrip(){strip.hidden=!small.matches||!formVisible}
new IntersectionObserver(([entry])=>{
 formVisible=entry.isIntersecting
 updateStrip()
},{rootMargin:'-70px 0px -48px'}).observe($('#inputs'))
small.addEventListener('change',updateStrip)
function setup(m){
 for(const [id,,,,initial] of fields)$('#'+id).value=String(m[id]??initial).replace('.',',')
 $('#isotope').value='0'
 calculate()
}
const value=new Intl.NumberFormat('tr-TR',{maximumSignificantDigits:3}).format
function verdict(cell,continuous,hybrid){
 if(cell)return 'Bu görevde kimyasal pil yeterli, nükleer gerekmiyor'
 if(continuous&&hybrid)return 'Sürekli kaynak ve enerji hasadıyla desteklenen pil yeterli.'
 if(continuous)return 'Bu görevde yalnızca sürekli kaynak yeterli.'
 if(hybrid)return 'Bu görevde yalnızca enerji hasadıyla desteklenen pil yeterli.'
 return 'Üç seçenekte de enerji açığı var.'
}
function calculate(){
 const inputs={minutes:+slider.value,half:isotopes[$('#isotope').value].half}
 $('#minutes').textContent=slider.value+' dk'
 slider.setAttribute('aria-valuetext',slider.value+' dakika')
 let error=''
 for(const [id,label,min,max] of fields){
   const field=$('#'+id), raw=field.value.trim()
   const n=Number(raw.replace(',','.'))
   const invalid=!/^\d+(,\d*)?$/.test(raw)||n<min||n>max
   field.setAttribute('aria-invalid',invalid)
   if(invalid&&!error)error=label+' için '+fmt(min)+' ile '+fmt(max)+' arasında bir değer girin.'
   inputs[id]=n
 }
 if(error){
   $('#results').textContent=strip.textContent=error
   $('#power').textContent='—'
   $('.meter i').style.transform='scaleX(0)'
   for(const key of ['standby','event','formula'])$('#'+key).textContent=''
   return
 }
  const {base,pulse,minutes,years}=inputs
  const b=budget(inputs)
  $('#power').textContent=value(b.load)+' µW'
  $('.meter i').style.transform='scaleX('+base/b.load+')'
  $('#standby').textContent = 'Bekleme '+value(base)+' µW'
  $('#event').textContent = 'Olay '+value(b.event)+' µW'
  $('#formula').textContent = `${value(base)} µW + ${value(pulse)} µJ / ${value(minutes*60)} s = ${value(b.load)} µW. Bu değer yalnızca yükü gösterir. Kayıp ve verimi aşağıdaki kaynak karşılaştırmasına ekliyoruz.`
  const options=[b.availableWh>=b.requiredWh,b.end>=b.demand,b.availableWh>=b.hybridWh]
  strip.textContent='Gerekli giriş '+value(b.demand)+' µW · '+options.filter(Boolean).length+'/3 seçenek yeterli'
  const comparison=(name,ok,description)=>`<div><b>${name}</b><span class="${ok?'yes':'no'}">${ok?'Bütçe yeterli':'Enerji açığı'}</span><p>${description}</p></div>`
  $('#results').innerHTML=`<div class="numbers"><div>Gerekli giriş<strong>${value(b.demand)} µW</strong></div><div>${fmt(years)} yıllık enerji<strong>${value(b.requiredWh)} Wh</strong></div><div>İdeal tampon alt sınırı<strong>${value(b.buffer)} mF</strong></div></div><p class="decision">${verdict(...options)}</p>`+
  comparison('Kimyasal pil',options[0],`Kullanılabilir ${value(b.availableWh)} Wh. Kapasite hesabı takvim ömrünü garanti etmez.`)+
  comparison('Sürekli kaynak',options[1],`Görev sonunda ${value(b.end)} µW. ${isFinite(b.minInterval)?'En kısa olay aralığı '+value(b.minInterval)+' dk.':'Bekleme ve kayıplardan sonra olay için güç kalmıyor.'}`)+
  comparison('Pil + enerji hasadı',options[2],`Hasat sonrası pilden gereken ${value(b.hybridWh)} Wh. Üretimsiz dönemler ayrıca sınanmalı.`)
}
$('#inputs').oninput=({target})=>{
  if(target.tagName==='INPUT'&&target.value.includes('.')){
    const cursor=target.selectionStart
    target.value=target.value.replaceAll('.',',')
    target.setSelectionRange(cursor,cursor)
  }
  calculate()
}
$('#reset').onclick=()=>select(active)
$('#sendYear').onclick=()=>{$('#years').value=$('#year').value;calculate()}
select(0)
setupReferences(sources)
$('#caption').addEventListener('click',()=>{
  const index=missions.indexOf(slides[slide])
  if(index!==active)select(index)
})
const sky=$('.sky')
const routes=['M530 900 Q640 375 1450 115','M650 865 Q1150 710 1490 268']
sky.insertAdjacentHTML('beforeend',`<svg class="orbits" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">${routes.map((path,i)=>`
  <path d="${path}" stroke-dasharray="3 6"/><circle r="2.6"><animateMotion dur="${i?14:19}s" begin="-7s" path="${path}" repeatCount="indefinite"/></circle>`).join('')}</svg>`)
setupMotion()
const graph=$('#curve')
function scrub(event){
  const rect=graph.getBoundingClientRect()
  const t=Math.round(((event.clientX-rect.left)*540/rect.width-55)/4.6)
  $('#year').value=Math.min(100,Math.max(1,t))
  chart()
}
graph.style.cursor='crosshair'
graph.addEventListener('pointerdown',event=>{graph.setPointerCapture(event.pointerId);scrub(event)})
graph.addEventListener('pointermove',event=>{if(graph.hasPointerCapture(event.pointerId))scrub(event)})
