import * as T from 'three'
import {lettering} from './atlas.js'
import {gunzipSync} from 'three/addons/libs/fflate.module.js'
import {textures} from '../generated/textures.js'

const stock = new Map()
const pending = new Map()
window.folioAsset = async (name, data) => {
  const task=pending.get(name)
  if(task)task.loading=true
  try {
    const packed=Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))
    const raw=typeof DecompressionStream==='function'
      ? new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
      : gunzipSync(packed)
    stock.set(name,raw)
  } catch(error){
    pending.get(name)?.reject(error)
    pending.delete(name)
    return
  }
  pending.get(name)?.resolve()
  pending.delete(name)
}
export function fetchSet(name,base='sets/') {
  if (stock.has(name)) return Promise.resolve()
  if (pending.has(name)) return pending.get(name).promise
  const task = {}
  task.promise = new Promise((resolve,reject)=>{
    task.resolve=resolve
    const script=document.createElement('script')
    script.src=base+name+'.js'
    script.onload=()=>{script.remove();if(!task.loading)script.onerror()}
    script.onerror=()=>{pending.delete(name);reject(Error(name))}
    document.head.append(script)
  })
  pending.set(name,task)
  return task.promise
}
const linear = Float32Array.from({length:256},(_,i)=> i<11 ? i/3294.6 : ((i/255+.055)/1.055)**2.4)
const half = T.DataUtils.fromHalfFloat
function unpack(bytes,ptr,count,min,size) {
  const view=new DataView(bytes.buffer,bytes.byteOffset+ptr,16*count)
  const xyz=new Float32Array(count*3), normals=new Int8Array(count*3), colors=new Float32Array(count*3), uv=new Float32Array(count*2)
  for(let i=0; i<count; i++){
    const p=i*16
    for(let j=0;j<3;j++){
      xyz[3*i+j]=min[j]+size[j]*view.getUint16(p+2*j,true)/65535
      normals[3*i+j]=view.getInt8(p+6+j)
      colors[3*i+j]=linear[view.getUint8(p+9+j)]
    }
    uv[i*2]=half(view.getUint16(p+12,true))
    uv[i*2+1]=half(view.getUint16(p+14,true))
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(xyz,3))
  geo.setAttribute('normal',new T.BufferAttribute(normals,3,true))
  geo.setAttribute('color',new T.BufferAttribute(colors,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  return geo
}
export function buildSet(name,materials){
  const bytes=stock.get(name)
  const length=new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true)
  let ptr=length+4
  const {nodes,chunks,motion}=JSON.parse(new TextDecoder().decode(bytes.subarray(4,ptr)))
  const groups=[], parts={}
  const letteringMat=motion?.labels?.length?lettering(motion.labels):null
  for(const [id,up,matrix] of nodes){
    const g=new T.Group()
    g.name=id
    g.applyMatrix4(new T.Matrix4().set(...matrix))
    if(up>=0)groups[up].add(g)
    groups.push(g)
    g.userData.rest=g.position.clone()
    g.userData.rot=g.rotation.clone()
    g.userData.scale=g.scale.clone()
    parts[id]=g
  }
  for(const [pid,kind,count,n,lo,sz] of chunks){
    const geo=unpack(bytes,ptr,count,lo,sz)
    ptr+=16*count
    const Type=count<65536?Uint16Array:Uint32Array
    geo.setIndex(new T.BufferAttribute(new Type(bytes.buffer,bytes.byteOffset+ptr,n).slice(),1))
    ptr=(ptr+n*Type.BYTES_PER_ELEMENT+3)&~3
    const mat=kind==='signage'?letteringMat:materials[kind]
    if(!mat) throw Error('Bahan belum tersedia '+kind)
    const mesh=new T.Mesh(geo,mat)
    mesh.name=kind
    mesh.castShadow=!mat.transparent&&!mat.isMeshBasicMaterial&&!mat.userData.decal
    mesh.receiveShadow=true
    groups[pid].add(mesh)
  }
  return {root:groups[0],parts,motion,dispose(){groups[0].removeFromParent();letteringMat?.map.dispose();letteringMat?.dispose()
    groups[0].traverse(o=>o.geometry?.dispose())}}
}
export function canvasMap(w,h,color=true){
  const element=document.createElement('canvas')
  element.width=w; element.height=h
  const map=new T.CanvasTexture(element)
  map.flipY=false
  if(color)map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return map
}
export function update(map,draw) {
  const c=map.image.getContext('2d')
  c.save()
  c.clearRect(0,0,c.canvas.width,c.canvas.height)
  draw(c,c.canvas.width,c.canvas.height)
  c.restore()
  map.needsUpdate=true
}
export async function surfaces(){
  const loader=new T.TextureLoader()
  const tex={}
  await Promise.all(Object.entries(textures).map(async ([id,src])=>{
    const t=await loader.loadAsync(src)
    t.wrapS=t.wrapT=T.RepeatWrapping
    t.anisotropy=4
    t.flipY=false
    tex[id]=t
  }))
  tex.city.colorSpace=T.SRGBColorSpace
  const lit=(intensity,color=0xffffff)=>new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(color).multiplyScalar(intensity)})
  const base=(values={})=>new T.MeshStandardMaterial({vertexColors:true,...values})
  const mats={
    day:lit(3.7),window:base({metalness:.41,roughness:.16}),
    bulb:lit(4),lit:lit(1.68),
    skyline:new T.MeshBasicMaterial({map:tex.city,color:new T.Color(1.25,1.3,1.4)}),
    edges:base({color:0xead3a2,map:tex.edge,roughness:.88,bumpMap:tex.edge,bumpScale:.002}),
  }
  const specs={
    wood:['walnut',.58,.045,1.1,1.1,.84],
    plank:['walnut',.48,.06,.124,.322,.74],
    cloth:['weave',.91,0,3.3,3.3,.8],
    paper:['fibre',.83,0,1.85,1.85,.44],
    leather:['hide',.51,.08,1.4,1.4,.65],
    stucco:['fibre',.91,0,.68,.68,1.6],
    paint:['grain',.63,.06,1.98,1.98,.36],
    enamel:['grain',.24,.18,1.85,1.85,.16],
    metal:['grain',.32,.81,2.1,2.1,.65]
  }
  for(const [key,[id,roughness,metalness,x,y,strength]] of Object.entries(specs)){
    const grain=tex[id].clone()
    grain.repeat.set(x,y)
    if(key==='plank')grain.offset.set(.5,.55)
    const m=base({normalMap:grain,normalScale:new T.Vector2(strength,strength),roughness,metalness})
    // The blue channel stores albedo variation. The hidden Z normal is reconstructed from RG.
    m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
        vec3 grain=texture2D(normalMap,vNormalMapUv).rgb;
        vec2 slope=(grain.rg*2.0-1.0)*normalScale;
        normal=normalize(tbn*vec3(slope,1.0));
        diffuseColor.rgb*=max(.08,1.0+(grain.b-.84)*1.92);
        roughnessFactor=clamp(roughnessFactor+.27*(.86-grain.b),.08,1.0);
      `)
    }
    mats[key]=m
  }
  return mats
}
export function reflection(renderer,scene){
  const w=384,h=192
  const data=new Float32Array(w*h*4)
  const p=new T.Vector3()
  const panels=[
    [-.6,.67,-.3,.6,.49,4.3,3.5,2.15], [.83,.14,-.48,.24,.76,1.9,2.6,3.3],
    [.14,.42,.87,.25,.64,1.35,1.1,.83],[-.92,-.25,.23,.12,.62,1.6,.72,.23],
    [-.22,.09,-.94,.44,.15,1.9,1.15,.33],[.4,.82,.39,.15,.65,3.2,2.47,1.69]]
  for(let j=0;j<h;j++) for(let i=0;i<w;i++){
    const a=(i/w-.5)*Math.PI*2,b=(j/h-.5)*Math.PI
    p.set(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b))
    const k=(i+j*w)*4,level=Math.max(0,p.y)
    data[k]=.069+.126*level;data[k+1]=.038+.146*level;data[k+2]=.021+.191*level;data[k+3]=1
    for(const [x,y,z,l,d,r,g,blue] of panels){
      if(Math.abs(p.y-y)<d/2&&Math.hypot(p.x-x,p.z-z)<l){
        data[k]+=r;data[k+1]+=g;data[k+2]+=blue
      }
    }
  }
  const map=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType)
  map.mapping=T.EquirectangularReflectionMapping
  map.needsUpdate=true
  const generator=new T.PMREMGenerator(renderer)
  scene.environment=generator.fromEquirectangular(map).texture
  scene.environmentIntensity=.58
  map.dispose();generator.dispose()
}
