import {ink,green,red,slate,paper,mustard,paint,stock} from './print.js'
export function sheets(mats,specs){
 for(const [key,width,height,lit] of specs){
  if(!mats[key])stock(mats,key,width,height,lit)
 }
}
export function stamp({c},x,y,r,caption,color=red){
 c.save()
 c.translate(x,y)
 c.rotate(-.099)
 c.beginPath()
 c.lineWidth=6
 c.strokeStyle=c.fillStyle=color
 c.arc(0,0,r,0,Math.PI*2)
 c.stroke()
 c.beginPath()
 c.lineWidth=2
 c.arc(0,0,r-10,0,Math.PI*2)
 c.stroke()
 c.fillRect(-r*.67,-r*.35,r*1.34,4)
 c.fillRect(-r*.67,r*.35,r*1.34,4)
 c.textAlign='center';c.textBaseline='middle'
 c.font='800 '+r*.49+'px Index'
 c.fillText(caption,0,0,r*1.66)
 c.restore()
}
export function record(mats,key,values,type=0){
 const [name,context,attribute,value]=values
 const dark=type==='dark'
 const tint=type==='red'?red:green
 paint(mats,key,tools=>{
  const {text,center,rect,line,w,h,code}=tools
  if(dark){
   rect(0,0,w,h,'#142e34')
   text(name,w*.066,h*.146,h*.169,'#a9f3dc',716,w*.87)
   line(h*.267,'#91beb5',w*.063,h*.006)
   text(context,w*.064,h*.395,h*.131,paper,535,w*.87)
   text(attribute,w*.064,h*.573,h*.115,'#b3dbdf')
   text(value,w*.063,h*.798,h*.206,'#ffcb78',712,w*.87)
   return
  }
  if(type==='file'){
   rect(0,0,w,h,'#f9e8bb')
   rect(0,0,w,h*.026,tint)
   text(context,w*.083,h*.136,h*.09,slate)
   text(name,w*.083,h*.304,h*.16,tint,705,w*.831,'left','Folio')
   line(h*.436,'#967556',w*.083,h*.005)
   text(attribute,w*.083,h*.532,h*.104,ink,564)
   text(value,w*.083,h*.692,h*.178,red,699)
   code(.087*w,.827*h,.559*w,h*.098,ink,context.length*12)
   stamp(tools,w*.812,h*.881,Math.min(h*.076,w*.085),'XVII',tint)
   return
  }
  rect(0,0,w,h*.246,tint)
  center(name,h*.127,h*.148,paper)
  center(context,h*.382,h*.126,ink,552)
  line(h*.502,'#b9b2a1',w*.085,h*.005)
  center(attribute,h*.627,h*.106,slate,580)
  center(value,h*.807,h*.167,red,721)
 })
}
export function exercise(s,question,notes,labels,views,hit={},rig={}){
 return {question,note:notes[s],buttons:labels.map((v,j)=>Array.isArray(v)?v:[v,j+1]),view:views[s]||views[0],hit,rig}
}
export function pair(records,step,views,hit,rig={}){
 const [a,b]=records
 return {
  question:records[step-1]?.[0],note:records[step-1]?.[4],
  buttons:[[a[0],1],[b[0],2]],view:views[step]||views[0],hit,records,rig
 }
}
