import {badge} from './identity.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const vec=()=>new T.Vector3()
const AXIS_X=vec().set(1,0,0),AXIS_Y=vec().set(0,1,0),AXIS_Z=vec().set(0,0,1),TILT=new T.Quaternion(),LIFT=vec()
const LIKELY=[1,2,4,8,10],IMPACT=[1,10,50,100,200],level=s=>+(s>50)+(s>200)+(s>500)
export function build(gl,key,textures){
 const root=new T.Group(),stage=new T.Group(),model=gl.scene,aux=new T.Group()
 root.add(stage);stage.add(model,aux)
 let bounds=new T.Box3().setFromObject(model),size=bounds.getSize(vec()),center=bounds.getCenter(vec()),scale=3.65/Math.max(...size.toArray())
 let base=new T.Group();stage.add(base);base.add(model);base.scale.setScalar(scale);base.position.copy(center).multiplyScalar(-scale)
 if(key==='H'&&textures){
  badge(model,textures);base.scale.setScalar(1);base.position.set(0,-1.405,0)
 }
 const mixer=new T.AnimationMixer(model),acts={},parts={}
 for(const clip of gl.animations){
  const action=mixer.clipAction(clip);action.play();action.paused=true;action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;acts[clip.name]=action
 }
 let mats={}
 function box(name,x,y,z,w,h,d,c=0xece7d8){
 let m=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(.025,w/4,h/4,d/4)),mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.37,metalness:c===0x393938?.6:.12}))
 aux.add(m);m.name=name;m.position.set(x,y,z);parts[name]=m;return m
 }
 const orange=0xff4820,iron=0x393938
 // Moving parts keep their authored transform so pose() can always rebuild them from rest.
 const keep=n=>{const o=model.getObjectByName(n);if(o){o.userData.rest={p:o.position.clone(),q:o.quaternion.clone()};parts[n]=o}return o}
 if(key==='B2'){
  for(let r=0;r<5;r++)for(let c=0;c<5;c++)keep(`B21_Cell_r${r}c${c}`)?.traverse(m=>Object.assign(m.userData,{type:'cell',row:r,col:c,score:LIKELY[r]*IMPACT[c]}))
  for(const n of ['B22_Slider','B23_Slider','B24_Needle'])keep(n)
  for(let n=4;n<=10;n++)keep('B26_Layer'+n)
 }
 if(key==='B3'){
  for(let i=0;i<93;i++)keep('B32_Folio_'+String(i).padStart(3,'0'))?.traverse(m=>m.userData.folio=i)
  keep('B35_Marker');keep('B36_Folio')
 }
 if(key==='B4')for(const n of ['B43_HourPivot','B43_MinutePivot','B42_Sheet0','B42_Sheet1','B42_Sheet2'])keep(n)
 if(key==='B1')for(let i=0;i<4;i++)keep('B16_Seg'+i)
 if(key==='B5')for(const n of ['B54_Strip0','B54_Strip1','B54_Strip2','B55_Lens'])keep(n)
 if(key==='B6')for(const n of ['B61_Sample1','B61_Sample5','B61_Sample8','B62_Lever0','B62_Lever1','B62_Lever2','B62_Lever3','B63_Sheet','B63_Roller'])keep(n)
 if(key==='B7')for(let i=1;i<=8;i++){const o=model.getObjectByName('Z0'+i);if(o)parts['Z0'+i]=o}
 if(key==='B7')for(let i=0;i<4;i++)keep('B72_Slot'+i)
 const rig={root,stage,base,model,aux,parts,mixer,acts,key,badge:!!textures,size:size.multiplyScalar(scale)}
 pose(rig,{},{})
 return rig
}
export function pose(r,values,u){
 const {parts:p,key,mixer,acts}=r
 for(let [name,act] of Object.entries(acts)){act.time=(values[name]||0)*act.getClip().duration;act.enabled=true}
 mixer.update(0)
 if(key==='F')r.end=values.ReturnCard||0
 if(key==='H'){
  r.released=values.ReleaseCard||0
  r.macro=values.PeelCorner||0
  for(let i=0;i<3;i++){let m=r.model.getObjectByName('H06_Mark'+i);if(m)m.position.x=-1.44+[0,2,28][i]*.096*(u.answer||0)}
 }
 // The PDCA ring opens one segment per clause group: 1 for clauses 4 to 7, then 8, 9 and 10.
 if(key==='B1')for(let i=0;i<4;i++){const o=p['B16_Seg'+i];if(o)o.position.copy(o.userData.rest.p).add(LIFT.set(0,0,.021*Math.min(1,Math.max(0,(u.cycle||0)-i))))}
 if(key==='B5'){
  // The three record strips line up on the 280 mm guide one after another; the lens parks at 0 and stops on EMP-014, -022, -031.
  const al=u.align||0,ease3=x=>x*x*(3-2*x)
  ;[-.068,.044,-.024].forEach((dx,k)=>{const o=p['B54_Strip'+k];if(o)o.position.copy(o.userData.rest.p).add(LIFT.set(dx*ease3(Math.min(1,Math.max(0,(al-.2*k)/.6))),0,0))})
  const L=[.53,-.296,-.064,.168],l=Math.min(3,Math.max(0,u.lens||0)),i=Math.min(2,Math.floor(l))
  if(p.B55_Lens)p.B55_Lens.position.x=L[i]+(L[i+1]-L[i])*(l-i)
 }
 if(key==='B2'){
  const {a=0,b=0,clause=0}=u
  for(let r=0;r<5;r++)for(let c=0;c<5;c++){
   const o=p[`B21_Cell_r${r}c${c}`];if(!o)continue
   o.position.copy(o.userData.rest.p);o.position.y+=.012*Math.max(0,1-Math.hypot(r-a,c-b))
  }
  // Sliders step 46 mm per notch: likelihood runs away from the reader, impact to the right.
  if(p.B22_Slider)p.B22_Slider.position.copy(p.B22_Slider.userData.rest.p).add(LIFT.set(0,0,-.092*a))
  if(p.B23_Slider)p.B23_Slider.position.copy(p.B23_Slider.userData.rest.p).add(LIFT.set(.092*b,0,0))
  // The needle angle is blended between the four cells around the sliders, so it sweeps instead of snapping.
  const ang=(r,c)=>[1.0472,.3491,-.3491,-1.0472][level(LIKELY[Math.min(4,r)]*IMPACT[Math.min(4,c)])]
  const a0=Math.floor(a),b0=Math.floor(b),fa=a-a0,fb=b-b0
  p.B24_Needle?.quaternion.setFromAxisAngle(AXIS_Y,(ang(a0,b0)*(1-fb)+ang(a0,b0+1)*fb)*(1-fa)+(ang(a0+1,b0)*(1-fb)+ang(a0+1,b0+1)*fb)*fa)
  // The chosen clause card rises 110 mm along its own plane; its neighbours lean 6 degrees aside.
  const w=n=>Math.max(0,1-Math.abs(clause-n))
  for(let n=4;n<=10;n++){
   const o=p['B26_Layer'+n];if(!o)continue
   const r=o.userData.rest;o.position.copy(r.p).add(LIFT.set(0,.2125*w(n),-.05694*w(n)))
   o.quaternion.copy(r.q).multiply(TILT.setFromAxisAngle(AXIS_X,Math.PI/30*(w(n+1)-w(n-1))))
  }
 }
 if(key==='B3'){
  // Rails A.5 to A.8 hold 37, 8, 14 and 34 folios; only neighbours on the chosen folio's rail fan aside.
  const sel=u.sel??-1,rail=i=>i<37?0:i<45?1:i<59?2:3,on=sel>=0?rail(Math.round(sel)):-1
  for(let i=0;i<93;i++){
   const o=p['B32_Folio_'+String(i).padStart(3,'0')];if(!o)continue
   const r=o.userData.rest,d=i-sel,ad=Math.abs(d)
   o.position.copy(r.p);o.position.y+=.192*Math.max(0,1-ad)
   const fan=rail(i)===on&&ad<=18?-Math.sign(d)*.0698*Math.exp(-(Math.max(1,ad)-1)/6)*Math.min(1,ad):0
   o.quaternion.copy(r.q).multiply(TILT.setFromAxisAngle(AXIS_Z,fan))
  }
  // impl -1 parks the marker; 0, 1 and 2 stop it 25, 50 and 75 mm along the status track.
  if(p.B35_Marker)p.B35_Marker.position.copy(p.B35_Marker.userData.rest.p).add(LIFT.set(0,0,.05*((u.impl??-1)+1)))
  if(p.B36_Folio)p.B36_Folio.quaternion.copy(p.B36_Folio.userData.rest.q).multiply(TILT.setFromAxisAngle(AXIS_Z,-Math.PI*(u.cmp||0)))
 }
 if(key==='B4'){
  let t=u.session??0,h=[8,8.5,10,11,13,14,15][Math.floor(t)]??8
  h+=([8.5,10,11,13,14,15,15][Math.floor(t)]-h)*(t%1)
  // Hands are absolute rotations about the clock face normal (+Z); the rest pose of the model is 08:00.
  p.B43_HourPivot?.quaternion.setFromAxisAngle(AXIS_Z,-h*Math.PI/6)
  p.B43_MinutePivot?.quaternion.setFromAxisAngle(AXIS_Z,-h*Math.PI*2)
  // The chosen plan sheet slides toward the viewer and tilts up; neighbours blend out so the stack never snaps.
  for(let i=0;i<3;i++){
   const o=p['B42_Sheet'+i];if(!o)continue
   const a=Math.max(0,1-Math.abs(i+1-(u.sheet||0))),r=o.userData.rest
   o.position.copy(r.p);o.position.z+=.22*a;o.position.y+=.045*a
   o.quaternion.copy(r.q).multiply(TILT.setFromAxisAngle(AXIS_X,.5*a))
  }
 }
 if(key==='B6'){
  // Cards 02, 06 and 09 are the sample; they slide 76 mm out of the tray.
  for(const i of [1,5,8]){const o=p['B61_Sample'+i];if(o)o.position.copy(o.userData.rest.p).add(LIFT.set(0,0,.152*(u.sample??1)))}
  // Each finding element holds its lever down once reached; the report paper feeds one 24 mm line per element.
  for(let i=0;i<4;i++){const o=p['B62_Lever'+i];if(o)o.quaternion.copy(o.userData.rest.q).multiply(TILT.setFromAxisAngle(AXIS_X,.0911*Math.min(1,Math.max(0,(u.lever||0)-i))))}
  const step=u.step||0
  if(p.B63_Sheet)p.B63_Sheet.position.copy(p.B63_Sheet.userData.rest.p).add(LIFT.set(0,.048*step,0))
  if(p.B63_Roller)p.B63_Roller.quaternion.copy(p.B63_Roller.userData.rest.q).multiply(TILT.setFromAxisAngle(AXIS_X,-1.2*step))
 }
 // Evidence slots stand in a rack; the chosen one lifts and leans back toward the reader.
 if(key==='B7')for(let i=0;i<4;i++){
  const o=p['B72_Slot'+i];if(!o)continue
  const a=Math.max(0,1-Math.abs(i-(u.doc??-1))),r=o.userData.rest
  o.position.copy(r.p);o.position.y+=.05*a
  o.quaternion.copy(r.q).multiply(TILT.setFromAxisAngle(AXIS_X,.34*a))
 }
}
export function fit(r,cam,aspect,yaw=0,pitch=0,zoom=0){
 const hero=['H','F'].includes(r.key),flat=r.key==='B2'||r.key==='B7'
 r.root.rotation.set((r.key==='F'?.36+(r.end||0)*.72:hero?.12:flat?.85:r.key==='B4'?.99:.5)+pitch,(hero?-.29:-.36)+yaw,hero?-.15:0,'YXZ')
 const w=r.size.x,h=r.size.y,d=r.size.z
 const span=Math.max((w+d*.3)/aspect,h+d*(flat?.64:.32),hero?2.95:2.65)
 if(r.key==='H'&&r.badge){
  const p=r.released||0,h=r.macro||0
  r.root.rotation.set(.13+pitch+.14*h,-.39+yaw-.21*h,-.325+.44*p+.25*yaw,'YXZ')
  const pan=-.82*h,dy=.015-.43*p+.37*h
  cam.aspect=aspect;cam.position.set(pan,dy,Math.max(7.03,6.32/aspect)/(1+.23*p+.35*h+zoom*.5))
  cam.lookAt(pan,dy,0);cam.updateProjectionMatrix();return
 }
 cam.aspect=aspect;cam.position.set(0,0,(span*1.09/(2*Math.tan(cam.fov*Math.PI/360))+d*.32)/(1+zoom))
 const pan=r.key==='F'?(r.end||0)*1.06:r.key==='H'?-(r.macro||0)*.59:0
 if(r.key==='F')cam.position.z*=1-.43*(r.end||0)
 if(r.key==='H')cam.position.z*=1.10-.19*(r.macro||0)
 cam.position.x=pan;cam.lookAt(pan,0,0);cam.updateProjectionMatrix()
}
