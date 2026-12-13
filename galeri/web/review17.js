import {approach,atelier} from './gerak.js'
import {portalFX} from './portal.js'
import {warpField,JUMP} from './warp.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
const $=id=>document.getElementById(id),{N,B,M,W}=window.plans,canvas=$('walk'),hud=$('hud'),index=$('index'),V=(...a)=>new T.Vector3(...a),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const put=(el,text)=>$(el).textContent=text
const scene=new T.Scene(),cam=new T.PerspectiveCamera(67,1,.031,68),ray=new T.Raycaster()
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp,pi=Math.PI,code=(s,i)=>(s>0?'E':'S')+'0'+(i+1),label=(s,i)=>N[(s+1)/2][i],course=s=>s>0?'Etika Profesi Teknologi Informasi':'SMKI'
let windowFX,transfer,renderer,flight,tour=false,frame,stopAt=0,selected=null,bay=-1,drag,now=0,last=0,hover=null,hidden=false,keys={},yaw=0,pitch=.072,lift=1.66,scroll=0,tip=$('tip'),roomData={},targets=[],opening=false,filmTime=0,leaves=[],salon,glowMat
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
// The corridor's own light: sconce pools, the blue wash down the middle and the glow from each room. Box parts and the
// Blender modules share it, so both sit in the same light.
let studio,iris=0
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
 renderer=new T.WebGLRenderer({canvas,alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'})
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
 for(const a of B){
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
 for(const [g,m,str,x,y,z,w,h,a,sty] of W){
   const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=1024;c.height=Math.max(64,Math.round(c.width*h/w*1.49))
   ctx.font=(sty?'normal ':'bold ')+Math.round(c.height*.75)+'px '+(sty?'Georgia':'Arial')
   ctx.fillStyle='#'+M[m];ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,c.width/2,c.height*.52,c.width*.974)
   const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
   const mesh=new T.Mesh(new T.PlaneGeometry(w,h*1.49),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false}))
   mesh.position.set(x,z,-y);mesh.rotation.y=a;scene.add(mesh)
   if(g.startsWith('Salon')){(roomData[g.slice(-3)]??=[]).push(mesh);mesh.visible=false}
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
  floor.rotation.x=-pi/2;floor.position.set(0,.008,-16);scene.add(floor);mirror=floor
 }
 windowFX=portalFX(renderer)
 applyMode(chosenMode())
}
// Two graphics modes shared with the Atrium and the Etika book through one localStorage key; a change made in any of
// them reaches the others through the storage event. Without a choice, phones start in Lancar.
const GRAFIS='galeri-grafis'
let mirror=null,grafis='imersif',warp=null
function chosenMode(){let m;try{m=localStorage.getItem(GRAFIS)}catch{}return m==='lancar'||m==='imersif'?m:matchMedia('(pointer:coarse)').matches||innerWidth<820?'lancar':'imersif'}
function applyMode(m){
 grafis=m
 renderer.setPixelRatio(Math.min(devicePixelRatio,m==='lancar'?1:innerWidth<780?1.5:1.6))
 if(mirror)mirror.visible=m==='imersif'
 mark(m)
 resize()
}
const mark=m=>{for(const b of document.querySelectorAll('.grafis button'))b.setAttribute('aria-pressed',b.dataset.grafis===m)}
addEventListener('storage',e=>{if(e.key===GRAFIS&&renderer)applyMode(chosenMode())})
for(const b of document.querySelectorAll('.grafis button'))b.onclick=()=>{const m=b.dataset.grafis;try{localStorage.setItem(GRAFIS,m)}catch{}if(renderer)applyMode(m);else mark(m)}
mark(chosenMode())
function resize(){
 if(!renderer)return
 renderer.setSize(innerWidth,innerHeight,false)
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.86?81:65;cam.updateProjectionMatrix()
}
// The fourteen door bays: SMKI on the left (s = -1), Etika on the right, each facade turned to face the corridor.
const SIDE={'-1':[new T.Color(0x144a45),new T.Color(0x237065)],1:[new T.Color(0x863620),new T.Color(0xc05234)]}
const bays=[];for(let i=0;i<7;i++)for(const s of [-1,1])bays.push({s,i,key:code(s,i),m:new T.Matrix4().compose(V(s*3.3,0,-5.6*i),new T.Quaternion().setFromAxisAngle(V(0,1,0),-s*pi/2),V(1,1,1))})
const shift=new T.Matrix4(),slot=new T.Matrix4()
// One facade model drawn fourteen times. Leaves slide into their pockets; one pip per facade lights the bay number.
async function corridor(){
 const parse=b64=>new GLTFLoader().parseAsync(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer,'')
 const [front,room]=await Promise.all([parse(window.corridor.facade),parse(window.corridor.salon)])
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
 for(const b of bays)for(const p of pips){slot.multiplyMatrices(b.m,p.local);if(p.k===b.i+1)bright.setMatrixAt(l++,slot);else dark.setMatrixAt(d++,slot)}
 for(const x of [dark,bright]){x.computeBoundingSphere();scene.add(x)}
 room.scene.traverse(o=>{if(o.isMesh&&o.material.name!=='LIGHT')lit(o.material)})
 salon=room.scene;salon.visible=false;scene.add(salon)
}
function showRoom(key,open){
 for(const [n,objects] of Object.entries(roomData))for(const obj of objects)obj.visible=key===n
 for(const {inst,local,dir} of leaves){
  bays.forEach((b,j)=>{shift.makeTranslation(b.key===key?dir*1.119*open:0,0,0);inst.setMatrixAt(j,slot.multiplyMatrices(b.m,shift).multiply(local))})
  inst.instanceMatrix.needsUpdate=true
 }
 if(!salon)return
 salon.visible=!!key
 if(key){
  const b=bays.find(b=>b.key===key)
  salon.position.set(b.s*3.3,0,-5.6*b.i);salon.rotation.y=-b.s*pi/2
  salon.traverse(o=>{if(o.isMesh){const k=['PRIMARY','ACCENT'].indexOf(o.material.name);if(k>=0)o.material.color.copy(SIDE[b.s][k])}})
 }
}
function cue(to,sec,open=0,after){
 keys={};scroll=0;drag=null;tip.hidden=true
 const from=[...cam.position.toArray(),yaw,pitch]
 to[3]=yaw+Math.atan2(Math.sin(to[3]-yaw),Math.cos(to[3]-yaw))
 flight={from,to,sec:reduce&&!tour?.015:sec,t:0,open,after}
}
function spot(s,i,auto=true){
 if(flight||opening||frame)return
 iris=0;baseLens()
 const shortcut=index.open&&auto&&!tour
 if(index.open)index.close()
 if(!renderer){read(s,i);return}
 if(selected&&shortcut&&selected.s===s&&selected.i===i)return read(s,i)
 if(selected)return exitRoom(()=>spot(s,i,auto))
 if(auto&&!tour)prepare(s,i)
 selected={s,i};let y=-5.6*i,key=code(s,i),ang=-s*pi/2
 hud.hidden=true
 const path=approach(cam.position,yaw,pitch,s,i)
 calm();keys={};scroll=0;drag=null;tip.hidden=true;hover=null
 showRoom(key,0)
 flight={path,t:0,sec:reduce?.012:path.sec,key,s,after:()=>{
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
 flight={path,t:0,sec:reduce?.012:2.08,key:code(s,i),s,back:true,from,pos,after:()=>{
    selected=null;bay=-1;showRoom('',0)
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
  f.blur=a.blur;f.opened=a.door;showRoom(f.key,a.door)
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
 if(flight||tour||frame)return
 if(hud.hidden&&!hidden&&!reduce)hud.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:510,easing:'cubic-bezier(.21,.85,.25,1)'})
 hud.hidden=hidden;tip.hidden=true
 $('pair').replaceChildren()
 if(selected){
  let {s,i}=selected;put('area',code(s,i)+' · '+course(s));put('name',label(s,i));put('hint','Seret layar untuk melihat isi ruangan, lalu buka babnya.')
  pair('← Kembali ke koridor',()=>exitRoom());pair('Buka bab '+(i+1),()=>read(s,i))
 }else{
  bay=clamp(Math.round(-cam.position.z/5.6),0,6)
  put('area','Lorong '+(bay+1)+' dari 7')
  put('name',bay?'':'SMKI di kiri, Etika Profesi di kanan')
  put('hint','Gunakan tombol W, A, S, dan D untuk berjalan, seret layar untuk melihat, lalu klik pintu untuk masuk.')
  pair('← SMKI bab '+(bay+1),()=>spot(-1,bay));pair('Etika Profesi bab '+(bay+1)+' →',()=>spot(1,bay))
 }
}
// Both worlds load once, behind the loading screen, and then sleep until a door asks for a chapter, so opening a door
// never parses a 30 MB page on the thread that draws the corridor. Phones load one world when its door is opened,
// because three live WebGL scenes at once can run a phone out of memory.
const phone=innerWidth<780||matchMedia('(pointer:coarse)').matches
const worlds={}
let warmed=false
function world(s){
 if(worlds[s])return worlds[s]
 if(phone)for(const k in worlds)if(worlds[k]!==frame){worlds[k].el.remove();delete worlds[k]}
 const el=document.createElement('iframe')
 el.title=course(s)
 el.className='parked';el.inert=true;el.setAttribute('aria-hidden','true')
 el.srcdoc=s>0?window.ethics:window.smki
 document.body.appendChild(el)
 return worlds[s]={el,s,ready:false,progress:0,want:null,armed:null}
}
const owner=win=>Object.values(worlds).find(w=>w.el.contentWindow===win)
window.portalProgress=(win,f)=>{const w=owner(win);if(w){w.progress=f;loading()}}
window.portalLoaded=win=>{const w=owner(win);if(!w)return;w.ready=true;w.progress=1;if(w.want)arm(w,w.want);loading()}
// The world turns to the chapter and draws its first frame, which is what the opening shows.
function arm(w,door){
 w.want=door
 if(!w.ready)return
 w.shot=false;w.armed=door;w.want=null
 w.el.contentWindow.portalGo?.(Number(door.slice(1)))
}
// Each world hands over the frame it has just drawn: the hall at once, the study room on its next frame. The copy is
// made in the same task as the drawing, because a WebGL canvas reads back blank once the frame has been shown.
window.portalShot=(win,source)=>{
 const w=owner(win);if(!w||!source.width)return
 const W=Math.min(1600,source.width),H=Math.round(source.height*W/source.width)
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
 w.el.className='parked';w.el.inert=true;w.el.setAttribute('aria-hidden','true');w.armed=null
 if(w.el.contentWindow)w.el.contentWindow.portalHold=true
}
function discard(){
 if(transfer&&worlds[transfer.s])park(worlds[transfer.s])
 // A crossing stopped half way leaves its gate closed again, and the card pedestal goes back out of sight.
 if(transfer&&windowFX){windowFX.rest(transfer.door);if(transfer.door==='S00')windowFX.gates.S00.root.visible=false}
 transfer=null;opening=false;tip.hidden=true
}
function loading(){
 const list=Object.values(worlds),f=list.length?list.reduce((a,w)=>a+w.progress,0)/list.length:1
 $('fill').style.transform='scaleX('+(.06+.94*f*(warmed?1:.96))+')'
 put('load-text','Galeri sedang menyiapkan ruang SMKI dan ruang Etika Profesi, '+Math.round(f*(warmed?100:96))+' persen.')
 if(warmed&&list.every(w=>w.ready))enter()
}
function enter(){
 const el=$('loader');if(el.hidden||el.dataset.leaving)return
 el.dataset.leaving='1'
 if(!reduce){
  iris=1;cam.position.z=3.77;cam.position.y=1.49;cam.fov+=6;cam.updateProjectionMatrix()
  el.animate([{clipPath:'inset(0 0 0 0)',opacity:1},{clipPath:'inset(0 49.98% 0 49.98%)',opacity:0}],{duration:820,easing:'cubic-bezier(.72,0,.24,1)',fill:'forwards'})
  hud.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{delay:420,duration:700,easing:'ease-out',fill:'backwards'})
 }
 setTimeout(()=>el.hidden=true,reduce?0:825);canvas.focus()
}
function placeGates(gates){
 for(const [door,g] of Object.entries(gates)){
  scene.add(g.root);g.root.visible=false
  if(door==='S00')continue
  const s=door[0]==='E'?1:-1,i=Number(door.slice(1))-1
  g.root.position.set(s*6.94,0,-5.6*i);g.root.rotation.y=-s*pi/2
  ;(roomData[door]??=[]).push(g.root)
 }
}
function boot(){
 if(!renderer){$('loader').hidden=true;return}
 if(!phone){world(-1);world(1)}
 Promise.all([windowFX.load(window.gates),corridor(),warpField(window.warpCard)]).then(([gates,,w])=>{placeGates(gates);warp=w;warp.warm(renderer);windowFX.warm(scene,cam);warmed=true;loading()})
 setTimeout(()=>$('skip').hidden=false,20000)
 $('skip').onclick=enter
}
// The access card has no room: its pedestal stands on the corridor floor a few steps ahead, along the corridor.
function standCard(){
 const g=windowFX.gates.S00.root
 let dir=Math.cos(yaw)>=0?-1:1
 if(cam.position.z+dir*2.6<-35||cam.position.z+dir*2.6>3.4)dir=-dir
 g.position.set(clamp(cam.position.x,-1.2,1.2),0,cam.position.z+dir*2.26);g.rotation.y=dir<0?0:pi;g.visible=true
}
function read(s,i){
 if(frame||opening)return
 const w=prepare(s,i)
 hover=null;calm()
 opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true
 const begin=()=>{
  for(const k in worlds)worlds[k].el.className=worlds[k]===w?'preparing':'parked'
  if(i<0)standCard()
  transfer={s,i,door:code(s,i),t:0,from:{p:cam.position.clone(),q:cam.quaternion.clone()}}
 }
 if(i>=0&&selected&&!reduce&&renderer&&Math.abs(Math.sin(yaw+selected.s*pi/2))+.5*Math.abs(pitch)>.023){
  const y=-selected.i*5.6,side=selected.s
  cue(view(side*4.68,1.955,y,-side*pi/2,.003),Math.abs(Math.sin(yaw+side*pi/2))>.1?.44:.18,2,begin)
 }else begin()
}
function reveal(){
 const p=transfer,w=worlds[p.s]
 frame=w;w.door=p.door;w.i=p.i;w.from=p.from;w.start=p.start;w.M=p.M;transfer=null;opening=false;tip.hidden=true
 w.el.contentWindow.document.querySelector('.pager')?.style.removeProperty('opacity');w.el.className='arrived';w.el.inert=false;w.el.removeAttribute('aria-hidden')
 w.el.focus()
 w.el.contentWindow.portalEnter?.()
}
// SMKI gates stop the camera about 1.4 m from the face, so the hall that grows out of it is seen before it surrounds you.
const HOLD=1.4
function frameCrossing(p,w){
 windowFX.draw(p.door,p.t,scene,cam,p.from,w.still,p.s<0?HOLD:0)
 // SMKI doors are also a light jump: archive cards stream out of the opening face toward the camera, and the forming
 // hall (portalForm) carries them on at the same jump time, so they streak through it and slow back into cards.
 if(p.s<0&&warp&&!p.reverse){const tau=p.t-opened(p.door)+JUMP.lead;if(tau>0)warp.draw(renderer,tau,1,grafis==='lancar',aim(p.door,0))}
}
// The cards come out of the gate's face: the field's axis points at the face's centre, and turns to straight ahead as
// the hall closes round the camera (k, how far the hall has formed).
const ahead=V(0,0,-1),toFace=V(),inverse=new T.Quaternion()
function aim(door,k){
 const g=windowFX.gates[door],e=Math.min(1,k/.4)
 toFace.copy(g.local.centre).applyMatrix4(g.win.matrixWorld).sub(cam.position).applyQuaternion(inverse.copy(cam.quaternion).invert()).normalize()
 return toFace.lerp(ahead,e*e*(3-2*e)).normalize().toArray()
}
// SMKI doors: the gate opens, and out of its face the hall builds itself around the visitor over the live corridor,
// ending where the Atrium always starts. M carries hall coordinates into the corridor: the face sits on the hall's
// axis 3 m in front of the core at its own height, and the hall's +z points from the face back toward the camera.
const FORM=3.6,FORM_BACK=2.4,up=V(0,1,0),turn=new T.Quaternion(),q=new T.Quaternion()
const opened=door=>windowFX.gates[door].info.reveal[0]
function formStart(p){
 const g=windowFX.gates[p.door],c=g.local.centre.clone().applyMatrix4(g.win.matrixWorld)
 const d=cam.position.clone().sub(c);d.y=0;d.normalize()
 const yaw=Math.atan2(d.x,d.z)
 p.M={yaw,o:V(c.x-3*d.x,0,c.z-3*d.z)}
 const pos=cam.position.clone().sub(p.M.o).applyAxisAngle(up,-yaw)
 p.start={pos:pos.toArray(),quat:turn.setFromAxisAngle(up,-yaw).multiply(cam.quaternion).toArray(),seed:{y:c.y,z:3},lens:{fov:cam.fov,h:innerHeight,top:0}}
}
// One frame of the hall forming at k, with the corridor camera following the hall camera through M. Once the hall's
// sphere encloses the camera, nothing of the corridor shows, so it is not drawn.
function formFrame(p,w,k,dt){
 const r=w.el.contentWindow.portalForm(k,dt,p.reverse?(1-k)*FORM_BACK:JUMP.lead+k*FORM,p.reverse?-1:1,aim(p.door,k))
 cam.position.fromArray(r.pos).applyAxisAngle(up,p.M.yaw).add(p.M.o)
 cam.quaternion.copy(turn.setFromAxisAngle(up,p.M.yaw)).multiply(q.fromArray(r.quat));cam.updateMatrixWorld()
 if(!r.cover)renderer.render(scene,cam)
}
function smki(dt){
 const p=transfer,w=worlds[p.s]
 if(p.reverse){
  if(p.wait!=null){
   p.wait-=dt;if(p.wait>0)return
   p.wait=null;w.el.contentWindow.portalUnbegin(p.start);w.el.className='forming'
  }
  if(p.form){
   p.form.k=Math.max(0,p.form.k-dt/FORM_BACK);formFrame(p,w,p.form.k,dt)
   if(p.form.k<=0){p.form=null;p.t=opened(p.door);park(w)}
   return
  }
  p.t=Math.max(0,p.t-dt*1.6);frameCrossing(p,w)
  if(p.t<=0)home(p,w)
  return
 }
 if(!w.ready||w.armed!==p.door){
  renderer.render(scene,cam)
  tip.hidden=true
  return
 }
 tip.hidden=true
 if(reduce)return reveal()
 if(!p.form){
  p.t=Math.min(opened(p.door),p.t+dt);frameCrossing(p,w)
  if(p.t<opened(p.door))return
  formStart(p);p.form={k:0}
  w.el.className='forming'
  w.el.contentWindow.portalBegin(p.start)
 }
 p.form.k=Math.min(1,p.form.k+dt/FORM);formFrame(p,w,p.form.k,dt)
 if(p.form.k>=1)reveal()
}
function home(p,w){
 park(w);transfer=null;opening=false
 if(p.door==='S00')windowFX.gates.S00.root.visible=false
 const e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x;cam.rotation.set(pitch,yaw,0,'YXZ')
 canvas.focus();display()
}
// Etika doors play their Blender gate: the object opens and the camera follows its authored path into the face that
// holds the next world. The way back plays the same gate in reverse, a little faster.
function crossing(dt){
 const p=transfer,w=worlds[p.s]
 if(p.s<0&&renderer)return smki(dt)
 if(p.returning!=null){
  const inner=w.el.contentWindow
  p.returning=Math.max(0,p.returning-dt)
  if(p.returning>.997)return
  if(!p.started){p.started=true;inner.portalArm?.()}
  const k=T.MathUtils.smootherstep(p.returning,0,.997)
  inner.portalSeek?.(.27+2.925*k)
  if(p.returning>0)return
  inner.portalHold=true;w.el.className='preparing';p.returning=null
  frameCrossing(p,w);return
 }
 if(p.reverse){
  p.t=Math.max(0,p.t-dt*1.6)
  frameCrossing(p,w)
  if(p.t<=0)home(p,w)
  return
 }
 if(w.ready&&(!renderer||reduce||!w.el.contentWindow.portalSeek))return reveal()
 if(!w.ready||w.armed!==p.door||!w.shot){
  if(renderer)renderer.render(scene,cam)
  tip.hidden=true
  return
 }
 tip.hidden=true
 const t=p.t+dt
 p.t=Math.min(windowFX.length(p.door),t)
 // Once the face starts to show, the world plays its opening move into it, a frame drawn and handed over on this
 // call, so at the swap the camera inside is already moving and carries on from the same moment. The move takes the
 // unclamped time, so the last frame of the gate does not shorten its step.
 const lead=t-windowFX.live(p.door)
 if(lead>0)w.el.contentWindow.portalSeek?.(lead)
 frameCrossing(p,w)
 if(p.t>=windowFX.length(p.door))reveal()
}
function shade(on){$('shade').style.opacity=on?'1':'0'}
// Each room carries its own way back in its own bar, so the gallery lays no bar of its own over the room.
window.galeriBack=()=>{
 if(!frame||opening)return
 const w=frame;frame=null
 if(!renderer||reduce){w.el.contentWindow.portalHold=true;park(w);canvas.focus();display();if(!renderer)index.showModal();return}
 opening=true;hud.hidden=true
 if(w.door==='S00')windowFX.gates.S00.root.visible=true
 // The world draws its current view and hands it over, then sleeps; the corridor starts from that very picture.
 // The hall takes itself apart around the visitor and shrinks back into the gate, which then closes.
 if(w.s<0&&w.M){
  transfer={reverse:true,s:w.s,i:w.i,door:w.door,from:w.from,M:w.M,start:w.start,form:{k:1},wait:w.el.contentWindow.portalLeave()}
  w.el.inert=true;w.el.setAttribute('aria-hidden','true');canvas.focus();return
 }
 const inner=w.el.contentWindow
 if(w.s>0&&inner.portalArm&&inner.STAGE?.pageObj&&inner.document.body.classList.contains('on-book')&&!inner.document.body.classList.contains('flying')){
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
 hidden=false;hud.hidden=true;$('end').hidden=false;tour=true
 route=[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2],[-1,3],[1,3],[-1,4],[1,4],[-1,5],[1,5],[-1,6],[1,6]]
 nextTour()
}
function nextTour(){if(!tour)return;if(!route.length)return cancelTour();spot(...route.shift(),false)}
function cancelTour(){
 discard();baseLens();calm();tour=false;$('end').hidden=true;stopAt=0;flight=null
 const i=selected?.i??0;selected=null;showRoom('',0);pose(view(0,1.66,-i*5.6+2.1));display()
}
$('tour').onclick=()=>selected?exitRoom(runTour):runTour()
$('end').onclick=cancelTour
$('directory').onclick=()=>index.showModal()
$('close').onclick=()=>index.close()
$('extra').onclick=()=>{index.close();selected?exitRoom(()=>read(-1,-1)):read(-1,-1)}
for(let i=0;i<7;i++)for(let s of [-1,1]){
 let b=document.createElement('button');b.innerHTML=`<small>${code(s,i)} · ${s>0?'Etika':'SMKI'}</small>${label(s,i)}`;b.style.setProperty('--n',i);b.onclick=()=>spot(s,i);$('grid').append(b)
}
function walk(dt){
 if(selected||index.open)return
 const input=Object.keys(keys).some(k=>keys[k])||drag||Math.abs(scroll)>.005
 if(iris>0){
   iris=input?0:Math.max(0,iris-dt/1.48)
   const u=T.MathUtils.smootherstep(iris,0,1)
   cam.position.z=2.58+1.19*u;cam.position.y=1.66-.17*u
   cam.fov=(cam.aspect<.86?81:65)+6*u;cam.updateProjectionMatrix()
   if(iris>0)return
 }
 const smooth=(k,target,rate)=>controls[k]=reduce?target:T.MathUtils.damp(controls[k],target,rate,dt)

 let a=cam.position
 const u=smooth('z',Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown)),12)
 const v=smooth('x',Number(!!keys.KeyD)-Number(!!keys.KeyA),12)
 yaw+=dt*1.65*smooth('turn',Number(!!keys.ArrowLeft)-Number(!!keys.ArrowRight),13)
 let speed=dt*(keys.ShiftLeft?6.1:3.67)/Math.max(1,Math.hypot(u,v))
 a.x=clamp(a.x+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed,-2.37,2.37)
 a.z=clamp(a.z-(v*Math.sin(yaw)+u*Math.cos(yaw))*speed-scroll*dt,-35.38,3.79)
 const roll=reduce?0:-.012*v,pan=smooth('pan',drag?0:(pointer.x||0)*.018,5),tilt=smooth('tilt',drag?0:(pointer.y||0)*.012,5)
 cam.rotation.set(pitch+(reduce?0:tilt),yaw-(reduce?0:pan),roll,'YXZ')
 a.y=1.66+(reduce?0:Math.sin(now*8)*.015*Math.abs(u));scroll*=Math.exp(-6*dt)
 if(bay!==clamp(Math.round(-a.z/5.6),0,6))display()
}
const pointer={x:0,y:0}
canvas.onpointerleave=()=>{hover=null;pointer.x=pointer.y=0;tip.hidden=true}
canvas.onpointerdown=e=>{if(transfer?.form&&!transfer.reverse){transfer.form.k=1;return}if(flight||tour||opening)return;canvas.focus();canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
canvas.onpointermove=e=>{
 if(flight||tour||opening)return
 if(drag){yaw=drag[2]-(e.clientX-drag[0])*.004;pitch=clamp(drag[3]-(e.clientY-drag[1])*.004,-1.2,1.35);cam.rotation.set(pitch,yaw,0,'YXZ');tip.hidden=true;return}
 pointer.x=2*e.clientX/innerWidth-1;pointer.y=1-2*e.clientY/innerHeight
 let d=hit(e.clientX,e.clientY);hover=d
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
 if(transfer?.form&&!transfer.reverse&&e.code!=='Escape'){transfer.form.k=1;return}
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
 if(encoding||qa?.pause)return
 const dt=Math.min(.123,(t-last)*.001);last=t
 if(document.hidden||frame||index.open)return
 if(renderer){
   studio.update(now,dt,transfer?null:flight?.path?selected:hover,flight?.opened||0,grafis==='lancar',reduce)
   if(mirror)mirror.visible=grafis==='imersif'&&Math.abs(cam.position.x)<3.35
 }
 if(transfer){now+=dt;crossing(dt);return}
 if(!renderer)return
 now+=dt
 if(flight)tickFlight(dt);else if(!tour)walk(dt)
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
// ?qa freezes the corridor and draws any door at any moment of its crossing, for screenshots and checks.
const qa=location.search.includes('qa')?{pause:false}:null
if(qa)window.__walk=Object.assign(qa,{
 arm:door=>prepare(door[0]==='E'?1:-1,Number(door.slice(1))-1),
 face(door){const g=windowFX.gates[door];return {c:g.local.centre.clone().applyMatrix4(g.win.matrixWorld),cam:cam.position.clone()}},
 length:door=>windowFX.length(door),
 frame(door,t){
  const s=door[0]==='E'?1:-1,i=Number(door.slice(1))-1,w=worlds[s]
  if(i<0){pose(view(0,1.66,-8,0,.065));standCard()}else{selected={s,i};showRoom(door,1);pose(view(s*4.68,1.955,-5.6*i,-s*pi/2,.003))}
  const from={p:cam.position.clone(),q:cam.quaternion.clone()}
  if(s<0){
   const t0=opened(door),p={door,from,s}
   p.t=Math.min(t,t0);frameCrossing(p,w)
   if(t<=t0)return true
   formStart(p);w.el.className='forming';w.el.contentWindow.portalBegin(p.start)
   formFrame(p,w,Math.min(1,(t-t0)/FORM),0);return p.start
  }
  if(t>windowFX.live(door))w.el.contentWindow.portalSeek?.(t-windowFX.live(door))
  frameCrossing({door,t,from,s},w)
  return !!w.shot
 }
})
try{setup();display();requestAnimationFrame(loop);boot()}
catch(err){console.error(err);renderer=null;put('hint','Perangkat ini tidak dapat menampilkan ruang 3D, jadi materi dibuka melalui daftar ruang.');$('loader').hidden=true;index.showModal()}
shade(false)

let encoding=false
async function runPreview(){
 if(encoding||!warmed)return
 encoding=true
 const dst=document.createElement('canvas'),W=1280,H=720,rate=30
 dst.width=W;dst.height=H
 const pad=dst.getContext('2d',{alpha:false}),tick=()=>new Promise(r=>requestAnimationFrame(r))
 try{
 renderer.setPixelRatio(1);renderer.setSize(W,H,false);cam.aspect=W/H
 for(const side of [1,-1]){
   const room=world(side)
   room.el.style.width=W+'px';room.el.style.height=H+'px'
   for(let n=0;!room.ready&&n<700;n++)await tick()
   if(!room.ready)throw Error('GPU belum siap')
 }
 await tick();await tick()
 let id=0
 async function save(){
   const jpg=await new Promise(r=>dst.toBlob(r,'image/jpeg',.94))
   const res=await fetch('/save/'+id,{method:'POST',body:jpg})
   if(!res.ok)throw Error('Gagal menulis frame '+id)
   if(++id%8===0)put('hint','Frame '+id)
 }
 for(const [s,i] of [[1,6],[-1,1]]){
   const z=-5.6*i,door=code(s,i),w=prepare(s,i)
   if(s>0){
    for(let n=0;!w.shot&&n<340;n++)await tick()
    if(!w.shot)throw Error('Belum ada frame Etika')
    const win=w.el.contentWindow
    win.STAGE.adopt(true)
    if(!win.STAGE.pageObj)throw Error('Ukuran kamera tidak sesuai untuk teks')
    printForFilm(win)
   }
   const fromZ=z+(s>0?9.9:5.44)
   pose(view(.07,1.66,fromZ,.0,.062));cam.fov=65;cam.updateProjectionMatrix()
   selected={s,i};showRoom(door,0)
   const route=approach(cam.position,yaw,pitch,s,i),len=Math.ceil(route.sec*rate)
   for(let j=0;j<=len;j++){
    const a=route.at(j/len);now=id/rate
    studio.update(now,1/rate,selected,a.door,false,false)
    pose(a.pose);cam.rotateZ(a.bank);cam.fov=65+a.lens;cam.updateProjectionMatrix()
    showRoom(door,a.door);renderer.render(scene,cam)
    if(a.blur>.042)windowFX.smudge(a.blur)
    pad.drawImage(canvas,0,0);await save()
   }
   const from={p:cam.position.clone(),q:cam.quaternion.clone()}
   const p={s,i,door,from,t:0},end=s>0?windowFX.length(door):opened(door)
   for(let j=1;j<=Math.ceil(end*rate);j++){
    p.t=Math.min(end,j/rate)
    studio.update(id/rate,1/rate,null,1,false,false)
    if(s>0&&p.t>windowFX.live(door))w.el.contentWindow.portalSeek(p.t-windowFX.live(door))
    frameCrossing(p,w)
    pad.drawImage(canvas,0,0);await save()
   }
   if(s>0){
    const lead=end-windowFX.live(door)
    for(let j=1;j<=Math.ceil((3.95-lead)*rate);j++){
     w.el.contentWindow.portalSeek(Math.min(3.199,lead+j/rate))
     pad.drawImage(w.buf,0,0,W,H);await save()
    }
   }else{
    formStart(p);w.el.className='forming'
    w.el.contentWindow.portalBegin(p.start)
    const hall=w.el.contentDocument.getElementById('world')
    for(let j=0;j<=Math.ceil(FORM*rate);j++){
      formFrame(p,w,Math.min(1,j/rate/FORM),1/rate)
      pad.drawImage(canvas,0,0,W,H);pad.drawImage(hall,0,0,W,H);await save()
    }
   }
   park(w);windowFX.rest(door);showRoom('',0);selected=null
 }
 put('hint','Selesai '+id)
 }catch(e){put('hint','Gagal '+e.message);console.error(e)}
}
$('tour').textContent='Render lintasan'
$('tour').onclick=runPreview

function printForFilm(w){
 const [T]=w.GALERI_LIB
 const {scene,pageObj}=w.STAGE
 if(!pageObj)return
 const page=pageObj.element, body=page.querySelector('.sheet-body')
 const sheet=w.document.createElement('canvas')
 sheet.width=1280;sheet.height=Math.round(parseFloat(page.style.height)*2)
 const ink=sheet.getContext('2d')
 ink.scale(2,2);ink.fillStyle='#8f4821'
 ink.font='bold 17px Arial';ink.fillText('BAB 07    /    FOKUS UAS',48,59)
 ink.fillRect(48,78,540,1);ink.fillStyle='#272017'
 let y=136
 const line=(text,font,step,max=540)=>{
   ink.font=font
   let phrase=''
   for(const word of text.trim().split(/\s+/)){
     const next=phrase?phrase+' '+word:word
     if(ink.measureText(next).width>max){ink.fillText(phrase,48,y);y+=step;phrase=word}
     else phrase=next
   }
   if(phrase){ink.fillText(phrase,48,y);y+=step}
 }
 line(body.querySelector('h1').textContent,'bold 39px Georgia',45)
 y+=14;line(body.querySelector('h1+p').textContent,'23px Georgia',31)
 y+=19;ink.fillStyle='#653a28';line('Isi bab','bold 25px Georgia',38)
 let i=0
 for(const li of body.querySelectorAll('.toc .t')){
  if(y>sheet.height/2-70)break
  line(++i+'    '+li.textContent,'bold 18px Arial',29);y+=7
 }
 const tx=new T.CanvasTexture(sheet)
 tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
 const label=new T.Mesh(new T.PlaneGeometry(640,sheet.height*.5),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}))
 label.position.copy(pageObj.position);label.position.y+=.005;label.renderOrder=990;label.material.depthTest=false
 label.quaternion.copy(pageObj.quaternion);label.scale.copy(pageObj.scale)
 scene.add(label)
}

