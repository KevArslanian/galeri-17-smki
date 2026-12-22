import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
const dims=box=>[box.min,box.max].map(v=>v.toArray().map(x=>x.toFixed(2)).join(',')).join('  ')
for(const k of ['corridor/salon',...['S','E'].flatMap(q=>Array.from({length:8},(_,i)=>'gate/'+q+'0'+i))]){
 if(k==='gate/E00')continue
 const gl=await load('galeri/models/'+k+'.glb')
 let gate
 gl.scene.traverse(o=>{if(o.userData.gate)gate=JSON.parse(o.userData.gate);if(o.name.startsWith('PODIUM')){gl.scene.updateMatrixWorld(true);console.log(o.name,dims(new T.Box3().setFromObject(o)))}})
 if(!gate)continue
 const cam=gl.scene.getObjectByName('CAM');cam.parent.remove(cam)
 console.log(k,dims(new T.Box3().setFromObject(gl.scene)),gate.duration,gate.reveal)
}
