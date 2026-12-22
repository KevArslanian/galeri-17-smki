import * as T from 'three'
import {inlay} from './inlay.js'
import lettering from './fonts/sans-3.woff2'
import {clockwork,crane} from './clockwork.js'
import {arrivalView} from './entrance-view.js'
import {buildSet,fetchSet} from './workshop.js'
const route='/hukum-siber/'
const mix=T.MathUtils.lerp
const smooth=T.MathUtils.smootherstep
const vec=(...v)=>new T.Vector3(...v)
// Collapse the turning night sky onto the eight brass ribs of the gallery.
function arches(scene){
 const geom=new T.BufferGeometry()
 const stars=[],ribs=[]
 const random=T.MathUtils.seededRandom
 random(1708)
 for(let bay=0;bay<8;bay++){
  for(let i=0;i<680;i++){
   const a=Math.PI*random(),jitter=random()**4
   const spread=3+(random()-.5)*.24*jitter
   const b=2*Math.PI*random(),r=6+random()*12
   stars.push(Math.cos(b)*r,random()*19-9,4.9-r*random())
   ribs.push(Math.cos(a)*spread,2.79+Math.sin(a)*spread,2.92-bay*5.6+.325*jitter)
  }
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(stars,3))
 geom.setAttribute('destination',new T.Float32BufferAttribute(ribs,3))
 const mat=new T.ShaderMaterial({
  uniforms:{phase:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 destination;
  uniform float phase;
  varying vec4 color;
  void main(){
   float seed=fract(.618034*float(gl_VertexID));
   float t=smoothstep(.218,.622,phase-.091*seed+.0012*destination.z);
   float angle=phase*1.66;
   vec3 p=position;
   p.xy=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p.xy;
   vec4 v=modelViewMatrix*vec4(mix(p,destination,t),1.);
   gl_Position=projectionMatrix*v;
   gl_PointSize=clamp((14.+57.*seed*seed)/max(1.,-v.z),1.5,8.);
   float a=.45+.44*sin(phase*22.+seed*111.);
   color=vec4(mix(vec3(.54,.71,.97),vec3(1.,.68,.23),t),a*(1.-smoothstep(.608,.745,phase)));
  }`,
  fragmentShader:`varying vec4 color;
  void main(){ float f=max(0.,1.-2.*length(gl_PointCoord-.5));gl_FragColor=vec4(color.rgb,color.a*f*f); }`
 })
 const sky=new T.Points(geom,mat)
 sky.frustumCulled=false
 scene.add(sky)
 const blue=new T.Color(0x102436),sunset=new T.Color(0x693f33)
 return {draw(t){
  sky.visible=t<.75
  mat.uniforms.phase.value=t
  if(t<.79){
   const night=blue.clone().lerp(sunset,smooth(t,.357,.661))
   scene.background.lerp(night,1-smooth(t,.535,.79))
   scene.fog.color.lerp(night,1-smooth(t,.535,.79))
  }
 },dispose(){scene.remove(sky);geom.dispose();mat.dispose()}}
}
export function admission(scene,cam){
 const root=new T.Group()
 root.position.z=5.87
 root.visible=false
 scene.add(root)
 const area=new T.Box3(vec(-1.683,.046,4.83),vec(1.683,1.907,6.93))
 let ready=false,clearing=true,height=0,time=0,animation,city,withdraw
 async function assemble(){
  // Bake the tram number with the same typeface as the matching shot inside the book.
  const type=new FontFace('Index','url('+lettering+')',{weight:'200 900'})
  document.fonts.add(type)
  await Promise.all([type.load().catch(()=>{}),fetchSet('city',route+'sets/'),fetchSet('welcome',route+'sets/')])
  const neutral=new T.MeshStandardMaterial({vertexColors:true,roughness:.66})
  neutral.color.setScalar(.838)
  const metal=neutral.clone()
  metal.metalness=.66;metal.roughness=.33
  const shiny=neutral.clone()
  shiny.roughness=.29
  const lit=new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(2.6,2.54,2.42)})
  const slab=neutral.clone(),walnut=window.corridor.tex.walnut
  if(walnut){
   const map=new T.TextureLoader().load('data:image/jpeg;base64,'+walnut[0])
   map.wrapS=map.wrapT=T.RepeatWrapping
   map.repeat.set(.077,.123)
   slab.map=map
   slab.color.setScalar(1.32)
  }
  const mats={metal,cloth:neutral,paper:neutral,leather:neutral,plank:slab,paint:neutral,stucco:neutral,wood:neutral,
   edges:new T.MeshStandardMaterial({color:0xe3c295}),enamel:shiny,window:shiny,lit,bulb:lit}
  const cabinet=buildSet('welcome',mats)
  city=buildSet('city',mats)
  city.diorama=clockwork(city)
  city.root.scale.setScalar(.183)
  city.root.rotation.x=Math.PI/15
  city.root.position.y=1.367
  root.add(cabinet.root,city.root)
  const scatter=inlay(root,cabinet.motion.inlay)
  const shade={value:1}
  const shadow=new T.Mesh(new T.PlaneGeometry(4.16,2.58),new T.ShaderMaterial({
   uniforms:{shade},transparent:true,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){ v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
   fragmentShader:'uniform float shade; varying vec2 v;void main(){ vec2 r=max(vec2(0.),abs(v-.5)-vec2(.333,.301));gl_FragColor=vec4(.018,.011,.007,.8*shade*exp(-119.*dot(r,r))); }'
  }))
  shadow.rotation.x=-Math.PI/2
  shadow.position.y=.021
  root.add(shadow)
  withdraw=t=>{
   city.diorama.unfold(1-T.MathUtils.clamp(t/.537,0,1),false)
   scatter(t)
   shade.value=1-smooth(t,.598,.806)
  }
  ready=true
 }
 const assembled=assemble().then(()=>true,()=>false)
 function update(dt,show,reduce,hover){
  if(!ready||animation)return
  // Complete a fold even when the visitor stops between the stand and the entrance.
  clearing=!show||cam.position.z<(clearing?10.87:10.64)
  const clearance=T.MathUtils.clamp((cam.position.z-6.21)/4.19,0,1)
  const target=clearing?0:1
  const next=reduce?target:Math.min(clearance,height+T.MathUtils.clamp(target-height,-dt/1.053,dt/1.38))
  if(next!==height)withdraw(1-next)
  height=next
  root.visible=height>0
  if(!root.visible)return
  if(!reduce)time+=dt*(hover?1.49:1)
  city.parts.tram.position.x=3.655*Math.sin(time*.34)
  root.scale.setScalar(reduce?1:T.MathUtils.damp(root.scale.x,hover?1.022:1,6,dt))
 }
 function hit(ray){
  return ready&&!clearing&&height>.72&&root.visible&&ray.intersectsBox(area)
 }
 function skipMotion(){
  try{return sessionStorage.getItem('hs:motion')==='off'}catch{return false}
 }
 async function returnBook(poster,build,finish){
  if(!await Promise.race([assembled,new Promise(resolve=>setTimeout(()=>resolve(false),9000))])||skipMotion()){
   poster.remove()
   build(1)
   finish()
   return
  }
  root.visible=true
  height=1
  clearing=false
  withdraw(0)
  root.updateMatrixWorld(true)
  const finishPoint=cam.position.clone(),facing=cam.quaternion.clone(),lens=cam.fov
  const up=cam.up.clone(),axis=up.clone().applyQuaternion(city.root.quaternion)
  const to=(v,i)=>city.root.localToWorld(new T.Vector3().fromArray(v,i))
  const town=cam.aspect<.88?[-6.49,5.917,10.379,-.387,1.278,0,45.1,0,.974]:[-1.878,5.452,14.921,-.073,1.421,0,32,0,1.625]
  const vault=arches(scene)
  let t=0
  function settle(){
   animation=null;poster.remove();vault.dispose()
   city.diorama.unfold(1)
   cam.position.copy(finishPoint);cam.quaternion.copy(facing);cam.up.copy(up)
   cam.fov=lens
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
   time=0
   city.parts.tram.position.x=0
   build(1)
   finish()
  }
  animation={
   get forming(){return t<.866},
   tick(dt){
    t=Math.min(1,t+Math.min(.067,dt)/4.27)
    const opening=Math.min(1,t/.845)
    const end=smooth(t,.635,1)
    const v=crane(opening,town)
    city.diorama.unfold(opening)
    if(t<.39)city.parts.minutes.rotation.z+=poster.angle()*(1-smooth(t,.16,.39))
    city.parts.tram.position.x=mix(-3.79,0,smooth(t,.563,.952))
    cam.up.copy(axis).lerp(up,end).normalize()
    cam.position.copy(to(v,0)).lerp(finishPoint,end)
    cam.lookAt(to(v,3))
    cam.quaternion.slerp(facing,end)
    cam.fov=mix(v[6],lens,end)
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    build(smooth(t,.378,.977))
    vault.draw(t)
    poster.style.opacity=1-smooth(t,.011,.075)
    if(t===1)settle()
   },
   cancel:settle
  }
  animation.tick(0)
 }
 function enter(reduce,hud,renderer,finish){
  if(!ready||height<.72||reduce||skipMotion()){location.assign(route);return}
  const progress=height
  const exposure=renderer.toneMappingExposure
  const header=hud.querySelector('header'),footer=hud.querySelector('footer')
  hud.inert=true
  const portrait=innerWidth/innerHeight<.88
  const img=new Image()
  img.alt=''
  img.src=route+'renders/trem'+(portrait?'-tegak':'')+'.webp'
  img.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none;z-index:1000'
  document.body.append(img)
  for(const file of ['','app.js','style.css','book.js','sets/binding.js','sets/hall.js','sets/carriage.js']){
   const link=document.createElement('link')
   link.rel='prefetch';link.href=route+file
   document.head.append(link)
  }
  const last=cam.position.clone(),q=cam.quaternion.clone(),lens=cam.fov
  const finishAt=arrivalView()
  const to=v=>city.root.localToWorld(vec(...v))
  const target=to(finishAt.slice(3,6))
  const end=to(finishAt.slice(0,3))
  const slide=city.parts.tram.position.x
  const up=cam.up.clone(),axis=up.clone().applyQuaternion(city.root.quaternion)
  const path=new T.CubicBezierCurve3(last,vec(-.582,2.447,9.68),to([-.236,.949,5.296]),end)
  let t=0,departed=false,back=false
  animation={
   tick(dt){
    t=T.MathUtils.clamp(t+(back?-1:1)*Math.min(.05,dt)/2.074,0,1)
    // Let the reader's gaze settle on the moving tram before the table fills the view.
    if(progress<1&&(t<.24||height<1)){
     height=mix(progress,1,smooth(t,0,.23))
     withdraw(1-height)
    }
    const fade=smooth(t,0,.244)
    hud.style.opacity=1-fade
    header.style.translate='0 '+(-14*fade)+'px'
    footer.style.translate='0 '+(19*fade)+'px'
    const u=1-Math.pow(1-smooth(t,0,.97),1.32)
    const coast=slide+3.655*.34*Math.cos(time*.34)*2.074*t
    city.parts.tram.position.x=mix(coast,-.734,smooth(t,0,.746))
    cam.up.copy(up).lerp(axis,u).normalize()
    cam.position.copy(path.getPoint(u))
    cam.lookAt(to([0,1.35,0]).lerp(target,smooth(t,.118,.687)))
    cam.quaternion.slerp(q,1-smooth(t,0,.419))
    cam.fov=mix(lens,finishAt[6],smooth(t,.12,.839))
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    renderer.toneMappingExposure=mix(exposure,.676,smooth(t,.577,.91))
    if(img.complete&&img.naturalWidth)img.style.opacity=smooth(t,.836,.992)
    if(back&&t===0)return animation.cancel()
    if(t===1&&!departed){
     departed=true
     try{sessionStorage.setItem('hs:entrance',String(Date.now()))}catch{}
     location.assign(route)
    }
   },
   resume(){back=true},
   cancel(){
    if(t>0){back=true;return}
    img.remove()
    hud.inert=false
    hud.style.opacity=header.style.translate=footer.style.translate=''
    renderer.toneMappingExposure=exposure
    animation=null
    cam.position.copy(last);cam.quaternion.copy(q);cam.up.copy(up)
    cam.fov=lens
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    finish()
   }
  }
 }
 window.addEventListener('pageshow',event=>{if(event.persisted)animation?.resume?.()})
 return {hit,update,enter,returnBook,get clearing(){return clearing},get path(){return animation}}
}
