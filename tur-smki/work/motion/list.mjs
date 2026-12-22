import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
for(const name of ['H','B1','B2','B3','B4','B5','B6','B7']){
 const {scene}=await load('models/'+name+'.glb')
 console.log(name,'roots',scene.children.map(o=>[o.name,o.children.length]).slice(0,18))
 const walk=(g)=>{for(const o of g.children)if(o.children.length>1&&o.children.some(c=>c.isMesh||c.children.length)&&o.children.length>3) console.log(o.name,o.children.length,o.children.slice(0,5).map(c=>c.name).join(' '));else if(o.children.length)walk(o)}
 walk(scene)
}
