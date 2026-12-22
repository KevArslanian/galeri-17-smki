import {atriumView,exhibit} from './assembly.js'
import {warpField,crossingTime,runUp,duration} from './warp.js'
import {loadModel,mobile} from '../../js/model-bytes.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {hall,topics,PI,V,num} from './hall.js'
import {createSound} from './sfx.js'
import {build,pose} from '../../js/rig.js'
import {CHAPTERS as C,GLOSSARY} from '../../js/data/chapters.js'
import {TOUR} from '../../js/data/tour.js'
import {SOURCES} from '../../js/data/sources.js'
import {LABS,esc as e} from '../../js/labs.js'
import * as P from '../../js/logic/progress.js'
import {search} from '../../js/logic/annex.js'
import {category} from '../../js/logic/risk.js'
import {g as damp} from '../../vendor/maath/dist/easing-0f4db1c0.esm.js'
import {createPost} from './post.js'
import {zoom,setZoom,zoomKey} from '../../js/desk-zoom.js'
import {createDrill} from '../../js/drill.js'

const $=s=>document.querySelector(s),world=$('#world'),sheet=$('#sheet'),pad=$('#pad'),body=document.body,book=window.book
let scene,cam,renderer,room,ray=new T.Raycaster(),timer,page='free',target=null,k=-1,part=0,fly,pan=0,tilt=0,clock=0,walkTime=0,prev=0,now=0,drag,hover=-1,pointer=null,keys={},moving=null,stick=[0,0],lab,active=new Set(),objects=[],pins=[],dt=0,serial=0
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let reduce=motion.matches
motion.onchange=()=>{reduce=motion.matches;if(reduce&&fly)fly.t=1}
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp,exp=(a,b,s=7)=>lerp(a,b,1-Math.exp(-dt*s))
const store=(()=>{try{return localStorage}catch{return null}})()
TOUR[1].push({sel:{s:2},title:'Uji pemulihan',text:'Sistem sudah menyala kembali. Coba buka daftar nilai terbaru. Apakah dosen sudah bisa memakainya sebelum batas pengumpulan?',src:'Simulasi · Ketersediaan'})
TOUR[6][3].text='Selisih antara ketentuan dan fakta. Untuk akun P–17, penonaktifan membutuhkan 28 jam, padahal batasnya 24 jam.'
let altitude=1.73,clean=false,fx=null,tier='low',focusDist=3.6,gov={n:0,sum:0,bad:0,warm:60}
// Critically damped springs keep their velocity when the target changes, so every input can interrupt any motion without a visible hitch.
const ease=(o,key,to,smooth)=>{if(reduce)o[key]=to;else damp(o,key,to,smooth,dt,Infinity,undefined,.0008)}
const foc={x:0,y:0,z:0,a:0}
const walk={x:0,z:0},spin={x:0,y:0},aim={x:0,y:0},drift={x:0,y:0,pan:0,tilt:0},orbit={pan:0,tilt:0,zoom:0}
const exitRoom=$('#exit-room')
const syncLook=()=>{spin.x=aim.x=cam.rotation.x;spin.y=aim.y=cam.rotation.y;drift.x=drift.y=0}
const cancelFly=()=>{if(fly&&page==='free'&&!fly.air){fly=null;cam.rotation.order='YXZ';syncLook()}}
let state=P.load(store)
const done=i=>C[i-1].steps.filter(x=>P.isDone(state,i,x)).length
const trained=()=>new Set(C.filter(c=>state.quiz?.[c.id]).map(x=>x.id))
let unsaved=false
function save(s){
 state=s
 if(!P.save(store,state)&&!unsaved){unsaved=true;say('Progres hanya tersimpan selama halaman ini terbuka.')}
 stats()
}
function stats(){
 const t=trained()
 $('#stats').innerHTML=`<span>${t.size} / 07</span>`+C.map(c=>`<i class="${t.has(c.id)?'done':''}"></i>`).join('')
 const order=[0,...C.map(c=>c.id),8],ok=i=>i===0?!!state.p17:i===8?t.size===7:t.has(i)
 let n=0;while(n<order.length&&ok(order[n]))n++
 const rail=$('#path');rail.style.setProperty('--p',Math.max(0,Math.min(n,order.length-1))/(order.length-1))
 rail.innerHTML=order.map(i=>{const name=i===0?'Kartu P–17':topics[i];return `<button data-go="${i}" class="${i===k?'on':ok(i)?'ok':''}" title="${e(name)}" aria-label="Meja ${i}: ${e(name)}${ok(i)?', selesai':''}"><b>${i}</b></button>`}).join('')
}
// Reading layer: one lesson per desk, written from the class files. The scene slides aside while the panel is open and the
// section in view drives the mechanism, so text and object always show the same idea.
const lessons=book.lesson||{}
const drill=createDrill({book,lessons,panel,getState:()=>state,save,tone,onClose:()=>pad.close()})
let reading=false,autoRead=false,spyFrame=0,viewed=false,beatKey='',beatWant='',beatAt=0,shotSpec=null
const shot={w:0,pos:V(),look:V()},beats=book.beats||{}
const readShift={x:0,y:0,s:1}
const md=t=>e(t).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>')
const minutes=L=>Math.max(1,Math.round([L.inti,...L.bagian.flatMap(b=>[b.h,...b.p,...(b.poin||[]),b.contoh||''])].join(' ').split(/\s+/).length/170))
function readerHTML(i){
 const L=lessons[i]
 const action=room?'<button class="go" data-unread>Lihat peragaan 3D</button>':i>0&&i<8?'<button class="go" data-lab>Latihan bab</button>':'<button class="go" data-journal>Jurnal</button>'
 return `<header><small>${room?'Materi':'Mode baca'} · ${minutes(L)} menit baca</small>${room?'<button class="x" data-unread aria-label="Tutup materi"><span>Tutup materi</span> ×</button>':i<8?`<button data-go="${i+1}">Berikutnya →</button>`:'<button data-go="0">Kartu P–17</button>'}</header><i id="rbar"></i><h2>${e(L.title)}</h2><p class="inti">${md(L.inti)}</p>${L.bagian.length>8?`<details class="toc"><summary>Daftar bagian (${L.bagian.length})</summary>${L.bagian.map((b,j)=>`<button data-jump="${j}">${e(b.h)}</button>`).join('')}</details>`:''}`
 +L.bagian.map((b,j)=>`<section data-part="${b.part??''}"${j?'':' class="on"'}><h3>${e(b.h)}</h3>${b.p.map((t,m)=>`<p data-b="${j}.${m}">${md(t)}</p>`).join('')}${b.poin?.length?`<ul>${b.poin.map(t=>`<li>${md(t)}</li>`).join('')}</ul>`:''}${b.contoh?`<p class="contoh"><b>Contoh</b> ${md(b.contoh.replace(/^Contoh[^:.]{0,40}:\s*/i,''))}</p>`:''}<footer><span class="${b.kind}">${b.kind==='dosen'?'Penjelasan dosen':'Penalaran buku ini'}</span>${(b.sumber||[]).map(x=>`<span>${e(SOURCES[x.k]?.file||x.k)} · ${e(x.at)}</span>`).join('')}</footer>${drill.sectionButton(i,j)}</section>`).join('')
 +`<h3 class="t">Istilah</h3><dl>${L.istilah.map(x=>`<dt>${md(x.t)}</dt><dd>${md(x.d)}${x.k?` <span>${e(SOURCES[x.k]?.file||x.k)} · ${e(x.at||'')}</span>`:''}</dd>`).join('')}</dl>${L.lanjut?`<p class="next">${md(L.lanjut)}</p>`:''}<nav>${action}${i>=1&&i<=7?'<button data-quiz>Uji dengan kasus</button>':''}${drill.forDesk(i).length?`<button data-drill="${i}.-1" data-n="10">Latihan 10 soal</button>`:''}</nav>`
}
function openReader(i,focus){
 if(!lessons[i]||page!=='inspect')return
 const box=$('#reader');box.innerHTML=readerHTML(i);box.scrollTop=0;beatKey=beatWant='';shotSpec=null
 reading=true;body.classList.add('reading');box.inert=false;box.setAttribute('aria-hidden','false')
 const first=lessons[i].bagian[0]?.part
 if(room&&Number.isInteger(first)&&first!==part){part=first;showPart()}
 spy();sfx.play('open')
 if(focus)box.focus({preventScroll:true})
}
function closeReader(quiet){
 if(!reading)return
 reading=false;body.classList.remove('reading');const box=$('#reader')
 // Focus leaves the panel before it is hidden, or the browser refuses aria-hidden on a focused subtree.
 if(box.contains(document.activeElement))$('#world').focus({preventScroll:true})
 box.inert=true;box.setAttribute('aria-hidden','true')
 if(!quiet)sfx.play('close')
 if(room&&page==='inspect')readout()
}
function spy(){
 if(!reading)return
 const box=$('#reader'),max=box.scrollHeight-box.clientHeight
 $('#rbar').style.transform=`scaleX(${max>0?clamp(box.scrollTop/max,0,1):1})`
 if((max<=0||box.scrollTop>=max-40)&&k>=0&&!state.read?.[k])save({...state,read:{...state.read,[k]:1}})
 let on=null;const mid=box.scrollTop+box.clientHeight*.38
 const list=box.querySelectorAll('section')
 for(const x of list)if(x.offsetTop<=mid)on=x
 list.forEach(x=>x.classList.toggle('on',x===on))
 if(!room)return
 if(beats[k]){
  // Paragraph beats: the last paragraph whose top passed the reading line drives the shot.
  const ps=box.querySelectorAll('p[data-b]')
  let cur=ps[0];for(const x of ps){if(x.offsetTop>mid)break;cur=x}
  ps.forEach(x=>x.classList.toggle('on',x===cur))
  if(cur&&cur.dataset.b!==beatWant){beatWant=cur.dataset.b;beatAt=performance.now()}
  return
 }
 const p=on&&on.dataset.part!==''?+on.dataset.part:null
 if(p!==null&&p!==part&&page==='inspect'){part=p;showPart()}
}
// A beat is applied only after the reading line has rested on a paragraph briefly, so fast scrolling never swings the camera.
function cellText(r,c){
 const s=[1,2,4,8,10][r]*[1,10,50,100,200][c]
 $('#readout h2').textContent=[1,2,4,8,10][r]+' × '+[1,10,50,100,200][c]+' = '+s
 $('#readout p').textContent=category(s).label+' · '+category(s).response
}
function beatTick(){
 if(!reading||!beatWant||beatWant===beatKey||performance.now()-beatAt<220)return
 beatKey=beatWant
 const [j,m]=beatKey.split('.').map(Number),b=beats[k]?.beats?.[j]?.[m]
 if(!b){shotSpec=null;return}
 // A beat without its own step takes the tour step its lesson section belongs to, so the readout names what the shot shows.
 const want=Number.isInteger(b.part)?b.part:lessons[k]?.bagian?.[j]?.part
 if(Number.isInteger(want)&&want!==part){part=want;readout()}
 const st=stageOf(k,part)
 animate(k,b.play??st.ids,{...st.params,...b.set})
 // On the risk desk the readout follows the cell the shot shows, so the caption and the gauge never disagree.
 const section=lessons[k].bagian[j]
 if(k===2&&b.set&&'a' in b.set&&!b.set.clause){
  $('#readout small').textContent=section.h
  cellText(b.set.a,b.set.b)
 }else{
  $('#readout h2').textContent=section.h
  $('#readout p').textContent=''
  $('#readout small').textContent=topics[k]+' · '+(j+1)+' / '+lessons[k].bagian.length
 }
 shotSpec=shotOf(b);pan=tilt=0;setZoom(0)
}
// A shot is either a camera empty authored in Blender (name and name_t) or a node framed from a direction in model space.
function shotOf(b){
 const r=objects[k]?.r;if(!r)return null
 if(b.cam&&b.cam!=='overview'){const c=r.model.getObjectByName(b.cam),t=r.model.getObjectByName(b.cam+'_t');if(c&&t)return {c,t}}
 if(b.frame){const n=r.model.getObjectByName(b.frame);if(n)return {n,dir:V(...(b.dir||[0,.6,1])).normalize(),pad:b.pad}}
 return null
}
const SHOT_FOV=55*PI/180,box3=new T.Box3(),sph=new T.Sphere()
// The part of the screen left for the scene: beside the drawer on desktop and above the readout, above the sheet on phones.
function freeArea(){
 const W=innerWidth,H=innerHeight,wide=W>820||W>H&&H<=510
 if(!reading)return {vw:W,vh:H,tx:0,ty:0}
 const r=$('#readout').getBoundingClientRect(),right=wide?W-Math.min(520,W*.42):W
 const top=H<=510?58:96,bottom=wide?(r.height&&H>510?Math.min(H,r.top-8):H):H*.44
 return {vw:right,vh:Math.max(120,bottom-top),tx:(W-right)/2,ty:H/2-(top+bottom)/2}
}
const zone={part:-1,spec:null}
function activeShot(){
 if(page!=='inspect')return null
 if(reading)return shotSpec
 // Outside the reader, desk 7 frames the building of the current step from the camera authored for it.
 if(k===7){if(zone.part!==part||!zone.spec){zone.part=part;zone.spec=shotOf({cam:'CAM_Z0'+(part+1)+'_s01'})}return zone.spec}
 return null
}
function shotStep(){
 const s=activeShot()
 ease(shot,'w',s?1:0,.3)
 if(!s){if(shot.w===0)shot.ready=false;return}
 const L=V(),P=V()
 // hv is the half height to keep in view; ar is how much wider than tall the subject is.
 let hv,ar=1
 if(s.c){
  s.t.getWorldPosition(L);s.c.getWorldPosition(P)
  hv=P.distanceTo(L)*Math.tan(SHOT_FOV/2);ar=1.45;P.sub(L).normalize()
  // Fit both columns of the clause card into the space beside the lesson.
  if(/^CAM_B26_s0[23]$/.test(s.c.name)){
   box3.setFromObject(objects[k].r.parts.B26_Layer6).getBoundingSphere(sph)
   L.copy(sph.center);hv=sph.radius*.64;ar=1.5
  }
 }
 else{box3.setFromObject(s.n).getBoundingSphere(sph);L.copy(sph.center);hv=sph.radius*(s.pad||1.06);P.copy(s.dir).applyQuaternion(objects[k].r.model.getWorldQuaternion(new T.Quaternion()))}
 // Shots are authored 16:9 but the area beside the drawer is near square, so the width is fitted too.
 // Keeping 1.45 of the 1.78 width trims only the outer margins of the authored frame.
 const H=innerHeight,{vw,vh}=freeArea(),t=Math.tan(cam.fov*PI/360)
 const d=Math.max(hv/(t*vh/H),hv*ar/(t*vw/H))*1.03/(1+orbit.zoom)
 // Travel around the exhibit instead of cutting through it between two close-ups.
 const yaw=Math.atan2(P.x,P.z)+orbit.pan,pitch=Math.acos(clamp(P.y,-1,1))
 if(!shot.ready||shot.w<.02){
  shot.yaw=yaw;shot.pitch=pitch;shot.distance=d;shot.look.copy(L);shot.ready=true
 }else{
  const turn=yaw-shot.yaw
  ease(shot,'yaw',shot.yaw+Math.atan2(Math.sin(turn),Math.cos(turn)),.24)
  ease(shot,'pitch',pitch,.24);ease(shot,'distance',d,.24)
  for(const key of ['x','y','z'])ease(shot.look,key,L[key],.24)
 }
 shot.pos.setFromSphericalCoords(shot.distance,shot.pitch,shot.yaw).add(shot.look)
}
const flowOf=i=>{const len=TOUR[i]?.length||3;return [['baca','Baca',!lessons[i]||!!state.read?.[i],'data-read'],['lihat','Lihat',(state.seen?.[i]||[]).length>=len,'data-step="1"'],['uji','Uji',!!state.quiz?.[i],'data-quiz'],['latihan','Latihan',done(i)>=C[i-1].steps.length,'data-lab']]}
function say(s){$('#notice').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3000)}
// Named sounds; the practice panel still calls with its old pitch codes, mapped here to what each one means.
const sfx=createSound(()=>parent!==window?parent.galeriAudio?.():null)
const CODES={705:'perfect',420:'finish',640:'right',300:'wrong'}
let stepAt=0,heardFly=null
function tone(f){sfx.play(CODES[f]||'index')}
$('#audio').setAttribute('aria-pressed',sfx.on)
$('#audio').onclick=()=>$('#audio').setAttribute('aria-pressed',sfx.toggle())
for(const kind of ['pointerdown','keydown'])addEventListener(kind,()=>sfx.unlock(),{capture:true,passive:true})
const point=(i,x,y,z)=>room.terminals[i].g.localToWorld(V(x,y,z))
const focusKey=i=>i===0?'H':i===8?'F':'B'+i
const seq=i=>book.assets.filter(a=>a.engine==='GLB'&&(a.id.startsWith(focusKey(i))||i===7&&a.id.startsWith('Z')))
function animate(i,ids=[],params={}){
 let a=objects[i];if(!a)return
 a.want=Object.fromEntries(ids.filter(Boolean).map(x=>[x,1]));a.next={...a.next,...params}
 active.add(i)
}
function stageOf(k,part){
 const u=TOUR[k]?.[part]?.sel||{},s=u.s??-1
 const actions=[
 ['ReleaseCard','PeelCorner','ExplodeContact'].slice(0,part+1),
 ['ExtendTray',['RotateFilter','AlignRecords','StallReader','RestoreFeed'][part]],
 part===3?['UnfoldScale']:[],
 ['OpenRail','LiftFolio',part===3?'SlideDecision':''],
 ['UnrollPlan',part===2?'OpenFolder':''],
 [['DrawHR','RevealRequest','WakeTerminal'][part]],
 // The levers are held by the lever parameter; replaying PressLever on top would press a held lever twice.
 [part===3?'FoldMargin':''],
 ['UnfoldCampus',seq(7).find(x=>x.id==='Z'+num(part+1))?.track],
 ['ReturnCard']]
 return {ids:actions[k],params:{a:u.a??0,b:u.b??0,sample:k===6?1:0,sel:[0,37,45,59][s]??-1,session:[0,2,6][part]??0,sheet:k===4?s+1:0,doc:k===7?part%4:-1,answer:part===2?1:0,clause:0,impl:-1,cmp:0,lever:k===6?part+1:0,step:k===6?part+1:0,cycle:0,align:0,lens:0}}
}
function showPart(){
 const st=stageOf(k,part);animate(k,st.ids,st.params)
 if(k>=1&&k<=7&&!(state.seen?.[k]||[]).includes(part))save({...state,seen:{...state.seen,[k]:[...(state.seen?.[k]||[]),part]}})
 sfx.play('mech',part);readout()
}
// A desk far from the camera draws a merged copy (one mesh per material instead of one per part); the parts come
// back when the camera is close or the desk is inspected. Skinned sheets stay as they are in both modes.
function makeProxy(r){
 r.root.updateMatrixWorld(true)
 const inv=r.root.matrixWorld.clone().invert(),groups=new Map(),parts=[],proxy=new T.Group()
 r.root.traverse(o=>{
  if(!o.isMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.material.visible)return
  for(let q=o;q&&q!==r.root;q=q.parent)if(!q.visible)return
  const a=o.geometry.attributes,n=a.position.count,g=new T.BufferGeometry()
  if(!a.normal||a.position.isInterleavedBufferAttribute)return
  g.setAttribute('position',a.position.clone());g.setAttribute('normal',a.normal.clone())
  g.setAttribute('uv',a.uv&&!a.uv.isInterleavedBufferAttribute?a.uv.clone():new T.Float32BufferAttribute(new Float32Array(n*2),2))
  if(o.material.vertexColors)g.setAttribute('color',a.color?.clone()??new T.Float32BufferAttribute(new Float32Array(n*3).fill(1),3))
  g.setIndex(o.geometry.index?Array.from(o.geometry.index.array):[...Array(n).keys()])
  g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  const list=groups.get(o.material)||[];list.push(g);groups.set(o.material,list);parts.push(o)
 })
 for(const [m,list] of groups){
  const g=mergeGeometries(list);list.forEach(x=>x.dispose())
  // Any visible transmissive material makes three.js draw the whole scene again for its refraction. A far desk's glass
  // is a few pixels wide, so the merged copy uses plain see-through glass; side by side the frames are identical.
  if(g){const mesh=new T.Mesh(g,m.transmission>0?Object.assign(m.clone(),{transmission:0,transparent:true,opacity:.18,depthWrite:false}):m);mesh.layers.set(1);proxy.add(mesh)}
 }
 proxy.visible=false;r.root.add(proxy)
 return {proxy,parts,far:false}
}
function tickLod(){
 for(let i=0;i<objects.length;i++){
  const a=objects[i];if(!a?.lod)continue
  const far=!(page==='inspect'&&k===i)&&!(window.portalHold&&gateDesk===i)&&cam.position.distanceTo(room.terminals[i].g.getWorldPosition(V()))>4.2
  const arriving=fly?.bell&&k===i&&fly.sec>.1&&!reduce
  if(arriving||a.lit)a.assemble(arriving?T.MathUtils.smoothstep(fly.t,.36,1):1,true)
  a.lit=arriving
  if(far===a.lod.far)continue
  a.lod.far=far;a.lod.proxy.visible=far;a.lod.parts.forEach(o=>o.visible=!far)
 }
}
function tickObjects(){
 for(let i of active){
  let a=objects[i],changing=false
  for(let key in a.r.acts){
   const w=a.want[key]||0,full=Math.max(.19,a.r.acts[key].getClip().duration)
   a.values[key]??=0
   // The clip duration is the time to reach about 95%; closing takes three quarters of it.
   if(a.values[key]!==w){ease(a.values,key,w,(w?full:full*.75)/2.4);changing=true}
  }
  for(let key in a.next){
   a.params[key]??=0
   if(a.params[key]!==a.next[key]){ease(a.params,key,a.next[key],.16);changing=true}
  }
  pose(a.r,a.values,a.params)
  if(!changing)active.delete(i)
 }
}
function labMotion(i,u){
 let a=state.attempts[i]||{},s=u.s??-1
 const actions=[[],['ExtendTray',...(u.picked||[]).map(x=>({C:'RotateFilter',I:'AlignRecords',A:'StallReader'})[x])],
 a.treat?['UnfoldScale']:[],[s>=0&&'OpenRail',u.soa&&'LiftFolio',a.rows?.[a.sel]?.status&&'SlideDecision'],
 ['UnrollPlan',a.kinds&&'OpenFolder'],[...u.seen||[]].map(x=>({record:'DrawHR',badge:'RevealRequest',display:'WakeTerminal'})[x]),
 [a.cls&&'FoldMargin'],['UnfoldCampus',seq(7).find(x=>x.id==='Z'+num(s+1))?.track,a.tab==='kertas'&&'TurnWorkpaper']]
 animate(i,actions[i],{a:u.a??0,b:u.b??0,sample:i===6?1:0,sel:book.annex.findIndex(x=>x.code===a.sel),session:u.session??0,sheet:i===4?s+1:0,doc:-1,lever:i===6?s+1:0,step:i===6?s+1:0})
}
// Anisotropy builds its tangent frame from UV derivatives, so a mesh with collapsed UV triangles yields NaN pixels.
// The bloom blur spreads one NaN across the whole frame, so those meshes fall back to isotropic highlights.
function guardAnisotropy(root){
 root.traverse(o=>{
  const m=o.material;if(!o.isMesh||!(m?.anisotropy>0))return
  const uv=o.geometry.attributes.uv,ix=o.geometry.index?.array
  if(uv){
   const n=ix?ix.length/3:uv.count/3
   let flat=0
   for(let t=0;t<n&&!flat;t++){
    const a=ix?ix[t*3]:t*3,b=ix?ix[t*3+1]:t*3+1,c=ix?ix[t*3+2]:t*3+2
    if(Math.abs((uv.getX(b)-uv.getX(a))*(uv.getY(c)-uv.getY(a))-(uv.getX(c)-uv.getX(a))*(uv.getY(b)-uv.getY(a)))<1e-9)flat=1
   }
   if(!flat)return
  }
  o.material=m.clone();o.material.anisotropy=0
 })
}
let warp
// Every texture is uploaded and every material compiled behind the loading screen; otherwise the first visit to each
// desk pays for it in the middle of its opening (measured 60 to 345 ms frames).
function warmAll(){
 // One full frame with nothing hidden and nothing culled also uploads every mesh's buffers.
 const off=[],culled=[];scene.traverse(o=>{if(!o.visible){off.push(o);o.visible=true}if(o.frustumCulled){culled.push(o);o.frustumCulled=false}})
 scene.traverse(o=>{for(const m of [o.material].flat())if(m)for(const v of Object.values(m))if(v?.isTexture)renderer.initTexture(v)})
 renderer.compile(scene,cam);if(fx)fx.warm();else renderer.render(scene,cam)
 warp?.(renderer,.5,true)
 off.forEach(o=>o.visible=false);culled.forEach(o=>o.frustumCulled=true)
}
async function loadModels(){
 const loader=new GLTFLoader()
 // All nine files are parsed at once so their images decode in parallel; they are still mounted in the order below.
 const order=[0,1,7,2,6,3,5,4,8]
 let decoded=0
 const parsed=await Promise.all(order.map(async i=>{
  const key=focusKey(i),model=loadModel(loader,window.models[key])
  delete window.models[key]
  const result=await model
  parent.portalProgress?.(window,.12+.5*++decoded/order.length)
  return result
 }))
 for(let [j,i] of order.entries()){
  let key=focusKey(i)
  const gl=parsed[j]
  if(!room)return
  guardAnisotropy(gl.scene)
  // Skinned sheets unroll and unfold outside their bind-pose bounds, so culling by that sphere would make them vanish mid-clip.
  gl.scene.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false})
  let r=build(gl,key),mount=room.terminals[i].p
  // Desk models live on layer 1: the main camera and the raycaster see it, the floor mirror (layer 0 only) does not,
  // which removes every desk object from the reflection render.
  r.root.traverse(o=>o.layers.set(1))
  let scale=i===0?.339:i===8?.454:.414
  r.root.scale.setScalar(scale)
  r.root.updateMatrixWorld(true)
  const b=new T.Box3().setFromObject(r.root)
  r.root.position.y=-b.min.y+.012
  mount.add(r.root);r.root.updateMatrixWorld(true)
  objects[i]={r,values:{},params:{a:0,b:0,sel:-1,doc:-1,impl:-1},next:{},want:{},height:r.root.position.y,lod:makeProxy(r)}
  objects[i].assemble=exhibit(r)
  if(k===i)showPart()
  parent.portalProgress?.(window,.62+.26*(j+1)/order.length)
  await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 // The gallery loads this hall once, before any door is opened; from here it sleeps until a door asks for a desk.
 if(!room)return
 await Promise.all([room.ready,room.surfaces])
 if(!room)return
 if(parent.portalLoaded){
  warmAll()
  // Allocate the cross-frame canvas and its texture before the first camera move.
  if(!reduce)assemble(0,0,true)
  await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 parent.portalLoaded?.(window)
}
// On the campus desk the camera drifts toward the selected building; the offset and zoom ease, so changing building never snaps.
function focusStep(){
 const z=k===7&&!activeShot()&&objects[7]?.r.parts['Z0'+(part+1)],t={x:0,y:0,z:0,a:0}
 if(z){
  const r=objects[7].r;r.root.updateMatrixWorld(true)
  const p=z.getWorldPosition(V(0,0,0)).sub(r.root.getWorldPosition(V(0,0,0)))
  t.x=p.x*.8;t.y=p.y*.8;t.z=p.z*.8;t.a=1
 }
 for(const key in t)ease(foc,key,t[key],.3)
}
function desired(){
 const w=innerWidth,h=innerHeight,ratio=w/h
 if(page==='map'){
  // Reserve space above desk 04 for the toolbar and below 08 for the exit.
  const margin=h<=520?80:111
  const fit=Math.max(1.52,1.12/ratio,1.105*h/Math.max(100,h-2*margin))
  return {pos:V(0,10.86,1.68),look:V(0,0,1.67),fov:Math.min(137,2*Math.atan(fit)*180/PI)}
 }
 if(page==='inspect')return deskView(k,orbit,foc,shot)
 return {pos:V(0,1.74,10.15),look:V(0,2.26,0),fov:ratio<.8?78:63}
}
function deskView(k,orbit,foc,shot){
 const ratio=innerWidth/innerHeight
 let low=[2,4,7,8].includes(k),height=k===0?1.72:low?1.30:k===1?1.60:1.49
 let factor=ratio<1?1.15:1
 let distance=(k===0?1.72:k===1?2.36:2.14)*factor*Math.max(1,.69/ratio)/(1+orbit.zoom+.5*foc.a)
 let pitch=clamp((low?.83:k===0?.09:.42)+orbit.tilt,-.08,1.29)
 let y=height+distance*Math.sin(pitch),z=distance*Math.cos(pitch)
 let pos=point(k,z*Math.sin(orbit.pan),y,z*Math.cos(orbit.pan))
 let look=point(k,0,height-(ratio<1?.215:.157)*distance,0)
 if(low)look.add(point(k,0,0,distance*.15).sub(point(k,0,0,0)))
 if(foc.a>.001){const o=V(foc.x,foc.y,foc.z);pos.add(o);look.add(o)}
 if(shot.w>.001){pos.lerp(shot.pos,shot.w);look.lerp(shot.look,shot.w)}
 return {pos,look,fov:ratio<.7?64:55}
}
let elevation=0,guide
function guideLight(value,index){
 elevation=value
 if(!guide&&value>0){
  const mat=new T.ShaderMaterial({
   uniforms:{level:{value:0},dest:{value:new T.Vector2()}},
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
   vertexShader:`varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;uniform float level;uniform vec2 dest;
    void main(){
     float radius=length(p),target=length(dest);
     float front=1.7+12.7*level;
     float gap=abs(radius-front);
     float halo=.45*exp(-gap*3.)+.95*exp(-gap*28.);
     float track=abs(radius-4.73);
     float edge=abs(radius-11.85);
     float trace=.56*exp(-track*24.)+.37*exp(-edge*25.);
     vec2 axis=dest/max(target,.01);
     float z=dot(p,axis);
     float side=abs(dot(p,vec2(axis.y,-axis.x)));
     float line=(.85*exp(-side*35.)+.22*exp(-side*6.))*smoothstep(2.3,2.7,z)*(1.-smoothstep(target-.35,target,z));
     float mark=abs(length(p-dest)-1.68);
     float link=step(.01,target)*(line+.85*exp(-mark*27.)+.18*exp(-mark*5.));
     float ink=(trace+link)*(1.-smoothstep(front-.35,front+.18,radius))+halo;
     gl_FragColor=vec4(1.,.43,.145,ink*smoothstep(.02,.29,level));
    }`
  })
  guide=new T.Mesh(new T.PlaneGeometry(28,28),mat);guide.rotation.x=-PI/2;guide.position.y=.035;scene.add(guide)
 }
 if(!guide)return
 guide.visible=value>0
 guide.material.uniforms.level.value=value
 const v=index>=0?point(index,0,0,0):V()
 guide.material.uniforms.dest.value.set(v.x,v.z)
}
function planFlight(up,index){
 const f=fly,base=up?f.start:f.end
 const s=new T.Euler().setFromQuaternion(up?f.rot:f.goal,'YXZ')
 const yaw=s.y,dir=Math.abs(yaw)<.12?1:Math.sign(yaw)
 const side=V(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(dir*Math.min(1.62,base.distanceTo(up?f.end:f.start)*.165))
 f.air={up,index,side,dir,level:elevation}
 f.arc=false
 f.sec=reduce?.001:clamp((up?1.91:1.75)+.12*Math.abs(yaw),1.65,2.29)*(.38+.62*Math.abs((up?1:0)-elevation))
 body.classList.add('flying')
}
function aerial(f,t){
 const {up,index,side,dir,level}=f.air
 const u=T.MathUtils.smootherstep(t,0,1)
 const h=up?u:1-u
 const low=up?f.start:f.end,high=up?f.end:f.start
 const lift=h*(1.78-.78*h),travel=h*h*(1.84-.84*h)
 const sway=Math.sin(PI*h),turn=h+.095*Math.sin(PI*h)
 cam.position.lerpVectors(low,high,travel).addScaledVector(side,sway)
 cam.position.y=lerp(low.y,high.y,lift)
 cam.quaternion.slerpQuaternions(up?f.rot:f.goal,up?f.goal:f.rot,turn)
 cam.rotateX(-.19*sway)
 cam.rotateZ(dir*.071*sway*Math.cos(PI*h))
 const lens=h*h*(2.22-1.22*h)
 cam.fov=lerp(up?f.fov:f.next,up?f.next:f.fov,lens)+3.4*sway*sway
 cam.updateProjectionMatrix()
 guideLight(lerp(level,up?1:0,u),index)
 if(t===1)body.classList.remove('flying')
}

function moveTo(to,via=true,sec){
 body.classList.remove('flying')

 const start=cam.position.clone(),end=to.pos.clone(),rot=cam.quaternion.clone(),fov=cam.fov
 const endCam=cam.clone();endCam.position.copy(end);endCam.lookAt(to.look)
 const thru=via&&start.y<4&&end.y<4
 let a=Math.atan2(start.x,start.z),b=Math.atan2(end.x,end.z),d=Math.atan2(Math.sin(b-a),Math.cos(b-a))
 let r=Math.hypot(start.x,start.z),r2=Math.hypot(end.x,end.z),arc=thru&&Math.abs(d)>.65
 // Brief 04: space-to-space moves last 0.9 to 1.5 s, so duration follows distance and never exceeds that.
 const span=sec??clamp(.82+start.distanceTo(end)*.045,.95,1.25)
 fly={start,end,rot,goal:endCam.quaternion,fov,next:to.fov,t:0,sec:reduce?.001:span+(arc?Math.abs(d)*.09:0),a,d,r,r2,arc}
 moving=null;keys={};stick=[0,0];pointer=null;drag=null;target=to;walk.x=walk.z=0;drift.x=drift.y=drift.pan=drift.tilt=0
}
function cameraTick(){
 if(!reduce&&fly&&fly!==heardFly){heardFly=fly;sfx.play('flight',fly.sec,fly.air)}
 if(fly){
  let f=fly;f.t+=dt/f.sec
  let t=clamp(f.t,0,1),u=t*t*(3-2*t)
  if(f.air)aerial(f,t);else{
  cam.position.lerpVectors(f.start,f.end,u)
  if(f.arc){
   const a=f.a+f.d*u,r=lerp(f.r,f.r2,u)-Math.sin(u*PI)*Math.max(0,(f.r+f.r2)*.5-5.45)
   cam.position.x=Math.sin(a)*r;cam.position.z=Math.cos(a)*r;cam.position.y+=Math.sin(u*PI)*1.15
  }
  cam.quaternion.slerpQuaternions(f.rot,f.goal,u);const rise=reduce?0:Math.sin(u*PI)**2
  if(f.arc)cam.rotateZ(-Math.sign(f.d)*.031*rise)
  cam.fov=lerp(f.fov,f.next,u)+rise*(f.arc?4.2:1.3);cam.updateProjectionMatrix()
  }
  // The curve is nearly settled at 80%, so the mechanism starts while the camera is still gliding in.
  if(t>(f.air?.88:.8)&&!f.shown){f.shown=true;if(page==='inspect'){showPart();if(f.restore){
    beatKey='';reading=true;body.classList.add('reading');const box=$('#reader')
    box.inert=false;box.setAttribute('aria-hidden','false');box.scrollTop=f.restore.scroll;spy()
   }else if(autoRead){autoRead=false;openReader(k)}}}
  if(t===1){fly=null;cam.rotation.order='YXZ';syncLook();if(f.bell)sfx.play('arrive')}
 }else if(page==='inspect'){
  pan=clamp(pan+drift.pan*dt,-1.27,1.27);tilt=clamp(tilt+drift.tilt*dt,-.5,1)
  ease(drift,'pan',0,.35);ease(drift,'tilt',0,.35)
  ease(orbit,'pan',pan,.09);ease(orbit,'tilt',tilt,.09);ease(orbit,'zoom',zoom,.12)
  beatTick();shotStep();focusStep();const v=desired();cam.position.lerp(v.pos,reduce?1:1-Math.exp(-dt*11));cam.lookAt(v.look);focusDist=cam.position.distanceTo(v.look)
 }else if(page==='free'){
  altitude=clamp(altitude+((keys.Space?1:0)-(keys.KeyC?1:0))*dt*3.5,1.73,9.25)
  aim.y+=drift.y*dt;aim.x=clamp(aim.x+drift.x*dt,-1.35,1.39)
  ease(drift,'y',0,.32);ease(drift,'x',0,.32)
  if(keys.ArrowRight||keys.ArrowLeft)aim.y+=dt*(keys.ArrowLeft?1.7:-1.7)
  if(keys.ArrowDown||keys.ArrowUp)aim.x=clamp(aim.x+dt*(keys.ArrowUp?1:-1),-1.34,1.34)
  ease(spin,'y',aim.y,.07);ease(spin,'x',aim.x,.07)
  cam.rotation.set(spin.x,spin.y,0)
  let dx=+(keys.KeyD||false)-+(keys.KeyA||false)+stick[0],dz=+(keys.KeyS||false)-+(keys.KeyW||false)+stick[1]
  const top=keys.ShiftLeft?5:2.95
  let wx=0,wz=0,delta=V(dx,0,dz)
  if(delta.lengthSq()>.001){moving=null;delta.clampLength(0,1).applyAxisAngle(V(0,1,0),spin.y);wx=delta.x*top;wz=delta.z*top}
  else if(moving){
   const ox=moving.x-cam.position.x,oz=moving.z-cam.position.z,gap=Math.hypot(ox,oz),slow=Math.min(top,gap*2.6)
   if(gap<.13)moving=null;else{wx=ox/gap*slow;wz=oz/gap*slow}
  }
  // Speed ramps up and down instead of switching on and off; Brief 04 asks for fast damping on physical response.
  ease(walk,'x',wx,wx||wz?.14:.2);ease(walk,'z',wz,wx||wz?.14:.2)
  const speed=Math.hypot(walk.x,walk.z),stride=Math.min(1,speed/2.95)
  if(speed>.004||Math.abs(cam.position.y-altitude)>.035){
   walkTime+=dt*9*stride
   // One footstep each time the head bob dips, that is, each time a foot lands.
   if(altitude<2&&stride>.2&&Math.floor(walkTime/PI)!==stepAt){stepAt=Math.floor(walkTime/PI);sfx.play('step',.55+.45*stride)}
   const pos=cam.position,px=pos.x,pz=pos.z
   pos.x+=walk.x*dt;pos.z+=walk.z*dt
   for(const o of room.terminals){
    const p=o.g.worldToLocal(pos.clone())
    let x=(o.i===0?1.22:1.64),z=1.23
    if(altitude<4.6&&Math.abs(p.x)<x&&Math.abs(p.z)<z){
     if(x-Math.abs(p.x)<z-Math.abs(p.z))p.x=Math.sign(p.x||1)*x
     else p.z=Math.sign(p.z||1)*z
     pos.copy(o.g.localToWorld(p))
    }
   }
   const r=Math.hypot(pos.x,pos.z)||.01,r2=clamp(r,2.64,10.62)
   pos.x*=r2/r;pos.z*=r2/r
   // After a desk or the wall pushes back, keep only the speed that really happened so the camera slides instead of fighting the obstacle.
   if(dt>0&&Math.hypot(pos.x-px-walk.x*dt,pos.z-pz-walk.z*dt)>1e-5){walk.x=(pos.x-px)/dt;walk.z=(pos.z-pz)/dt;delete walk.__damp}
   pos.y=exp(pos.y,altitude+(altitude<2?Math.sin(walkTime)*.019*stride:0))
  }else cam.position.y=exp(cam.position.y,altitude)
 }
 // While the lesson is open the scene slides toward the free side and pulls back slightly, so the whole object stays in view.
 const wide=innerWidth>820,{tx,ty}=freeArea(),ts=reading&&!shotSpec?(wide?1.16:1.1):1
 ease(readShift,'x',tx,.22);ease(readShift,'y',ty,.22);ease(readShift,'s',ts,.22)
 if(Math.abs(readShift.x)+Math.abs(readShift.y)>.4||Math.abs(readShift.s-1)>.002){
  const W=innerWidth,H=innerHeight,z=readShift.s
  cam.setViewOffset(W/z,H/z,readShift.x+.5*W*(1-z)/z,readShift.y+.5*H*(1-z)/z,W,H);viewed=true
 }else if(viewed){cam.clearViewOffset();viewed=false}
 cam.updateMatrixWorld()
}
function mode(m){page=m;if(m!=='inspect')closeReader(true);body.classList.toggle('mapping',m==='map');body.classList.toggle('study',m==='inspect');$('#map').lastChild.nodeValue=m==='map'?'Kembali':'Denah';$('#compass').textContent=m==='map'?'Pilih ruang pemeriksaan':'';$('#readout').classList.remove('swap');$('#readout').classList.toggle('wait',m==='inspect');goal();stats()}
function focus(i){
 const fromMap=page==='map'
 if(fromMap)last=null

 if(!room){
  if(pad.open)pad.close()
  k=i;part=0;page='inspect';stats();openReader(i,true);return
 }
 if(pad.open)pad.close();world.focus();closeReader(true);shotSpec=null;beatKey=beatWant=''
 if(k>=0&&k!==i)animate(k)
 shot.w=0;shot.ready=false;foc.a=foc.x=foc.y=foc.z=0
 delete shot.__damp;delete shot.look.__damp;delete foc.__damp;delete orbit.__damp
 k=i;autoRead=!!lessons[i]&&!state.read?.[i];part=0;pan=tilt=0;setZoom(0);orbit.pan=orbit.tilt=orbit.zoom=0;mode('inspect');moveTo(desired());if(fromMap)planFlight(false,i);fly.bell=true
}
function goal(){
 const n=C.find(c=>!state.quiz?.[c.id])?.id||8
 const index=state.p17?n:0
 $('#goal').innerHTML=page==='map'?`<button data-home>${last?.reading?'Kembali ke materi':last?.k>=0?'Kembali ke meja':'Kembali ke Atrium'}</button>`:`<button data-go="${index}">${index===0?'Mulai dari kartu P–17':index===8?'Lihat kesimpulan':`Lanjut ke meja ${index}, ${topics[index]}`}</button>`
}
function leave(){
 if(page==='map'&&last){let x=last;last=null;world.focus();if(x.k>=0){
   k=x.k;part=x.part;mode('inspect');autoRead=false
   moveTo(x.pending?desired():x,false);if(x.reading)fly.restore=x
  }else{mode('free');k=-1;moveTo(x,false)}
  planFlight(false,k);return}
 altitude=1.73;autoRead=false;let past=k
 if(past>=0)animate(past)
 k=-1;world.focus();mode('free')
 if(past>=0)moveTo({pos:point(past,0,1.73,3.12),look:point(past,0,1.83,0),fov:desired().fov},false,.89)
 else moveTo(desired(),true)
}
let last
function map(){
 if(!room)return journal()
 if(page==='map')return leave()
 last={k,part,reading:reading||!!fly?.restore,scroll:$('#reader').scrollTop,pending:!!fly,pos:cam.position.clone(),look:cam.getWorldDirection(V()).add(cam.position),fov:cam.fov}
 mode('map');moveTo(desired(),false);planFlight(true,k)
}
function readout(){
 if(!room||page!=='inspect')return
 let info=TOUR[k]?.[part],title=info?.title,desc=info?.text,unit=info?.src
 if(k===0){
 title=['Siapa yang masih punya akses?','Izin sudah diberikan. Selesai?','Cari waktu eksekusi.'][part]
 desc=['Pegawai P–17 keluar pada 3 Mei pukul 08.00. Kebijakan simulasi memberi waktu 24 jam untuk menonaktifkan akun.','Atasan menyetujui pencabutan pukul 10.00. Persetujuan belum menunjukkan kapan akses benar-benar berhenti.','Bukti mana yang mencatat saat sistem menonaktifkan akun P–17?'][part];unit='Kasus fiktif · P–17'
 }else if(k===7){let z=book.ucd.paket[part];title=num(part+1)+' / '+z.area;desc=z.lingkup;unit='Simulasi UCD · '+z.dokumen.map(x=>x.kode).join('  ')}
 else if(k===8){title=trained().size+' dari 7 kasus terjawab';desc=state.p17?'P–17 dinonaktifkan setelah 28 jam. Batas 24 jam terlewati 4 jam. Pengembalian kartu fisik saja tidak membuktikan pencabutan akun.':'Kunjungi kartu P–17 untuk membandingkan keputusan dengan waktu eksekusi di sistem.';unit='Kesimpulan · Jurnal pribadi'}
 const len=TOUR[k]?.length||3,box=$('#readout')
 box.classList.remove('wait','swap');void box.offsetWidth;box.classList.add('swap')
 const fl=k>=1&&k<=7?flowOf(k):null,nx=fl?.find(x=>!x[2])
 const label={baca:'Baca materi',lihat:part<len-1?'Lihat peragaan →':'Ulangi ↺',uji:'Uji dengan kasus',latihan:'Kerjakan latihan'}
 const next=k<8?`<button${fl&&!nx?' class="go"':''} data-go="${k+1}">Meja ${num(k+1)} ↗</button>`:''
 const read=lessons[k]&&(k===0||k===8)?`<button${state.read?.[k]?'':' class="go"'} data-read>Baca materi</button>`:''
 const main=fl?(nx?`<button class="go" ${nx[3]}>${label[nx[0]]}</button>`:''):k===0&&part===2?'<button data-proof="0">Surat keluar</button><button data-proof="1">Log akun</button><button data-proof="0">Persetujuan</button>':k===8?'<button data-journal>Jurnal</button><button data-exam>Simulasi UAS</button><button data-start>Ke pintu masuk</button>':`<button data-step="1">${part<len-1?'Lihat lagi →':'Ulangi ↺'}</button>`
 box.innerHTML=`<small>${e(unit)} ${k&&k<8?' · '+(part+1)+' / '+len:''}</small><h2>${e(title)}</h2><p>${e(desc)}</p>${fl?`<ol class="flow">${fl.map(([n,l,d,a],j)=>`<li class="${d?'ok':x_is(nx,n)?'now':''}"><button ${a}><b>${j+1}</b>${l}</button></li>`).join('')}</ol>`:''}<div>${part?'<button data-step="-1">←</button>':''}${read}${main}${next}</div>`
}
const x_is=(a,n)=>a&&a[0]===n
function step(n){const len=TOUR[k]?.length||3;part=(part+n+len)%len;showPart()}
function getHit(x,y,targets){
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
 return ray.intersectObjects(targets,true)[0]
}
function use(x,y){
 if(!room||fly&&page!=='free')return
 cancelFly()
 if(page==='inspect'){
  let a=objects[k]
  if(a){
   const hit=getHit(x,y,[a.r.root])
   if(hit&&k===2&&hit.object.userData.type==='cell'){
    const u=hit.object.userData;animate(2,[],{a:u.row,b:u.col});cellText(u.row,u.col);return
   }
   if(hit&&k===3&&hit.object.userData.folio!=null){openLab(3);lab.open(book.annex[hit.object.userData.folio].code);return}
   if(hit&&k===4){
    for(let o=hit.object;o;o=o.parent){const m=o.name.match(/^B42_Sheet(\d)$/);if(m){part=+m[1];showPart();return}}
   }
   if(hit&&k===7){
    let o=hit.object
    while(o){let m=o.name.match(/Z0([1-8])/);if(m){part=+m[1]-1;showPart();return}o=o.parent}
   }
  }
  if(k<8)step(1);else journal();return
 }
 let hit=getHit(x,y,room.targets)
 if(hit)return focus(hit.object.userData.index)
 if(page==='free'){
  let h=getHit(x,y,[room.floor])
  if(h){moving=h.point.clone();sfx.play('tap')}
 }
}
function hud(){
 let occupied=[]
 for(let [i,el] of pins.entries()){
  const show=page==='map'?elevation>.84+.011*i:page==='free'&&!fly
  let pos=point(i,0,page==='map'?1.4:room.terminals[i].pinY,0)
  let d=pos.distanceTo(cam.position),v=pos.clone().project(cam),x=(v.x*.5+.5)*innerWidth,y=(.5-.5*v.y)*innerHeight
  let visible=show&&v.z<1&&v.z>0&&x>21&&x<innerWidth-21&&y>65&&y<innerHeight-70
  if(page==='free'&&visible){
   const line=pos.clone().sub(cam.position),cen=V(0,3.1,0).sub(cam.position)
   const u=clamp(cen.dot(line)/line.lengthSq(),0,1)
   if(i&&cen.sub(line.multiplyScalar(u)).length()<1.7)visible=false
   if(occupied.some(p=>Math.hypot(p[0]-x,p[1]-y)<53))visible=false
  }
  el.classList.toggle('off',!visible)
  if(visible){
   el.style.left=x+'px';el.style.top=y+'px';occupied.push([x,y])
   el.classList.toggle('prime',page==='free'&&(i===0&&d<8.3||d<3.7))
  }
 }
}


function panel(title,txt){
 keys={};moving=null;stick=[0,0];drag=null
 sheet.innerHTML=`<small>ATRIUM 17 &nbsp; / &nbsp; SMKI A</small><h2>${e(title)}</h2>${txt}<div class="notice" role="status"></div>`
 sheet.scrollTop=0;if(!pad.open)pad.showModal()
}
function advice(){
 panel('Kendali ruangan',`<p>Mulailah dari kartu P–17, lalu kunjungi tujuh meja menurut nomor di bagian atas layar. Di tiap meja ada empat langkah: <b>1 Baca</b> materi singkat dari berkas dosen, <b>2 Lihat</b> peragaan 3D, <b>3 Uji</b> dengan tes kasus, <b>4 Latihan</b>. Tombol terang selalu menunjukkan langkah berikutnya. Tombol R membuka dan menutup materi. Setiap bagian materi diakhiri tombol <b>Latihan bagian ini</b>, dan Simulasi UAS dapat dibuka dari Jurnal.</p><p><b>Jalan</b> &nbsp; W A S D, klik lantai, atau pakai stik sentuh. Shift untuk berjalan cepat. Tekan dan tahan spasi untuk terbang, C untuk turun.</p><p><b>Lihat</b> &nbsp; Seret layar atau gunakan panah. Di meja, seret untuk mengitari objek. Pilih <b>Perkecil</b> atau <b>Perbesar</b> untuk mengatur jarak. Pilih <b>Ke Atrium</b> untuk meninggalkan meja. Dari Atrium, pilih <b>Keluar ke Galeri</b> untuk berganti ruang.</p><p><b>Periksa</b> &nbsp; Klik nomor meja atau benda. E untuk melihat objek di tengah pandangan. Tekan 0–8 untuk langsung menuju lokasi.</p><p><b>H</b> &nbsp; Sembunyikan atau munculkan antarmuka<br><b>M</b> &nbsp; Denah dari atas<br><b>J</b> &nbsp; Jurnal dan sumber<br><b>Esc</b> &nbsp; Tutup materi atau denah. Saat melihat meja, tekan Esc untuk kembali ke Atrium.</p><p>Di dalam laporan, pilih Latihan untuk soal lengkap. Jurnal menyimpan jawaban di perangkat ini. Atur suara lewat ikon gelombang.</p><button data-go="0">Periksa P–17</button> <button data-start>Pintu masuk</button></p><p>Mode grafis: <button data-grafis="imersif" aria-pressed="${grafisMode==='imersif'}">Super imersif</button> <button data-grafis="lancar" aria-pressed="${grafisMode==='lancar'}">Lancar</button><br>Super imersif memakai bayangan lembut, cahaya berpendar, pantulan lantai, dan gambar yang lebih tajam. Lancar mematikan efek tersebut agar gerak tetap ringan di perangkat yang lebih lemah. Pilihan ini juga berlaku di koridor galeri dan buku Etika.</p>`)
}
function journal(){
 const ex=state.exam,banks=[1,2,3,4,5,6,7].map(i=>[i,drill.deskSummary(i)]).filter(x=>x[1].n)
 panel('Jurnal pemeriksaan',`<h3>Simulasi UAS</h3><p>${drill.running?'Simulasi sedang berjalan.':`50 soal acak dari meja 1 sampai 7 dengan waktu 120 menit. Jawaban dan pembahasan baru tampil setelah dinilai.${ex?` Nilai terakhir ${Math.round(ex.score/ex.n*100)} (${ex.score} dari ${ex.n} benar).`:''}`}</p>${drill.running?'<button class="linked" data-resume>Lanjutkan simulasi ↗</button>':'<button class="linked" data-exam>Mulai Simulasi UAS ↗</button>'}
 <details><summary>Bank soal per meja · ${drill.total} soal</summary>${banks.map(([i,s])=>`<button class="linked" data-drill="${i}.-1" data-n="10">${num(i)} &nbsp; ${topics[i]}<small>${s.ok} / ${s.n} benar &nbsp; ↗</small></button>`).join('')}</details>
 <p>${trained().size} dari 7 tes kasus benar. ${state.p17?'P–17 sudah diperiksa.':'P–17 belum diperiksa.'}</p><button data-go="0">Kartu P–17</button> <button data-go="8">Kesimpulan</button>
 ${C.map(c=>`<button class="linked" data-go="${c.id}">${num(c.id)} &nbsp; ${topics[c.id]} ${state.quiz?.[c.id]?'✓':''}<small>${done(c.id)} / ${c.steps.length} &nbsp; ↗</small></button>`).join('')}
 <h3>Pencarian</h3><input type="search" id="find" placeholder="Cari glosarium atau kode Annex A"><div id="results"></div>
 <details><summary>21 sumber kuliah</summary>${book.sources.map(x=>`<p>${SOURCES[x.id]?.url?`<a href="${SOURCES[x.id].url}" target="_blank" rel="noopener">${e(x.file)} ↗</a>`:e(x.file)}</p>`).join('')}</details>
 <details><summary>Latihan yang tersimpan</summary>${C.map(c=>`<button class="linked" data-open="${c.id}">${topics[c.id]}</button>`).join('')}</details><button data-export>Ekspor jurnal JSON</button> <button data-help>Petunjuk</button>`)
 $('#find').oninput=ev=>{const q=ev.target.value.toLowerCase().trim()
 $('#results').innerHTML=q?(GLOSSARY.filter(x=>Object.values(x).join(' ').toLowerCase().includes(q)).map(x=>`<p><b>${e(x.id)}</b> · ${e(x.def)}</p>`).join('')+search(book.annex,q).map(x=>`<button class="linked" data-control="${x.code}">A.${x.code} · ${e(x.title_id)} ↗</button>`).join('')||'Tidak ditemukan.'):''
 }
}
function openLab(i){
 if(!i||i>7){journal();return}
 let c=C[i-1]
 let tasks=Object.entries(book.tasks).filter(([id])=>i===2?id==='tanyaklausul':i===3&&id!=='tanyaklausul').map(([id,list])=>`<details><summary>${book.sources.find(x=>x.id===id).file} · ${list.length} soal</summary>${list.map((q,j)=>`<label class="field">${j+1}. ${e(q)}<textarea data-note="${id+j}">${e(state.notes?.[id+j])}</textarea></label>`).join('')}</details>`).join('')
 panel(topics[i],`<small id="progress">${done(i)} / ${c.steps.length} kegiatan</small><p>${e(c.question)}</p><div id="lab"></div>${tasks}<details><summary>Sumber materi</summary>${c.refs.map(x=>`<p>${e(SOURCES[x.src]?.file||x.src)} · ${e(x.at)}<br>${e(x.note)}</p>`).join('')}</details><button data-test="${i}">Tes kasus</button> <button data-again="${i}">Ulangi latihan</button> <button data-journal>Jurnal</button>`)
 lab=LABS[i]($('#lab'),{data:book,get:()=>state.attempts[i]||{},set:p=>save(P.setAttempt(state,i,p)),done:id=>{save(P.markStep(state,i,id));if($('#progress'))$('#progress').textContent=done(i)+' / '+c.steps.length+' kegiatan'},isDone:id=>P.isDone(state,i,id),announce:s=>{$('#sheet .notice').textContent=s},motion:u=>labMotion(i,u)})
 if(i===7&&k===7&&state.attempts[7]?.zone!==part+1)lab.onPick({name:'M07_Zone_'+(part+1)})
}
function drillOffer(i){
 const s=drill.deskSummary(i)
 return s.n?`<h3>Bank soal meja ${num(i)}</h3><p>${s.n} soal dari materi meja ini, ${s.ok} terakhir dijawab benar.</p><button data-drill="${i}.-1" data-n="10">10 soal acak</button> <button data-drill="${i}.-1">Semua ${s.n} soal</button>`:''
}
function quiz(i){
 let a=C[i-1].apply
 panel('Tes kasus '+num(i),`<p>${e(a.q)}</p>${a.options.map((t,j)=>`<button class="linked" data-response="${j}" data-id="${i}">${e(t)}</button>`).join('')}<p id="verdict" role="status"></p><div id="after"></div>${drillOffer(i)}`)
}
function handle(ev){
 let b=ev.target.closest('button');if(!b)return
 let d=b.dataset
 if('resume'in d){drill.resume();return}
 if(drill.click(d))return
 if('gallery'in d){exitRoom.close();parent.galeriBack?.();return}
 if(d.jump){
  const box=$('#reader'),section=box.querySelectorAll('section')[+d.jump]
  b.closest('details').open=false
  box.focus({preventScroll:true})
  box.scrollTo({top:section.offsetTop-box.querySelector('header').offsetHeight-14,behavior:reduce?'instant':'smooth'})
  return
 }
 if(d.go){focus(+d.go);return}
 if('back'in d||'home'in d)leave()
 if(d.step)step(+d.step)
 if('quiz'in d){if(room)closeReader(true);quiz(k)}
 if('read'in d){if(reading)$('#reader').focus({preventScroll:true});else openReader(k,true)}
 if('unread'in d)closeReader()
 if(d.test)quiz(+d.test)
 if('lab'in d)openLab(k)
 if(d.open)openLab(+d.open)
 if('journal'in d)journal()
 if('help'in d)advice()
 if(d.control){openLab(3);lab.open(d.control)}
 if(d.again&&confirm('Kosongkan isian latihan utama bab ini? Progres tetap tersimpan.')){save(P.resetAttempt(state,+d.again));openLab(+d.again)}
 if(d.grafis&&room&&d.grafis!==grafisMode){try{localStorage.setItem(GRAFIS,d.grafis)}catch{}applyMode(d.grafis);if(!b.closest('.grafis'))advice();say(d.grafis==='lancar'?'Mode Lancar aktif.':'Mode Super imersif aktif.')}
 if('start'in d&&room){pad.close();altitude=1.73;last=null;k=-1;world.focus();mode('free');moveTo(desired())}
 if(d.proof){
  if(d.proof==='1'){save({...state,p17:true});$('#readout h2').textContent='Terlambat 4 jam.';$('#readout p').textContent='Log mencatat 4 Mei pukul 12.00. Selang 28 jam sejak keluar, melewati batas 24 jam.';sfx.play('stamp')}
  else $('#readout p').textContent='Dokumen itu belum mencatat perubahan di sistem. Cari waktu penonaktifan akun.'
 }
 if(d.response){
  let i=+d.id,j=+d.response,a=C[i-1].apply,ok=j===a.answer
  $('#verdict').textContent=ok?'Tepat. '+a.why:a.miss[j]
  $('#after').innerHTML=ok?`<button data-go="${i+1}">Lanjut ke ${topics[i+1]} ↗</button> <button data-open="${i}">Latihan lengkap</button>`:''
  if(ok){save({...state,quiz:{...state.quiz,[i]:true}})}
  sfx.play(ok?'right':'wrong')
 }
 if('export'in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='Jurnal-Atrium-17.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
}
document.addEventListener('click',handle)
sheet.oninput=ev=>{const id=ev.target.dataset.note;if(id)save({...state,notes:{...state.notes,[id]:ev.target.value}})}
pad.onclick=ev=>{if(ev.target===pad)pad.close()}
$('#reader').onscroll=()=>{cancelAnimationFrame(spyFrame);spyFrame=requestAnimationFrame(spy)}
$('#gallery').onclick=event=>{
 keys={};moving=null;stick=[0,0];drag=null
 // WebKit doesn't focus a tapped button, so give the dialog a return target.
 event.currentTarget.focus({preventScroll:true})
 exitRoom.showModal()
}
$('#map').onclick=map;$('#help').onclick=advice;$('#journal').onclick=journal;$('#shut').onclick=()=>pad.close()
// Practice counts on the section buttons change while the dialog is open; refresh them in place so the reading position stays.
pad.addEventListener('close',()=>{for(const x of document.querySelectorAll('#reader .drill-open')){const [d,j]=x.dataset.drill.split('.').map(Number);x.outerHTML=drill.sectionButton(d,j)}})
$('#fs').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{say('Layar penuh tidak didukung di sini.')}}
function controls(){
 // The first touch may already be steering the stick, so each control owns its pointer.
 world.onpointerdown=ev=>{if(drag)return;cancelFly();world.focus();world.setPointerCapture(ev.pointerId);drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,ox:ev.clientX,oy:ev.clientY,t:0,vx:0,vy:0};moving=null;drift.x=drift.y=drift.pan=drift.tilt=0}
 const nearStart=ev=>Math.hypot(ev.clientX-drag.ox,ev.clientY-drag.oy)<7
 world.onpointermove=ev=>{
  if(drag?.id!==ev.pointerId||page==='map'||fly&&page==='free')return
  if(!nearStart(ev))drag.moved=true
  const x=ev.clientX-drag.x,y=ev.clientY-drag.y,now=performance.now(),span=Math.max(8,now-(drag.t||now-16))
  drag.x=ev.clientX;drag.y=ev.clientY;drag.t=now;drag.vx=lerp(drag.vx,x/span*1000,.5);drag.vy=lerp(drag.vy,y/span*1000,.5)
  if(page==='inspect'){pan=clamp(pan-x*.005,-1.27,1.27);tilt=clamp(tilt+y*.004,-.5,1)}
  else{aim.y-=x*.004;aim.x=clamp(aim.x-y*.004,-1.35,1.39)}
 }
 world.onpointerup=ev=>{
  if(drag?.id!==ev.pointerId)return
  if(!drag.moved&&nearStart(ev))use(ev.clientX,ev.clientY)
  else if(!reduce&&performance.now()-drag.t<90){
   // Releasing mid-swipe lets the view coast and settle, like a flick.
   const f=v=>clamp(v,-5,5)
   if(page==='inspect'){drift.pan=f(-drag.vx*.005);drift.tilt=f(drag.vy*.004)}
   else if(page==='free'){drift.y=f(-drag.vx*.004);drift.x=f(-drag.vy*.004)}
  }
  drag=null
 }
 world.onpointercancel=world.onlostpointercapture=ev=>{if(drag?.id===ev.pointerId)drag=null}
 world.addEventListener('wheel',ev=>{
  if(ev.ctrlKey)return
  ev.preventDefault()
  const delta=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?innerHeight:1)
  if(page==='inspect')setZoom(zoom-delta*.001)
  else if(page==='free'&&!fly){let dir=cam.getWorldDirection(V());dir.y=0;moving=cam.position.clone().addScaledVector(dir.normalize(),clamp(-delta*.009,-2.3,2.3))}
 },{passive:false})
 window.addEventListener('keydown',ev=>{
  if(!room||pad.open||exitRoom.open||ev.ctrlKey||ev.metaKey||ev.altKey)return
  const c=ev.code
  if(page==='inspect'&&zoomKey(ev))return
  // Inside the lesson, arrow keys and space scroll the text instead of moving the camera.
  if(reading&&ev.target.closest?.('#reader')&&!['Escape','KeyR','KeyM','KeyJ'].includes(c))return
  if(c==='Space'&&ev.target.closest?.('button,summary'))return
  if(c.startsWith('Arrow')||c==='Space')ev.preventDefault()
  if(/^(Key[WASDC]|Arrow|Space)/.test(c))cancelFly()
  keys[c]=true
  if(ev.repeat)return
  if(c==='KeyH'||(clean&&c==='Escape')){clean=!clean;body.classList.toggle('clean',clean);return}
  if(c==='KeyM')map()
  if(c==='KeyJ')journal()
  if(c==='KeyR'&&page==='inspect'){reading?closeReader():openReader(k,true);return}
  if(c==='Escape'&&reading){closeReader();return}
  if(c==='Escape'&&page!=='free')leave()
  if(c==='KeyE')use(innerWidth*.5,innerHeight*.5)
  if(c.startsWith('Digit')&&+c.slice(-1)<9)focus(+c.slice(-1))
  if(page==='inspect'&&!reading&&k<8&&['ArrowLeft','ArrowRight'].includes(c))step(c==='ArrowLeft'?-1:1)
 })
 window.addEventListener('keyup',ev=>delete keys[ev.code])
 let j=$('#stick'),stickId=null
 function resetStick(){stickId=null;stick=[0,0];j.firstChild.style.transform='none'}
 window.addEventListener('blur',()=>{keys={};resetStick();drag=null;moving=null})
 function joy(ev){const b=j.getBoundingClientRect(),x=ev.clientX-b.x-b.width/2,y=ev.clientY-b.y-b.height/2,l=Math.max(31,Math.hypot(x,y));stick=[x/l,y/l];j.firstChild.style.transform=`translate(${stick[0]*31}px,${stick[1]*31}px)`}
 j.onpointerdown=ev=>{if(stickId!==null)return;j.setPointerCapture(ev.pointerId);stickId=ev.pointerId;joy(ev)}
 j.onpointermove=ev=>{if(ev.pointerId===stickId)joy(ev)}
 j.onpointerup=j.onpointercancel=j.onlostpointercapture=ev=>{if(ev.pointerId===stickId)resetStick()}
}
// Two graphics modes shared by the gallery's corridor, this hall and the Etika book. One key in localStorage, so a
// change made in any of them reaches the others through the storage event. Without a choice, phones start in Lancar.
const GRAFIS='galeri-grafis'
let grafisMode='imersif'
function chosenMode(){let m;try{m=localStorage.getItem(GRAFIS)}catch{}return m==='lancar'||m==='imersif'?m:matchMedia('(pointer:coarse)').matches||innerWidth<820?'lancar':'imersif'}
function applyMode(m){
 grafisMode=m
 // Super imersif sharpens up to about 3.6 million drawn pixels (1.6 times on a 1512 by 945 screen), measured at about
 // 80 frames a second here; Lancar draws one pixel per CSS pixel without the effect chain, about 120.
 room.mirror(m==='imersif')
 for(const b of document.querySelectorAll('.grafis button'))b.setAttribute('aria-pressed',b.dataset.grafis===m)
 useTier(m==='lancar'?'low':'high');resize()
 // Each mode draws through different programs (tone mapping moves into the effect chain), so they are built now and
 // not on the next door's first frame.
 if(objects.some(Boolean))warmAll()
}
function useTier(t){
 if(fx){fx.dispose();fx=null}
 tier=t
 renderer.toneMapping=t==='low'?T.ACESFilmicToneMapping:T.NoToneMapping
 if(t!=='low'){try{fx=createPost(renderer,scene,cam,t);fx.setSize(innerWidth,innerHeight)}catch(err){console.error(err);fx=null;tier='low';renderer.toneMapping=T.ACESFilmicToneMapping}}
 gov={n:0,sum:0,bad:0,warm:60}
}
const draw=()=>{if(fx)fx.render(dt);else renderer.render(scene,cam)}
function govern(){
 if(!fx||document.hidden||!dt)return
 if(gov.warm>0){gov.warm--;return}
 gov.sum+=dt;gov.n++
 if(gov.n<90)return
 gov.bad=gov.sum/gov.n>1/45?gov.bad+1:0;gov.sum=gov.n=0
 // The chosen mode is never lowered behind the visitor's back; a slow device gets one hint instead.
 if(gov.bad>=2&&!gov.told){gov.told=true;say('Gerak tersendat di perangkat ini. Pilih mode Lancar di panel Kendali ruangan agar lebih ringan.')}
}
function resize(){
 if(!room||!innerHeight||!innerWidth)return
 const budget=mobile?(grafisMode==='lancar'?520000:880000):grafisMode==='lancar'?2.1e6:3.6e6
 const density=Math.min(devicePixelRatio,grafisMode==='lancar'?1:mobile?1.35:1.75,Math.sqrt(budget/(innerWidth*innerHeight)))
 if(renderer.getPixelRatio()!==density)renderer.setPixelRatio(density)
 cam.aspect=innerWidth/innerHeight;if(fx)fx.setSize(innerWidth,innerHeight);else renderer.setSize(innerWidth,innerHeight,false)
 const dest=desired()
 if(fly){
  fly.next=dest.fov
  if(page==='inspect'&&!fly.restore){
   fly.end.copy(dest.pos)
   fly.goal.setFromRotationMatrix(new T.Matrix4().lookAt(dest.pos,dest.look,cam.up))
   fly.r2=Math.hypot(dest.pos.x,dest.pos.z)
  }
 }else cam.fov=dest.fov
 cam.updateProjectionMatrix()
 if(reading)spy()
 if(page==='map'&&!fly)guideLight(1,k)
}
let gateDesk=0,elapsed=0,formed=false,stage=0
const handoff=.265
const chrome=()=>['hud','nav','path','pins','compass','readout'].map(id=>document.getElementById(id))
window.portalGo=i=>{
 document.documentElement.classList.remove("forming")
 readShift.x=readShift.y=0;readShift.s=1;delete readShift.__damp
 guideLight(0,-1);body.classList.remove('flying');last=null;if(pad.open)pad.close();closeReader(true);fly=null;shotSpec=null
 for(const el of chrome())el.style.opacity=0
 objects[gateDesk]?.assemble?.(1)
 k=-1;mode('free');gateDesk=i;window.portalHold=true;clean=false;body.classList.remove('clean')
 elapsed=0;formed=false;stage=0
 if(i){
  const start=stageOf(i,0)
  animate(i,start.ids,start.params)
 }
 const d=desired();cam.clearViewOffset();viewed=false;cam.position.copy(d.pos);cam.lookAt(d.look);cam.fov=d.fov;cam.updateProjectionMatrix()
 altitude=1.73;moving=null;walk.x=walk.z=0;syncLook();if(!reduce)assemble(0,0,true)
}
// Start on the working side of each device, above flat documents and level with the vertical files.
const approaches=[null,[.92,2.23],[-1.05,3.89],[.88,2.61],
 [-.82,4.15],[1.03,2.74],[-.93,2.48],[.76,4.53]]
const neutral={pan:0,tilt:0,zoom:0,a:0,w:0}
function landing(p){
 if(!gateDesk)return atriumView(p)
 const u=T.MathUtils.smootherstep(p,.12,1),rise=Math.sin(PI*u)
 const [side,height]=approaches[gateDesk]
 const dock=deskView(gateDesk,neutral,neutral,neutral)
 const portrait=innerWidth/innerHeight<.8
 const low=[2,4,7].includes(gateDesk)
 const a=side*(portrait?.68:1)*(1-.55*u)
 const radius=portrait?Math.max(2.35,1.24*innerHeight/innerWidth):low?1.38:1.88
 const level=low?1.25:1.47
 const pos=point(gateDesk,Math.sin(a)*radius,level+(height-level)*.65+.18*rise,Math.cos(a)*radius).lerp(dock.pos,u)
 const look=point(gateDesk,0,level+.085*rise,0).lerp(dock.look,u)
 return {pos,look,fov:lerp(portrait?70:48,dock.fov,u)}
}
function assemble(p,step,copy){
 dt=step;if(!reduce)clock+=step
 room.animate(clock,trained(),false)
 room.form(p,gateDesk)
 const d=landing(p)
 cam.position.copy(d.pos);cam.lookAt(d.look);cam.rotateZ(.036*Math.sin(2*PI*p)*Math.sin(PI*p))
 cam.fov=d.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 tickObjects();tickLod()
 objects[gateDesk]?.assemble(gateDesk?p:T.MathUtils.smootherstep(p,.54,.96))
 draw()
 if(copy)parent.portalShot(window,world)
}
window.portalSeek=(t,span,tail)=>{
 const step=clamp(Math.abs(t-elapsed),0,.095);elapsed=t
 if(!formed&&t>0){formed=true;sfx.play('flight',span*1.55);sfx.play('form',span+tail)}
 assemble(handoff*clamp(t/span,0,1),step,true)
}
window.portalLatch=()=>{sfx.mute(false);sfx.play('mech',gateDesk)}
window.portalMute=on=>sfx.mute(on)
window.portalGrow=(p,step,copy=false)=>{
 document.documentElement.classList.add('forming')
 if(stage===0&&p>.21){stage=1;sfx.play('mech',gateDesk)}
 if(stage===1&&p>.56){stage=2;sfx.play('stamp')}
 assemble(lerp(handoff,1,p),step,copy)
 if(!reduce&&!copy)warp(renderer,crossingTime+p*duration(!gateDesk)*crossingTime/runUp,grafisMode==='lancar')
}
window.portalCapture=force=>{
 if(fly&&!force)return false
 window.portalHold=true;fly=null;cam.clearViewOffset();viewed=false;assemble(1,0,false);return true
}
window.portalEnter=(skip=false)=>{
 document.documentElement.classList.remove("forming")
 if(reduce||skip)assemble(1,0,false)
 if(!fly){cam.rotation.setFromQuaternion(cam.quaternion,'YXZ');syncLook()}
 for(const el of chrome()){el.style.opacity='';if(!reduce)el.animate([{opacity:0},{opacity:1}],{duration:480,delay:130,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})}
 window.portalHold=false;prev=performance.now()
 if(gateDesk){
  focus(gateDesk);autoRead=true
  // The approach already ends on the desk. Reuse its normal arrival without a second stop.
  fly.sec=.001;cam.fov=fly.next;cam.updateProjectionMatrix()
 }else world.focus()
}
// Retrace the approach before returning the live camera to the gate.
window.portalLeave=()=>{
 guideLight(0,-1);body.classList.remove('flying');last=null
 if(pad.open)pad.close()
 for(const el of chrome())el.style.opacity=0
 mode('free');shotSpec=null;k=-1;altitude=1.73
 const d=landing(1),distance=cam.position.distanceTo(d.pos)
 if(!fly&&!viewed&&distance<.2&&cam.getWorldDirection(V()).dot(d.look.clone().sub(d.pos).normalize())>.999)return 0
 moveTo(d,true,clamp(.58+distance*.1,.75,1.5));return fly.sec
}
function loop(t){
 if(!room)return
 requestAnimationFrame(loop)
 if(document.hidden||window.portalHold){prev=t;return}
 dt=clamp((t-prev)*.001,0,.095);prev=t
 if(exitRoom.open)return
 if(!pad.open&&!reduce)clock+=dt
 if(pad.open&&!fly&&!active.size&&objects.filter(Boolean).length===9)return
 cameraTick();tickObjects();tickLod();room.animate(clock,trained(),false,page==='map',reduce?0:dt)
 hud();fx?.focus(page==='inspect'&&(!fly?.air||fly.t>.9),focusDist,dt);draw();govern()
}
async function init(){
 const context=world.getContext('webgl2',{antialias:true,powerPreference:'high-performance',alpha:true})
 if(!context)return textMode()
 renderer=new T.WebGLRenderer({canvas:world,context,alpha:true})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06
 // The clock crystal and the magnifier are thin clear glass, so their refraction buffer at half size looks the same.
 renderer.transmissionResolutionScale=.5
 scene=new T.Scene();cam=new T.PerspectiveCamera(64,1,.035,80);cam.rotation.order='YXZ'
 cam.layers.enable(1);ray.layers.enable(1)
 room=hall(scene,renderer)
 room.ready=warpField().then(drawWarp=>{warp=drawWarp})
 // The mirror camera is cloned from the main camera, layers included, so it is told to skip layer 1 (desk models).
 const mirror=room.floor.getReflectionCamera
 if(mirror)room.floor.getReflectionCamera=function(c){const m=mirror.call(this,c);m.layers.disable(1);return m}
 const origin=desired();resize()
 applyMode(chosenMode())
 addEventListener('storage',e=>{if(room&&e.key===GRAFIS&&grafisMode!==chosenMode())applyMode(chosenMode())})
 cam.position.copy(origin.pos);cam.lookAt(origin.look);syncLook()
 window.addEventListener('resize',resize);controls()
 for(let i=0;i<9;i++){
  const p=document.createElement('button');p.className='pin off';p.dataset.go=i;p.setAttribute('aria-label','Periksa '+topics[i])
  p.innerHTML=`<b>${i?num(i):'◇'}</b><span>${topics[i]}</span>`
  $('#pins').append(p);pins.push(p)
 }
 stats();goal()
 // Read-only probe for motion tests; does nothing unless the page is opened with ?qa.
 if(/[?&]qa\b/.test(location.search))window.__atrium={cam,get fly(){return fly},get page(){return page},get k(){return k},get part(){return part},get values(){return objects.map(o=>o&&{...o.values})},get walk(){return {...walk}},get objects(){return objects},get renderer(){return renderer},get shot(){return {...shot,spec:!!shotSpec,beatKey,beatWant,hasBeats:!!beats[k]}},get scene(){return scene},get tier(){return tier},get fx(){return fx},setTier:useTier}
 draw()
 window.portalHold=!!parent.portalLoaded
 requestAnimationFrame(loop)
 $('#loading').style.opacity=0;setTimeout(()=>$('#loading').hidden=true,550)
 await loadModels()
}
function textMode(){
 if(body.classList.contains('text-only'))return
 room=null;fly=null;clean=false
 document.documentElement.classList.remove('forming')
 body.className='text-only'
 $('#loading').hidden=true
 $('#hud').style.opacity=$('#path').style.opacity=''
 const scroll=reading?$('#reader').scrollTop:0
 focus(k<0?0:k)
 $('#reader').scrollTop=scroll
 window.portalGo=focus;window.portalSeek=window.portalEnter=window.portalCapture=null
 parent.portalLoaded?.(window)
}
world.addEventListener('webglcontextlost',textMode)
init().catch(err=>{console.warn(err);textMode()})
