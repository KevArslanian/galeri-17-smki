// Checks a gate GLB against GATE_CONTRACT.md without a 3D library: reads the JSON chunk and accessor bounds only.
import {readFileSync,statSync} from 'node:fs'
const file=process.argv[2]
if(!file){console.error('usage: node check_gate.mjs <file.glb> [--bench]');process.exit(2)}
const bench=process.argv.includes('--bench')
const buf=readFileSync(file),size=statSync(file).size
if(buf.readUInt32LE(0)!==0x46546c67){console.error('not a GLB');process.exit(1)}
const json=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString('utf8'))
const nodes=json.nodes??[],meshes=json.meshes??[],acc=json.accessors??[],mats=json.materials??[]
const problems=[]
const named=n=>nodes.filter(x=>x.name===n)
const cam=named('CAM'),win=named('WINDOW')
if(cam.length!==1||cam[0].camera===undefined)problems.push('need exactly one node CAM carrying a camera')
else{
 const c=json.cameras[cam[0].camera]
 const fov=c.perspective?.yfov*180/Math.PI
 if(!(Math.abs(fov-65)<1.5))problems.push('CAM vertical fov is '+fov?.toFixed(1)+', expected 65')
}
if(win.length!==1||win[0].mesh===undefined)problems.push('need exactly one mesh node WINDOW')
else if(!meshes[win[0].mesh].primitives.every(p=>mats[p.material]?.name==='WINDOW'))problems.push('WINDOW mesh must use the material WINDOW')
let tris=0
for(const m of meshes)for(const p of m.primitives){
 const n=p.indices!==undefined?acc[p.indices].count:acc[p.attributes.POSITION].count
 tris+=n/3
}
// A mesh used by several nodes is drawn several times.
const uses=new Map();for(const n of nodes)if(n.mesh!==undefined)uses.set(n.mesh,(uses.get(n.mesh)||0)+1)
let drawn=0
meshes.forEach((m,i)=>{for(const p of m.primitives){const n=p.indices!==undefined?acc[p.indices].count:acc[p.attributes.POSITION].count;drawn+=n/3*(uses.get(i)||0)}})
const clip=(json.animations??[]).find(a=>a.name==='gate')
let duration=0,camAnimated=false
if(!clip)problems.push('no animation named gate')
else{
 for(const s of clip.samplers)duration=Math.max(duration,acc[s.input].max?.[0]??0)
 const ci=nodes.indexOf(cam[0])
 camAnimated=clip.channels.some(c=>c.target.node===ci)
 if(!camAnimated)problems.push('CAM is not animated in the gate clip')
}
let extras=null
for(const n of nodes){const g=n.extras?.gate;if(g){extras=typeof g==='string'?JSON.parse(g):g;break}}
if(!extras)problems.push('no extras.gate on any node')
else{
 for(const k of ['code','duration','reveal','windowAspect','motion'])if(extras[k]===undefined)problems.push('extras.gate.'+k+' missing')
 if(extras.windowAspect<1.5||extras.windowAspect>1.9)problems.push('windowAspect outside 1.5 to 1.9')
 if(clip&&Math.abs(extras.duration-duration)>.05)problems.push('extras duration '+extras.duration+' differs from clip '+duration.toFixed(2))
 if(extras.reveal&&!(extras.reveal[0]<extras.reveal[1]&&extras.reveal[1]<=duration+.01))problems.push('reveal span is not inside the clip')
}
const limit=bench?1024*1024:700*1024
if(size>limit)problems.push('file is '+(size/1024).toFixed(0)+' KB, limit '+limit/1024+' KB')
if(drawn>80000)problems.push('triangles drawn '+Math.round(drawn)+' > 80000')
if(mats.length>14)problems.push(mats.length+' materials > 14')
const images=(json.images??[]).map(i=>i.mimeType)
console.log(JSON.stringify({file,sizeKB:+(size/1024).toFixed(0),triangles:Math.round(tris),trianglesDrawn:Math.round(drawn),materials:mats.length,images,clip:clip&&{duration:+duration.toFixed(3),channels:clip.channels.length},camAnimated,extras,nodes:nodes.map(n=>n.name).filter(Boolean).slice(0,60)},null,1))
if(problems.length){console.error('CONTRACT BROKEN:\n- '+problems.join('\n- '));process.exit(1)}
console.log('OK')
