import {progress,depart} from './entryway.js'
import {duration} from './warp.js'
import {loadModel,mobile as phone} from '../../js/model-bytes.js'
import {entrance} from './foyer.js'
import {corridorIntro} from './corridor-intro.js'
import {pixelBuild} from './pixels.js'
let foyer,front=true
import {approach,atelier} from './gerak.js'
import {portalFX} from './portal.js'

import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
const $=id=>document.getElementById(id),{N,B,M,W}=window.plans,canvas=$('walk'),hud=$('hud'),index=$('index'),V=(...a)=>new T.Vector3(...a),motion=matchMedia('(prefers-reduced-motion:reduce)')
let reduce=motion.matches
motion.onchange=()=>{
 reduce=motion.matches
 if(reduce){calm();if(flight)flight.t=1}
}
const put=(el,text)=>$(el).textContent=text
const scene=new T.Scene(),cam=new T.PerspectiveCamera(67,1,.031,68),ray=new T.Raycaster()
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp,pi=Math.PI,code=(s,i)=>(s>0?'E':'S')+'0'+(i+1),label=(s,i)=>i<0?(s<0?'Atrium SMKI':'Daftar isi Etika Profesi'):N[(s+1)/2][i],course=s=>s>0?'Etika Profesi Teknologi Informasi':'SMKI'
let windowFX,transfer,renderer,flight,tour=false,frame,stopAt=0,selected=null,bay=-1,drag,now=0,last=0,hover=null,hidden=false,keys={},yaw=0,pitch=.072,lift=1.66,scroll=0,tip=$('tip'),roomData={},targets=[],opening=false,filmTime=0,leaves=[],salon,podium=[],glowMat
const view=(x,y,z,ang=0,p=.065)=>[x,y,z,ang,p],start=view(0,1.66,11.28,0,.045)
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
// The corridor's own light: sconce pools, the blue wash down the middle and the glow from each room. Box parts and the
// Blender modules share it, so both sit in the same light.
let studio,buildCorridor,formAisle,introTime=0
const chamber=pixelBuild()
const controls={x:0,z:0,turn:0,pan:0,tilt:0}
function calm(){for(const k in controls)controls[k]=0}
function baseLens(){cam.fov=cam.aspect<.86?81:65;cam.updateProjectionMatrix()}
function lit(m,tri){
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,studio.uniforms)
  if(tri)Object.assign(shader.uniforms,{triMap:{value:tri.map},triScale:{value:tri.scale}})
  shader.vertexShader='varying vec3 galleryPos,galleryN;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   #ifdef USE_INSTANCING
    galleryPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;galleryN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);
   #else
    galleryPos=(modelMatrix*vec4(transformed,1.)).xyz;galleryN=normalize(mat3(modelMatrix)*objectNormal);
   #endif`)
  shader.fragmentShader='uniform float sunTime; uniform vec4 focusBay; uniform vec3 accentColor; varying vec3 galleryPos,galleryN;\n'+(tri?'uniform sampler2D triMap;uniform float triScale;\n':'')+shader.fragmentShader.replace('#include <map_fragment>',tri?`#include <map_fragment>
    vec3 tw=pow(abs(galleryN),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 tq=galleryPos/triScale;
    diffuseColor.rgb*=(texture2D(triMap,tq.zy)*tw.x+texture2D(triMap,tq.xz)*tw.y+texture2D(triMap,tq.xy)*tw.z).rgb;`:'#include <map_fragment>').replace('#include <opaque_fragment>',`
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
    float shaft=p.z-.43*p.x-.22*p.y+.055*sin(sunTime*.4);
    float day=pow(max(0.,cos(shaft*1.122)),11.)*.085+pow(max(0.,cos(shaft*5.61)),13.)*.041;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.78,.46)*day*(1.-smoothstep(1.6,3.8,ax));
    vec2 delta=p.xz-focusBay.xy;
    float sideLight=exp(-.6*dot(delta,delta))*(1.-smoothstep(3.7,5.,p.y));
    float ripple=exp(-9.*abs(p.y-.42*delta.y-4.5*focusBay.w));
    outgoingLight+=accentColor*focusBay.z*sideLight*(diffuseColor.rgb*(.69+.58*focusBay.w)+.065+.19*ripple);
    // Slats, cornice teeth and roof ribs repeat every few centimetres; far down the corridor they fall below a pixel and
    // crawl as the camera moves, so above the doors the light hazes toward the fog colour with distance.
    outgoingLight=mix(outgoingLight,fogColor*.5,.5*smoothstep(4.2,6.,p.y)*smoothstep(6.,26.,distance(p,cameraPosition)));
    #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>tri?'gallery-tri':'gallery'
}
function setup(){
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
 if(!context)return directoryOnly()
 renderer=new T.WebGLRenderer({canvas,context,alpha:true})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06
 const mid=innerWidth<780
 scene.background=new T.Color(0x191a15);scene.fog=new T.FogExp2(0x70624f,.027)
 const pm=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
 scene.environment=pm.fromScene(env,.05).texture;scene.environmentIntensity=.54;env.dispose();pm.dispose()
 scene.add(new T.HemisphereLight(0xffefcd,0xe6c7a2,.87))
 studio=atelier(scene)
 const grain=brick(),mats={},tiles=window.corridor.tex
 for(let [n,h] of Object.entries(M)){
  const metal=['brass','gold','bronze'].includes(n),wood=['oak','teak','walnut'].includes(n),stone=['limestone','travertine','floor','tile'].includes(n),glow=['glass','light','white'].includes(n)
  // Surfaces with a seamless Blender bake sample it in world space from three sides, since the boxes have no UVs.
  const tri=tiles[n]&&{map:new T.TextureLoader().load('data:image/jpeg;base64,'+tiles[n][0]),scale:tiles[n][1]}
  if(tri){tri.map.colorSpace=T.SRGBColorSpace;tri.map.wrapS=tri.map.wrapT=T.RepeatWrapping;tri.map.anisotropy=8}
  let m=glow?new T.MeshBasicMaterial({color:'#'+h,toneMapped:false}):new T.MeshStandardMaterial({color:tri?0xffffff:'#'+h,roughness:metal?.29:wood?.46:.59,metalness:metal?.79:.047,map:tri?null:wood||stone?grain:null})
  if(!glow)lit(m,tri)
  mats[n]=m
 }
 glowMat=mats.white
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,28),groups=new Map()
 const pieces=[]
 for(const original of B){
  const a=original.slice()
  if(a[0]==='Portico'&&a[4]<0)a[4]-=7.84
  if(a[0]==='Arcade'&&a[7]>40){a[7]+=7.84;a[4]-=3.92}
  pieces.push(a)
  if(a[0]==='Arcade'&&a[4]<-2.6){const row=a.slice();row[4]-=7.84;pieces.push(row)}
  if(a[0]==='Vault.00'||(a[0]==='Arcade'&&a[4]<1.4)){const copy=a.slice();copy[4]-=5.6;pieces.push(copy)}
 }
 for(const s of [-1,1]){
  pieces.push(['Arcade','b','walnut',3.22*s,-10.1,3,.19,3.55,6,0,0])
  for(let i=0;i<29;i++)pieces.push(['Arcade','b','teak',3.106*s,-8.43-i*.12,3,.08,.061,6,0,0])
  for(const z of [.18,1.17,4.52,5.86])pieces.push(['Arcade','b','brass',3.05*s,-10.1,z,.079,3.5,.047,0,0])
 }
 pieces.push(['Arcade','b','glass',0,-10.12,6.04,2.62,3.47,.08,0,0])
 for(const a of pieces){
   // A chapter with a Blender gate shows that object on its podium instead of the box-built statue.
   if(a[0].startsWith('Emblem.')&&window.gates?.[a[0].slice(-3)])continue
   // Facades, door leaves and rooms come from Blender (corridor/facade.glb and salon.glb); see corridor().
   if(/^(Facade|Door|Salon)\./.test(a[0]))continue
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
  if(g.length===3){(roomData[g]??=[]).push(inst);inst.visible=false}
  scene.add(inst)
 }
 const signs=W.slice()
 for(const s of [-1,1]){
  const tag='Facade.'+code(s,-1),r=-s*pi/2
  signs.push([tag,'white',s<0?'SMKI':'Etika Profesi',s*2.882,-5.6,3.312,s<0?1:1.95,.231,r,1],
  [tag,'page',s<0?'ATRIUM':'INDEKS',s*2.964,-5.6+s*1.815,1.94,.635,.123,r,0],
  [tag,'gold',s<0?'KARTU P–17':'DAFTAR ISI',s*2.964,-5.6+s*1.815,1.516,.68,.077,r,0])
 }
 // The SMKI entrance opens into a room like the chapters do, so its back wall carries a title as theirs do.
 signs.push(['Salon.S00','gold','S M K I',-9.874,-5.6,3.371,1.697,.147,pi/2,0],['Salon.S00','page','Pintu Masuk Atrium',-9.847,-5.6,3,2.58,.265,pi/2,1])
 for(const [g,m,str,x,y,z,w,h,a,sty] of signs){
   const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=phone?(str.length<=4?256:512):1024;c.height=Math.max(64,Math.round(c.width*h/w*1.49))
   ctx.font=(sty?'normal ':'bold ')+Math.round(c.height*.75)+'px '+(sty?'Georgia':'Arial')
   ctx.fillStyle='#'+M[m];ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,c.width/2,c.height*.52,c.width*.974)
   const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
   const mesh=new T.Mesh(new T.PlaneGeometry(w,h*1.49),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false}))
   mesh.position.set(x,z,-y);mesh.rotation.y=a;scene.add(mesh)
   if(g.startsWith('Salon')){(roomData[g.slice(-3)]??=[]).push(mesh);mesh.visible=false}
 }
 const pl=new T.PointLight(0xffdaa0,4,5.5,2);pl.position.set(0,3.25,0);cam.add(pl);scene.add(cam)
 const light=new T.DirectionalLight(0xffefd5,1.05);light.position.set(.3,5,2);scene.add(light)
 for(let i=-1;i<7;i++)for(let s of [-1,1]){
  const face=new T.Mesh(new T.BoxGeometry(.1,4.44,4.94),new T.MeshBasicMaterial({visible:false}))
  face.position.set(s*2.992,2.22,-i*5.6);face.userData={i,s};scene.add(face);targets.push(face)
 }
 if(!mid){
  const floor=new Reflector(new T.PlaneGeometry(4.57,48.29),{textureWidth:672,textureHeight:364,multisample:0,color:0x555045,clipBias:.002})
  floor.material.transparent=true;floor.material.depthWrite=false
  floor.material.fragmentShader=floor.material.fragmentShader.replace('blendOverlay( base.rgb, color ), 1.0','blendOverlay( base.rgb, color ), 0.29')
  if(!floor.material.fragmentShader.includes('0.29'))floor.material.fragmentShader=floor.material.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.a=.27;\n#include <tonemapping_fragment>')
  floor.rotation.x=-pi/2;floor.position.set(0,.008,-12.08);scene.add(floor);mirror=floor
 }
 foyer=entrance(scene);windowFX=portalFX(renderer)
 applyMode(chosenMode())
}
// Two graphics modes shared with the Atrium and the Etika book through one localStorage key; a change made in any of
// them reaches the others through the storage event. Without a choice, phones start in Lancar.
const GRAFIS='galeri-grafis'
let mirror=null,grafis='imersif'
function chosenMode(){let m;try{m=localStorage.getItem(GRAFIS)}catch{}return m==='lancar'||m==='imersif'?m:matchMedia('(pointer:coarse)').matches||innerWidth<820?'lancar':'imersif'}
function applyMode(m){
 grafis=m
 if(mirror)mirror.visible=m==='imersif'
 mark(m)
 resize()
}
const mark=m=>{for(const b of document.querySelectorAll('.grafis button'))b.setAttribute('aria-pressed',b.dataset.grafis===m)}
addEventListener('storage',e=>{if(e.key===GRAFIS&&renderer)applyMode(chosenMode())})
for(const b of document.querySelectorAll('.grafis button'))b.onclick=()=>{const m=b.dataset.grafis;try{localStorage.setItem(GRAFIS,m)}catch{}if(renderer)applyMode(m);else mark(m)}
mark(chosenMode())
function resize(){
 if(!renderer||!innerWidth||!innerHeight)return
 const budget=phone?(grafis==='lancar'?520000:880000):grafis==='lancar'?2.1e6:3.6e6
 renderer.setDrawingBufferSize(innerWidth,innerHeight,Math.min(devicePixelRatio,grafis==='lancar'?1:phone?1.35:1.6,Math.sqrt(budget/(innerWidth*innerHeight))))
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.86?81:65;cam.updateProjectionMatrix()
}
// The fourteen door bays: SMKI on the left (s = -1), Etika on the right, each facade turned to face the corridor.
const SIDE={'-1':[new T.Color(0x144a45),new T.Color(0x237065)],1:[new T.Color(0x863620),new T.Color(0xc05234)]}
const bays=[];for(let i=-1;i<7;i++)for(const s of [-1,1])bays.push({s,i,key:code(s,i),m:new T.Matrix4().compose(V(s*3.3,0,-5.6*i),new T.Quaternion().setFromAxisAngle(V(0,1,0),-s*pi/2),V(1,1,1))})
const shift=new T.Matrix4(),slot=new T.Matrix4()
// One facade model drawn fourteen times. Leaves slide into their pockets; one pip per facade lights the bay number.
let shutters,shutterClock,unlockClip,enamel
async function corridor(){
 const parse=source=>loadModel(new GLTFLoader(),source)
 const [front,room,casework]=await Promise.all([parse(window.corridor.facade),parse(window.corridor.salon),parse(window.corridor.shutters)])
 front.scene.updateMatrixWorld(true)
 const pips=[]
 front.scene.traverse(o=>{
  if(!o.isMesh)return
  let top=o;while(top.parent!==front.scene)top=top.parent
  const local=o.matrixWorld.clone(),side=['PRIMARY','ACCENT'].indexOf(o.material.name)
  if(o.material.name!=='LIGHT')lit(o.material)
  if(top.name.startsWith('PIP_')){pips.push({o,local,k:Number(top.name.slice(4))});return}
  if(side>=0)o.material.color.set(0xffffff)
  const inst=new T.InstancedMesh(o.geometry,o.material,bays.length)
  bays.forEach((b,j)=>{inst.setMatrixAt(j,slot.multiplyMatrices(b.m,local));if(side>=0)inst.setColorAt(j,SIDE[b.s][side])})
  inst.computeBoundingSphere();scene.add(inst)
  if(top.name.startsWith('DOOR_'))leaves.push({inst,local,dir:top.name==='DOOR_L'?-1:1})
 })
 const p0=pips[0].o,dark=new T.InstancedMesh(p0.geometry,p0.material,bays.length*(pips.length-1)),bright=new T.InstancedMesh(p0.geometry,glowMat,bays.length)
 let d=0,l=0
 for(const b of bays)for(const p of pips){slot.multiplyMatrices(b.m,p.local);if(p.k===Math.max(1,b.i+1))bright.setMatrixAt(l++,slot);else dark.setMatrixAt(d++,slot)}
 for(const x of [dark,bright]){x.computeBoundingSphere();scene.add(x)}
 room.scene.traverse(o=>{if(o.isMesh&&o.material.name!=='LIGHT')lit(o.material)})
 salon=room.scene;salon.visible=false;scene.add(salon)
 shutters=casework.scene;shutters.position.z=-3.64;salon.add(shutters)
 shutters.traverse(o=>{if(o.material?.name==='Enamel')enamel=o.material})
 shutterClock=new T.AnimationMixer(shutters)
 unlockClip=casework.animations[0]
 shutterClock.clipAction(unlockClip).play()
 podium=['PODIUM','PODIUM_TOP'].map(n=>salon.getObjectByName(n))
}
function showRoom(key,open,unlock=open){
 for(const [n,objects] of Object.entries(roomData))for(const obj of objects)obj.visible=key===n
 for(const {inst,local,dir} of leaves){
  bays.forEach((b,j)=>{shift.makeTranslation(b.key===key?dir*1.119*open:0,0,0);inst.setMatrixAt(j,slot.multiplyMatrices(b.m,shift).multiply(local))})
  inst.instanceMatrix.needsUpdate=true
 }
 if(!salon)return
 salon.visible=!!key&&key!=='E00'
 if(salon.visible){
  shutters.visible=key!=='S00'
  if(shutters.visible)shutterClock.setTime((unlockClip.duration-.0001)*unlock)
 }
 if(salon.visible&&salon.name!==key){
  salon.name=key
  const b=bays.find(b=>b.key===key)
  salon.position.set(b.s*3.3,0,-5.6*b.i);salon.rotation.y=-b.s*pi/2
  enamel.color.set(b.s<0?0x13594b:0x802d1b)
  shutters.scale.y=key==='E06'?1.18:1
  shutters.position.y=1.13*(1-shutters.scale.y)
  // The P-17 card reader stands on the floor where a chapter room has its podium.
  for(const o of podium)o.visible=key!=='S00'
  salon.traverse(o=>{if(o.isMesh){const k=['PRIMARY','ACCENT'].indexOf(o.material.name);if(k>=0)o.material.color.copy(SIDE[b.s][k])}})
 }
}
function cue(to,sec,open=0,after){
 keys={};scroll=0;drag=null;tip.hidden=true
 const from=[...cam.position.toArray(),yaw,pitch]
 to[3]=yaw+Math.atan2(Math.sin(to[3]-yaw),Math.cos(to[3]-yaw))
 flight={from,to,sec:reduce&&!tour?.015:sec,t:0,open,after}
}
function lobby(on){
 front=on;calm();keys={};scroll=0;drag=hover=null;hidden=false
 foyer?.reset();showRoom('',0)
}
function returnToEntry(after){
 lobby(true);hud.hidden=true
 const sec=.72+Math.sqrt(Math.abs(11.13-cam.position.z))*.37
 cue(view(0,1.66,11.13,0,.045),sec,0,()=>{baseLens();if(after)after();else display()})
}
function startCourse(s){
 if(frame||flight||opening||tour)return
 // The SMKI entrance door opens like a chapter door, into its room and the P-17 card reader.
 if(s<0&&renderer)return spot(s,-1)
 if(index.open)index.close()
 if(selected)return exitRoom(()=>startCourse(s))
 if(renderer&&(!front||cam.position.z<4.1||Math.abs(cam.position.x)>1.3)){
  prepare(s,-1);return returnToEntry(()=>read(s,-1))
 }
 read(s,-1)
}
function spot(s,i,auto=true){
 if(i===-1&&(s>0||!renderer))return startCourse(s)
 if(flight||opening||frame)return
 if(front&&renderer)lobby(false)
 baseLens()
 const shortcut=index.open&&auto&&!tour
 if(index.open)index.close()
 if(!renderer){read(s,i);return}
 if(selected&&shortcut&&selected.s===s&&selected.i===i)return read(s,i)
 if(selected)return exitRoom(()=>spot(s,i,auto))
 const target=auto&&!tour?prepare(s,i):null
 selected={s,i};let y=-5.6*i,key=code(s,i),ang=-s*pi/2
 hud.hidden=true
 const path=approach(cam.position,yaw,pitch,s,i)
 calm();keys={};scroll=0;drag=null;tip.hidden=true;hover=null
 showRoom(key,0)
 if(target&&!target.ready){
  put('preload','Menyiapkan '+label(s,i))
  $('preload').hidden=false
  put('cancel','Batalkan');$('cancel').hidden=false
 }
 flight={path,t:0,sec:reduce?.012:path.sec,key,s,wait:target&&(!target.ready||s>0&&!reduce)?target:null,after:()=>{
   if(tour){stopAt=now+1.85;return}
   if(auto)read(s,i);else display()
 }}
}
function exitRoom(after){
 if(!selected||flight)return
 const {s,i}=selected,y=-5.6*i
 hud.hidden=true
 const path=approach(V(0,1.66,y+1.91),0,.06,s,i)
 const from=cam.quaternion.clone(),pos=cam.position.clone()
 flight={path,t:0,sec:reduce?.012:2.4,key:code(s,i),s,back:true,from,pos,after:()=>{
    selected=null;bay=-1;showRoom('',0)
    if(i<0)lobby(true)
    if(after)after();else display()
 }}
}
function tickFlight(dt){
 let f=flight
 f.t=Math.min(1,f.t+dt/f.sec)
 if(f.path){
  const a=f.path.at(f.back?1-f.t:f.t)
  pose(a.pose)
  if(f.back&&f.t<.28){
   const b=1-T.MathUtils.smootherstep(f.t,0,.28)
   cam.quaternion.slerp(f.from,b);cam.position.lerp(f.pos,b)
  }
  cam.rotateZ(a.bank);cam.fov=(cam.aspect<.86?81:65)+a.lens;cam.updateProjectionMatrix();cam.updateMatrixWorld()
  const unlock=reduce?1:clamp(1-(f.back?f.t:1-f.t)*f.sec/(f.back?1.13:1.48),0,1)
  if(!reduce&&!tour&&!f.back&&!f.click&&f.s<0&&unlock>.08&&f.key!=='S00'){
   f.click=true;worlds[-1]?.el.contentWindow?.portalLatch?.()
  }
  if(f.back)formAisle(reduce?1:clamp((f.t-.51)/.49,0,1),-selected.i*5.6+1.91)
  else chamber.phase.value=reduce?1:clamp(1-(1-f.t)*f.sec/2.24,0,1)
  f.blur=a.blur;f.opened=a.door;showRoom(f.key,a.door,unlock)
  if(f.t>=1){flight=null;baseLens();f.after?.()}
  return
 }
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
 if(flight||tour||frame||!renderer)return
 if(hud.hidden&&!hidden&&!reduce)hud.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:510,easing:'cubic-bezier(.21,.85,.25,1)'})
 hud.hidden=hidden;tip.hidden=true
 $('pair').replaceChildren()
 $('front').hidden=front
 $('dot').hidden=front
 if(front){
  put('area','Gerbang utama');put('name','Mulai dari sini')
  put('hint','Pilih pintu di kiri atau kanan, atau berjalan lurus untuk menjelajahi bab.')
  pair('← Atrium SMKI',()=>startCourse(-1))
  pair('Daftar isi Etika Profesi →',()=>startCourse(1))
  pair('Jelajahi koridor →',()=>{
   lobby(false);hud.hidden=true;cue(view(0,1.66,2.58),1.92,0,display)
  })
  return
 }
 if(selected){
  let {s,i}=selected;put('area',code(s,i)+' · '+course(s));put('name',label(s,i));put('hint',i<0?'Seret layar untuk melihat isi ruangan, lalu tempelkan kartu P-17 untuk masuk ke Atrium.':'Seret layar untuk melihat isi ruangan, lalu buka babnya.')
  pair('← Kembali ke koridor',()=>exitRoom());pair(i<0?'Masuk ke Atrium':'Buka bab '+(i+1),()=>read(s,i))
 }else{
  bay=clamp(Math.round(-cam.position.z/5.6),0,6)
  put('area','Lorong '+(bay+1)+' dari 7')
  put('name',bay?'':'SMKI di kiri, Etika Profesi di kanan')
  put('hint','Gunakan tombol W, A, S, dan D untuk berjalan, seret layar untuk melihat, lalu klik pintu untuk masuk.')
  pair('← SMKI bab '+(bay+1),()=>spot(-1,bay));pair('Etika Profesi bab '+(bay+1)+' →',()=>spot(1,bay))
 }
}
// Keep both prepared rooms asleep between visits so changing subjects needs no new download.
const worlds={}
let warmed=false,gatesReady=0,corridorReady=false
function world(s){
 if(worlds[s])return worlds[s]
 const el=document.createElement('iframe')
 el.title=course(s)
 el.className='parked';el.inert=true;el.setAttribute('aria-hidden','true')
 const page=s>0?window.ethics:window.smki
 const w=worlds[s]={el,s,ready:false,progress:0,want:null,armed:null}
 if(page.startsWith('/assets/')){
  fetch(page).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(html=>{
   if(worlds[s]===w){el.srcdoc=html;w.progress=.08;loading()}
  }).catch(()=>{
   if(worlds[s]!==w)return
   el.remove();delete worlds[s]
   if(transfer?.s===s||selected?.s===s){
    cancelEntry()
    $('failure').showModal()
   }
   loading()
  })
 }else el.srcdoc=page
 document.body.appendChild(el)
 return w
}
const owner=win=>Object.values(worlds).find(w=>w.el.contentWindow===win)
window.portalProgress=(win,f)=>{const w=owner(win);if(w){w.progress=Math.max(w.progress,f);loading()}}
window.portalLoaded=win=>{
 const w=owner(win)
 if(!w)return
 w.ready=true;w.progress=1
 if(w.want)arm(w,w.want)
 else if(w.s>0&&renderer&&win.portalSeek&&!win.document.body.classList.contains('no3d')){
  win.portalHold=false
  win.portalSeek(0)
  win.portalHold=true
 }
 loading()
}
// The world turns to the chapter and draws its first frame, which is what the opening shows.
function arm(w,door){
 w.want=door
 if(!w.ready)return
 w.shot=false;w.armed=door;w.want=null
 if(w.s>0)w.el.contentWindow.portalHold=false
 w.el.contentWindow.portalGo?.(Number(door.slice(1)))
}
// Each world hands over the frame it has just drawn: the hall at once, the study room on its next frame. The copy is
// made in the same task as the drawing, because a WebGL canvas reads back blank once the frame has been shown.
window.portalShot=(win,source)=>{
 const w=owner(win);if(!w||!source.width)return
 const scale=Math.min(1,(phone?1000:1600)/Math.max(source.width,source.height))
 const W=Math.max(1,Math.round(source.width*scale)),H=Math.max(1,Math.round(source.height*scale))
 w.buf??=document.createElement('canvas')
 if(w.buf.width!==W||w.buf.height!==H){w.buf.width=W;w.buf.height=H;w.still?.dispose();w.still=null}
 w.buf.getContext('2d').drawImage(source,0,0,W,H)
 if(!w.still){w.still=new T.CanvasTexture(w.buf);w.still.minFilter=T.LinearFilter;w.still.generateMipmaps=false}
 w.still.needsUpdate=true;w.shot=true
 if(renderer)renderer.initTexture(w.still)
}
function prepare(s,i){
 const w=world(s)
 if(w.armed!==code(s,i))arm(w,code(s,i))
 return w
}
function park(w){
 w.el.contentWindow?.portalMute?.(true)
 w.el.className='parked';w.el.inert=true;w.el.setAttribute('aria-hidden','true');w.armed=w.want=null
 if(w.el.contentWindow)w.el.contentWindow.portalHold=true
}
function discard(){
 chamber.phase.value=1;formAisle?.(1)
 $('preload').hidden=true
 $('jump').hidden=true
 if(!transfer&&selected?.s<0)worlds[-1]?.el.contentWindow?.portalMute?.(true)
 if(transfer&&worlds[transfer.s])park(worlds[transfer.s])
 // A crossing stopped half way leaves its gate closed again.
 if(transfer&&windowFX&&windowFX.gates[transfer.door])windowFX.rest(transfer.door)
 transfer=null;opening=false;tip.hidden=true;$('cancel').hidden=true
}
function loading(){
 const el=$('loader')
 if(el.hidden||el.dataset.leaving)return
 const hall=worlds[-1],book=worlds[1]
 const ready=warmed&&hall?.ready&&book?.ready
 if(ready){
  progress(1,'Galeri siap')
  enter()
  return
 }
 if(!hall||!book){
  put('load-text','Sebagian ruang belum termuat')
  $('retry').hidden=false
  if(warmed){$('skip').textContent='Tetap masuk';$('skip').hidden=false;$('skip').onclick=enter}
  return
 }
 const fraction=.22*gatesReady+(corridorReady?.08:0)+(warmed?.09:0)+.4*hall.progress+.2*book.progress
 const stage=gatesReady<.6?'Menyiapkan koridor':hall.progress<.62?'Memuat koleksi SMKI':book.progress<.62?'Memuat ruang Etika':'Menyiapkan animasi'
 progress(fraction,stage)
}
$('retry').onclick=()=>{
 $('retry').hidden=$('skip').hidden=true
 world(-1);world(1);loading()
}
function enter(){
 if($('loader').hidden||$('loader').dataset.leaving)return
 if(buildCorridor)hud.hidden=true
 depart(reduce,()=>{
  if(!renderer)return
  if(buildCorridor&&!reduce)$('jump').hidden=false
  else finishIntro()
  canvas.focus()
 })
}
function finishIntro(){
 buildCorridor?.(1);buildCorridor=null
 pose(view(0,1.66,11.13,0,.045));baseLens()
 $('jump').hidden=true;hud.inert=false
 if(hud.hidden)display()
}
function intro(dt){
 introTime+=dt
 const p=Math.min(1,introTime/4.9)
 if(p===1||reduce)return finishIntro()
 buildCorridor(p)
 const u=T.MathUtils.smootherstep(p,.12,1),rise=Math.sin(pi*u)**2
 cam.position.set(0,.56+1.1*u,11.73-.6*u)
 cam.rotation.set(-.045+.09*u+.126*rise,0,0,'YXZ')
 cam.fov=(cam.aspect<.86?81:65)+8*(1-u)+4*rise
 cam.updateProjectionMatrix()
}
function placeGates(gates){
 for(const [door,g] of Object.entries(gates)){
  scene.add(g.root);g.root.visible=false
  const s=door[0]==='E'?1:-1,i=Number(door.slice(1))-1
  g.root.position.set(s*6.94,0,-5.6*i);g.root.rotation.y=-s*pi/2
  ;(roomData[door]??=[]).push(g.root)
 }
}
function directoryOnly(){
 buildCorridor?.(1);buildCorridor=null
 hud.inert=false;renderer=null;flight=null;selected=null;tour=false;stopAt=0
 $('loader').hidden=canvas.hidden=hud.hidden=$('end').hidden=$('close').hidden=true
 $('extra').textContent='Baca materi kartu P–17'
 index.querySelector('p').textContent='Tampilan 3D tidak tersedia. Pilih bab untuk membaca materi dan mengerjakan latihan.'
 index.oncancel=e=>e.preventDefault()
 if(transfer&&!transfer.reverse)return
 discard()
 if(!frame&&!index.open)index.showModal()
}
canvas.addEventListener('webglcontextlost',directoryOnly)
function boot(){
 hud.inert=true
 prepareAudio()
 world(-1);world(1)
 loading()
 const gates=windowFX.load(window.gates,f=>{gatesReady=f;loading()})
 Promise.all([gates,corridor().then(()=>{corridorReady=true;loading()})]).then(([gates])=>{if(!renderer)return
  formAisle=corridorIntro(scene,mirror)
  if(!reduce)buildCorridor=formAisle
  placeGates(gates)
  chamber.attach(salon,`
   float density=36.;
   float birth=.035+.098*p.y+.036*(abs(p.x)-3.3)+.06*item;
  `)
  for(const objects of Object.values(roomData))for(const o of objects)chamber.attach(o,`
   float density=72.;
   float birth=.24+.126*p.y+.093*item+.053*sin(p.z*4.);
  `)
  windowFX.warm(scene,cam)
  if(grafis==='imersif'&&!reduce)windowFX.smudge(0)
  renderer.render(scene,cam)
  requestAnimationFrame(()=>{warmed=true;loading()})
 }).catch(err=>{console.error(err);directoryOnly()})
 setTimeout(()=>{
  if($('loader').hidden||$('loader').dataset.leaving)return
  const skip=$('skip')
  skip.textContent=warmed?'Masuk tanpa menunggu':'Buka daftar ruang'
  skip.onclick=warmed?enter:directoryOnly
  skip.hidden=false
 },12000)
}
function read(s,i){
 if(frame||opening)return
 const w=prepare(s,i)
 hover=null;calm()
 opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true
 $('cancel').textContent='Batalkan';$('cancel').hidden=false
 const begin=()=>{
  for(const k in worlds)worlds[k].el.className=worlds[k]===w?'preparing':'parked'
  w.el.contentWindow?.portalMute?.(false)
  if(i<0&&foyer)foyer.reset()
  transfer={s,i,door:code(s,i),t:0,from:{p:cam.position.clone(),q:cam.quaternion.clone(),fov:cam.fov}}
 }
 if(windowFX?.gates[code(s,i)]&&selected&&!reduce&&renderer&&Math.abs(Math.sin(yaw+selected.s*pi/2))+.5*Math.abs(pitch)>.023){
  const y=-selected.i*5.6,side=selected.s
  cue(view(side*4.68,1.955,y,-side*pi/2,.003),Math.abs(Math.sin(yaw+side*pi/2))>.1?.44:.18,2,begin)
 }else begin()
}
function reveal(skip=false){
 const p=transfer,w=worlds[p.s]
 frame=w;w.door=p.door;w.i=p.i;w.from=p.from;transfer=null;opening=false;tip.hidden=true
 $('cancel').hidden=true
 w.el.contentWindow.document.querySelector('.pager')?.style.removeProperty('opacity');w.el.className='arrived';w.el.inert=false;w.el.removeAttribute('aria-hidden')
 w.el.focus()
 w.el.contentWindow.portalMute?.(false)
 $('jump').hidden=true
 w.el.contentWindow.portalEnter?.(skip)
}
function frameCrossing(p,w){
 if(p.reverse){
  const step=1-p.t/windowFX.length(p.door)
  if(p.door==='E00')formAisle(Math.max(0,(step-.23)/.77),-p.i*5.6+1.91)
  else chamber.phase.value=Math.min(1,.246+step*1.04)
 }
 if(p.door==='E00'){
  const len=windowFX.length(p.door)
  showRoom(p.door,T.MathUtils.smootherstep(p.t,.47,Math.min(2.18,len*.78)))
  foyer.draw(p.s,p.t,len,cam,w.still,renderer,p.from)
  const strength=Math.sin(pi*p.t/len)**4
  if(!reduce&&grafis==='imersif'&&strength>.1)windowFX.smudge(.32*strength)
  return
 }
 windowFX.draw(p.door,p.t,scene,cam,p.from,w.still,0)
 if(p.s<0&&!reduce){
  const u=p.t/windowFX.length(p.door)
  const speed=T.MathUtils.smootherstep(u,.48,.72)*(1-T.MathUtils.smootherstep(u,.72,.94))
  if(speed>.01&&grafis==='imersif')windowFX.smudge(.48*speed)
  windowFX.rush(p.door,p.t,cam,grafis==='lancar')
 }
}
function home(p,w){
 chamber.phase.value=1;formAisle?.(1)
 park(w);transfer=null;opening=false
 if(p.door==='E00')lobby(true)
 const e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x;cam.rotation.set(pitch,yaw,0,'YXZ')
 canvas.focus();display()
}
// Etika doors play their Blender gate: the object opens and the camera follows its authored path into the face that
// holds the next world. The way back plays the same gate in reverse, a little faster.
$('jump').onclick=()=>{
 if(buildCorridor){finishIntro();canvas.focus();return}
 if(transfer?.grow!=null&&!transfer.reverse)reveal(true)
}
function crossing(dt){
 const p=transfer,w=worlds[p.s]
 if(w.ready&&(!renderer||!w.el.contentWindow.portalSeek||w.el.contentDocument.body.classList.contains('no3d')||reduce)){
  if(p.reverse)return home(p,w)
  return reveal()
 }
 if(p.grow!=null){
  p.grow=clamp(p.grow+dt*(p.reverse?-1/1.83:1/duration(p.door==='S00')),0,1)
  w.el.contentWindow.portalGrow(p.grow,dt,p.reverse&&p.grow===0)
  if(p.reverse&&p.grow===0){
   delete p.grow;w.el.className='preparing';frameCrossing(p,w)
  }else if(!p.reverse&&p.grow===1)reveal()
  return
 }
 if(p.wait!=null){
  const inner=w.el.contentWindow
  p.wait-=dt
  if(!inner.portalCapture(p.wait< -1))return
  w.el.className='forming';p.wait=null;p.grow=1;return
 }
 if(p.returning!=null){
  const inner=w.el.contentWindow
  p.returning=Math.max(0,p.returning-dt)
  if(p.returning>.997)return
  if(!p.started){p.started=true;inner.portalArm?.()}
  const k=T.MathUtils.smootherstep(p.returning,0,.997)
  const lead=windowFX.length(p.door)-windowFX.live(p.door)
  inner.portalSeek(lerp(lead,3.195,k))
  if(p.returning>0)return
  inner.portalHold=true;w.el.className='preparing';p.returning=null
  frameCrossing(p,w);return
 }
 if(p.reverse){
  p.t=Math.max(0,p.t-dt*1.6)
  if((p.s<0||p.started)&&p.t>=windowFX.live(p.door))w.el.contentWindow.portalSeek(p.t-windowFX.live(p.door),windowFX.length(p.door)-windowFX.live(p.door),duration(p.door==='S00'))
  frameCrossing(p,w)
  if(p.t<=0)home(p,w)
  return
 }
 if(!w.ready||w.armed!==p.door||!w.shot){
  if(!p.waiting){
   p.waiting=performance.now()
   if(renderer)renderer.render(scene,cam)
   put('cancel','Membuka '+p.door+' · Batalkan')
  }
  if(!w.ready&&w.progress!==p.progress){p.progress=w.progress;put('cancel','Membuka '+p.door+(p.progress?' · '+Math.round(p.progress*100)+'%':'')+' · Batalkan')}
  if(w.ready&&performance.now()-p.waiting>4000)return reveal()
  return
 }
 if(p.waiting){p.waiting=null;$('cancel').textContent='Batalkan'}
 tip.hidden=true
 const t=p.t+dt
 p.t=Math.min(windowFX.length(p.door),t)
 // Once the face starts to show, the world plays its opening move into it, a frame drawn and handed over on this
 // call, so the last frame in the portal matches the first frame in the room.
 const lead=p.t-windowFX.live(p.door)
 if(lead>0)w.el.contentWindow.portalSeek?.(lead,windowFX.length(p.door)-windowFX.live(p.door),duration(p.door==='S00'))
 frameCrossing(p,w)
 if(p.t>=windowFX.length(p.door)){
  if(p.s<0){p.grow=0;$('jump').hidden=false;w.el.className='forming';w.el.contentWindow.portalGrow(0,0)}
  else reveal()
 }
}
function shade(on){$('shade').style.opacity=on?'1':'0'}
// Each room carries its own way back in its own bar, so the gallery lays no bar of its own over the room.
window.galeriBack=()=>{
 if(!frame||opening)return
 const w=frame;frame=null;canvas.focus()
 // The room's own sound fades as the visitor turns back to the corridor, not when the crossing ends.
 w.el.contentWindow.portalMute?.(true)
 if(!renderer||reduce||!w.el.contentWindow.portalSeek||w.el.contentDocument.body.classList.contains('no3d')){
  park(w);display();if(!renderer)index.showModal()
  return
 }
 opening=true;hud.hidden=true
 if(w.i<0)foyer.reset()
 // The world draws its current view and hands it over, then sleeps; the corridor starts from that very picture.
 if(w.s<0&&w.el.contentWindow.portalCapture){
  transfer={reverse:true,s:w.s,i:w.i,door:w.door,from:w.from,t:windowFX.length(w.door),wait:w.el.contentWindow.portalLeave()}
  w.el.inert=true;w.el.setAttribute('aria-hidden','true');canvas.focus();return
 }
 const inner=w.el.contentWindow
 if(w.s>0&&inner.portalArm&&!inner.document.body.matches('.cover,.flying')){
  inner.document.getElementById('toast')?.classList.remove('show')
  for(const el of inner.document.querySelectorAll('.bar,#sheet,.pager'))el.animate([{opacity:1},{opacity:0}],{duration:185,fill:'forwards'}).finished.then(()=>{el.style.opacity='0';el.getAnimations().filter(a=>a.playState==='finished').forEach(a=>a.cancel())})
  transfer={reverse:true,returning:1.22,t:windowFX.length(w.door),s:w.s,i:w.i,door:w.door,from:w.from}
  w.el.inert=true;w.el.setAttribute('aria-hidden','true');canvas.focus()
  return
 }
 w.el.contentWindow.portalRedraw?.()
 w.el.contentWindow.portalHold=true
 transfer={reverse:true,t:windowFX.length(w.door),s:w.s,i:w.i,door:w.door,from:w.from}
 frameCrossing(transfer,w)
 w.el.className='preparing';w.el.inert=true;w.el.setAttribute('aria-hidden','true')
 canvas.focus()
}
function hit(x,y){
 if(!renderer||selected||flight)return null
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
 return ray.intersectObjects(targets,false)[0]?.object.userData
}
let route=[]
function runTour(){
 if(flight||tour||selected||!renderer)return
 if(front)lobby(false)
 hidden=false;hud.hidden=true;$('end').hidden=false;tour=true
 route=[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2],[-1,3],[1,3],[-1,4],[1,4],[-1,5],[1,5],[-1,6],[1,6]]
 nextTour()
}
function nextTour(){if(!tour)return;if(!route.length)return cancelTour();spot(...route.shift(),false)}
function cancelEntry(){
 if(!renderer){discard();index.showModal();return}
 if(front){flight=null;discard();lobby(true);pose(start);baseLens();display()}
 else cancelTour()
}
$('cancel').onclick=cancelEntry
function cancelTour(){
 discard();lobby(false);baseLens();calm();tour=false;$('end').hidden=true;stopAt=0;flight=null
 const i=selected?.i??0;selected=null;showRoom('',0)
 if(i<0){lobby(true);pose(start)}else pose(view(0,1.66,-i*5.6+2.1))
 display()
}
$('tour').onclick=()=>selected?exitRoom(runTour):runTour()
$('end').onclick=cancelTour
$('directory').onclick=()=>index.showModal()
$('close').onclick=()=>index.close()
$('extra').onclick=()=>startCourse(-1)
$('ethStart').onclick=()=>startCourse(1)
$('front').onclick=()=>{
 const back=()=>returnToEntry()
 if(selected)exitRoom(back);else back()
}
for(let i=0;i<7;i++)for(let s of [-1,1]){
 let b=document.createElement('button');b.innerHTML=`<small>${code(s,i)} · ${s>0?'Etika':'SMKI'}</small>${label(s,i)}`;b.style.setProperty('--n',i);b.onclick=()=>spot(s,i);$('grid').append(b)
}
function walk(dt){
 if(selected||index.open)return
 foyer.highlight(hover?.i===-1?hover.s:null,dt)
 const smooth=(k,target,rate)=>controls[k]=reduce?target:T.MathUtils.damp(controls[k],target,rate,dt)

 let a=cam.position
 const u=smooth('z',Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown)),12)
 const v=smooth('x',Number(!!keys.KeyD)-Number(!!keys.KeyA),12)
 yaw+=dt*1.65*smooth('turn',Number(!!keys.ArrowLeft)-Number(!!keys.ArrowRight),13)
 let speed=dt*(keys.ShiftLeft?6.1:3.67)/Math.max(1,Math.hypot(u,v))
 a.x=clamp(a.x+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed,-2.37,2.37)
 a.z=clamp(a.z-(v*Math.sin(yaw)+u*Math.cos(yaw))*speed-scroll*dt,-35.38,11.49)
 const roll=reduce?0:-.012*v,pan=smooth('pan',drag?0:(pointer.x||0)*.018,5),tilt=smooth('tilt',drag?0:(pointer.y||0)*.012,5)
 cam.rotation.set(pitch+(reduce?0:tilt),yaw-(reduce?0:pan),roll,'YXZ')
 a.y=1.66+(reduce?0:Math.sin(now*8)*.015*Math.abs(u));scroll*=Math.exp(-6*dt)
 const nearEntry=a.z>(front?2.74:2.95)
 if(front!==nearEntry){front=nearEntry;display()}
 else if(!front&&bay!==clamp(Math.round(-a.z/5.6),0,6))display()
}
const pointer={x:0,y:0}
canvas.onpointerleave=()=>{hover=null;pointer.x=pointer.y=0;tip.hidden=true}
canvas.onpointerdown=e=>{if(buildCorridor)return finishIntro();if(!e.isPrimary||flight||tour||opening)return;canvas.focus();canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
canvas.onpointermove=e=>{
 if(buildCorridor||!e.isPrimary||flight||tour||opening)return
 if(drag){yaw=drag[2]-(e.clientX-drag[0])*.004;pitch=clamp(drag[3]-(e.clientY-drag[1])*.004,-1.2,1.35);cam.rotation.set(pitch,yaw,0,'YXZ');tip.hidden=true;return}
 pointer.x=2*e.clientX/innerWidth-1;pointer.y=1-2*e.clientY/innerHeight
 let d=hit(e.clientX,e.clientY);hover=d
 tip.hidden=!d;if(d){put('tip',code(d.s,d.i)+'  ·  '+label(d.s,d.i));tip.style.left=clamp(e.clientX,125,innerWidth-125)+'px';tip.style.top=Math.max(58,e.clientY)+'px'}
}
canvas.onpointerup=e=>{
 if(!e.isPrimary)return
 if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
  let d=hit(e.clientX,e.clientY)
  if(d)spot(d.s,d.i)
  else if(selected)read(selected.s,selected.i)
  else scroll=18
 }
 drag=null
}
canvas.onpointercancel=e=>{if(e.isPrimary)drag=null}
canvas.onwheel=e=>{if(buildCorridor)return finishIntro();if(!selected&&!flight&&!tour&&!opening&&!e.ctrlKey)scroll=clamp(scroll+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)*.066,-32,32)}
window.onkeydown=e=>{
 if(opening&&e.code==='Escape'&&!transfer?.reverse)return cancelEntry()
 if(!renderer||!$('loader').hidden||frame||opening||index.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(buildCorridor&&e.code!=='Tab'){finishIntro();e.preventDefault();return}
 keys[e.code]=true
 if(e.repeat)return
 if(e.key==='Escape'){
  if(tour)return cancelTour()
  if(flight)return cancelEntry()
  if(hidden){hidden=false;display()}else if(selected)exitRoom()
 }
 if(tour||flight)return
 if(e.code==='Digit1')return startCourse(-1)
 if(e.code==='Digit2')return startCourse(1)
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
 if(qa?.pause)return
 // A slow frame must not skip the entire fade of a light or the edge of a build.
 const limit=(buildCorridor||flight||transfer) ? .05 : .123
 const dt=Math.min(limit,(t-last)*.001);last=t
 if(document.hidden||frame||index.open||!$('loader').hidden&&!$('loader').dataset.leaving)return
 // The first GPU upload must finish before the camera leaves its starting position.
 if(flight?.wait){
  if(!flight.wait.ready)return
  if(!flight.settled){flight.settled=true;return}
  flight.wait=null;$('preload').hidden=true
  return
 }
 if(renderer){
   studio.update(now,dt,transfer?null:flight?.path?selected:hover,flight?.opened||0,grafis==='lancar',reduce)
   if(mirror)mirror.visible=grafis==='imersif'&&Math.abs(cam.position.x)<3.35
 }
 if(transfer){now+=dt;crossing(dt);return}
 if(!renderer)return
 now+=dt
 if(buildCorridor)intro(dt);else if(flight)tickFlight(dt);else if(!tour)walk(dt)
 const hideCancel=tour||(!flight&&!opening)
 if($('cancel').hidden!==hideCancel)$('cancel').hidden=hideCancel
 if(tour&&stopAt&&selected&&!reduce){
   const u=T.MathUtils.smootherstep(1.85+now-stopAt,0,1.85),a=Math.sin(u*pi),s=selected.s
   pose(view(s*(4.68+.125*a),1.955+.076*a,-5.6*selected.i+.39*s*u,-s*pi/2+.167*s*u,.003-.023*a))
 }
 if(tour&&stopAt&&now>=stopAt){stopAt=0;exitRoom(nextTour)}
 renderer.render(scene,cam)
 if(flight?.path&&!reduce&&flight.blur>.042&&grafis==='imersif')windowFX.smudge(flight.blur)
 if(flight&&!reduce&&!tour&&(flight.open===2||flight.open===3)){
  const v=Math.pow(Math.sin(flight.t*pi),2)
  if(v>.04)windowFX.smudge(.43*v)
 }
}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}}
// One audio clock for the whole gallery, started by the visitor's first click or key, so a room can sound while its
// door is still opening, before the visitor has clicked inside it.
let audio=null,unlocked=false
function prepareAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio||audio)return
 try{audio=new Audio()}catch{return}
 if(!unlocked&&audio.state==='running')audio.suspend().catch(()=>{})
}
window.galeriAudio=()=>unlocked?audio:null
for(const kind of ['pointerdown','pointerup','keydown'])addEventListener(kind,()=>{unlocked=true;prepareAudio();if(audio&&audio.state!=='running')audio.resume().catch(()=>{})},{capture:true,passive:true})
// ?qa freezes the corridor and draws any door at any moment of its crossing, for screenshots and checks.
const qa=location.search.includes('qa')?{pause:false}:null
if(qa)window.__walk=Object.assign(qa,{
 arm:door=>prepare(door[0]==='E'?1:-1,Number(door.slice(1))-1),
 face(door){const g=windowFX.gates[door];return {c:g.local.centre.clone().applyMatrix4(g.win.matrixWorld),cam:cam.position.clone()}},
 length:door=>windowFX.length(door),
 frame(door,t){
  const s=door[0]==='E'?1:-1,i=Number(door.slice(1))-1,w=worlds[s]
  selected={s,i};showRoom(door,1);pose(view(s*4.68,1.955,-5.6*i,-s*pi/2,.003))
  const from={p:cam.position.clone(),q:cam.quaternion.clone()}
  if(t>windowFX.live(door))w.el.contentWindow.portalSeek?.(t-windowFX.live(door),windowFX.length(door)-windowFX.live(door),duration(door))
  frameCrossing({door,t,from,s},w)
  return !!w.shot
 }
})
requestAnimationFrame(loop)
shade(false)
// Present the entrance before the first WebGL context is created.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
 try{setup();if(renderer){display();boot()}}
 catch(err){console.warn(err);directoryOnly()}
}))
