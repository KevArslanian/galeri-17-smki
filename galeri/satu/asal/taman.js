import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function grove(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.017,105)
 const pi=Math.PI,tau=pi*2,V=(...a)=>new T.Vector3(...a),C=h=>new T.Color(h)
 let seed=713817
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),signed=()=>R()*2-1,choose=a=>a[Math.floor(R()*a.length)]
 scene.background=C(0xc6d4c6);scene.fog=new T.FogExp2(0x688288,.022)
 const clock={value:0}
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const solid=h=>new T.MeshBasicMaterial({color:h})
 const img=document.createElement('canvas');img.width=img.height=1024
 const ctx=img.getContext('2d'),px=ctx.createImageData(1024,1024)
 const cloud=(x,z)=>Math.sin(x*4.13+z*2.3)+Math.sin(z*5.31-x*.7)+.6*Math.sin(x*12.3-z*4)+.42*Math.cos(x*22.2+z*16.4)
 const dim=(x,z)=>{
  const k=Math.hypot(x-1.35-(z+.45)*.28,(z-1.1)*.68)
  return (1-.66*T.MathUtils.smoothstep(4.6-k+cloud(x,z)*.58,0,1.8))*(1-.78*Math.exp(-Math.pow((x+.24)/1.31,4)-Math.pow((z-.55)/.55,4)))*(1-.83*Math.exp(-((x-1.26)**2+(z+.4)**2)*1.8))
 }
 for(let i=0;i<1024*1024;i++){
  let x=(i%1024-512)/16,z=((i>>10)-512)/16
  let path=Math.abs(z+7.2-2.1*Math.sin(x*.35)),d=dim(x,z),n=R()*23+cloud(x*.4,z*.6)*6
  d*=1-.81*T.MathUtils.smoothstep(-z+cloud(x*.48,z*.4)*.7,6,13)
  let c=path<.86?[148,127,97]:path<.96?[194,181,136]:[103,126,54]
  for(let k=0;k<3;k++)px.data[i*4+k]=(c[k]+n)*Math.sqrt(d)
  px.data[i*4+3]=255
 }
 ctx.putImageData(px,0,0)
 const soil=new T.CanvasTexture(img);soil.colorSpace=T.SRGBColorSpace;soil.anisotropy=4
 const base=mesh(new T.PlaneGeometry(64,64),new T.MeshBasicMaterial({map:soil}));base.rotation.x=-pi/2
 const branches=[],bark=[],grass=[],hues=[],crowns=[]
 function join(a,b,r,q,far=false){
  let n=far?5:r>.052?14:6
  const axis=b.clone().sub(a).normalize(),u=V(0,0,1).cross(axis).normalize(),v=axis.clone().cross(u)
  const ring=(j,s)=>u.clone().multiplyScalar(Math.cos(j*tau/n)*s).addScaledVector(v,Math.sin(j*tau/n)*s)
  for(let j=0;j<n;j++){
   const d=ring(j,1),e=ring(j+1,1),t=.45+R()*.33+.85*Math.max(0,-d.x*.68-d.z*.36+d.y*.5)
   let c=C(far?0x39332c:choose([0x492d1e,0x392621,0x65432b,0x513926])).multiplyScalar(t)
   for(let [p,l,m] of [[a,d,r],[b,d,q],[b,e,q],[b,e,q],[a,e,r],[a,d,r]]){
    branches.push(p.x+l.x*m,p.y+l.y*m,p.z+l.z*m);bark.push(c.r,c.g,c.b)
   }
  }
 }
 const root=V(1.26,-.065,-.42)
 let prev=root
 for(let i=1;i<=14;i++){
   let b=V(1.26+.048*Math.sin(i*.86)-.0015*i*i,i*.43,-.42-.022*i+.04*Math.cos(i*1.6))
   join(prev,b,i===1?.455:.29-.018*(i-1),.29-.018*i);prev=b
 }
 for(let j=0;j<10;j++){
  const a=tau*j/10
  join(root.clone().add(V(0,.32,0)),root.clone().add(V(Math.sin(a)*.97,.045,Math.cos(a)*.97)),.16,.015)
 }
 function limb(p,angle,len,r,lvl,rise){
  let a=p.clone(),heading=angle
  for(let i=0;i<3;i++){
   heading+=signed()*.25
   let b=a.clone().add(V(Math.sin(heading),rise+signed()*.32,Math.cos(heading)).multiplyScalar(len/3))
   join(a,b,r*(1-i*.21),r*(.79-i*.21))
   if(lvl&&i>=1)limb(b,heading+(i===1?1:-1)*(.42+R()*.76),len*(.53+R()*.24),r*.49,lvl-1,rise*.72+signed()*.35)
   if(lvl===0||lvl===1&&i>0)crowns.push([b,.38+R()*.34])
   a=b
  }
 }
 for(let j=0;j<20;j++)limb(V(1.26-.00049*j*j,1.85+j*.191,-.5-.015*j),j*2.399+.2,(1.76+R()*.64)*(1-j*.026),.113-j*.003,3,.68+signed()*.31)
 const tree=new T.Object3D()
 const wildGeo=new T.PlaneGeometry(1,1)
 const leafImage=document.createElement('canvas');leafImage.width=leafImage.height=512
 const brush=leafImage.getContext('2d')
 let ls=71672,rand=()=>((ls=Math.imul(ls,1664525)+1013904223>>>0)/4294967296)
 for(let layer=0;layer<3;layer++)for(let i=0;i<110;i++){
   const az=rand()*tau,dist=Math.sqrt(rand())*184,x=256+Math.cos(az)*dist,y=256+Math.sin(az)*dist
   let value=(1.3-y/550)*(.26+rand()*.84)
   if(layer===0){
     brush.fillStyle='rgba(26,31,33,.72)';brush.beginPath();brush.arc(x,y,36*rand()+16,0,tau);brush.fill()
   }
   for(let k=0;k<150;k++){
    const angle=rand()*tau,r=rand()*51
    const lum=Math.min(250,Math.floor(158*(.12+rand()*.92)*value*(1-Math.sin(angle)*.27)))
    brush.fillStyle='rgb('+lum+','+lum+','+Math.round(lum*.93)+')'
    brush.beginPath();brush.ellipse(x+Math.cos(angle)*r,y+Math.sin(angle)*r,1+rand()*6,1+rand()*3.3,rand()*pi,0,tau);brush.fill()
   }
 }
 const spray=new T.CanvasTexture(leafImage)
 const wild=new T.InstancedMesh(wildGeo,new T.MeshBasicMaterial({map:spray,side:T.DoubleSide,alphaTest:.42}),2500)
 let wi=0
 for(let i=0;i<140;i++){
  const x=signed()*33,z=-12-R()*19,h=4+R()*11
  join(V(x,0,z),V(x+.19,h,z),.25,.064,true)
  let tint=choose([0x4c6741,0x577334,0x7d852e,0x283f33,0x87602e,0x364f32])
  for(let q=0;q<12;q++){
   tree.position.set(x+signed()*2,h*(.38+R()*.56),z+signed()*1.6)
   tree.rotation.set(signed()*.39,signed()*.42,signed()*.42);tree.scale.set(3.7+R()*2.8,3.8+R()*3.7,1+R()*1.4);tree.updateMatrix()
   wild.setMatrixAt(wi,tree.matrix);wild.setColorAt(wi++,C(tint).multiplyScalar(.24+.91*tree.position.y/h))
  }
 }
 for(let j=0;j<260;j++){
   tree.position.set(signed()*32,.14+rand()*1.2,-11.8-rand()*13)
   tree.rotation.set(0,rand()-.5,.26*rand())
   tree.scale.set(2+rand()*4,2.03+rand()*3,1);tree.updateMatrix()
   wild.setMatrixAt(wi,tree.matrix);wild.setColorAt(wi++,C(choose([0x384323,0x40562a,0x304024,0x242d24,0x666e36])))
 }
 wild.count=wi;scene.add(wild)
 const grain=document.createElement('canvas');grain.width=grain.height=512
 const gx=grain.getContext('2d')
 gx.fillStyle='#a49989';gx.fillRect(0,0,512,512)
 for(let i=0;i<9500;i++){
  let x=rand()*512,y=rand()*512,m=1+rand()*110
  let lum=rand()<.52?28:249
  gx.strokeStyle='rgba('+lum+','+lum+','+lum+','+(.05+rand()*.29)+')';gx.lineWidth=.46+3*rand()**4
  gx.beginPath();gx.moveTo(x,y);gx.bezierCurveTo(x+5*rand(),y+m*.36,x-8*rand(),y+m*.5,x+3*rand(),y+m);gx.stroke()
 }
 const grainMap=new T.CanvasTexture(grain)
 grainMap.wrapS=grainMap.wrapT=T.RepeatWrapping
 function timber(mat,bench){
   mat.onBeforeCompile=s=>{
    s.uniforms.grainMap={value:grainMap}
    s.vertexShader='varying vec3 obj;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n obj=position;')
    s.fragmentShader='uniform sampler2D grainMap;varying vec3 obj;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 p=obj;
      vec2 dir=${bench?'vec2((p.y+p.z)*2.2,p.x*.44)':'vec2(p.x*1.87+p.z*.58,p.y*.8)'};
      float bark=texture2D(grainMap,dir).r;
      float speck=texture2D(grainMap,dir*4.3).r;
      float dap=sin(p.x*12.+p.y*2.)+cos(p.y*12.-p.z*5.)+sin(p.x*22.-p.y*18.+p.z*15.)*.53;
      float light=smoothstep(.3,1.2,dap+(speck-.5)*2.);
      ${bench?'if(vColor.r>vColor.g*1.9 && vColor.r<.7)outgoingLight*=.29+bark*.82+speck*.24; outgoingLight*=.79+.31*light;': 'outgoingLight=vec3(.079,.039,.022)*(.4+.88*dot(vColor.rgb,vec3(1.)))*pow(.17+bark+speck*.36,2.8)*(.42+.38*smoothstep(1.5,1.,p.x)+.89*light);'}
      #include <opaque_fragment>`.replace('smoothstep(1.5,1.,p.x)','(1.-smoothstep(1.,1.5,p.x))'))
   }
   mat.customProgramCacheKey=()=>bench?'woodBench':'bark'
   return mat
 }

 function triangles(positions,colors,blades=false){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   let m=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
   if(blades)m.onBeforeCompile=s=>{
    s.uniforms.sec=clock;s.vertexShader='uniform float sec;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.x+=position.y*.21*sin(sec*2.7+position.x*2.0+position.z);')
   }
   mesh(g,blades?m:timber(m,false))
 }
 triangles(branches,bark)
 for(let i=0;i<63000;i++){
   let x=signed()*10,z=-7+R()*14
   if(Math.abs(z+7.2-2.1*Math.sin(x*.35))<.97)continue
   const h=(.032+.112*R())*(.83+cloud(x,z)*.13),d=.008+R()*.015,w=signed()*.042
   let c=C(choose([0xc1b04b,0x8fa439,0x879026,0xd5c665,0x737d2b])).multiplyScalar(dim(x,z)*(.48+.87*R()))
   grass.push(x-d,-.005,z,x+d,-.005,z+.008,x+w,h,z+.026)
   for(let m of [.34,.54,1.45])hues.push(c.r*m,c.g*m,c.b*m)
 }
 triangles(grass,hues,true)
 // A folded silhouette, with five lobes and a central vein.
 let leafPoints=[[-.1,-.66],[-.73,-.45],[-.53,-.22],[-1,.2],[-.52,.24],[-.66,.68],[-.24,.49],[0,1.2],[.26,.49],[.67,.68],[.52,.24],[1,.2],[.53,-.22],[.73,-.45],[.1,-.66],[0,-1.19]]
 const leafGeo=new T.BufferGeometry(),lp=[0,0,.18],lc=[.94,.86,.68],ix=[]
 leafPoints.forEach(([x,y],i)=>{lp.push(x,y,Math.abs(x)*-.16+.07*Math.cos(i*4));lc.push(x<0?.71:1,x<0?.62:1,.84);ix.push(0,i+1,(i+1)%16+1)})
 leafGeo.setAttribute('position',new T.Float32BufferAttribute(lp,3));leafGeo.setAttribute('color',new T.Float32BufferAttribute(lc,3));leafGeo.setIndex(ix)
 const gold=[0xffb51c,0xf9a62c,0xc4590e,0xee730f,0xffcb43,0xda4c0c,0xffc548,0xac350c],cool=[0x65bca3,0x669936,0x9ccb55,0x338676,0xb8d873,0x54884e,0x8cbb4b,0x205b45]
 const leafMat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
 leafMat.onBeforeCompile=s=>{
   s.uniforms.sec=clock
   s.vertexShader='uniform float sec;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;
    vec3 b=instanceMatrix[3].xyz;
    float w=smoothstep(.1,1.8,b.y);
    transformed.z+=w*(sin(sec*3.1+b.z*6.+b.y*5.)*.32+sin(sec*1.7+b.x*1.8+b.z)*.65);`)
 }
 const leaves=new T.InstancedMesh(leafGeo,leafMat,52000),tones=[],dyes=[[],[]]
 let count=0
 function leaf(x,y,z,r,isGround=false){
   if(count>=52000)return
   tree.position.set(x,y,z);tree.rotation.set(isGround?-pi/2+signed()*.26:signed()*pi,isGround?signed()*.21:R()*pi,R()*tau)
   tree.scale.set(r*.88,r,r);tree.updateMatrix();leaves.setMatrixAt(count,tree.matrix)
   const k=Math.floor(R()*8),d=isGround?dim(x,z)*(.66+R()*.78):(.19+R()*.78)*(.6+.38*Math.sin(x*2+y*4+z)+.48*T.MathUtils.smoothstep(y,2.8,5.2))
   dyes[0].push(C(gold[k]).multiplyScalar(d));dyes[1].push(C(cool[k]).multiplyScalar(d));count++
 }
 for(let [p,r] of crowns)for(let i=0;i<39;i++){
  let a=R()*tau,b=R()*2-1,c=Math.sqrt(1-b*b)*r*Math.sqrt(R())
  leaf(p.x+c*Math.cos(a),p.y+b*r*.73,p.z+c*Math.sin(a),.046+R()*.092)
 }
 for(let i=0;i<10800;i++){
  let a=R()*tau,b=R()**.67*5.6
  leaf(1.26+b*Math.cos(a),.026+R()*.033,-.45+b*Math.sin(a),.025+R()*.059,true)
 }
 leaves.count=count;scene.add(leaves)
 let season
 function palette(side){
   if(season===side)return
   season=side
   const cols=dyes[side>0?0:1]
   for(let i=0;i<count;i++)leaves.setColorAt(i,cols[i])
   leaves.instanceColor.needsUpdate=true
 }
 palette(1)
 const fly=new T.InstancedMesh(leafGeo,leafMat,235);fly.frustumCulled=false;scene.add(fly)
 const motes=Array.from({length:235},(_,i)=>({x:signed()*5,y:R()*6,z:signed()*4.4+1,v:.27+R()*.77,a:R()*tau,r:.029+R()*.049}))
 const dust=new T.BufferGeometry(),dp=[]
 for(let i=0;i<740;i++)dp.push(12*signed(),R()*5,6*signed())
 dust.setAttribute('position',new T.Float32BufferAttribute(dp,3))
 const pollen=new T.Points(dust,new T.PointsMaterial({color:0xffe5a2,size:.012,transparent:true,opacity:.72,depthWrite:false}));scene.add(pollen)

 const wood=[]
 const sun=new T.DirectionalLight(0xffdda4,2.48);sun.position.set(-4,6,1.8);scene.add(sun,new T.HemisphereLight(0xfff2d8,0x715338,1.64))
 function box(x,y,z,w,h,d,col,r=.005,tilt=0){
   const g=new RoundedBoxGeometry(w,h,d,2,r)
   g.rotateX(tilt);g.translate(x,y,z)
   const v=[],c=C(col)
   for(let i=0;i<g.attributes.position.count;i++)v.push(c.r,c.g,c.b)
   g.setAttribute('color',new T.Float32BufferAttribute(v,3));wood.push(g)
 }
 for(let s of [-1,1]){
  let x=-.34+s*.89
  for(let d of [-1,1])box(x,.303,.29+d*.248,.079,.598,.069,0x231e1a,.009,-d*.155)
  box(x,.542,.29,.085,.09,.805,0x1e211f,.012)
  box(x,.828,-.048,.062,.818,.073,0x241e19,.008,-.16)
 }
 for(let j=0;j<6;j++)box(-.34,.607,-.025+j*.132,2.33,.069,.122,choose([0xa35629,0x8c4922,0xb16430]),.008)
 for(let j=0;j<3;j++)box(-.34,.862+.149*j,-.032-j*.023,2.33,.136,.073,0x99522b,.009,-.16)
 for(let i=0;i<22;i++)box(-.34,.642,.006+R()*.679,2.28,.001,.0022,0x592d19,.0002)
 for(let j=0;j<3;j++){
   const x=-1.09+signed()*.06,y=.646+j*.074
   box(x,y+.032,.265,.408,.062,.356,0xf8da9d,.006)
   const cover=[0x4d1e13,0x204335,0x9b3916][j]
   for(let l of [0,.066])box(x,y+l,.265,.432,.009,.365,cover,.002)
   box(x,y+.032,.445,.433,.072,.024,cover,.007)
   for(let l of [-.158,.158])box(x+l,y+.032,.46,.011,.066,.003,0xeaa549,.001)
 }
 const book=V(-.217,.723,.373)
 for(let l of [-1,1]){
   box(book.x+l*.215,.654,.373,.434,.023,.54,0x461509)
   box(book.x+l*.207,.686,.373,.409,.049,.517,0xf9dfb0,.012)
   for(let j=0;j<5;j++)box(book.x+l*.209,.664+j*.009,.633,.398,.0017,.002,0xbda273,.0004)
   box(book.x+l*.208,.714,.373,.414,.008,.518,0xfff1ce,.003)
   for(let j=0;j<4;j++)box(book.x+l*(.016+j*.011),.714-j*.001,.373,.011,.011,.517,0xcaa676,.002)
 }
 box(book.x,.703,.63,.019,.018,.154,0x8f1916)
 box(book.x,.659,.706,.019,.105,.011,0xb22013)
 mesh(mergeGeometries(wood),timber(new T.MeshStandardMaterial({vertexColors:true,roughness:.64}),true))
 for(const g of wood)g.dispose()
 const local=new T.PointLight(0xffae4a,.22,1.52,1.8);local.position.copy(book).y+=.22;scene.add(local)
 const shade=document.createElement('canvas');shade.width=shade.height=128
 const c=shade.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'rgba(19,9,0,.76)');grad.addColorStop(1,'rgba(33,20,0,0)');c.fillStyle=grad;c.fillRect(0,0,128,128)
 const shadMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false})
 for(const [x,y,z,w,h] of [[-.31,.071,.31,3.75,1.54],[1.26,.062,-.38,2,1.3],[-.225,.646,.388,1.38,.76],[-1.08,.646,.29,.85,.64]]){
   const o=mesh(new T.PlaneGeometry(w,h),shadMat);o.rotation.x=-pi/2;o.position.set(x,y,z)
 }
 const path=new T.CatmullRomCurve3([V(-1.4,1.46,8.1),V(-1.03,1.62,7.03),V(-.39,1.65,5.71),V(.22,1.52,4.21),V(.404,1.38,2.73),V(.06,1.251,1.44),V(-.194,1.155,.553),V(-.217,.933,.38)])
 const aim=new T.CatmullRomCurve3([V(.14,1.33,.18),V(.53,2.01,.01),V(.68,2.31,-.25),V(.387,1.54,-.16),V(.014,1.06,.27),V(-.178,.784,.357),book,book])
 const smooth=T.MathUtils.smoothstep
 function update(t,sec,side,aspect){
   palette(side);clock.value=sec;pollen.position.x=.37*Math.sin(sec)
   motes.forEach(({x,y,z,v,a,r},i)=>{
    const h=6-((y+sec*v)%6),u=sec*v+a
    tree.position.set(x+Math.sin(u)*.55+.3*Math.cos(.8*sec),h+.062*Math.sin(u*5),z+.43*Math.sin(u*.67))
    tree.rotation.set(a+2.81*u,Math.cos(u)*1.6,u*1.7);tree.scale.setScalar(r*smooth(h,0,.28));tree.updateMatrix()
    fly.setMatrixAt(i,tree.matrix);fly.setColorAt(i,dyes[side>0?0:1][i])
   })
   fly.instanceMatrix.needsUpdate=true;fly.instanceColor.needsUpdate=true
   cam.aspect=aspect;cam.fov=52+9*smooth(t,.42,.91)+Math.min(24,Math.max(0,1/aspect-.83)*21)
   cam.updateProjectionMatrix()
   const u=t*.97+.03*smooth(t,0,1),n=1-smooth(t,.3,.85)
   cam.position.copy(path.getPoint(u));cam.position.y+=Math.sin(sec*4.2)*.016*n
   cam.lookAt(aim.getPoint(u));cam.rotateZ((.021*Math.sin(u*9.5)-.014*Math.sin(sec*1.36))*n);cam.updateMatrixWorld()
   const uv=[]
   for(let [x,z] of [[-.395,-.239],[.395,-.239],[.395,.239],[-.395,.239]]){
     let v=book.clone().add(V(x,.001,z)).project(cam)
     uv.push(new T.Vector2(v.x*.5+.5,v.y*.5+.5))
   }
   return uv
 }
 return {cam,scene,update}
}

