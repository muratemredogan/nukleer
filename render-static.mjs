// Run with "node render-static.mjs" after updating site data.
// Keep a readable version of data-driven sections in the HTML before JS loads.
import {readFileSync,writeFileSync} from 'node:fs'
import {findings,missions,phases} from './web/data.js'
import {dossiers} from './web/library.js'
import {chip, sources as all, record} from './web/citations.js'
import {graphMarkup,ratioRows,milestone,stops} from './web/curves.js'
import {budget} from './web/model.js'

const file=new URL('./web/index.html',import.meta.url)
let html=readFileSync(file,'utf8')
const number=n=>String(n).padStart(2,'0')
const value=new Intl.NumberFormat('tr-TR',{maximumSignificantDigits:3}).format
const cite=n=>chip(n)
function fill(id,content){
  const start='<!-- static:'+id+' -->', end='<!-- end:'+id+' -->'
  const a=html.indexOf(start), b=html.indexOf(end)
  if(a<0||b<a)throw Error(id)
  html=html.slice(0,a+start.length)+'\n'+content.join('\n')+'\n'+html.slice(b)
}
fill('facts',findings.map(([v,u,h,p],i)=>`<article><div class="figure">${v} <small>${u}</small></div><h3>${h}</h3><p>${p}</p>${cite(i+1)}</article>`))
fill('chapter',dossiers.map(([title,q,sections])=>`<details><summary>${title}</summary><h3>${q}</h3>${sections.map(([h,p,ids])=>`<h4>${h}</h4><p>${p}</p><div class="citations">${ids.map(cite).join('')}</div>`).join('')}</details>`))
fill('phases',phases.map(([title,date,body,result],i)=>`<article id="phase-${i}">${i===0?'<span class="here">Şu an buradayız</span>':''}<h3>${number(i+1)} · ${title} · ${date}</h3><p>${body}</p><p><b>Hedef çıktı</b> · ${result}</p></article>`))
fill('refs',all.map(record))
fill('ratios',ratioRows())
fill('curve',graphMarkup())
fill('stops',stops.map(t=>'<p>'+milestone(t)+'</p>'))
fill('examples',missions.map(m=>{
 const b=budget({...m,loss:0,efficiency:80,years:20,half:12.3,start:.5,capacity:2.6,voltage:3.6,usable:70,harvest:1})
 return `<details><summary>${m.name} · ${m.task}</summary><p>${m.detail}</p><p>Olay aralığı ${m.minutes} dk · Ortalama güç ihtiyacı ${value(b.load)} µW</p></details>`
}))
for(const id of [12,13,17])fill("lab"+id,[chip(id)])
writeFileSync(file,html)
