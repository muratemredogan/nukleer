// Run with "node render-static.mjs" after updating site data.
// Keep a readable version of data-driven sections in the HTML before JS loads.
import {readFileSync,writeFileSync} from 'node:fs'
import {sources,findings,missions,phases} from './web/data.js'
import {library,dossiers} from './web/library.js'
import {archive} from './web/archive.js'
import {isotopes,remaining,budget} from './web/model.js'

const file=new URL('./web/index.html',import.meta.url)
let html=readFileSync(file,'utf8')
const all=[...sources,...library,...archive]
const number=n=>String(n).padStart(2,'0')
const value=new Intl.NumberFormat('tr-TR',{maximumSignificantDigits:3}).format
const cite=n=>`<a href="#ref-${n-1}">[${number(n)}] ${all[n-1].author}</a>`
function fill(id,content){
  const start='<!-- static:'+id+' -->', end='<!-- end:'+id+' -->'
  const a=html.indexOf(start), b=html.indexOf(end)
  if(a<0||b<a)throw Error(id)
  html=html.slice(0,a+start.length)+'\n'+content.join('\n')+'\n'+html.slice(b)
}
fill('facts',findings.map(([v,u,h,p],i)=>`<article><div class="figure">${v} <small>${u}</small></div><h3>${h}</h3><p>${p}</p>${cite(i+1)}</article>`))
fill('chapter',dossiers.map(([title,q,sections])=>`<details><summary>${title}</summary><h3>${q}</h3>${sections.map(([h,p,ids])=>`<h4>${h}</h4><p>${p}</p><div class="citations">${ids.map(cite).join('')}</div>`).join('')}</details>`))
fill('phases',phases.map(([title,date,body,result],i)=>`<details ${i===0?'open':''}><summary>${number(i+1)} · ${title} · ${date}</summary><p>${body}</p><p><b>Hedef çıktı</b> · ${result}</p></details>`))
fill('refs',all.map(({author,title,url,note,type},i)=>`<article id="ref-${i}"><b>[${number(i+1)}] ${author}</b><div><h3><a href="${url}">${title}</a></h3><p>${note}</p></div><small>${type}</small></article>`))
fill('ratios',isotopes.map(({name,half,ref})=>`<a href="#ref-${ref-1}">${name} · ${half.toLocaleString('tr-TR')} yıl [${number(ref)}]<b>%${(100*remaining(20,half)).toLocaleString('tr-TR',{maximumFractionDigits:2})}</b></a>`))
fill('examples',missions.map(m=>{
 const b=budget({...m,loss:0,efficiency:80,years:20,half:12.3,start:.5,capacity:2.6,voltage:3.6,usable:70,harvest:1})
 return `<details><summary>${m.name} · ${m.task}</summary><p>${m.detail}</p><p>Olay aralığı ${m.minutes} dk · Ortalama güç ihtiyacı ${value(b.load)} µW</p></details>`
}))
writeFileSync(file,html)
