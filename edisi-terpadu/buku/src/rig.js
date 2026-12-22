import {setNews,newsMaterials} from './news.js'
import {setHallroom,hallroomMaterials} from './hallroom.js'
import {setMarket,marketMaterials} from './market.js'
import {setStation,stationMaterials} from './station.js'
import {setData,dataMaterials} from './data.js'
import {setCampus,campusMaterials} from './campus.js'
import {setRadio,radioMaterials} from './radio.js'
import {setShop,shopMaterials} from './shop.js'

export function arrange(room,mats,page,step,shots){
 const topic=page.i
 step=shots.recordStep??step
 if(page.n===1)return setShop(room,mats,page,step,shots,topic)
 if(page.n===2)return setRadio(room,mats,page,step,shots,topic)
 if(page.n===3)return setCampus(room,mats,page,step,shots,topic)
 if(page.n===4)return setData(room,mats,page,step,shots,topic)
 if(page.n===5)return setStation(room,mats,page,step,shots,topic)
 if(page.n===6)return setMarket(room,mats,page,step,shots,topic)
 if(page.n===7)return setHallroom(room,mats,page,step,shots,topic)
 if(page.n===8)return setNews(room,mats,page,step,shots,topic)
 return shots.rig
}
export function supplies(mats,n){
 if(n===2)radioMaterials(mats)
 if(n===3)campusMaterials(mats)
 if(n===4)dataMaterials(mats)
 if(n===5)stationMaterials(mats)
 if(n===6)marketMaterials(mats)
 if(n===7)hallroomMaterials(mats)
 if(n===8)newsMaterials(mats)
 if(n===1)shopMaterials(mats)
}
const axes=['x','y','z']
function crossing(parts,part,cues,target){
 const {walk,open,wait=0,duration=1-wait}=target
 const keys=cues[walk][open?0:1]
 const joints=[]
 for(const side of [-1,1])for(const name of ['Hip','Knee','Heel','Arm'])joints.push(parts[walk+name+side])
 const active=part.userData.open!==undefined&&part.userData.open!==open
 const {rest,scale}=part.userData
 return t=>{
  const u=active?Math.min(1,Math.max(0,(t-wait)/duration)):1
  const cursor=u*(keys.length-1)
  const j=Math.min(Math.floor(cursor),keys.length-2)
  const a=keys[j],b=keys[j+1]
  const blend=i=>a[i]+(b[i]-a[i])*(cursor-j)
  part.position.set(rest.x+blend(0),rest.y+scale.y*(blend(2)-.451),rest.z+blend(1))
  part.rotation.y=blend(3)
  for(let i=0;i<joints.length;i++)joints[i].rotation.x=blend(i+4)
  part.visible=walk==='raka'?(open?u<1:u>0):(open?u>0:u<1)
  part.userData.open=open
 }
}
function shutter(part,end){
 const from=part.userData.open??end
 const slats=part.children
 return t=>{
  const u=Math.min(1,t/.563)
  const opening=part.userData.open=from+(end-from)*u*u*(3-2*u)
  for(const bar of slats){
   const height=bar.userData.rest.y+opening*2.664
   const angle=Math.max(0,height/.207)
   bar.visible=angle<Math.PI*.55
   bar.position.y=height<0?height:Math.sin(angle)*.207
   bar.position.z=(Math.cos(angle)-1)*.207
   bar.rotation.x=-angle
  }
 }
}
export function animate({parts,motion:cues},rig){
 const motion=[]
 for(const [name,target] of Object.entries(rig)){
  const part=parts[name]
  if(!part)throw Error('Missing movable part '+name)
  if(target.shutter!==undefined){
   motion.push(shutter(part,target.shutter))
   continue
  }
  if(target.walk){
   motion.push(crossing(parts,part,cues,target))
   continue
  }
  const {rest,rot}=part.userData
  const tracks=[]
  for(const k of axes){
   for(const [prop,value] of [['position',rest[k]+(target[k]||0)],['rotation',rot[k]+(target['r'+k]||0)],['scale',part.userData.scale[k]*(target.s??target['s'+k]??1)]]){
    const start=part[prop][k]
    tracks.push(t=>part[prop][k]=start+(value-start)*t)
   }
  }
  const changed=part.position.distanceToSquared(rest.clone().add({x:target.x||0,y:target.y||0,z:target.z||0}))>.00001
  const label=target.feed?part.getObjectByName(target.feed).material.map:null
  motion.push(t=>{
   const u=Math.min(1,Math.max(0,(t-(target.wait||0))/(target.duration||1-(target.wait||0))))
   const v=target.swing?Math.max(0,Math.min(1,(u-.261)/.478)):u
   for(const fn of tracks)fn(v*v*(3-2*v))
   if(label)label.repeat.y=part.scale.y/part.userData.scale.y
   if(changed&&target.arc)part.position.y+=target.arc*Math.sin(Math.PI*u)
   if(target.swing){
    const reach=Math.min(1,Math.min(u,1-u)/.261)
    part.position.z+=target.swing*reach*reach*(3-2*reach)
   }
   part.visible=part.scale.x>.018&&part.scale.y>.018&&part.scale.z>.018
  })
 }
 return t=>{for(const draw of motion)draw(t)}
}
