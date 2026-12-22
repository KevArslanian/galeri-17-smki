import {capture} from './city.js'
import {cutouts} from './popups.js'
import * as T from 'three'
import {buildSet,canvasMap,update} from './workshop.js'
import {impression} from './impression.js'

// Thin shadows use the book's own coordinates, including during the camera pullback.
function shadeEdges(space){
 function layer(x,y,z,w,h,draw){
  const map=canvasMap(Math.ceil(w*1010),Math.ceil(h*1010))
  map.flipY=true
  update(map,draw)
  const face=new T.MeshBasicMaterial({map,transparent:true,toneMapped:false,depthWrite:false})
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),face)
  plane.position.set(x,y,z)
  space.add(plane)
 }
 for(const side of [-1,1])layer(1.186*side,.5,-.081,.373,1.31,(c,w,h)=>{
  if(side<0){c.translate(w,0);c.scale(-1,1)}
  const g=c.createLinearGradient(0,0,125,0)
  g.addColorStop(0,'rgba(12,5,1,.9)')
  g.addColorStop(.28,'rgba(18,9,3,.49)')
  g.addColorStop(1,'rgba(18,9,3,0)')
  c.fillStyle=g;c.fillRect(0,138,w,1052)
  c.shadowColor='rgba(11,4,0,.78)'
  c.fillStyle='#1e180c'
  c.shadowBlur=15;c.shadowOffsetX=9;c.shadowOffsetY=12
  if(side>0){
   for(let j=0;j<8;j++)c.fillRect(0,(.227+.109*j)*1010,66,83)
  }else{
   c.beginPath();c.arc(201,197,136,0,Math.PI*2);c.fill()
   c.translate(63,.826*1010);c.rotate(.065)
   c.fillRect(-9,-296,20,603)
  }
 })
 layer(.932,.967,.016,.107,.101,(c,w,h)=>{
  c.fillStyle='#8a2911';c.shadowColor='rgba(31,12,0,.59)'
  c.shadowOffsetX=4;c.shadowOffsetY=3;c.shadowBlur=8
  c.beginPath();c.moveTo(34,5);c.lineTo(74,5);c.lineTo(74,66);c.lineTo(54,52);c.lineTo(34,66);c.fill()
 })
}

function stock(side){
 const sheet=canvasMap(832,1040)
 update(sheet,(c,w,h)=>{
  const pixels=c.createImageData(w,h)
  const gutter=Float32Array.from({length:w},(_,x)=>{
   const t=side>0?x/w:1-x/w
   return -126*Math.exp(-t*65)-18*Math.exp(-t*19)+4*Math.sin(t*6)-17*t**11
  })
  const edge=Float32Array.from({length:h},(_,y)=>-5*y/h-3*(1-y/h)**14-4*(y/h)**8)
  let seed=123
  for(let y=0,p=0;y<h;y++)for(let x=0;x<w;x++,p+=4){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const grain=(seed/4294967296-.5)*10
   const light=grain+gutter[x]+edge[y]
   pixels.data[p]=249+light;pixels.data[p+1]=246+light;pixels.data[p+2]=235+light;pixels.data[p+3]=255
  }
  c.putImageData(pixels,0,0)
 })
 return sheet
}
// The next operation on these three canvases is a texture upload. Keeping
// them in system memory avoids a synchronous copy out of the GPU.
function printingPlate(w,h){
 const tex=canvasMap(w,h)
 tex.image.getContext('2d',{alpha:false,willReadFrequently:true})
 tex.minFilter=T.LinearFilter
 tex.generateMipmaps=false
 tex.anisotropy=1
 return tex
}
const plain=map=>new T.MeshBasicMaterial({map,toneMapped:false})
export function bind(mats,renderer,environment){
 const camera=new T.OrthographicCamera(-1,1,1,-1,.01,8)
 const space=new T.Scene()
 space.environment=environment
 space.environmentIntensity=.53
 shadeEdges(space)
 const right=stock(1),left=stock(-1)
 mats.paperR=plain(right);mats.paperL=plain(left)
 const height=Math.min(1320,Math.max(780,Math.round(innerHeight*(devicePixelRatio>1?1.31:1.07))))
 const plate=()=>printingPlate(Math.round(height*.854),height)
 const sheet=plate()
 const leaf=mats.leaf=plain(sheet)
 leaf.side=T.DoubleSide
 const {parts,root,motion}=buildSet('binding',mats)
 const moving=parts.turn.children[0]
 const {uv,position}=moving.geometry.attributes
 moving.frustumCulled=false
 moving.visible=false
 moving.renderOrder=3
 const lamp=new T.DirectionalLight(0xfff3d8,1.98)
 lamp.position.set(-1.69,2.07,9.4)
 lamp.target.position.set(-.47,.5,.07)
 lamp.castShadow=true
 lamp.shadow.mapSize.set(2048,2048)
 Object.assign(lamp.shadow.camera,{left:-.97,right:.97,bottom:-1,top:1,near:.01,far:13})
 lamp.shadow.camera.updateProjectionMatrix()
 lamp.shadow.bias=-.00014
 lamp.shadow.normalBias=.00098
 lamp.shadow.radius=6.15
 space.add(lamp.target)
 const pop=cutouts(space,camera,renderer,motion.pleats)
 space.add(root,lamp,new T.HemisphereLight(0xfff9e9,0x9aadbe,1.45))
 camera.position.z=4
 function project(tilt){
  camera.updateProjectionMatrix()
  if(!tilt)return
  const steep=.034*tilt,depth=-.087*tilt
  const offset=1-steep*.5-depth*.013
  const perspective=new T.Matrix4().set(
   1,0,0,0,
   0,1+steep*.5,.067*tilt+depth*.5,(offset-1)*.5,
   0,0,1,0,
   0,steep,depth,offset)
  camera.projectionMatrix.multiply(new T.Matrix4().makeTranslation(0,0,-4)).multiply(perspective).multiply(new T.Matrix4().makeTranslation(0,0,4))
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 }
 let normal
 function layout(bounds){
  for(let n=1;n<=8;n++)parts['selected'+n].visible=n===Number(document.body.dataset.chapter)
  const frame=renderer.domElement.getBoundingClientRect()
  if(bounds){
   const u=bounds.width/.958,v=bounds.height/.732
   camera.left=-.979-(bounds.x-frame.x)/u;camera.right=camera.left+frame.width/u
   camera.top=.992+(bounds.y-frame.y)/v;camera.bottom=camera.top-frame.height/v
   project(0)
  }else{
   const r=document.getElementById('spread').getBoundingClientRect()
   if(!r.width||!r.height)return
   const unit=r.width/2
   camera.left=-(r.x+unit)/unit;camera.right=camera.left+frame.width/unit
   camera.top=1+r.y/r.height;camera.bottom=camera.top-frame.height/r.height
   project(1)
  }
  normal=camera.projectionMatrix.clone()
  camera.updateMatrixWorld()
 }
 function crop(center,power,t){
  const zoom=Math.pow(power,t)
  const pan=1-Math.pow(1-t,3)
  camera.projectionMatrix.set(
   zoom,0,0,-center.x*zoom*pan,
   0,zoom,0,-center.y*zoom*pan,
   0,0,1,0,
   0,0,0,1).multiply(normal)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 }
 function approach(side=-1){
  camera.projectionMatrix.copy(normal)
  const pos=new T.Vector3(side*.501,.519,.13).project(camera)
  const factor=side===1?1.65:document.body.classList.contains('compact')?2.38:2.75
  return t=>crop(pos,factor,t)
 }
 const under=plate()
 let leftTexture,backTexture
 const flatView=new T.OrthographicCamera(-1,0,1,0,.01,8)
 flatView.position.z=4
 const rawLeft={value:false},rawBack={value:false}
 function decodeCopy(shader,copy){
  shader.uniforms.flatCopy=copy
  shader.fragmentShader='uniform bool flatCopy;\n'+shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(flatCopy)diffuseColor.rgb=sRGBTransferEOTF(vec4(diffuseColor.rgb,1.)).rgb;')
 }
 mats.paperL.onBeforeCompile=shader=>decodeCopy(shader,rawLeft)
 function resting(attach=true){
  const take=impression(document.getElementById('reader'))
  update(under,(c,w,h)=>{c.drawImage(right.image,0,0,w,h);take(c,w,h)})
  if(attach)mats.paperR.map=under
 }
 function release(){
  mats.paperR.map=right;mats.paperL.map=left
  leaf.map=sheet
  rawLeft.value=rawBack.value=photograph.value=false
  leftTexture?.dispose();backTexture?.dispose()
  leftTexture=backTexture=null
  moving.visible=false;shade.visible=false
  if(normal){
   camera.projectionMatrix.copy(normal)
   camera.projectionMatrixInverse.copy(normal).invert()
  }
 }
 const caption=plate()
 function impressionLeft(){
  const el=document.getElementById('experiment'),dst=el.getBoundingClientRect()
  const page=document.getElementById('spread').getBoundingClientRect()
  if(!el.clientWidth||!page.width)return ()=>{}
  const stamp=impression(el)
  return (c,w,h)=>{
   c.save()
   c.translate((dst.x-page.x)*2*w/page.width,(dst.y-page.y)*h/page.height)
   stamp(c,dst.width*2*w/page.width,dst.height*h/page.height)
   c.restore()
  }
 }
 function leftPage(attach=true){
  const stamp=impressionLeft()
  update(caption,(c,w,h)=>{c.drawImage(left.image,0,0,w,h);stamp(c,w,h)})
  if(attach)mats.paperL.map=caption
 }
 const ramp=canvasMap(400,2)
 update(ramp,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,0)
  for(const [x,a] of [[0,0],[.24,.087],[.65,.443],[.82,.617],[1,0]])g.addColorStop(x,'rgba(35,19,4,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,w,h)
 })
 const shade=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:ramp,transparent:true,depthWrite:false,toneMapped:false}))
 shade.visible=false
 shade.renderOrder=2
 space.add(shade)
 moving.material.transparent=true
 moving.material.depthWrite=true
 const photograph={value:false}
 moving.material.onBeforeCompile=shader=>{
  shader.uniforms.photograph=photograph
  decodeCopy(shader,rawBack)
  shader.fragmentShader='uniform bool photograph;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float lean=length(dFdx(vMapUv))*880.;
    float wave=smoothstep(.45,4.,lean);
    if (photograph && flatCopy) {
     vec2 edge=abs(vMapUv-.5);
     float margin=max(edge.x,edge.y);
     if(margin>.5) {
      vec3 border=margin<.505?vec3(.39,.21,.076):margin<.53?vec3(.012,.039,.035):vec3(.91,.876,.786);
      outgoingLight=border*diffuseColor.a*diffuse;
     }
    } else outgoingLight *= 1.05-.30*wave;
    #include <opaque_fragment>
  `)
 }
 function print(empty=false){
  const take=empty?()=>{}:impression(document.querySelector('#reader'))
  update(sheet,(c,w,h)=>{
   c.drawImage(right.image,0,0,w,h)
   take(c,w,h)
  })
 }
 function turn(t){
  const pages=motion.turn
  const i=t*(pages.length-1.000001),k=Math.floor(i)
  const read=j=>pages[k][j]+(i-k)*(pages[k+1][j]-pages[k][j])
  for(let a=0;a<uv.count;a++){
   const v=uv.getY(a)*2
   const row=Math.min(1,Math.floor(2-v)),f=1-(2-v-row)
   const j=2*(Math.round(uv.getX(a)*44)+45*row)
   const mix=index=>read(index)*f+read(index+90)*(1-f)
   position.setXYZ(a,mix(j),1-uv.getY(a),.04+mix(j+1))
  }
  position.needsUpdate=true
  rawBack.value=t>.49
  leaf.map=t>.49?backTexture:sheet
  leaf.color.setScalar(1-.39*Math.sin(Math.PI*t))
  moving.visible=true
  shade.visible=moving.visible
  const wave=Math.sin(t*Math.PI)
  const sw=.051+.369*wave
  shade.position.set(Math.max(-1+sw*.5,Math.min(1-sw*.5,position.getX(uv.count-2)-sw*.32)),.5,.025)
  shade.scale.x=sw
  shade.material.opacity=.87*wave
 }
 // Match the final view in the room to the photograph on the verso of the turning sheet.
 function illustrate(image,compact){
  const ratio=(camera.right-camera.left)/(camera.top-camera.bottom)
  const w=.891*Math.min(1,ratio),h=.891*Math.min(1,1/ratio)
  backTexture=image
  image.repeat.set(-1/w,-1/h)
  image.offset.set(.5+.5/w,.5+.5/h)
  const photo=new T.Matrix4().makeOrthographic(-.5-.49*w,-.5+.49*w,.5+.49*h,.5-.49*h,.01,8)
  photograph.value=true
  if(!compact)mats.paperR.map=right
  return t=>{
   const q=T.MathUtils.smoothstep(t,0,1)
   const fold=T.MathUtils.smoothstep(t,.094,.851)
   for(let i=0;i<16;i++)camera.projectionMatrix.elements[i]=T.MathUtils.lerp(normal.elements[i],photo.elements[i],q)
   camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
   pop.draw(0,0,0,1-T.MathUtils.smoothstep(t,.021,.487))
   turn(fold)
   if(!rawBack.value)leaf.map=compact?right:under
   moving.visible=t>0
   if(!t)shade.visible=false
  }
 }
 function prepareTurn(forward,compact){
  let textReady=false,captionReady=false
  return progress=>{
   if(!textReady&&progress>=.19){
    if(forward)print(compact)
    else if(!compact)resting(false)
    if(forward||!compact)renderer.initTexture(forward?sheet:under)
    textReady=true
   }
   if(!compact&&!captionReady&&progress>=.61){
    leftPage(false)
    renderer.initTexture(caption)
    captionReady=true
   }
  }
 }
 function fold(back,compact,prepared=false){
  const before=mats.paperL.map
  rawLeft.value=false
  if(compact)mats.paperL.map=left
  else if(prepared){
   if(back)mats.paperR.map=under
   mats.paperL.map=caption
  }else leftPage()
  const {width,height}=renderer.domElement
  const w=Math.min(width,Math.round(height*.92),986),h=Math.min(height,1216)
  pop.draw(0,0,0,0)
  const old=renderer.toneMapping
  renderer.setViewport(0,0,w,h)
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderPaper(flatView)
  const ink=capture(renderer,w,h)
  renderer.toneMapping=old
  renderer.setViewport(0,0,width,height)
  ink.repeat.set(back?-1:1,-1);ink.offset.set(back?1:0,1)
  if(back){
   backTexture=ink
   mats.paperL.map=before
  }else{
   leftTexture=ink
   mats.paperL.map=ink
  }
  rawLeft.value=!!leftTexture
  pop.blank()
 }
 function renderPaper(view){
  // The room compositor disables automatic clearing. The front and back
  // impressions need independent depth and color, even within one frame.
  if(!renderer.autoClear)renderer.clear()
  renderer.shadowMap.needsUpdate=true
  renderer.render(space,view)
 }
 function draw(){
  const old=renderer.toneMapping
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderPaper(camera)
  renderer.toneMapping=old
  pop.label()
 }
 function preload(group){
  const old=renderer.toneMapping
  renderer.toneMapping=T.ACESFilmicToneMapping
  const ready=renderer.compileAsync(group,camera,space)
  renderer.toneMapping=old
  return ready
 }
 async function prime(portal){
  space.add(portal)
  camera.position.set(0,.5,4)
  pop.root.visible=true
  moving.visible=shade.visible=true
  await preload(space)
  draw()
  moving.visible=shade.visible=false
  portal.removeFromParent()
  pop.blank()
  camera.position.y=0
 }
 return {prime,illustrate,preload,prepareTurn,pop,draw,approach,leftPage,layout,turn,print,fold,resting,release,camera,crop}
}
