import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
const gl=await load('models/B7.glb')
console.log(gl.animations.map(a=>[a.name,a.duration,a.tracks.length,a.tracks[0].name]))
let zone=gl.scene.getObjectByName('Z01'); console.log(zone.children.map(o=>o.name).slice(0,14),zone.scale.toArray())
for(let track of gl.animations.flatMap(a=>a.tracks).filter(t=>t.name.includes("Z01")).slice(0,6)){
 console.log(track.name,track.values.slice(0,3),track.values.slice(-3))
}
