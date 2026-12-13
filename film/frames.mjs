import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {build,pose,fit} from '../js/rig.js'
global.self=globalThis
global.createImageBitmap=async blob=>{
 const data=execFileSync('python3',['-c','import sys,struct,io; from PIL import Image; i=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB");i.thumbnail((1600,1600));sys.stdout.buffer.write(struct.pack("ii",*i.size)+i.tobytes())'],{input:Buffer.from(await blob.arrayBuffer()),maxBuffer:16777216})
 return {width:data.readInt32LE(),height:data.readInt32LE(4),pixels:data.subarray(8)}
}
const f=v=>Buffer.from(new Float32Array(v).buffer)
const manifest=[]
for(const key of process.argv.slice(2)){
 const src=fs.readFileSync('models/'+key+'.glb')
 const gl=await new GLTFLoader().parseAsync(src.buffer.slice(src.byteOffset,src.byteOffset+src.byteLength),'')
 const cover=process.env.COVER==='yes' && key==='H'
 let tex
 if(cover){tex={};for(let k of ['p17','strap'])tex[k]=new T.Texture(await createImageBitmap(new Blob([fs.readFileSync('data/'+k+'.jpg')])))}
 const rig=build(gl,key,tex),cam=new T.PerspectiveCamera(33,1,.01,100)
 const clips=rig.acts, seq=({B1:["ExtendTray","RotateFilter","AlignRecords","StallReader","RestoreFeed"],B4:["UnrollPlan","OpenFolder"]})[key]||Object.keys(clips), mes=[],geo=[],frames=[]
 rig.root.traverseVisible(m=>{
 if(!m.isMesh)return
 let g=m.geometry,p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,i=g.index?.array||Array.from({length:p.count},(_,j)=>j),mat=m.material,img=mat.map?.image
 if(!n){g.computeVertexNormals();n=g.attributes.normal}
 const v=new Float32Array(p.count*9)
 for(let j=0;j<p.count;j++)v.set([p.getX(j),p.getY(j),p.getZ(j),n.getX(j),n.getY(j),n.getZ(j),uv?.getX(j)||0,uv?.getY(j)||0,0],9*j)
 geo.push(f([p.count,i.length,m.isSkinnedMesh?1:0,mat.opacity,...mat.color.toArray(),mat.metalness||0,mat.roughness??.5,...(mat.emissive?.toArray()||[0,0,0]),img?.width||0,img?.height||0]),img?.pixels||Buffer.alloc(0),Buffer.from(v.buffer),Buffer.from(new Uint32Array(i).buffer))
 mes.push(m)
 })
 const fps=25,gap=key==='H'?40:key==='B7'?24:34, total=cover?90:seq.length*gap+50
 let info={key,total,seq,gap}
 manifest.push(info)
 console.log(key,mes.length,total,seq.join(' '))
 const ease=x=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,x))))/2
 for(let t=0;t<total;t++){
 let p=t/(total-1), start=20,values={}
 seq.forEach((name,j)=>{values[name]=ease((t-start-gap*j)/(gap*.78))*(1-ease((t-total+24)/22))})
 if(cover)values={};let idx=Math.max(0,Math.floor((t-start)/gap))
 pose(rig,values,{answer:ease((t-118)/23),s:idx%8,a:2,b:2+ease((t-25)/20),session:ease(p)*6,sel:Math.round(92*ease(p)),sample:ease((t-5)/15),seen:idx+1,doc:ease(p)*3,order:idx%5,update:Math.min(1,Math.max(0,(t-start-gap*idx)/16))})
 fit(rig,cam,1,(ease(p)*2-1)*.46,Math.sin(p*6.28)*.07,key==="H"?0:-.055+ease(p)*.045)
 if(cover)fit(rig,cam,16/9,.27*Math.sin(2*Math.PI*p)*Math.exp(-p*1.3),-.05*Math.sin(2*Math.PI*p),.48*(1-ease(p*1.6)))
 rig.root.updateMatrixWorld(true);cam.updateMatrixWorld(true)
 const vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 const mats=mes.map(m=>m.matrixWorld.elements)
 frames.push(f([cover?280:548,...vp.elements,...cam.position.toArray(),...mats.flat()]))
 for(const m of mes)if(m.isSkinnedMesh){
  m.skeleton.update()
  let p=m.geometry.attributes.position,normal=m.geometry.attributes.normal,uv=m.geometry.attributes.uv,v=new Float32Array(9*p.count)
  for(let j=0;j<p.count;j++){
   const x=m.getVertexPosition(j,new T.Vector3())
   const n=new T.Vector3().fromBufferAttribute(normal,j).multiplyScalar(.01).add(new T.Vector3().fromBufferAttribute(p,j))
   m.applyBoneTransform(j,n);n.sub(x).normalize();v.set([...x.toArray(),...n.toArray(),uv?.getX(j)||0,uv?.getY(j)||0,0],9*j)
  }
  frames.push(Buffer.from(v.buffer))
 }
 }
 const file=cover?'Jacket':key;fs.writeFileSync('qa/cache/'+file+'.bin',Buffer.concat([f([mes.length,total]),...geo,...frames]))
 fs.writeFileSync('qa/cache/'+file+'.json',JSON.stringify(info))
}
