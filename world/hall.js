import {modelBytes} from '../js/model-bytes.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

export const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const topics=['Kartu P–17','Rekam akademik','Penilaian risiko','Annex A dan SoA','Rencana audit','Verifikasi bukti','Laporan temuan','Kampus UCD','Kesimpulan']
export const num=i=>String(i).padStart(2,'0')
let seed=17
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const white=0xfff5df,signal=0xff511e,metal=0x72797a,ink=0x181e22
const surface=(c,r=.42,m=.24,extra={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,...extra})
const bright=(c,power=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(power),toneMapped:false})
function canvas(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
const obj=(p,o,x,y,z)=>{p.add(o);o.position.set(x,y,z);return o}
export const group=(p,x=0,y=0,z=0)=>obj(p,new T.Group(),x,y,z)
const mesh=(p,g,m,x=0,y=0,z=0)=>obj(p,new T.Mesh(g,m),x,y,z)
const blk=new T.BoxGeometry()
function box(p,m,x,y,z,w,h,d){
 const a=mesh(p,blk,m,x,y,z);a.scale.set(w,h,d);return a
}
function fillet(p,m,x,y,z,w,h,d,r=.035){return mesh(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)}
const cyl=(p,m,x,y,z,r,h,n=96)=>mesh(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z)
function band(p,m,y,r,t,arc=PI*2,s=0){
 const o=mesh(p,new T.RingGeometry(r-t,r,160,1,s,arc),m,0,y,0);o.rotation.x=-PI/2;return o
}
function arc(p,m,r,d,start=0,len=PI*2,n=128){let o=mesh(p,new T.TorusGeometry(r,d,10,n,len),m);o.rotation.z=start;return o}
function label(p,text,w,x,y,z,col='#eee9df',height=128,weight=600){
 let c=document.createElement('canvas').getContext('2d');c.font=weight+' '+height+'px Arial'
 let width=Math.ceil(c.measureText(text).width+height*.16)
 const t=canvas(width,Math.floor(height*1.28),(ctx,W,H)=>{ctx.font=c.font;ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=col;ctx.fillText(text,W*.5,H*.54)})
 let mat=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide})
 return mesh(p,new T.PlaneGeometry(w,w*height*1.28/width),mat,x,y,z)
}
function stone(){
 let t=canvas(512,512,(ctx,w,h)=>{
  ctx.fillStyle='#bbb9b4';ctx.fillRect(0,0,w,h)
  for(let i=0;i<1300;i++){
   ctx.fillStyle=rand()<.6?'#ffffff07':'#161d2107';ctx.fillRect(rand()*w,rand()*h,rand()*8,rand()*100)
  }
  let f=ctx.getImageData(0,0,w,h)
  for(let i=0;i<f.data.length;i+=4){let a=rand()*30-15-(rand()<.013?55:0);for(let j=0;j<3;j++)f.data[i+j]+=a}ctx.putImageData(f,0,0)
  ctx.strokeStyle='#3b434355';ctx.strokeRect(.5,.5,511,511)
  for(let x of [49,462])for(let y of [51,255,461]){
   ctx.fillStyle='#52555699';ctx.beginPath();ctx.arc(x,y,3,0,2*PI);ctx.fill()
   ctx.strokeStyle='#ffffff70';ctx.beginPath();ctx.arc(x,y+1,3,0,PI);ctx.stroke()
  }
 })
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,3);return t
}
function soft(){
 return canvas(256,256,ctx=>{let g=ctx.createRadialGradient(128,128,0,128,128,128)
 for(const [x,c] of [[0,'#ffffffff'],[.15,'#ffffffa0'],[.41,'#ffffff3a'],[.76,'#ffffff09'],[1,'#ffffff00']])g.addColorStop(x,c)
 ctx.fillStyle=g;ctx.fillRect(0,0,256,256)})
}
const bake=(parent,except=[])=>{
 const batches=new Map()
 parent.updateWorldMatrix(true,true)
 const inv=parent.matrixWorld.clone().invert()
 const remove=[]
 parent.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.isInstancedMesh||except.includes(o)||Array.isArray(o.material))return
  const k=o.material, list=batches.get(k)||[]
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  // A unit box stretches one texture over every face; UVs in metres let the concrete repeat at its true size.
  if(o.geometry===blk&&o.material.map){
   const s=o.scale,f=[s.z,s.y,s.z,s.y,s.x,s.z,s.x,s.z,s.x,s.y,s.x,s.y],uv=g.attributes.uv
   for(let i=0;i<uv.count;i++){const q=(i/6|0)*2;uv.setXY(i,uv.getX(i)*f[q],uv.getY(i)*f[q+1])}
  }
  g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  list.push(g);batches.set(k,list);remove.push(o)
 })
 for(let o of remove)o.removeFromParent()
 for(let [material,geos] of batches){
  const g=mergeGeometries(geos)
  if(g)mesh(parent,g,material)
  geos.forEach(g=>g.dispose())
 }
}
export function hall(scene,renderer){
 const stoneMap=stone(),tile=stoneMap.clone(),sky=bright(0xfff2d9,1.4),tungsten=bright(0xff722d,1.38),line=bright(0xffc98b,1.14)
 tile.repeat.set(1/2.52,1/3.873)
 const wall=surface(0x9ca3a2,.87,.02,{map:tile,bumpMap:tile,bumpScale:.024})
 const darkwall=surface(0x565f62,.82,.07,{map:tile}),ash=surface(0x565856,.55,.42),black=surface(ink,.35,.6),obsidian=surface(0x101517,.32,.23),steel=surface(metal,.29,.86),chrome=surface(0xbcc5c7,.18,.93),lacquer=surface(0xfa4518,.255,.44),amber=surface(0xca3511,.39,.51),cream=surface(0xd8d2bc,.54,.09)
 const pm=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
 scene.environment=pm.fromScene(env,.045).texture;scene.environmentIntensity=.47;pm.dispose();env.dispose()
 scene.fog=new T.FogExp2(0xb4bcb7,.027);scene.background=new T.Color(0xf2e7d5)
 scene.add(new T.HemisphereLight(0xe9f4ff,0xcc956d,.82))
 let sun=obj(scene,new T.DirectionalLight(0xffe4b5,2.65),7,10,-4),rim=obj(scene,new T.DirectionalLight(0xb1dcff,1.3),-8,5,3)
 const lamp=obj(scene,new T.PointLight(0xff4f10,36,10,1.65),0,3.1,0)
 const aura=soft()
 function glow(p,col,x,y,z,w,h,opacity=.42){
  const sp=obj(p,new T.Sprite(new T.SpriteMaterial({map:aura,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity,fog:false})),x,y,z);sp.scale.set(w,h,1);return sp
 }
 function shadow(p,x,y,z,w,d,opacity=.85){
  const m=new T.MeshBasicMaterial({map:aura,color:0x070605,transparent:true,depthWrite:false,opacity})
  const q=mesh(p,new T.PlaneGeometry(w,d),m,x,y,z);q.rotation.x=-PI/2;return q
 }
 // Walls, floor markings, roof and the central plinth are baked as four groups, so form() can raise them in stages.
 const fixed=group(scene),ground=group(scene),roof=group(scene),centre=group(scene)
 let floor
 {
 const shader={...Reflector.ReflectorShader,vertexShader:Reflector.ReflectorShader.vertexShader.replace('void main()', 'varying vec2 xy; void main()').replace('vUv = textureMatrix','xy=position.xy; vUv = textureMatrix'),
 fragmentShader:`uniform sampler2D tDiffuse;
 varying vec4 vUv;
 varying vec2 xy;
 float hash(vec2 p){return fract(sin(dot(p,vec2(15.382,49.653)))*2345.56);}
 void main(){
 vec2 grid=abs(fract(xy/1.6)-.5);
 float joint=smoothstep(.496,.5,max(grid.x,grid.y));
 float noise=hash(floor(xy*130.));
 vec2 uv=vUv.xy/vUv.w+vec2((noise-.5)*.0015,(hash(floor(xy*92.))-.5)*.012);
 vec3 refl=texture2D(tDiffuse,uv).rgb*.28;
 for(int i=1;i<=3;i++){
 vec2 d=vec2(.00097,.0036)*float(i);
 refl+=.12*(texture2D(tDiffuse,uv+d).rgb+texture2D(tDiffuse,uv-d).rgb);}
 float len=length(xy);
 float variation=.93+.11*hash(floor(xy/1.6))+.045*noise;
 vec3 base=vec3(.065,.079,.082)*variation;
 base+=vec3(.09,.026,.005)*exp(-abs(len-2.0));
 vec3 paint=mix(base,refl,.24+.10*smoothstep(3.,16.,len));
 gl_FragColor=vec4(paint*(1.-.42*joint)*(.97+.07*noise),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}
 floor=new Reflector(new T.CircleGeometry(16.1,128),{textureWidth:innerWidth<800?384:768,textureHeight:432,multisample:0,clipBias:.002,shader});scene.add(floor)
 }
 floor.rotation.x=-PI/2;floor.name='Walk'
 for(let j=0;j<5;j++)band(ground,j===2?line:steel,.009+j*.0003,[2.62,3.03,4.7,4.76,11.85][j],[.075,.022,.018,.009,.05][j])
 for(let i=0;i<168;i++){
  let a=group(ground);a.rotation.y=i*2*PI/168
  box(a,i%24===0?tungsten:ash,0,.012,-4.62,.021,.009,i%6===0?.18:.07)
 }
 const shelves=canvas(1024,1024,(c,w,h)=>{
  c.fillStyle='#0d1113';c.fillRect(0,0,w,h)
  for(let j=0;j<12;j++){
   let y=j*85
   for(let x=0;x<1024;){
    let l=13+rand()*17,ht=48+rand()*30
    let col=['#88877a','#5e625c','#292d30','#d4c8ac','#4a4b46','#434642','#adac9b','#283b3c','#a44b26'][Math.floor(rand()*9)]
    c.fillStyle=col;c.fillRect(x,y+80-ht,l-2,ht);c.fillStyle='#0b101386';c.fillRect(x,y+80-ht,4,ht)
    c.fillStyle='#ded6c8aa';c.fillRect(x+3,y+56,l-7,9)
    c.fillStyle='#191e1fa1';c.fillRect(x+4,y+59,l-11,2);x+=l
   }
   const g=c.createLinearGradient(0,y,0,y+85);g.addColorStop(0,'#000e');g.addColorStop(.6,'#080d1300');g.addColorStop(1,'#0005')
   c.fillStyle=g;c.fillRect(0,y,w,84);c.fillStyle='#65665f';c.fillRect(0,y+80,w,3)
  }
 })
 const records=surface(0xc8c8c5,.75,.1,{map:shelves}),slots=[]
 for(let i=0;i<36;i++){
  let a=group(fixed);a.rotation.y=i*PI/18
  const alt=i%3===0
  box(a,alt?wall:darkwall,0,5.8,-14.3,2.52,11.62,.68)
  if(!alt){
   for(let y of [2.12,6.38]){
    slots.push({bay:i,m:new T.Matrix4().makeRotationY(i*PI/18).multiply(new T.Matrix4().makeTranslation(0,y,-13.83))})
    for(let j=0;j<13;j++)box(a,black,0,y-1.78+j*.295,-13.645,2.29,.027,.098)
    for(let j=-1;j<2;j++)box(a,obsidian,j*1.11,y,-13.59,.054,3.63,.16)
    box(a,line,0,y+1.77,-13.585,2.16,.021,.036)
   }
  }else{
    box(a,black,0,4.1,-13.94,.34,8.25,.12)
    box(a,sky,0,4.9,-13.865,.064,6.0,.04)
    glow(a,0xffd590,0,4.9,-13.77,.85,8,.33)
  }
  box(a,black,0,4.155,-13.24,2.43,.31,1.56)
  box(a,steel,0,4.344,-12.52,2.24,.059,.067)
  box(a,steel,0,5.13,-12.52,2.24,.041,.053)
  for(let j=-2;j<=2;j++)box(a,steel,.454*j,4.72,-12.52,.026,.837,.037)
  box(a,darkwall,0,8.53,-13.4,2.5,.52,1.43)
  box(a,sky,0,10.33,-13.76,2.42,2.92,.09)
  box(a,black,-1.18,10.4,-13.44,.058,3.26,.41)
  for(let j=-1;j<=1;j++)box(a,steel,.68*j,10.38,-13.52,.033,3.15,.089)
  box(a,ash,0,.132,-13.65,2.58,.238,.89)
  if(i%2===0){
   box(a,wall,1.16,6.14,-12.05,.61,12.57,1.02)
   box(a,obsidian,.825,5.9,-11.98,.073,11.88,.95)
   box(a,amber,1.16,.96,-11.53,.61,1.92,.041)
   box(a,steel,1.16,.07,-11.9,.72,.14,1.27)
  }
  const top=group(roof);top.rotation.y=a.rotation.y
  const rafter=box(top,wall,0,12.31,-9.02,.4,1.31,10.15);rafter.rotation.x=-.108
  box(top,black,0,11.52,-9.12,.11,.12,10.17).rotation.x=-.108
 }
 for(let i=0;i<8;i++){
  const g=group(fixed);g.rotation.y=PI/8+PI*i/4
  for(let j=-3;j<=3;j++){
   box(g,j===0?steel:black,j*.064,9.65,-12.56,.046,2.19,.058)
  }
 }
 for(let i=0;i<86;i++){
  const g=group(roof);g.rotation.y=2*PI*i/86
  box(g,black,0,12.80,-8.97,.078,.127,10.31).rotation.x=-.09
 }
 const thick=(r,h,y,m)=>mesh(y>10?roof:fixed,new T.CylinderGeometry(r,r,h,144,1,true),m,0,y,0)
 for(let [r,h,y,m] of [[13.41,.64,11.60,steel],[4.25,1.8,11.95,black],[4.22,.065,11.19,line],[13.6,.09,8.16,line],[12.5,.13,4.28,steel],[4.16,.2,12.07,steel]]){m.side=T.DoubleSide;thick(r,h,y,m)}
 band(roof,steel,12.91,14,9.85)
 for(let i=0;i<3;i++)cyl(centre,[obsidian,steel,black][i],0,[.1,.255,.427][i],0,[2.32,2.14,1.99][i],[.2,.11,.243][i])
 cyl(centre,tungsten,0,.342,0,2.095,.043);cyl(centre,obsidian,0,.584,0,1.42,.11)
 band(centre,line,.553,1.84,.018);band(centre,tungsten,.642,1.4,.084)
 shadow(centre,0,.018,0,9,9)
 const motor=group(scene,0,3.08,0),shell=group(motor),halo=group(motor)
 const power=bright(0xff5b12,1.5)
 const ball=mesh(shell,new T.SphereGeometry(1.285,80,48),power)
 const skins=[],rings=[],inclination=[.32,-.55,.12]
 for(let i=0;i<19;i++){
  let a=(i+.55)/19*PI,rad=1.42*Math.sin(a),y=1.42*Math.cos(a)
  let p=group(shell,0,y,0)
  const h=.19*Math.sin(a)+.017
  const o=cyl(p,i%5===1?amber:lacquer,0,0,0,rad,h,104)
  const bevel=arc(p,i%4===1?black:chrome,rad,.009)
  bevel.rotation.x=PI/2;bevel.position.y=h/2
  for(let j=0;j<3;j++){
   const q=group(p);q.rotation.y=2*PI*j/3+a*1.9
   box(q,ink===0?ash:black,0,0,rad,.033,h*1.01,.014)
   box(q,line,.046,0,rad,.01,h*.61,.014)
  }
  bake(p);skins.push(p)
 }
 for(let i=0;i<3;i++){
  let r=group(halo),rad=1.75+i*.242
  r.rotation.x=inclination[i];r.rotation.y=[-.92,.77,-.1][i]
  arc(r,i===2?steel:obsidian,rad,i===2?.036:.073)
  arc(r,i===2?line:tungsten,rad+.043,.017,.12,PI*1.41)
  for(let j=0;j<42;j++){
   let a=j*PI/21
   box(r,j%6===0?cream:steel,Math.cos(a)*rad,Math.sin(a)*rad,.016,j%6===0?.135:.07,.014,.1).rotation.z=a
  }
  bake(r);rings.push(r)
 }
 glow(motor,0xff6937,0,0,0,7,7,.42)
 // The badges change material with progress, so they stay out of the baked plinth and rise with it instead.
 const badges=[],plate=group(scene)
 for(let j=0;j<7;j++){
  let s=group(fixed);s.rotation.y=(j-3)*.32
  let g=group(plate);g.rotation.y=s.rotation.y
  badges.push(box(g,ash,0,.425,1.989,.34,.082,.024))
 }
 const marker=group(ground,0,0,0)
 for(let i=0;i<12;i++){
  let g=group(marker);g.rotation.y=i*PI/6
  for(let q of [-1,1]){
   let a=group(g,q*.7,0,-5.7)
   box(a,steel,0,.008,-2,.026,.01,4)
   box(a,line,0,.012,-1,.036,.013,.37)
  }
 }
 const terminals=[],targets=[]
 const sign=surface(0x16201f,.42,.48)
 for(let i=0;i<=8;i++){
  let angle=i===0?PI:i===8?PI:(4-i)*PI/4.23
  let radius=i===0?3.06:i===8?12.15:8.68
  let anchor=group(scene);anchor.rotation.y=angle
  const g=group(anchor,0,0,-radius)
  if(i===0){anchor.rotation.y=0;g.position.z=radius}
  let base=group(g),s=i===0?1.76:2.6
  fillet(base,obsidian,0,.075,0,s,.15,1.59,.068)
  fillet(base,steel,0,.18,0,s-.12,.075,1.46)
  fillet(base,i===0?lacquer:black,0,.57,0,s-.28,.78,1.29,.064)
  fillet(base,steel,0,.96,0,s,.12,1.66)
  fillet(base,obsidian,0,1.04,0,s+.065,.104,1.72)
  box(base,signal===0?chrome:tungsten,0,1.055,.865,s-.22,.014,.009)
  for(let j=0;j<17;j++)box(base,i===0?amber:steel,s*.32-j*.038,.55,.656,.014,.38,.012)
  label(base,i===0?'P–17':num(i),.44,-s*.5+.51,.56,.656)
  shadow(g,0,.024,0,s*2,3.6)
  const dial=group(g,0,1.105,0)
  cyl(dial,ash,0,0,0,.788,.034)
  band(dial,line,.02,.763,.009)
  shadow(g,0,1.129,0,2.02,1.52,.93)
  const p=group(g,0,1.13,0)
  const hit=box(g,new T.MeshBasicMaterial({visible:false}),0,1.17,0,s,2.37,1.8)
  hit.userData.index=i;targets.push(hit)
  if(i>0){
   for(const x of [-.98,.98])box(base,steel,x,2.16,-1,.032,4.26,.034)
   fillet(base,sign,0,3.62,-1,2.38,1.26,.094)
   box(base,lacquer,-1.12,3.62,-.934,.096,1.226,.03)
   label(base,num(i),.81,-.531,3.73,-.933,'#fff5dc',152,700)
   label(base,['','ASET','RISIKO','ANNEX A','RENCANA','BUKTI','TEMUAN','SIMULASI','AKHIR'][i],.877,.572,3.78,-.931,'#fff6e0',85)
   label(base,'S M K I     /     A',.756,.52,3.45,-.931,'#f99157',64)
   box(base,line,0,3,-1,2.21,.021,.1)
   const screen=box(g,hit.material,0,3.65,-1,2.48,1.32,.16)
   screen.userData.index=i;targets.push(screen)
   const name=label(base,topics[i].toUpperCase(),2.32,0,.026,1.82,'#ddd6c6',112)
   name.rotation.x=-PI/2
   for(let a of [-1,1]){
    box(base,steel,1.51*a,.023,0,.016,.013,2.8)
    box(base,line,1.51*a,.031,1.28,.064,.023,.29)
   }
  }
  bake(base);terminals.push({g,p,hit,angle:anchor.rotation.y,i})
 }
 const walltype=group(fixed,0,0,-11.58)
 label(walltype,'S M K I',5.28,0,6.48,0,'#fff4d6',182,740)
 label(walltype,'A R S I P    /    K E A M A N A N    I N F O R M A S I',4.87,0,5.61,0,'#ffb478',100,550)
 for(let d of [-1,1]){
  let flank=group(fixed);flank.rotation.y=d*PI*.316
  for(const x of [-.97,.97])box(flank,steel,x,10.32,-11,.029,3.3,.029)
  box(flank,amber,0,5.36,-11.00,2.45,7.16,.071)
  label(flank,d===1?'A':'B',1.68,0,7.26,-10.95,'#171b1b',196,750)
  label(flank,d===1?'K O N T R O L':'A U D I T',1.85,0,5.59,-10.945,'#161819',92,700)
  for(let j=0;j<14;j++)box(flank,obsidian,0,2+j*.15,-10.947,2.4,.032,.01)
 }
 for(const g of [fixed,ground,roof,centre])bake(g)
 // Shelf panels are instanced so one bay can drop its flat panel while the real books stand in its place.
 const far=new T.InstancedMesh(new T.BoxGeometry(2.22,3.54,.32),records,slots.length),hash=k=>{const x=Math.sin(k*78.233)*43758.545;return x-Math.floor(x)}
 // s.at is where the panel stands now: s.m once the hall is formed, lower while form() raises it.
 slots.forEach((s,k)=>{s.at=s.m.clone();s.tint=new T.Color(1,.95,.89).lerp(new T.Color(1,1,1),.4+.6*hash(k)).multiplyScalar(.9+.14*hash(k+48));far.setMatrixAt(k,s.m);far.setColorAt(k,s.tint)})
 scene.add(far)
 let picked=''
 // Blender-baked surfaces (studio/hall_bake.py). The canvases above stay until they decode, or for good if the model is absent.
 if(window.models?.HW)new GLTFLoader().parseAsync(modelBytes(window.models.HW),'').then(gl=>{
  delete window.models.HW
  const books=gl.scene.getObjectByName('module'),rock=gl.scene.getObjectByName('stone').material,b=books.material
  for(const t of [rock.map,rock.normalMap,rock.roughnessMap,b.map,b.normalMap,b.roughnessMap])t.anisotropy=4
  for(const t of [rock.map,rock.normalMap,rock.roughnessMap])t.repeat.set(1/1.26,1/1.936)
  for(const m of [wall,darkwall])Object.assign(m,{map:rock.map,normalMap:rock.normalMap,roughnessMap:rock.roughnessMap,bumpMap:null,roughness:1,needsUpdate:true})
  Object.assign(records,{map:b.map,normalMap:b.normalMap,roughnessMap:b.roughnessMap,roughness:1,needsUpdate:true})
  shelves.dispose();tile.dispose()
  // Phones and tablets keep the flat panels too; atrium.js reads a coarse pointer as a mobile device.
  if(matchMedia('(pointer:coarse)').matches)return
  // Near bays get the real books. Their UVs are projected from the front into the same baked texture, so no normal map:
  // it would only repeat the relief the geometry already has.
  const mat=records.clone();mat.normalMap=null
  const bays=[...new Set(slots.map(s=>s.bay))],zero=new T.Matrix4().makeScale(0,0,0),near=new T.InstancedMesh(books.geometry,mat,12)
  scene.add(near)
  picked=''
  // Nearest six shelf bays by floor distance. The floor mirror renders from the same x,z, so every pass of a frame agrees.
  scene.onBeforeRender=(r,s,c)=>{
   const d=i=>(c.position.x+13.83*Math.sin(i*PI/18))**2+(c.position.z+13.83*Math.cos(i*PI/18))**2
   const pick=bays.slice().sort((p,q)=>d(p)-d(q)).slice(0,6),key=pick.sort((p,q)=>p-q).join()
   if(key===picked)return
   picked=key;let j=0
   slots.forEach((s,k)=>{const n=pick.includes(s.bay);far.setMatrixAt(k,n?zero:s.at);if(n){near.setMatrixAt(j,s.at);near.setColorAt(j++,s.tint)}})
   far.instanceMatrix.needsUpdate=near.instanceMatrix.needsUpdate=near.instanceColor.needsUpdate=true
   near.computeBoundingSphere()
  }
 }).catch(err=>console.error(err))
 const motes=new T.BufferGeometry(),pos=[]
 for(let j=0;j<1600;j++)pos.push((rand()-.5)*25,rand()*11,(rand()-.5)*25)
 motes.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const dust=new T.Points(motes,new T.PointsMaterial({map:aura,color:0xffe3b8,size:.049,transparent:true,opacity:.64,blending:T.AdditiveBlending,depthWrite:false}));scene.add(dust)
 let beams=[]
 for(let i=0;i<9;i++){
  let geom=new T.CylinderGeometry(.17+rand()*.36,1+rand()*1.7,14,20,1,true)
  const mat=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,vertexShader:`varying float a;varying float v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));v=uv.y;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying float a;varying float v;void main(){gl_FragColor=vec4(1.,.85,.58,pow(max(0.,a),2.)*.035*smoothstep(.06,1.,v));}`})
  let b=mesh(scene,geom,mat,-3.2+rand()*5,6.3,-3+rand()*6);b.rotation.z=-.46;b.rotation.x=-.16;beams.push(b)
 }
 const core=mesh(scene,new T.SphereGeometry(2.17,32,20),new T.MeshBasicMaterial({visible:false}),0,3.12,0)
 core.userData.index=0;targets.push(core)
 let aligned=0
 function animate(t,progress,skim,map=false,step=0){
  // The three axes settle into concentric rings under the map camera.
  aligned=T.MathUtils.damp(aligned,map?1:0,2.8,step)
  const level=T.MathUtils.smootherstep(aligned,0,1)
  motor.position.y=3.17+.093*Math.sin(t*.89)
  shell.rotation.set(.2*Math.sin(t*.32)*(1-level),t*.26+level*1.4,(.45+.2*Math.sin(t*.39))*(1-level))
  skins.forEach((s,i)=>{
   const y=Math.cos((i+.55)/19*PI)
   s.rotation.y=t*.082*i+level*(i%2?-.9:.9)
   s.position.y=1.42*y*(1+.09*(.5+.5*Math.sin(t*1.1)))+.09*level*Math.sign(y)
  })
  rings.forEach((r,i)=>{
   const u=T.MathUtils.smootherstep(aligned,i*.12,.76+i*.12)
   r.rotation.x=T.MathUtils.lerp(inclination[i],PI/2,u)
   r.rotation.y=Math.sin(t*(.22+i*.065)+i*2.05)*1.43*(1-u)
   r.rotation.z=t*(i%2?-.17:.14)+(i%2?-1:1)*u*1.45
  })
  badges.forEach((b,i)=>b.material=progress.has(i+1)?tungsten:ash)
  lamp.intensity=32+Math.sin(t*1.1)*5;dust.rotation.y=t*.0091;dust.position.y=Math.sin(t*.25)*.45
  floor.visible=!skim
 }
 // The gallery's SMKI doors build the hall around the visitor. p runs from 0 (nothing yet) to 1 (the hall as it always
 // is). A sphere of the hall's own air grows out of the gate's face (seed, in hall coordinates) and settles onto the
 // floor around the core; inside it a building front sweeps outward: plinth, desks, then walls and shelves, roof last.
 // Everything moves by object or instance transforms, so the ambient occlusion and mirror passes see the same hall.
 // Seen from outside, the sphere's inner wall brightens toward its outline and a thin warm rim marks its edge, so it
 // reads as a volume of light rather than a flat disc; from inside, the rim faces away and only the hall's air remains.
 // The air is dark, so the light jump's cards streak through it as lines of light.
 const air=(side,fragment,extra={})=>new T.ShaderMaterial({side,uniforms:{tint:{value:new T.Color(0x221b15)}},...extra,
  vertexShader:'varying vec3 n;varying vec3 v;varying vec3 l;void main(){vec4 w=modelMatrix*vec4(position,1.);l=position;n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform vec3 tint;varying vec3 n;varying vec3 v;varying vec3 l;float line(float x){return 1.-smoothstep(fwidth(x)*.6,fwidth(x)*2.2,abs(fract(x-.5)-.5));}void main(){float e=1.-abs(dot(normalize(n),normalize(v)));'+fragment+'\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'})
 const dome=group(scene)
 // A faint survey grid on the inside of the sphere, 24 meridians and 12 parallels, so the empty air reads as a volume
 // and slides past as the camera moves, before the walls and roof rise in front of it.
 mesh(dome,new T.SphereGeometry(1,96,48),air(T.BackSide,'vec3 d=normalize(l);float g=max(line(atan(d.z,d.x)*3.8197),line(asin(d.y)*3.8197));gl_FragColor=vec4(mix(tint*(.78+.34*e*e),vec3(.72,.3,.14),g*.7),1.);'))
 mesh(dome,new T.SphereGeometry(1.012,64,32),air(T.FrontSide,'gl_FragColor=vec4(vec3(1.,.72,.42)*pow(e,2.5)*1.8,pow(e,2.5));',{transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 dome.visible=false
 const backdrop=scene.background,smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},out=x=>1-(1-Math.min(1,Math.max(0,x)))**3
 const rise=(b,r)=>out((b-r)/3.2),none=new T.Matrix4().makeScale(0,0,0)
 // A piece that has not started is hidden, not parked under the floor: until the floor reaches it, nothing would cover it.
 const lift=(o,k,y)=>{o.visible=k>0;o.position.y=(1-k)*y}
 function form(p,seed={y:1.4,z:0}){
  const R=60*p**1.6,B=19*smooth((p-.14)/.62),s=smooth(R/9),cy=seed.y*(1-s),cz=seed.z*(1-s)
  const f=Math.sqrt(Math.max(0,R*R-cy*cy))
  dome.visible=p<1;dome.position.set(0,cy,cz);dome.scale.setScalar(Math.max(.001,R))
  scene.background=p<1?null:backdrop
  const d=Math.max(1e-4,Math.min(1,f/16.1));floor.scale.set(d,d,1);floor.position.z=cz
  const g=Math.max(1e-4,Math.min(1,(f-Math.abs(cz))/12.2));ground.scale.set(g,1,g)
  lift(centre,rise(B,1.5),-.8);lift(plate,rise(B,1.5),-.8)
  // The core grows in place once the sphere has reached it, rising from the gate's height to its own.
  const m=out((p-.08)/.3);motor.scale.setScalar(Math.max(.001,m));motor.position.y=seed.y+(motor.position.y-seed.y)*m;lamp.intensity*=m
  // P–17 stands between the core and the visitor's last position, so it waits until the camera has passed it.
  for(const t of terminals)lift(t.g,rise(B,t.i===0?9:t.i===8?12.15:8.68+Math.abs(t.angle)*1.2),-4.7)
  lift(fixed,rise(B,11.2),-13)
  lift(roof,rise(B,15.2),6.5)
  slots.forEach((s,k)=>{const q=rise(B,11.6+1.4*hash(s.bay));if(q>0){s.at.copy(s.m);s.at.elements[13]-=(1-q)*14}else s.at.copy(none);far.setMatrixAt(k,s.at)})
  far.instanceMatrix.needsUpdate=true;picked=''
  const e=out((p-.8)/.2);dust.material.opacity=.64*e;beams.forEach(b=>b.visible=e>.5)
  // The sphere, so the caller can tell when it encloses the camera and hides the corridor completely.
  return {r:R,y:cy,z:cz}
 }
 // Lancar mode keeps the stone floor but skips the second scene render that feeds its reflection; the reflection is
 // cleared to black once, so the floor shows its own dark stone.
 let flat=false
 const reflect=floor.onBeforeRender
 floor.onBeforeRender=function(...a){if(!flat)reflect.apply(this,a)}
 function mirror(on){
  if(flat===!on)return
  flat=!on
  if(!flat)return
  const prev=renderer.getRenderTarget(),c=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha()
  renderer.setRenderTarget(floor.getRenderTarget());renderer.setClearColor(0,1);renderer.clear();renderer.setRenderTarget(prev);renderer.setClearColor(c,alpha)
 }
 return {terminals,targets,floor,animate,glow,shadow,form,mirror}
}
