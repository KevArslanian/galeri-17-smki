import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {build,fit,pose} from './rig.js'
const clamp=(x,b)=>Math.min(b,Math.max(-b,x))
let ren,env,canvas,stop=()=>{}
export function close(){stop()}
export function stage(host,key,pick,caption){
 stop()
 let alive=true,raf,rig,frame=0,x=0,y=0,z=0,down,dy=0,dx=0,target={},values={},params={a:0,b:0,s:-1,sel:-1,session:0,sample:0,doc:-1,answer:0},input={...params},obs,active=true,io
 let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const world=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.01,100)
 function render(now){
  raf=0
  if(!rig||!alive||!active||document.hidden)return
  let dt=Math.min(.06,Math.max(.001,(now-frame)/1e3)),go=false;frame=now
  const ease=(v,d,s)=>{if(reduced||Math.abs(d-v)<.0008)return d;go=true;return v+(d-v)*(1-Math.exp(-dt*s))}
  x=ease(x,dx,11);y=ease(y,dy,11);z=ease(z,input.zoom||0,7)
  for(const k in params)params[k]=ease(params[k],input[k]??params[k],k==='session'?7:11)
  for(const [name,act] of Object.entries(rig.acts)){
   let delta=(target[name]||0)-(values[name]||0)
   values[name]=(values[name]||0)+(reduced?delta:clamp(delta,dt/Math.max(.1,act.getClip().duration)))
   if(Math.abs(delta)>.001)go=true
  }
  pose(rig,values,params);const pendulum=key==='H'&&!reduced?Math.sin(now*.00195)*.067:0
  if(key==='H'&&!reduced)go=true
  fit(rig,camera,host.clientWidth/Math.max(1,host.clientHeight),x+pendulum+Math.max(0,params.s)*.038,y,z)
  ren.render(world,camera);host.classList.add('ready')
  if(go)wake()
 }
 function wake(){if(!raf&&alive&&active)raf=requestAnimationFrame(render)}
 function size(){if(host.clientWidth&&host.clientHeight)ren.setSize(host.clientWidth,host.clientHeight,false);wake()}
 function direct(names,u={},solo=false){
  if(solo)target={}
  for(const n of names)if(n)target[n]=1
  input={...input,...u};wake()
 }
 const changed=()=>{if(!document.hidden)wake()}
 stop=()=>{
  alive=false;cancelAnimationFrame(raf);obs?.disconnect();io?.disconnect();document.removeEventListener('visibilitychange',changed)
  rig?.root.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})
 }
 async function load(){
 try{
  if(!ren){
   canvas=document.createElement('canvas')
   ren=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
   ren.setPixelRatio(Math.min(Math.max(1.2,devicePixelRatio),innerWidth<760?1.45:1.8))
   ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.08
   let pm=new T.PMREMGenerator(ren),room=new RoomEnvironment()
   env=pm.fromScene(room,.04).texture;pm.dispose();room.dispose()
  }
  host.append(canvas);world.environment=env;world.environmentIntensity=.74
  const light=(color,str,x,y,z)=>{let l=new T.DirectionalLight(color,str);l.position.set(x,y,z);world.add(l)}
  light(0xfff3df,2.1,-4,6,4);light(0xc8deff,2.3,4,3,-4);light(0xffb890,.38,3,-1,2)
  let src=window.models?.[key],loader=new GLTFLoader()
  const gl=src?await loader.parseAsync(Uint8Array.from(atob(src),c=>c.charCodeAt(0)).buffer,''):await loader.loadAsync('models/'+key+'.glb')
  if(!alive)return
  let tx
  if(key==='H'){
   tx={}
   await Promise.all(['p17','strap'].map(async id=>{
    const src=window.prints?.[id]?'data:image/jpeg;base64,'+window.prints[id]:'data/'+id+'.jpg'
    let t=await new T.TextureLoader().loadAsync(src)
    t.flipY=false;t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;tx[id]=t
   }))
   if(!alive)return
  }
  rig=build(gl,key,tx);world.add(rig.root);obs=new ResizeObserver(size);obs.observe(host);size()
  io=new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)wake()});io.observe(host)
  document.addEventListener('visibilitychange',changed)
  host.onpointerdown=e=>{down=[e.clientX,e.clientY,dx,dy];host.setPointerCapture(e.pointerId)}
  host.onpointermove=e=>{
   if(!down&&e.pointerType==='touch')return
   if(down){dx=clamp(down[2]+(e.clientX-down[0])*.007,key==='H'?.21:1.3);dy=clamp(down[3]+(e.clientY-down[1])*.007,.65)}
   else if(key==='H'&&!reduced){let r=host.getBoundingClientRect();dx=((e.clientX-r.left)/r.width-.5)*.38;dy=((e.clientY-r.top)/r.height-.5)*.22}
   wake()
  }
  host.onpointerleave=()=>{if(!down&&key==='H'){dx=dy=0;wake()}}
  host.onpointercancel=()=>{down=null}
  host.onpointerup=e=>{
   if(key==='H'){dx=dy=0;wake()}
   let point=down;down=null;if(!point||Math.hypot(e.clientX-point[0],e.clientY-point[1])>6)return
   let r=host.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)
   let hit=ray.intersectObject(rig.root,true)[0];if(hit)pick(hit.object)
  }
 }catch(e){host.classList.add('fallback');caption('Tampilan gambar · latihan tetap tersedia');console.warn(e.message)}
 }
 load()
 return {direct,reset(){dx=dy=0;input.zoom=0;target={};wake()},zoom(n){input.zoom=Math.max(-.27,Math.min(.72,(input.zoom||0)+n));wake()},turn(n){dx=clamp(dx+n,key==='H'?.21:1.25);wake()},play(track){values[track]=0;direct([track])}}
}
