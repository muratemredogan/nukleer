export const isotopes = [
  {name:'Trityum · H-3',half:12.3,ref:1},
  {name:'Nikel · Ni-63',half:100.1,ref:16},
  {name:'Karbon · C-14',half:5700,ref:5}
]
export function remaining(year,half){
  return 2**(-year/half)
}
export function budget({base,pulse,minutes,loss,efficiency,years,start,half,capacity,voltage,usable,harvest}){
  const event = pulse/(60*minutes)
  const load = base+event
  const demand = (load+loss)/(efficiency/100)
  const end = start*remaining(years,half)
  const availableWh = capacity*voltage*usable/100
  const requiredWh = demand*years*8760/1e6
  const buffer = 2*pulse/1000/(0.9*(3.6**2-2.2**2))
  const reserve = end*efficiency/100-base-loss
  return {event,load,demand,end,availableWh,requiredWh,buffer,
    minInterval:reserve>0?pulse/reserve/60:Infinity,
    hybridWh:Math.max(0,demand-harvest)*years*8760/1e6}
}
