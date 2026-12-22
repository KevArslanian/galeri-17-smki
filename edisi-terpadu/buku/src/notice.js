import {paint,stock} from './print.js'
import {lesson} from './lessons.js'
import {places} from './pages.js'

export function signStock(mats){
 for(const id of ['inkA','inkB'])stock(mats,id,1024,310)
}
function write(mats,side,[a,b]){
 paint(mats,side%2?'inkB':'inkA',({w,h,rect,center,line})=>{
  rect(0,0,w,h,'#143b35')
  center(a,72,89,'#ffda91',625,w*.94)
  line(133,'#968d63',68,3)
  center(b,211,119,'#fff9e3',649,w*.932,'Folio')
 })
}
export function notice(room,p,step,shots){
 let labels,progress
 const unit=lesson(p)
 if(shots.records){
  const i=shots.recordStep??step
  progress=i===1?0:i===2?1:.5
  labels=shots.legend
 }else if(unit){
  const lines=unit.parts
  const j=Math.max(0,lines.findIndex(([ids])=>ids.includes(step)))
  progress=j/(lines.length-1)
  labels=unit.signs?.[step]||[unit.subject,lines[j][1]]
 }else{
  progress=0
  labels=[places[p.n],shots.question]
 }
 const text=labels.join('|')
 const old=room.message
 const side=old?(old.text===text?old.side:old.side+Math.sign(progress-old.progress||1)):0
 if(!old||old.text!==text)write(room.inks,side,labels)
 room.message={text,progress,side}
 // The sign changes faces halfway through its turn. Match the counter on the wall.
 const feedback=p.k===0&&!shots.records&&p.n===6&&p.i===0&&step===1
 const timing=shots.countAt?{wait:shots.countAt-.094,duration:.188}:feedback?{wait:.694,duration:.306}:{duration:.823}
 return {notice:{rx:side*Math.PI,...timing},slider:{x:progress*3.59,duration:.805}}
}
