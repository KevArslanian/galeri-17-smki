import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
import assert from 'node:assert/strict'
const {scene,animations:[clip]}=await load('models/Iris.glb')
const mixer=new T.AnimationMixer(scene)
mixer.clipAction(clip).play()
const pos=t=>{
 mixer.setTime(t*(clip.duration-.0001))
 return scene.children.map(o=>o.quaternion.clone())
}
const [a,b,c,d,e]=[0,.5,1,.5,0].map(pos)
assert.deepEqual(b,d);assert.deepEqual(a,e);assert.equal(a.length,24)
const turns=a.map((q,i)=>Math.round(T.MathUtils.radToDeg(q.angleTo(c[i]))))
assert.ok(turns.every(t=>t===86))
console.log('Iris.glb',readFileSync('models/Iris.glb').length,'bytes',clip.tracks.length,'animated sectors',turns[0],'degrees per sector')
console.log('Forward, reverse, restore OK')
