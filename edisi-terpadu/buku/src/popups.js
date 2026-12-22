import * as T from 'three'
import {plan,endpoint} from './setting.js'

const {lerp,degToRad,clamp}=T.MathUtils
const vec=()=>new T.Vector3()
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
const euler=(x,y,z)=>new T.Euler(degToRad(x),degToRad(y),degToRad(z),'YXZ')

// Use the same geometry, texture and joint motion at both scales.
function sample(original){
 const base=new T.Group(),fold=new T.Group(),block=original.clone(),joints=[]
 block.traverse(o=>{if(o.isGroup&&o!==block)joints.push([o,original.getObjectByName(o.name)])})
 block.position.setScalar(0);block.rotation.set(0,0,0);block.scale.setScalar(1);block.visible=true
 base.add(fold);fold.add(block)
 return {base,fold,block,joints,name:original.name,center:vec()}
}
function copyPose(item){
 for(const [copy,source] of item.joints){
  copy.visible=source.visible
  copy.position.copy(source.position)
  copy.scale.copy(source.scale)
  copy.quaternion.copy(source.quaternion)
 }
}
function align(item,entry,aspect){
 const [name,x,y,w,h,rx=0,ry=0,rz=0]=entry
 const {base,block}=item
 copyPose(item)
 base.position.setScalar(0);base.scale.setScalar(1)
 item.fold.rotation.x=0;item.fold.scale.z=1
 block.position.setScalar(0)
 block.rotation.copy(euler(rx,ry,rz))
 base.updateMatrixWorld(true)
 const bounds=new T.Box3(),box=new T.Box3()
 block.traverseVisible(o=>{
  if(!o.geometry)return
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
  bounds.union(box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))
 })
 const size=bounds.getSize(vec())
 const mid=bounds.getCenter(vec()).applyQuaternion(block.quaternion.clone().invert())
 const m=Math.max(.001,Math.min(w/size.x,h/size.y/aspect))
 // Perceived thickness matters at the miniature scale, especially near the gutter.
 const thickness=name==='street'||name==='tram'?.45:name==='phone'?.64:.72
 return [x-1,1-y,Math.max(.0005,size.z*m/2)*thickness,m,rx,ry,rz,1,mid.x,mid.y,mid.z,size.y*m*aspect/2,thickness]
}
function sync(item,tilt,yaw,scale,lift,pleats){
 if(!item.at)return
 const [x,y,z,a,rx,ry,rz,raised,cx,cy,cz,half,depth]=item.at
 const fixed=item.name==='street'||item.name==='tram'
 const cursor=clamp((lift-(fixed?0:.112))/.888,0,1)*(pleats.length-1)
 const j=Math.min(Math.floor(cursor),pleats.length-2)
 const rise=lerp(pleats[j][0],pleats[j+1][0],cursor-j)
 const angle=raised*lerp(pleats[j][1],pleats[j+1][1],cursor-j)+(1-raised)*Math.PI*.5
 const m=a*(fixed?1:Math.exp(-scale))
 const {base,fold,block,center}=item
 base.visible=raised>.002
 if(!base.visible)return
 const height=half*m/a
 const reach=Math.max(.012,rise*raised)
 base.position.set(x,y-height*(1-Math.cos(angle)),.016+z*reach*Math.cos(angle)*m/a+height*depth/item.aspect*Math.sin(angle))
 base.scale.set(m,m*item.aspect,m*depth)
 fold.rotation.x=angle
 fold.scale.z=reach
 block.rotation.copy(euler(rx+(fixed?0:tilt),ry+(fixed?0:yaw),rz))
 block.position.copy(center.set(cx,cy,cz)).applyQuaternion(block.quaternion).multiplyScalar(-1)
 copyPose(item)
}
export function cutouts(space,camera,renderer,pleats){
 const canvas=renderer.domElement
 const root=new T.Group()
 space.add(root)
 const shadow=new T.ShadowMaterial({color:0x4a2c0c,opacity:.385,depthWrite:false,transparent:true})
 const floor=new T.Mesh(new T.PlaneGeometry(1.006,.99),shadow)
 floor.position.set(-.498,.5,.014)
 floor.receiveShadow=true
 root.add(floor)
 const groups=new Map()
 let stamp,spot,change=1
 const ray=new T.Raycaster()
 const trace=document.querySelector('#leader')
 function blank(){
  root.visible=false
  trace.hidden=true
 }
 function reset(){
  for(const item of groups.values())root.remove(item.base)
  groups.clear()
  blank()
 }
 function arrange(room,p,step,shots,aspect){
  const next=plan(p,step,shots)
  if(stamp!==room){reset();stamp=room}
  const set=new Set(next.map(j=>j[0]))
  const tracks=[]
  for(const e of next){
   const name=e[0]
   const item=groups.get(name)||sample(room.parts[name])
   if(!groups.has(name)){root.add(item.base);groups.set(name,item)}
   const to=align(item,e,aspect)
   const from=item.at||to.slice()
   if(!item.at)from[7]=0
   item.aspect=aspect
   tracks.push([item,from,to])
  }
  for(const [name,item] of groups){
   if(set.has(name))continue
   const to=item.at.slice()
   to[7]=0
   tracks.push([item,item.at,to])
  }
  const title=p.k!==2&&!step&&!document.querySelector('.passage.current')
  const tip=title?[room.message.side%2?'inkB':'inkA',.986,.587]:endpoint(p,step,shots)
  spot=tip&&anchor(root,...tip)
  if(spot)spot.title=title
  const replacing=tracks.some(([,a,b])=>a[7]&&!b[7])
  return t=>{
   change=t
   for(const [item,from,to] of tracks){
    if(t===1&&to[7]===0){
     groups.delete(item.name);root.remove(item.base)
     continue
    }
    const u=from[7]!==to[7]?ease(to[7]===0?t/.53:(t-(replacing?.389:0))/(replacing?.611:1)):t
    item.at=from.map((v,j)=>lerp(v,to[j],u))
   }
  }
 }
 function draw(tilt=0,yaw=0,scale=0,lift=1){
  root.visible=true
  for(const item of groups.values())sync(item,tilt,yaw,scale,lift,pleats)
 }
 function pick(x,y){
  const frame=canvas.getBoundingClientRect()
  // The book uses an oblique projection, so the ray must share its exact inverse.
  const u=2*(x-frame.x)/frame.width-1,v=1-2*(y-frame.y)/frame.height
  const origin=new T.Vector3(u,v,-1).unproject(camera)
  const along=new T.Vector3(u,v,1).unproject(camera)
  ray.set(origin,along.sub(origin).normalize())
  const hits=ray.intersectObjects(Array.from(groups.values(),o=>o.base))
  for(const h of hits){
   let o=h.object,allowed=true
   while(o&&o!==root){
    if(!o.visible){allowed=false;break}
    o=o.parent
   }
   if(allowed)return h
  }
 }
 function label(){
  if(!root.visible||!spot||document.body.matches('.focus,.zoom,.travelling,.moving,.loading,.city,.still')){
   trace.hidden=true
   return
  }
  const projected=spot.node.localToWorld(spot.point.clone()).project(camera)
  drawConnector(trace,canvas.getBoundingClientRect(),projected.x*.5+.5,.5-projected.y*.5,spot.node.name,spot.title,change)
 }
 return {arrange,pick,draw,root,blank,reset,label}
}

export function drawConnector(trace,frame,u,v,name,title,change=1){
 const was=trace.hidden
 const compact=document.body.classList.contains('compact')
 const reading=document.getElementById('reading')
 const bounds=reading.getBoundingClientRect()
 const selected=reading.querySelector('.passage.current[data-selected] .number')
 const term=reading.querySelector('details[open] .term[aria-pressed=true]')
 const field=reading.querySelector('details[open] .passage.current .number')
 const visible=o=>{
  const r=o?.getClientRects()[0]
  return r&&(compact||r.top>=bounds.top&&r.bottom<=bounds.bottom)
 }
 const selectedTerm=term?.hasAttribute('data-selected')
 const strong=visible(selected)?selected:selectedTerm&&visible(term)?term:visible(field)?field:visible(term)?term:null
 const inline=strong?.getClientRects()[0]
 const linked=strong===term&&!!strong
 const machine=document.body.classList.contains('machine')
 const answer=machine&&name==='ticketFront'&&(reading.querySelector('.option.right span:first-of-type,.criterion:has(input:checked)')?
  reading.querySelector('.option.right span:first-of-type,.criterion input:not(:checked),output'):reading.querySelector('.option:has(input:checked) span:first-of-type'))
 const target=strong||answer||(title?reading.querySelector('h1'):reading.querySelector('.passage.current .number,.row .ticket-anchor'))
 if(!target){trace.hidden=true;return}
 const rect=linked?inline:target.getBoundingClientRect()
 if(!compact&&(rect.top<bounds.top-1||rect.bottom>bounds.bottom+1)){trace.hidden=true;return}
 if(compact&&(!linked&&!target.closest('.passage')||frame.bottom<50||frame.y>innerHeight)){trace.hidden=true;return}
 const x=u*frame.width+frame.x,y=v*frame.height+frame.y
 const y2=rect.y+(title?parseFloat(getComputedStyle(target).lineHeight):rect.height)*.5
 if(!Number.isFinite(x+y+y2)){trace.hidden=true;return}
 const area=document.querySelector('#spread').getBoundingClientRect()
 if(compact)drawPin(trace,x,y,frame,target)
 else drawLead(trace,x,y,linked||target.tagName==='OUTPUT'?bounds.x-4:rect.x-(title?10:2),y2,area,name)
 const key=target.closest('.option')?.querySelector('input').value||target.value||target.tagName
 const redraw=machine&&trace.dataset.target!==key
 trace.dataset.target=key
 const path=trace.querySelector('path')
 if(change<1){
  const progress=ease((change-.28)/.68)
  trace.style.opacity=ease(progress*6)
  path.style.strokeDasharray=progress+' 1'
  return
 }
 trace.style.removeProperty('opacity')
 path.style.removeProperty('stroke-dasharray')
 if((was||redraw)&&!document.body.classList.contains('quiet-motion')){
  path.animate([{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:357,easing:'cubic-bezier(.29,.48,.35,1)'})
  trace.animate([{opacity:0},{opacity:1}],{duration:153,easing:'ease-out'})
 }
}
function anchor(root,name,u,v,z){
 if(z!=null){
  const node=root.getObjectByName(name)
  if(node)return {node,point:new T.Vector3(u,v,z)}
  return
 }
 let node
 root.traverse(o=>{if(o.name===name&&o.isMesh&&!node)node=o})
 const attrs=node?.geometry?.attributes
 if(!attrs?.uv)return
 const index=node.geometry.index.array
 const goal=new T.Vector3(u,v,0)
 const tri=new T.Triangle()
 for(let j=0;j<index.length;j+=3){
  const ids=[index[j],index[j+1],index[j+2]]
  tri.set(...ids.map(i=>new T.Vector3(attrs.uv.getX(i),attrs.uv.getY(i),0)))
  if(tri.getArea()<.00001)continue
  const weights=tri.getBarycoord(goal,vec())
  if(Math.min(...weights.toArray())<-.001)continue
  const point=vec()
  ids.forEach((id,i)=>point.addScaledVector(vec().fromBufferAttribute(attrs.position,id),weights.getComponent(i)))
  return {point,node}
 }
}
function drawPin(svg,x,y,frame,target){
 const line=svg.querySelector('path'),badge=svg.querySelector('span'),dot=svg.querySelector('circle')
 const px=clamp(x+12,frame.x+18,frame.right-18)
 const py=frame.bottom-16
 svg.hidden=false
 const step=Number(target.dataset.step)
 badge.textContent=step?String(step>10?step-10:step):target.textContent
 badge.style.transform='translate('+px+'px,'+py+'px)'
 line.setAttribute('d','M'+x+' '+y+' Q'+px+' '+y+' '+px+' '+Math.min(py,y+12)+' V'+py)
 dot.setAttribute('cx',x);dot.setAttribute('cy',y)
}
function drawLead(svg,x,y,x2,y2,area,name){
 const w=area.width*.5,mid=area.x+w-13,last=mid-17
 const left=(x-area.x)/w
 let path='M'+x+' '+y
 const below=area.y+area.height*.705
 const wrap=['ticketA','priceA','systemA','noticeA','fileL','archiveA','caseA','signA','newsA','stallA','broadcastA','reviewsA','effectA','person1','route','historyScreen'].includes(name)?1:ease((.583-left)/.089)
 const bend=lerp(y,below,wrap)
 const start=Math.min(last-24,x+Math.min(11,w*.021))
 const turn=Math.min(12,Math.abs(bend-y)/2)
 path+=' H'+(start-turn)+' Q'+start+' '+y+' '+start+' '+(y+turn)+' V'+(bend-turn)+' Q'+start+' '+bend+' '+(start+turn)+' '+bend
 path+=' H'+last+' C'+(mid+7)+' '+bend+' '+(mid-9)+' '+y2+' '+(mid+14)+' '+y2+' H'+x2
 svg.hidden=false
 svg.querySelector('path').setAttribute('d',path)
 const dot=svg.querySelector('circle')
 dot.setAttribute('cx',x);dot.setAttribute('cy',y)
}
