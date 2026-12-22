import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
import assert from 'node:assert/strict'
const file='galeri/models/corridor/shutters.glb'
const {scene,animations:[clip]}=await load(file)
const engine=new T.AnimationMixer(scene)
engine.clipAction(clip).play()
const plates=scene.children.filter(o=>o.name.includes('Panel_'))
assert.equal(plates.length,12)
assert.equal(clip.tracks.length,12)
let tris=0
scene.traverse(o=>{if(o.isMesh)tris+=o.geometry.index.count/3})
console.log(file,readFileSync(file).length,'bytes,',tris,'triangles,',clip.name,clip.tracks.length,'tracks')
const angles=(t)=>{
 engine.setTime((clip.duration-.0001)*t)
 return plates.map(o=>T.MathUtils.radToDeg(2*Math.acos(o.quaternion.w)))
}
let states=[0,.5,1,.5,0].map(t=>{let q=angles(t);console.log(t,q.map(a=>a.toFixed(1)).join(' '));return q})
assert.deepEqual(states[0],states[4]);assert.deepEqual(states[1],states[3])
assert.ok(states[0].every((a,i)=>a===0&&states[1][i]>0&&states[2][i]>states[1][i]))
console.log('Verified 12 tracks, forward and reverse')
