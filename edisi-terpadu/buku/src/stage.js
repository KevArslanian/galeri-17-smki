import * as T from 'three'
import {buildSet,fetchSet,surfaces} from './workshop.js'
import {entrance} from './door.js'
import {clockwork,crane} from './clockwork.js'
import {aboard} from './carriage.js'
import {lightStudio} from './light.js'
import {register} from './print.js'
import {notice,signStock} from './notice.js'
import {endpoint} from './setting.js'
import {bind} from './binder.js'
import {coachMaterials,setCoach} from './coach.js'
import {arrange,animate,supplies} from './rig.js'
import {buildings,intro,index} from './pages.js'
import {bellTower,vista,positionPins,crossing,capture,frameTexture,screen} from './city.js'

const {clamp,lerp}=T.MathUtils
const smooth=t=>clamp(t,0,1)**2*(3-2*clamp(t,0,1))
const mix=(from,to,t)=>from.map((v,j)=>lerp(v,to[j],t))
const cameraData=v=>[...v.slice(0,7),v[7]??0,v[8]??1.14]
const vec=(a,start=0)=>new T.Vector3().fromArray(a,start)
const body=document.body
const stretch=(r,s,t)=>Object.fromEntries(['x','y','width','height'].map(k=>[k,lerp(r[k],s[k],t)]))

export async function stage(state){
 const canvas=document.getElementById('world'),port=document.getElementById('window')
 const context=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
 if(!context)return null
 const renderer=new T.WebGLRenderer({canvas,context,alpha:false,antialias:true})
 // Synchronous program diagnostics can stall the first camera movement on Metal.
 renderer.debug.checkShaderErrors=false
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.018,144)
 const model=p=>p.k===2?'coach':buildings[p.n]
 const fetchModels=p=>p.k===2?Promise.all([fetchSet('coach'),fetchSet('city')]):p.n?fetchSet(model(p)):Promise.all([fetchSet('city'),fetchSet('hall')])
 const ride=state.page===intro&&!state.quietMotion&&!document.hidden
 const [mats,available]=await Promise.all([surfaces(),ride&&fetchSet('carriage').then(()=>true,()=>false),fetchSet('binding'),fetchModels(state.page)])
 const light=lightStudio(renderer,scene,camera)
 const binder=bind(mats,renderer,scene.environment)
 const ray=new T.Raycaster()
 let current,room,shots,step,pose,previous,raf=0,tween,framing,disposed=false
 let yaw=0,pitch=0,scale=0,idle=0,clock=0
 const full=()=>canvas.getBoundingClientRect()
 const aperture=()=>port.getBoundingClientRect()
 const bound=()=>!!state.page.n&&state.mode==='read'
 let lift=1,fast=false
 function resize(){
  if(state.mode==='focus')return
  light.resize(canvas.clientWidth,canvas.clientHeight,state.tier==='imersif',!bound()||body.matches('.travelling,.entering'))
  if(bound())binder.layout(state.compact?aperture():null)
 }
 function aim(data,area=aperture()){
  const a=pose=cameraData(data)
  const target=vec(a,3),d=vec(a).sub(target)
  if(yaw||pitch||scale){
   const s=new T.Spherical().setFromVector3(d)
   s.theta+=yaw
   s.phi=clamp(s.phi-pitch,.14,1.53)
   s.radius*=Math.exp(scale)
   d.setFromSpherical(s)
  }
  camera.position.copy(d).add(target)
  camera.lookAt(target)
  const frame=full()
  const w=area.width||frame.width,h=area.height||frame.height
  const x=area.width?area.x-frame.x:0,y=area.height?area.y-frame.y:0
  camera.fov=2*Math.atan(Math.tan(a[6]*Math.PI/360)*Math.max(1,a[8]*h/w))*180/Math.PI
  camera.setViewOffset(w,h,-x,-y,frame.width,frame.height)
  camera.updateMatrixWorld()
  framing=area
 }
 function show(reset=false,paper=bound()){
  if(state.mode==='focus')return
  if(paper===null)return
  if(paper){
   if(!body.matches('.entering,.moving,.travelling'))binder.pop.draw(pitch*31,yaw*38,scale,lift)
   binder.draw()
   return
  }
  binder.pop.blank()
  const now=performance.now()
  const dt=Math.min(.066,(now-previous)/1000)||.016
  previous=now
  light.render(camera.position.distanceTo(vec(pose,3)),pose[7]||0,dt,reset)
  if(current===index&&!body.classList.contains('travelling'))positionPins(room,camera,canvas)
 }
 function play(ms,fn,paper=bound()){
  if(!ms||state.quietMotion||document.hidden){fn(1);show(true,paper);return Promise.resolve()}
  return new Promise(resolve=>{
   let last,elapsed=0,speed=1
   const frame=now=>{
    speed=lerp(speed,fast?3.5:1,.326)
    elapsed+=clamp(now-last,0,50)*speed
    last=now
    const t=document.hidden||disposed?1:clamp(elapsed/ms,0,1)
    fn(t)
    show(true,paper)
    if(t>=1){tween=null;resolve()}
    else raf=requestAnimationFrame(frame)
   }
   tween=frame
   fn(0)
   show(true,paper)
   last=performance.now()
   raf=requestAnimationFrame(frame)
  })
 }
 function stopClock(){
  cancelAnimationFrame(idle)
  idle=0
 }
 function wind(){
  stopClock()
  if(current.n||state.quietMotion||document.hidden||disposed)return
  let before=performance.now()
  const advance=now=>{
   if(document.hidden||current.n||tween||disposed||state.quietMotion)return
   idle=requestAnimationFrame(advance)
   if(now-before<(state.tier==='imersif'?13:30)||document.getElementById('drawer').open)return
   const delta=Math.min(.1,(now-before)/1000)
   clock+=delta;before=now
   const rolling=bellTower(room,clock,delta)
   if(!rolling)stopClock()
   show(true,false)
  }
  idle=requestAnimationFrame(advance)
 }
 canvas.addEventListener('stationchange',()=>{
  if(!idle&&current&&!current.n&&!tween&&!handle)wind()
 })
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&tween){cancelAnimationFrame(raf);tween(performance.now())}
  if(!document.hidden&&current&&!tween)wind()
 })
 function load(p){
  const inks=Object.create(mats)
  if(p.k===2)coachMaterials(inks)
  else{
   if(p.n)signStock(inks)
   if(p.n===1)register(inks)
   supplies(inks,p.n)
  }
  const set=buildSet(model(p),inks)
  set.inks=inks
  // The directional light stands in for a softbox below the studio ceiling.
  set.parts.rafters?.traverse(o=>o.castShadow=false)
  const dispose=set.dispose
  set.dispose=()=>{
   dispose()
   for(const material of Object.values(inks)){
    material.map?.dispose()
    material.dispose()
   }
  }
  if(p.k===2){
   const city=buildSet('city',mats)
   set.parts.tram=city.parts.tram
   const windowView=city.parts['lot'+p.n]
   windowView.position.set(-1.135,-2.317,-11.157)
   windowView.scale.setScalar(4.833)
   windowView.rotation.y=.228
   set.root.add(windowView)
   const clear=set.dispose
   set.dispose=()=>{clear();city.dispose()}
  }
  if(!p.n){
   set.diorama=clockwork(set)
   const hall=buildSet('hall',mats)
   hall.parts.skylight.traverse(o=>o.castShadow=false)
   set.root.add(hall.root)
   const clear=set.dispose
   set.dispose=()=>{hall.dispose();clear()}
   bellTower(set,clock)
  }
  return set
 }
 let clickFrame=0
 function adjust(){
  if(current.k===2)return setCoach(room,room.inks,current,step,shots)
  return {...arrange(room,room.inks,current,step,shots),...notice(room,current,step,shots)}
 }
 // Frame the selected file at its final raised position, including its tilt.
 function frameRecord(){
  if(!shots.records||!step)return
  const [id]=endpoint(current,step,shots)
  const surface=room.root.getObjectByName(id)
  surface.updateWorldMatrix(true,false)
  const eye=vec(shots.view)
  const center=new T.Box3().setFromObject(surface).getCenter(new T.Vector3())
  const local=new T.Matrix4().lookAt(eye,center,camera.up).setPosition(eye).invert().multiply(surface.matrixWorld)
  const points=surface.geometry.attributes.position
  const pt=new T.Vector3()
  let slope=0
  for(let i=0;i<points.count;i++){
   pt.fromBufferAttribute(points,i).applyMatrix4(local)
   slope=Math.max(slope,Math.abs(pt.y/pt.z),Math.abs(pt.x/pt.z)/1.12)
  }
  shots.view=[...eye,...center,2*Math.atan(slope/.794)*180/Math.PI,shots.view[7],1.12]
 }
 function grip(kind){
  const [id,dx]=kind==='letter'?['letter',2.121]:kind==='switch'?['privacyKnob',.112]:['slider',3.59]
  const o=room.parts[id]
  if(!o)return
  cancelAnimationFrame(clickFrame)
  const origin=o.userData.rest.x
  const copy=bound()?binder.pop.root.getObjectByName(id):o
  const toScreen=x=>{
   const pos=copy.position.clone()
   pos.x=x
   return copy.parent.localToWorld(pos).project(bound()?binder.camera:camera).x*full().width*.5
  }
  const pixels=toScreen(origin+dx)-toScreen(origin)
  const start=(o.position.x-origin)/dx
  return {
   start,kind,
   move(delta){
    const u=clamp(start+delta/Math.max(17,pixels),0,1)
    o.position.x=origin+dx*u
    if(kind==='letter')o.position.y=o.userData.rest.y+.187+.23*Math.sin(Math.PI*u)
    show(true)
    return u
   }
  }
 }
 function pull(amount){
  cancelAnimationFrame(clickFrame)
  const lever=room.parts.checkLever
  if(!lever)return
  lever.rotation.x=lever.userData.rot.x+clamp(amount,0,1)*.994
  show(true)
 }
 function mark(){
  cancelAnimationFrame(clickFrame)
  shots=state.trial
  const ink=room.inks.queue=[]
  const move=animate(room,adjust())
  delete room.inks.queue
  const start=performance.now()
  const duration=shots.checked?387:211
  const pulse=now=>{
   const t=state.quietMotion?1:clamp((now-start)/duration,0,1)
   for(let i=ink.length-1;i>=0;i--)if(ink[i][0]<=t)ink.splice(i,1)[0][1]()
   move(t);show(true)
   if(t<1)clickFrame=requestAnimationFrame(pulse)
  }
  pulse(start)
 }
 function aspect(){
  if(state.compact){const r=aperture();return r.height?r.width*.732/(.958*r.height):.802}
  const rect=document.querySelector('#spread').getBoundingClientRect()
  return rect.width/(2*rect.height)||1
 }
 let prepared,parked
 async function prepare(p){
  await fetchModels(p)
  if(!p.n||current?.n===p.n&&model(current)===model(p))return
  prepared?.dispose()
  prepared=load(p)
  if(!state.quietMotion&&state.mode==='read'){
   await binder.preload(prepared.root)
   if(!current?.n)await renderer.compileAsync(prepared.root,camera,scene)
  }
 }
 function mount(p){
  cancelAnimationFrame(clickFrame)
  if(!room||current.n!==p.n||model(current)!==model(p)){
   room?.dispose()
   room=prepared||load(p)
   prepared=null
   scene.add(room.root)
  }
  if(current!==p)binder.pop.reset()
  current=p
  step=state.step
  shots=state.trial
  yaw=pitch=scale=0
  if(p.n){
   animate(room,adjust())(1)
   frameRecord()
   binder.pop.arrange(room,current,step,shots,aspect())(1)
  }
 }
 function settle(){
  aim(current.n?shots.view:vista(current))
  show(true)
  wind()
 }
 async function initialize(p){
  const first=!current
  mount(p);resize()
  if(first&&!state.quietMotion){
   const {mesh}=screen(mats.paperL.map)
   mesh.position.set(0,-4,0);mesh.frustumCulled=false
   await Promise.all([binder.prime(mesh),renderer.compileAsync(scene,camera)])
   scene.add(mesh)
   if(p.n){
    light.resize(canvas.clientWidth,canvas.clientHeight,state.tier==='imersif',true)
    aim(shots.view)
    show(true,false)
    resize()
   }
   settle()
   mesh.removeFromParent()
   mesh.frustumCulled=true
  }else settle()
 }
 async function opening(){
  const el=document.getElementById('wait')
  el.style.pointerEvents='none'
  el.animate([{opacity:1},{opacity:0}],{duration:285,easing:'ease-in-out',fill:'forwards'})
  if(bound())await play(529,t=>{lift=t})
  else await el.getAnimations()[0]?.finished
 }
 function sunrise(t){
  const dawn=T.MathUtils.smootherstep(t,.562,.992)
  const sun=Math.sin(Math.PI*dawn)
  mats.day.color.setRGB(.043+3.657*dawn,.11+3.59*dawn,.264+3.436*dawn)
  mats.window.emissive.setRGB(.789,.338,.065).multiplyScalar(1-dawn)
  light.sky.intensity=.363+.308*dawn
  light.key.intensity=.68+1.93*dawn
  light.key.color.setRGB(1,.485,.226).lerp(new T.Color(0xffe4c5),dawn)
  light.rim.intensity=1.05+.796*sun
  scene.environmentIntensity=.218+.362*dawn
 }
 async function receive(){
  if(!available)return opening()
  stopClock()
  const start=full(),end=aperture(),target=vista(current)
  clock=0
  bellTower(room,clock)
  const trip=aboard(mats,renderer,scene.environment,room)
  const render=(data,v=0)=>{
   aim(data,stretch(start,end,v))
   show(true,false)
  }
  const el=document.getElementById('wait')
  el.style.pointerEvents='none'
  await trip.prepare()
  // The loading image fades over the tram. Keep the city controls offstage underneath it.
  body.classList.add('travelling')
  trip.frame(0,render,target)
  const off=el.animate([{opacity:1},{opacity:0}],{duration:158,fill:'forwards'})
  await off.finished
  el.hidden=true
  body.classList.remove('loading')
  await play(4916,v=>{
   const t=v<.364?v*.424/.364:.424+.576*(v-.364)/.636
   if(t>=.424){
    const progress=clamp((t-.528)/.46,0,1)
    room.diorama.rise(progress)
    sunrise(progress)
   }
   body.style.setProperty('--settled',T.MathUtils.smootherstep(t,.878,1))
   body.style.setProperty('--depart',T.MathUtils.smootherstep(t,.856,.992))
   trip.frame(t,render,target)
  },null)
  trip.dispose()
  body.classList.remove('travelling')
  body.style.removeProperty('--depart')
  body.style.removeProperty('--settled')
  settle()
 }
 async function actuate(sound,finishNote){
  stopOrbit()
  cancelAnimationFrame(clickFrame)
  const start=pose
  const scene=current.k===0&&!shots.records&&!state.trial.records
  const before=step
  let duration=state.trial.duration||715
  if(scene&&current.n===5&&current.i===1&&(step===2||state.step===2))duration=2098
  if(scene&&current.n===5&&current.i===3){
   duration=1457
   if(step){
    const reset={}
    for(let j=0;j<8;j++)reset['lane'+j]={rx:1.49,sy:0}
    for(let j=0;j<24;j++)reset['traceId'+j]={rx:1.551,sy:0}
    await play(197,animate(room,reset))
   }
  }
  if(scene&&current.n===6&&current.i===0)duration=step+state.step===2?2369:step+state.step===1?1458:1825
  if(current.n===1&&current.k===0&&!shots.records&&!state.trial.records&&current.i===4&&step>=2&&state.step>=2){
   const retract=animate(room,{rollL:{sy:0,feed:'ticketA'},rollR:{sy:0,feed:'ticketB'}})
   await play(254,retract)
  }
  step=state.step
  shots=state.trial
  const changes=room.inks.queue=[]
  const move=animate(room,adjust())
  delete room.inks.queue
  changes.sort((a,b)=>b[0]-a[0])
  move(1)
  frameRecord()
  const movePopup=bound()?binder.pop.arrange(room,current,step,shots,aspect()):()=>{}
  move(0)
  const target=cameraData(shots.view)
  const angles=[yaw,pitch,scale]
  let cue=0
  await play(duration,t=>{
   if(scene&&!state.quietMotion&&!state.quiet&&!fast&&t>0&&t<1){
    let beat=0,tap
    if(current.n===5&&current.i===1&&(step===2||before===2)){
     beat=Math.floor(8*clamp((t-(step===2?.383:0))/.617,0,1)+.5)
     tap='foot'
    }else if(current.n===5&&current.i===3&&step){
     beat=Math.round(8*clamp((t-.14)/.77,0,1))
     tap='turnstile'
    }else if(current.n===6&&current.i===0&&(step===2||before===2)){
     beat=Math.round(10*smooth(t/.563))
     tap='slat'
    }
    if(beat>cue){cue=beat;sound(tap)}
   }
   while(changes.length&&changes[changes.length-1][0]<=t)changes.pop()[1]()
   if(finishNote&&t>=.86){finishNote();finishNote=null}
   move(t)
   const u=smooth(t)
   movePopup(u)
   ;[yaw,pitch,scale]=angles.map(a=>a*(1-u))
   const shot=mix(start,target,u)
   if(current.n===6&&current.k===0&&!shots.records&&current.i===1){
    const pull=Math.sin(Math.PI*t)
    shot[0]-=1.227*pull
    shot[2]+=1.237*pull
    shot[4]+=.014*pull
   }
   if(!bound())aim(shot)
   else pose=shot
  })
 }
 let inertia=0,handle,changedAt=0
 function stopOrbit(){
  cancelAnimationFrame(inertia)
  inertia=0;handle=null
 }
 function orbit(dx,dy,zoom=0,held=false){
  if(state.mode==='focus')return
  const limit=current===index?.26:current.n?.644:.793
  handle??=[yaw,pitch,scale]
  handle[0]=clamp(handle[0]-dx*.005,-limit,limit)
  handle[1]=clamp(handle[1]+dy*.005,current===index?-.17:-.29,current===index?.18:.53)
  handle[2]=clamp(handle[2]+zoom,-.496,.32)
  if(inertia)return
  const damp=now=>{
   const dt=clamp(now-changedAt,4,52)
   const speed=1-Math.exp(-dt/(held?17:58))
   changedAt=now
   const done=state.quietMotion||document.hidden||Math.max(Math.abs(handle[0]-yaw),Math.abs(handle[1]-pitch),Math.abs(handle[2]-scale))<.0007
   const t=done?1:speed
   yaw=lerp(yaw,handle[0],t);pitch=lerp(pitch,handle[1],t);scale=lerp(scale,handle[2],t)
   aim(pose);show()
   if(done){stopOrbit();if(!current.n)wind()}
   else inertia=requestAnimationFrame(damp)
  }
  if(!current.n)stopClock()
  changedAt=performance.now()-14
  if(state.quietMotion)damp(changedAt)
  else inertia=requestAnimationFrame(damp)
 }
 function pick(x,y){
  if(!current||disposed)return
  const r=full()
  ray.setFromCamera({x:2*(x-r.x)/r.width-1,y:1-2*(y-r.y)/r.height},camera)
  const hit=bound()?binder.pop.pick(x,y):ray.intersectObject(room.root).find(h=>{
   for(let parent=h.object;parent;parent=parent.parent)if(!parent.visible)return false
   return true
  })
  if(!hit)return null
  let obj=hit.object
  while(obj&&obj!==room.root){
   if(!current.n){
    if(obj.name.startsWith('lot'))return {place:+obj.name.slice(3)}
    if(obj.name==='tram')return {place:9}
   }else{
    if(obj.name==='letter'&&current.n===3&&current.k===0&&current.i===2)return {act:'letter'}
    if(obj.name==='privacyKnob'&&current.n===1&&current.k===0&&current.i===4&&step<2)return {act:'switch'}
    if(obj.name==='slider'||obj.name==='notice')return {act:'slide'}
    if(obj.name==='street'||obj.name==='tram')return {act:'zoom'}
    if(obj.name==='phone'&&shots.records&&hit.uv)return {act:(shots.recordStep?10:0)+(hit.uv.y<.572?1:2)}
    if(obj.name==='phone'&&!shots.records&&current.i===4){
     if(step>=2)return {act:step-2}
     if(!hit.uv)return null
     if(hit.uv.y>.492&&hit.uv.y<.751)return {act:'switch'}
     if(hit.uv.y>.768&&hit.uv.y<.946)return {act:2+step}
     return null
    }
    const dest=shots.hit[obj.name]
    if(dest!=null)return {act:dest}
   }
   obj=obj.parent
  }
  return null
 }
 function absolute(){
  return [...camera.position.toArray(),...pose.slice(3)]
 }
 async function overTown(p,replace,sound){
  const start=absolute()
  replace(p);mount(p)
  const end=vista(p)
  sound('cover')
  await play(977,t=>aim(mix(start,end,smooth(t))))
  wind()
 }
 // Start at standing height inside the door. The target always belongs to the active lesson.
 function survey(view,t,print=false){
  const end=cameraData(view)
  const direction=current.n%2?-1:1
  const radius=vec(end).distanceTo(vec(end,3))
  const u=(1-t)**2
  const position=vec(end)
  position.x+=direction*radius*(.32*u+.87*u*t)
  position.y+=u*(1.97-position.y)
  position.z+=Math.sign(end[2]-end[5])*Math.min(3.51,radius*.586)*u
  // A portrait print crops the sides of a wide room instead of exposing the set above the ceiling.
  const width=print?Math.min(end[8],Math.max(.98,innerWidth/innerHeight*1.387)):end[8]
  return [...position.toArray(),end[3],end[4]+.254*u,end[5],lerp(end[6],43,u),end[7]*(1-u),lerp(width,Math.min(.702,width),u)]
 }
 async function travel(p,replace,sound,home=false){
  const enter=!!p.n
  const chapter=enter?p:current
  const n=chapter.k===2?0:chapter.n
  if(state.quietMotion||document.hidden||state.mode!=='read'){
   replace(p);mount(p);resize();settle()
   return
  }
  const origin=enter?absolute():vista(p)
  body.classList.add('travelling')
  const city=enter?room:parked||load(p)
  if(!enter)parked=null
  yaw=pitch=scale=0
  if(!enter){
   scrollTo(0,0)
   scene.add(city.root)
   city.root.visible=false
   resize()
  }
  const frame=full()
  const image=frameTexture(renderer)
  const door=crossing(city,origin,n,image)
  let turnSheet,distance
  function bindChapter(){
   if(enter)binder.layout(state.compact?aperture():null)
   distance=state.compact?Math.max(0,innerHeight-aperture().bottom):0
   if(!state.compact){binder.resting();binder.leftPage()}
  }
  function drawRoom(u){
   city.root.visible=false
   room.root.visible=true
   aim(survey(shots.view,u,true),frame)
   show(u<.33||u===1,false)
  }
  function photograph(){
   turnSheet=binder.illustrate(capture(renderer),state.compact)
  }
  function spread(t){
   turnSheet(t)
   const reveal=1-smooth(t/.611)
   if(distance)body.style.setProperty('--landing',(1-reveal)*distance+'px')
   body.style.setProperty('--settled',reveal)
  }
  if(!enter){
   bindChapter()
   drawRoom(1)
   photograph()
   sound('leaf')
   await play(home?628:822,spread,true)
   replace(p)
  }
  const aerial=enter?framing:aperture()
  let phase=0
  const print=[
   ()=>replace(p),
   ()=>{room=null;mount(p);room.root.visible=false},
   bindChapter,
   ()=>{drawRoom(0);renderer.copyFramebufferToTexture(image)}
  ]
  sound(n?'cover':'tram')
  await play(enter?2442:home?1458:1824,t=>{
   const u=enter?t:1-t
   const flight=clamp(u/.647,0,1)
   const glide=clamp((u-.504)/.496,0,1)
   if(flight<.14||enter&&!phase){
    const visible=home?0:1-smooth(flight/.14)
    body.style.setProperty('--settled',visible)
    body.style.setProperty('--depart',visible)
   }
   if(enter)while(phase<print.length&&flight>=.139+phase*.109)print[phase++]()
   if(glide>0){
    drawRoom(glide)
    if(flight>=1)return
    renderer.copyFramebufferToTexture(image)
   }
   if(room!==city)room.root.visible=false
   city.root.visible=true
   aim(door.frame(flight),stretch(aerial,frame,smooth(flight/.718)))
   show(true,false)
  },null)
  door.dispose()
  if(enter){
   photograph()
   city.root.removeFromParent()
   parked=city
   sound('leaf')
   await play(1092,t=>spread(1-t),true)
  }else{
   binder.pop.reset()
   room.dispose()
   room=city;current=p;shots=null
  }
  binder.release()
  if(home)return
  body.classList.remove('travelling')
  body.style.removeProperty('--landing')
  body.style.removeProperty('--settled')
  body.style.removeProperty('--depart')
  resize();settle()
 }
 async function depart(replace,sound,poster){
  stopClock();stopOrbit()
  cancelAnimationFrame(clickFrame)
  const inBook=!!current.n
  if(inBook)await travel(intro,replace,sound,true)
  const start=inBook?vista(intro):absolute()
  yaw=pitch=scale=0
  body.classList.add('travelling')
  const area=aperture(),frame=full()
  const tram=room.parts.tram.position.x
  let chime=false
  sound('tram')
  await play(3546,t=>{
   const u=1-t
   const amount=inBook?0:1-smooth(t/.139)
   body.style.setProperty('--settled',amount)
   body.style.setProperty('--depart',amount)
   room.parts.tram.position.x=lerp(tram,-3.79,smooth(t/.413))
   room.diorama.unfold(u)
   sunrise(clamp(smooth((u-.668)/.332)+smooth((.65-u)/.207),0,1))
   if(!chime&&t>.393){sound('leaf');chime=true}
   aim(crane(u,start,area.width/area.height),stretch(area,frame,smooth(t/.343)))
   if(t>.921&&poster.firstChild.naturalWidth)poster.style.opacity=smooth((t-.921)/.079)
  },false)
 }
 function restore(){
  body.classList.remove('travelling')
  for(const k of ['--settled','--depart','--landing'])body.style.removeProperty(k)
  room.diorama?.unfold(1)
  if(room.parts.tram)room.parts.tram.position.x=0
  resize();settle()
 }
 async function turn(p,replace,sound){
  stopOrbit()
  stopClock()
  cancelAnimationFrame(clickFrame)
  if(!current.n&&!p.n)return overTown(p,replace,sound)
  if(!current.n||!p.n)return travel(p,replace,sound)
  const previousSection=current.k
  const forward=current.no<p.no
  const motion=bound()&&!state.quietMotion&&!document.hidden
  if(motion){
   const angles=[yaw,pitch,scale]
   const ink=binder.prepareTurn(forward,state.compact)
   await play(251,t=>{
    ink(t)
    lift=1-t
    ;[yaw,pitch,scale]=angles.map(a=>a*(1-smooth(t)))
   })
   binder.fold(!forward,state.compact,true)
   body.classList.add('moving')
  }
  replace(p)
  mount(p)
  resize()
  if(!state.quietMotion&&(state.mode==='focus'||state.compact))enterText(forward)
  if(motion){
   if(!forward)binder.print(state.compact)
   else if(!state.compact)binder.resting()
   binder.fold(forward,state.compact)
   sound(p.k===2&&previousSection!==2?'tram':'leaf')
   const length=state.compact?415:531
   await play(length,t=>binder.turn(forward?smooth(t):1-smooth(t)))
   binder.release()
   body.classList.remove('moving')
   show(true)
   await play(413,t=>{lift=t})
  }
  lift=1
  settle()
 }
 let roomPose,roomArea,readingFrom,startHeight
 async function beforeFocus(key){
  stopOrbit()
  readingFrom=state.mode
  for(const id of ['reader','experiment'])for(const a of document.getElementById(id).getAnimations())a.cancel()
  startHeight=aperture().height
  if(state.quietMotion||document.hidden)return
  if(bound()){
   if(state.compact&&key==='focus'){
    await play(273,t=>{lift=1-t})
    return
   }
   if(!state.compact){binder.resting();binder.leftPage()}
   binder.pop.draw(pitch*31,yaw*38,scale)
   if(key==='focus'){
    const close=binder.approach(1)
    body.classList.add('moving','entering')
    await play(452,t=>close(smooth(t)),true)
    binder.release()
    body.classList.remove('entering')
   }
  }else if(state.mode==='zoom'){
   roomPose=absolute()
   roomArea=aperture()
  }
 }
 async function focus(){
  const enter=state.mode==='zoom'
  const fromRoom=readingFrom==='zoom'
  const motion=!state.quietMotion&&!document.hidden
  if(state.mode==='focus'){
   if(motion)enterText()
   return
  }
  if(!enter)binder.pop.arrange(room,current,step,shots,aspect())(1)
  if(motion&&(enter||fromRoom)){
   const endHeight=aperture().height
   body.classList.add('moving','entering')
   if(state.compact)canvas.style.height=Math.max(startHeight,endHeight)+'px'
   resize()
   if(enter){
    yaw=pitch=scale=0
    if(state.compact){
     const r=aperture()
     binder.layout({x:r.x,y:r.y,width:r.width,height:startHeight})
    }
   }else if(!state.compact){
    binder.resting();binder.leftPage()
   }
   yaw=pitch=scale=0
   binder.pop.draw()
   const image=frameTexture(renderer)
   const passage=entrance(binder,current,image)
   const focus=enter?shots.view:roomPose
   const area=enter?aperture():roomArea
   const frame=full()
   await play(enter?1622:1295,t=>{
    const u=enter?t:1-t
    if(state.compact)port.style.height=lerp(startHeight,endHeight,smooth(t))+'px'
    const door=clamp(u/.563,0,1)
    if(u>.127){
     const glide=clamp((u-.38)/.62,0,1)
     aim(survey(focus,glide),stretch(frame,area,smooth((u-.535)/.465)))
     show(true,false)
     if(door>=1)return
     renderer.copyFramebufferToTexture(image)
    }
    binder.pop.root.visible=true
    passage.move(door)
    binder.draw()
   },null)
   passage.dispose()
   binder.release()
   body.classList.remove('entering')
   canvas.style.removeProperty('height')
   port.style.removeProperty('height')
   roomPose=roomArea=null
  }else if(motion&&readingFrom==='focus'){
   resize()
   if(state.compact){
    enterText()
    await play(362,t=>{lift=t})
   }else{
    binder.resting();binder.leftPage();binder.pop.draw()
    const close=binder.approach(1)
    body.classList.add('moving','entering')
    await play(459,t=>close(1-smooth(t)),true)
    binder.release()
    body.classList.remove('entering')
   }
  }
  lift=1
  yaw=pitch=scale=0
  resize();settle()
 }
 function enterText(forward=true){
  const tilt=forward?1:-1
  for(const el of document.querySelectorAll(body.classList.contains('pinned')?'#reader,#experiment>*':'#reader,#experiment')){
   if(!el.clientHeight)continue
   for(const a of el.getAnimations())a.cancel()
   el.animate([{transform:'translate3d('+(tilt*33)+'px,5px,0)',opacity:.32},{transform:'none',opacity:1}],{easing:'cubic-bezier(.23,.47,.14,1)',duration:421})
  }
 }
 function layout(){
  stopOrbit()
  if(current.n)binder.pop.arrange(room,current,step,shots,aspect())(1)
  resize();aim(current.n?pose:vista(current));show(true)
  wind()
 }
 function dispose(){
  disposed=true
  stopOrbit()
  stopClock()
  cancelAnimationFrame(clickFrame)
  room?.dispose()
  parked?.dispose()
  renderer.dispose()
 }
 return {depart,restore,hurry(){fast=true},normal(){fast=false},label:binder.pop.label,opening,stopOrbit,grip,mark,pull,receive,beforeFocus,initialize,prepare,actuate,orbit,pick,layout,turn,focus,dispose}
}
