import {coach} from './coach.js'
import {examples} from './notes.js'
import {news} from './news.js'
import {hallroom} from './hallroom.js'
import {market} from './market.js'
import {station} from './station.js'
import {data} from './data.js'
import {campus} from './campus.js'
import {radio} from './radio.js'
import {shop} from './shop.js'
import {file,inquiries} from './evidence.js'
export function trial(p,s){
 if(!p.n)return null
 if(p.k===2)return coach(p,s)
 const extra=p.k===0&&s>10?examples[p.n+'.'+(p.i+1)]:null
 const records=extra||(p.k===1?file(p):null)
 const i=p.i
 const step=extra?s-10:s
 const shots=[null,shop,radio,campus,data,station,market,hallroom,news][p.n](i,step,records)
 if(records){
  const unit=p.n+'.'+(i+1)
  const heading=p.k===1?['Kasus '+unit,inquiries[p.n-1][i][2]]:['Catatan '+unit,records[0][0]]
  shots.legend=step?records[step-1].slice(2,4):heading
 }
 if(extra){
  shots.recordStep=step
  shots.buttons=shots.buttons.map(([label,to])=>[label,to+10])
  shots.buttons.push(['Uji awal',0])
  shots.hit=Object.fromEntries(Object.entries(shots.hit).map(([k,v])=>[k,v+10]))
 }else if(p.k===1){
  if(s)shots.buttons.push(['Keduanya',0])
  else [shots.question,shots.note]=inquiries[p.n-1][i]
 }
 return shots
}
