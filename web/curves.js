import {isotopes,remaining} from './model.js'
import {chip} from './citations.js'

const colors=['#65f1cf','#86aeff','#ffcb78']
const percent=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format
export const fraction=(year,half)=>'%'+percent(100*remaining(year,half))
export const stops=[isotopes[0].half,20,100]
export function milestone(t){
  const {name,half}=isotopes[0]
  return t===half ? name+' · T½ '+percent(t)+' yıl · '+fraction(t,half) :
    percent(t)+' yıl · '+isotopes.map(item=>item.name.split(' · ')[1]+' '+fraction(t,item.half)).join(' · ')
}
export function ratioRows(){
  return isotopes.map(({name,half,ref},i)=>`<div class="ratio"><i style="background:${colors[i]}"></i>${name} <small>T½ ${percent(half)} yıl</small><b>${fraction(20,half)}</b>${chip(ref,true)}</div>`)
}
export function graphMarkup(){
  const grid=[0,25,50,75,100].map(v=>`<path d="M55 ${250-2.15*v}H515" stroke="#ffffff25"/><text x="43" y="${255-2.15*v}" text-anchor="end">%${v}</text><text x="${55+v*4.6}" y="280" text-anchor="middle">${v}</text>`)
  const series=isotopes.map(({half},i)=>{
    const points=Array.from({length:101},(_,t)=>(55+t*4.6).toFixed(1)+','+(250-215*remaining(t,half)).toFixed(2))
    return `<path stroke="${colors[i]}" stroke-width="3" d="M${points.join(' L')}"/>`
  })
  return [...grid,'<text x="285" y="299" text-anchor="middle">yıl</text>',
    '<clipPath id="curveWindow"><rect x="0" y="0" width="540" height="260"/></clipPath>',
    '<g clip-path="url(#curveWindow)">'+series.join('')+'</g>',
    '<g id="cursor" transform="translate(147 0)"><path stroke="#fff9" stroke-dasharray="3 5" d="M0 25V250"/>',
    ...isotopes.map(({half},i)=>`<circle cy="${250-215*remaining(20,half)}" r="5" fill="${colors[i]}" stroke="#071526"/>`),'</g>']
}
