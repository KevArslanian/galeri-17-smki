import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
const gl=await load('models/Iris.glb')
console.log(gl.scene.children.length,gl.scene.children[0].children.map(p=>p.material.name),gl.animations.map(a=>[a.name,a.duration,a.tracks.length]))
