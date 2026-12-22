import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
const gl=await load('galeri/models/gate/S07.glb')
gl.scene.traverse(o=>{if(o.material?.name==='S07_Map'){const uv=o.geometry.attributes.uv;console.log(o.name, o.material.uuid.slice(0,8),Array.from(uv.array).slice(0,8))}})
