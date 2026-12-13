import {portalFX} from './portal.js'
import * as T from 'three'

import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
const $=id=>document.getElementById(id),{N,B,M,W}=window.plans,canvas=$('walk'),hud=$('hud'),index=$('index'),V=(...a)=>new T.Vector3(...a),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const put=(el,text)=>$(el).textContent=text
const scene=new T.Scene(),cam=new T.PerspectiveCamera(67,1,.031,68),ray=new T.Raycaster()
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp,pi=Math.PI,code=(s,i)=>(s>0?'E':'S')+'0'+(i+1),label=(s,i)=>N[(s+1)/2][i],course=s=>s>0?'Etika Profesi TI':'SMKI'
let windowFX,transfer,preparing,renderer,flight,tour=false,frame,stopAt=0,selected=null,bay=-1,drag,now=0,last=0,hover=null,hidden=false,keys={},yaw=0,pitch=.072,lift=1.66,scroll=0,tip=$('tip'),roomData={},doors=[],targets=[],opening=false,filmTime=0
const view=(x,y,z,ang=0,p=.065)=>[x,y,z,ang,p],start=view(0,1.66,3.77)
cam.rotation.order='YXZ'
function pose(a){cam.position.fromArray(a);yaw=a[3];pitch=a[4];cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()}
pose(start)
function brick(){
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d'),img=ctx.createImageData(512,512)
 for(let i=0;i<img.data.length;i+=4){let x=i/4%512,y=Math.floor(i/2048);let t=208+34*Math.random()+12*Math.sin(x*.34+Math.sin(y*.025)*3)+5*Math.sin(x*1.3+y*.04)
 img.data.set([t,t,t,255],i)}
 ctx.putImageData(img,0,0)
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(1,2);return tex
}
function setup(){
 renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06
 const mid=innerWidth<780
 renderer.setPixelRatio(Math.min(devicePixelRatio,mid?1.5:1.16))
 scene.background=new T.Color(0x191a15);scene.fog=new T.FogExp2(0x70624f,.027)
 const pm=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
 scene.environment=pm.fromScene(env,.05).texture;scene.environmentIntensity=.54;env.dispose();pm.dispose()
 scene.add(new T.HemisphereLight(0xffefcd,0xe6c7a2,.87))
 const grain=brick(),mats={}
 for(let [n,h] of Object.entries(M)){
  const metal=['brass','gold','bronze'].includes(n),wood=['oak','teak','walnut'].includes(n),stone=['limestone','travertine','floor','tile'].includes(n),glow=['glass','light','white'].includes(n)
  let m=glow?new T.MeshBasicMaterial({color:'#'+h,toneMapped:false}):new T.MeshStandardMaterial({color:'#'+h,roughness:metal?.29:wood?.46:.59,metalness:metal?.79:.047,map:wood||stone?grain:null})
  if(!glow)m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 galleryPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      galleryPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`)
   shader.fragmentShader='varying vec3 galleryPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=galleryPos;
    float ax=abs(p.x);
    float s=sign(p.x);
    float z=mod(p.z+2.8,5.6)-2.8;
    float u=mod(p.z-s*1.815+2.8,5.6)-2.8;
    float lamp=length(vec3(u,p.y-1.83,ax-2.82));
    float d=length(vec2(max(0.,ax-1.17),z*.44));
    float well=clamp(1.0-abs(ax-6.94)*.38,0.,1.);
    float top=1.-smoothstep(4.3,6.,p.y);
    outgoingLight*=0.32+.56*exp(-d*.52)+.59*well;
    outgoingLight+=diffuseColor.rgb*(vec3(1.,.58,.24)*min(3.9,.54/(.08+lamp*lamp)) + vec3(.62,.78,1.)*.99*exp(-d*.75)+well*.59);
    outgoingLight*=.68+.32*smoothstep(.0,.43,p.y);
    outgoingLight+=vec3(1.,.56,.24)*.029*exp(-lamp*2.);
    #include <opaque_fragment>`)
  }
  mats[n]=m
 }
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,28),groups=new Map()
 for(const a of B){
   let [g,k,m]=a,tag=g.startsWith('Door')?g:g.startsWith('Salon')||g.startsWith('Emblem')?g.slice(-3):'Hall'
   let id=tag+'/'+k+'/'+m
   if(!groups.has(id))groups.set(id,[])
   groups.get(id).push(a)
 }
 const helper=new T.Object3D()
 for(let [id,items] of groups){
  const [g,k,m]=id.split('/'),inst=new T.InstancedMesh(k==='b'?box:cyl,mats[m],items.length)
  items.forEach(([,kind,mat,x,y,z,w,d,h,a,t],j)=>{
    helper.position.set(x,z,-y);helper.rotation.set(0,a,-t,'YXZ');helper.scale.set(w,h,d);helper.updateMatrix();inst.setMatrixAt(j,helper.matrix)
  })
  inst.computeBoundingSphere()
  if(g.startsWith('Door')){let [,key,j]=g.split('.');doors.push({key,obj:inst,dir:(key[0]==='E'?1:-1)*Number(j)})}
  if(g.length===3){(roomData[g]??=[]).push(inst);inst.visible=false}
  scene.add(inst)
 }
 for(const [g,m,str,x,y,z,w,h,a,sty] of W){
   const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=1024;c.height=Math.max(64,Math.round(c.width*h/w*1.49))
   ctx.font=(sty?'normal ':'bold ')+Math.round(c.height*.75)+'px '+(sty?'Georgia':'Arial')
   ctx.fillStyle='#'+M[m];ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,c.width/2,c.height*.52,c.width*.974)
   const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
   const mesh=new T.Mesh(new T.PlaneGeometry(w,h*1.49),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false}))
   mesh.position.set(x,z,-y);mesh.rotation.y=a;scene.add(mesh)
   if(g.startsWith('Salon')){roomData[g.slice(-3)].push(mesh);mesh.visible=false}
 }
 const pl=new T.PointLight(0xffdaa0,4,5.5,2);pl.position.set(0,3.25,0);cam.add(pl);scene.add(cam)
 const light=new T.DirectionalLight(0xffefd5,1.05);light.position.set(.3,5,2);scene.add(light)
 for(let i=0;i<7;i++)for(let s of [-1,1]){
  const face=new T.Mesh(new T.BoxGeometry(.1,4.44,4.94),new T.MeshBasicMaterial({visible:false}))
  face.position.set(s*2.992,2.22,-i*5.6);face.userData={i,s};scene.add(face);targets.push(face)
 }
 if(!mid){
  const floor=new Reflector(new T.PlaneGeometry(4.57,40.45),{textureWidth:672,textureHeight:364,multisample:0,color:0x555045,clipBias:.002})
  floor.material.transparent=true;floor.material.depthWrite=false
  floor.material.fragmentShader=floor.material.fragmentShader.replace('blendOverlay( base.rgb, color ), 1.0','blendOverlay( base.rgb, color ), 0.29')
  if(!floor.material.fragmentShader.includes('0.29'))floor.material.fragmentShader=floor.material.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.a=.27;\n#include <tonemapping_fragment>')
  floor.rotation.x=-pi/2;floor.position.set(0,.008,-16);scene.add(floor)
 }
 windowFX=portalFX(renderer)
 if(!reduce)(window.requestIdleCallback||window.setTimeout)(()=>windowFX.warm(),{timeout:1300})
 resize()
}
function resize(){
 if(!renderer)return
 renderer.setSize(innerWidth,innerHeight,false)
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.86?81:65;cam.updateProjectionMatrix()
}
function showRoom(key,open){
 for(const [n,objects] of Object.entries(roomData))for(const obj of objects)obj.visible=key===n
 for(const door of doors)door.obj.position.z=key===door.key?door.dir*1.119*open:0
}
function cue(to,sec,open=0,after){
 keys={};scroll=0;drag=null;tip.hidden=true
 const from=[...cam.position.toArray(),yaw,pitch]
 to[3]=yaw+Math.atan2(Math.sin(to[3]-yaw),Math.cos(to[3]-yaw))
 flight={from,to,sec:reduce&&!tour?.015:sec,t:0,open,after}
}
function spot(s,i,auto=true){
 if(flight||opening||frame)return
 const shortcut=index.open&&auto&&!tour
 if(index.open)index.close()
 if(!renderer){read(s,i);return}
 if(selected&&shortcut)return read(s,i)
 if(selected)return exitRoom(()=>spot(s,i,auto))
 if(auto&&!tour)preload(s,i)
 selected={s,i};let y=-5.6*i,key=code(s,i),ang=-s*pi/2
 hud.hidden=true
 const dist=Math.abs(cam.position.z-y)
 const turn=()=>cue(view(-s*.52,1.61,y,ang,.10),.86,0,()=>{
  showRoom(key,0)
  if(auto&&!tour){
   cue(view(s*4.68,1.955,y,ang,.003),2.05,3,()=>read(s,i))
   return
  }
  cue(view(s*1.17,1.62,y,ang,.045),.91,1,()=>{
   cue(view(s*4.47,1.68,y,ang,.091),1.14,2,()=>{
    cue(view(s*4.72,2.02,y-s*.24,ang-s*.108,.027),.61,2,()=>{
     if(tour){stopAt=now+1.85;return}
     if(auto)read(s,i)
     else display()
    })
   })
  })
 })
 if(dist>4.5)cue(view(0,1.66,y+(cam.position.z>y?1:-1)*1.54,cam.position.z>y?0:-pi,.067),shortcut?1.04:clamp(dist*.067,.83,2.5),0,turn)
 else turn()
}
function exitRoom(after){
 if(!selected||flight)return
 const {s,i}=selected,y=-5.6*i
 hud.hidden=true
 cue(view(s*.33,1.62,y,-s*pi/2,.05),1.55,2,()=>{
  cue(view(0,1.66,y+1.91,0,.06),1.31,-1,()=>{
   selected=null;bay=-1;showRoom('',0)
   if(after)after();else display()
  })
 })
}
function tickFlight(dt){
 let f=flight
 f.t=Math.min(1,f.t+dt/f.sec)
 const x=f.t*f.t*f.t*(10+f.t*(-15+6*f.t))
 pose(f.from.map((a,i)=>lerp(a,f.to[i],x)))
 if(f.open===3){
  const a=Math.sin(pi*x),v=selected.s
  cam.position.z+=a*v*.183
  cam.position.y+=.048*a
  cam.rotateY(v*a*.047)
  cam.rotateZ(-.017*a)
  showRoom(code(selected.s,selected.i),T.MathUtils.smootherstep(f.t,0,.605))
 }else if(f.open)showRoom(code(selected.s,selected.i),f.open===1?x:f.open===2?1:1-x)
 if(f.t>=1){flight=null;f.after?.()}
}
function pair(text,fn){
 let b=document.createElement('button');b.textContent=text;b.onclick=fn;$('pair').append(b)
}
function display(){
 if(flight||tour||frame)return
 hud.hidden=hidden;tip.hidden=true
 $('pair').replaceChildren()
 if(selected){
  let {s,i}=selected;put('area',code(s,i)+'   /   '+course(s));put('name',label(s,i));put('hint','Seret untuk mengamati ruangan.')
  pair('← Koridor',()=>exitRoom());pair('Buka bab '+(i+1)+' ↗',()=>read(s,i))
 }else{
  bay=clamp(Math.round(-cam.position.z/5.6),0,6)
  put('area','Koridor   /   0'+(bay+1)+'   dari   07')
  put('name',bay?'':'Dua sayap arsip')
  put('hint','WASD untuk jalan  ·  Seret untuk melihat  ·  Klik pintu untuk masuk')
  pair('← SMKI  0'+(bay+1),()=>spot(-1,bay));pair('Etika Profesi  0'+(bay+1)+' →',()=>spot(1,bay))
 }
}
function discard(){
 if(preparing){clearTimeout(preparing.fallback);preparing.el.remove();preparing=null}
 transfer=null;opening=false
}
function preload(s,i){
 if(preparing&&preparing.s===s&&preparing.i===i)return
 discard()
 const el=document.createElement('iframe')
 el.title=course(s)+' · '+(i<0?'Atrium':label(s,i))
 el.className='preparing';el.inert=true;el.setAttribute('aria-hidden','true')
 window.chapter=i+1
 const req=preparing={s,i,el,ready:false,hasImage:false}
 req.fallback=setTimeout(()=>{if(preparing===req){
   el.contentDocument?.body?.classList.add('ready')
   req.ready=true
 }},15000)
 el.srcdoc=s===1?window.ethics:window.smki
 document.body.appendChild(el)
}
window.portalReady=(w,source)=>{
 const req=preparing
 if(!req||req.el.contentWindow!==w)return
 if(source&&windowFX){
  try{if(!req.hasImage||transfer)windowFX.paint(source,!req.hasImage);req.hasImage=true}
  catch(err){req.hasImage=false}
 }
 clearTimeout(req.fallback);req.ready=true
}
function read(s,i){
 if(frame||opening)return
 preload(s,i)
 opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true
 const begin=()=>{
  if(!preparing)return
  transfer={age:0,charge:0,s,i,origin:cam.position.clone(),fov:cam.fov,yaw,pitch}
 }
 if(selected&&!reduce&&renderer&&Math.abs(Math.sin(yaw+selected.s*pi/2))+.5*Math.abs(pitch)>.023){
  const y=-selected.i*5.6,side=selected.s
  cue(view(side*4.75,1.97,y,-side*pi/2,.004),Math.abs(Math.sin(yaw+side*pi/2))>.1?.44:.18,2,begin)
 }else begin()
}
function reveal(){
 if(!preparing)return
 const {s,i,el,fallback}=preparing
 if(preparing.hasImage)el.dataset.preview=s
 clearTimeout(fallback);frame=el;preparing=null;opening=false
 if(transfer){cam.fov=transfer.fov;cam.position.copy(transfer.origin);cam.updateProjectionMatrix();transfer=null}
 $('back').querySelector('span').textContent=i<0?'SMKI':code(s,i)+' · '+course(s)
 $('back').hidden=false
 el.className='arrived';el.inert=false;el.removeAttribute('aria-hidden')
 if(renderer&&i>=0&&selected&&(selected.i!==i||selected.s!==s)){
   selected={s,i}
   showRoom(code(s,i),1)
   pose(view(s*4.75,1.97,-i*5.6,-s*pi/2,.004))
 }
 el.focus();el.contentWindow.portalEnter?.()
 if(!reduce){
   el.animate([{opacity:0},{opacity:1}],{duration:246,easing:'ease-out'})
   $('back').animate([{opacity:0,transform:'translateY(-100%)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 }
}
const flightDuration=4.52
function zoomAt(t){return Math.max(0,t-.817)*flightDuration/2.14}
function breeze(t){return .12*Math.sin(Math.PI*t)**2+.79*Math.exp(-Math.pow((t-.843)/.071,2))*T.MathUtils.smoothstep(1-t,0,.12)}
function crossing(dt){
 const p=transfer
 if(p.reverse){
  p.age=Math.max(0,p.age-dt/1.97)
  if(p.age<=0){
   transfer=null;opening=false;canvas.focus();display();renderer.render(scene,cam)
   return
  }
  windowFX.draw(.5,.5,p.age,breeze(p.age)*.86,now,p.s,44/innerHeight)
  return
 }
 if(!renderer||reduce||preparing.ready&&!preparing.hasImage){if(preparing.ready)reveal();return}
 if(!p.captured){
   renderer.render(scene,cam)
   windowFX.draw(.5,.5,0,0,now,p.s)
   p.captured=true
 }
 const rate=preparing.ready?1:1-T.MathUtils.smoothstep(p.age,.19,.372)
 const t=p.age=Math.min(1,p.age+dt*rate/flightDuration)
 if(t>.817)preparing.el.contentWindow.portalSeek?.(zoomAt(t))
 windowFX.draw(.5,.5,t,breeze(t),now,p.s,44/innerHeight)
 if(t>=1)reveal()
}
function shade(on){$('shade').style.opacity=on?'1':'0'}
$('back').onclick=()=>{
 if(!frame||opening)return
 $('back').hidden=true
 const el=frame;frame=null
 if(!renderer||reduce||!el.dataset.preview){
   el.remove();opening=false;canvas.focus();shade(false);display();if(!renderer)index.showModal();return
 }
 opening=true;hud.hidden=true;el.inert=true
 renderer.render(scene,cam)
 windowFX.draw(.5,.5,0,0,now,1)
 const side=Number(el.dataset.preview)
 windowFX.draw(.5,.5,1,0,now,side,44/innerHeight)
 transfer={reverse:true,age:1,s:side,fov:cam.fov}
 el.animate([{opacity:1},{opacity:0}],{duration:345,easing:'ease-in-out',fill:'forwards'}).finished.finally(()=>el.remove())
}
function hit(x,y){
 if(!renderer||selected||flight)return null
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
 return ray.intersectObjects(targets,false)[0]?.object.userData
}
let route=[]
function runTour(){
 if(flight||tour||selected||!renderer)return
 hidden=false;hud.hidden=true;$('end').hidden=false;tour=true
 route=[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2],[-1,3],[1,3],[-1,4],[1,4],[-1,5],[1,5],[-1,6],[1,6]]
 nextTour()
}
function nextTour(){if(!tour)return;if(!route.length)return cancelTour();spot(...route.shift(),false)}
function cancelTour(){
 if(transfer){cam.fov=transfer.fov;cam.updateProjectionMatrix()}discard();tour=false;$('end').hidden=true;stopAt=0;flight=null
 const i=selected?.i??0;selected=null;showRoom('',0);pose(view(0,1.66,-i*5.6+2.1));display()
}
$('tour').onclick=()=>selected?exitRoom(runTour):runTour()
$('end').onclick=cancelTour
$('directory').onclick=()=>index.showModal()
$('close').onclick=()=>index.close()
$('extra').onclick=()=>{index.close();read(-1,-1)}
for(let i=0;i<7;i++)for(let s of [-1,1]){
 let b=document.createElement('button');b.innerHTML=`<small>${code(s,i)} · ${s>0?'Etika':'SMKI'}</small>${label(s,i)}`;b.onclick=()=>spot(s,i);$('grid').append(b)
}
function walk(dt){
 if(selected||index.open)return
 let a=cam.position
 const u=+(!!keys.KeyW||!!keys.ArrowUp)-+(!!keys.KeyS||!!keys.ArrowDown),v=+!!keys.KeyD-+!!keys.KeyA
 yaw+=dt*1.65*(+!!keys.ArrowLeft-+!!keys.ArrowRight)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 let speed=dt*(keys.ShiftLeft?6.1:3.67)
 a.x=clamp(a.x+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed,-2.37,2.37)
 a.z=clamp(a.z-(v*Math.sin(yaw)+u*Math.cos(yaw))*speed-scroll*dt,-35.38,3.79)
 a.y=1.66+(u||v?Math.sin(now*9)*.022:0);scroll*=Math.exp(-6*dt)
 if(bay!==clamp(Math.round(-a.z/5.6),0,6))display()
}
canvas.onpointerdown=e=>{if(flight||tour||opening)return;canvas.focus();canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
canvas.onpointermove=e=>{
 if(flight||tour)return
 if(drag){yaw=drag[2]-(e.clientX-drag[0])*.004;pitch=clamp(drag[3]-(e.clientY-drag[1])*.004,-1.2,1.35);cam.rotation.set(pitch,yaw,0,'YXZ');tip.hidden=true;return}
 let d=hit(e.clientX,e.clientY)
 tip.hidden=!d;if(d){put('tip',code(d.s,d.i)+'  ·  '+label(d.s,d.i));tip.style.left=clamp(e.clientX,125,innerWidth-125)+'px';tip.style.top=Math.max(58,e.clientY)+'px'}
}
canvas.onpointerup=e=>{
 if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
  let d=hit(e.clientX,e.clientY)
  if(d)spot(d.s,d.i)
  else if(selected)read(selected.s,selected.i)
  else scroll=18
 }
 drag=null
}
canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>{if(!selected&&!flight&&!tour)scroll=clamp(scroll+e.deltaY*.066,-32,32)}
window.onkeydown=e=>{
 if(opening&&e.code==='Escape'){cancelTour();return}
 if(frame||opening||index.open||e.ctrlKey||e.metaKey||e.altKey)return
 keys[e.code]=true
 if(e.repeat)return
 if(e.key==='Escape'){
  if(tour)return cancelTour()
  if(flight){cancelTour();return}
  if(hidden){hidden=false;display()}else if(selected)exitRoom()
 }
 if(tour||flight)return
 if(e.code==='KeyM')index.showModal()
 if(e.code==='KeyH'){hidden=!hidden;display()}
 if(e.code==='KeyT')$('tour').click()
 if(e.code==='KeyE'){let d=selected||hit(innerWidth/2,innerHeight/2);if(d)selected?read(d.s,d.i):spot(d.s,d.i)}
}
window.onkeyup=e=>delete keys[e.code]
window.onblur=()=>{keys={};drag=null;scroll=0}
window.onresize=resize
function loop(t){
 requestAnimationFrame(loop)
 const dt=Math.min(.123,(t-last)*.001);last=t
 if(document.hidden||frame||index.open)return
 if(transfer){now+=dt;crossing(dt);return}
 if(!renderer)return
 now+=dt
 if(flight)tickFlight(dt);else if(!tour)walk(dt)
 if(tour&&stopAt&&now>=stopAt){stopAt=0;exitRoom(nextTour)}
 renderer.render(scene,cam)
 if(flight&&!reduce&&!tour&&(flight.open===2||flight.open===3)){
  const v=Math.pow(Math.sin(flight.t*pi),2)
  if(v>.04)windowFX.draw(.5,.5,0,.43*v,now,selected?.s||1)
 }
}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}}
try{setup();display();requestAnimationFrame(loop)}
catch(err){console.error(err);renderer=null;put('hint','WebGL tidak tersedia. Gunakan indeks untuk membuka materi.');index.showModal()}
shade(false)
