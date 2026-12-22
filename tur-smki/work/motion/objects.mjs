import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
for(const name of ['H','B1','B2','B3','B4','B5','B6','B7']){
 const {scene}=await load('models/'+name+'.glb'),root=scene.children[0]
 console.log(name,root.children.filter(o=>!o.name.startsWith('CAM')).map(o=>o.name+'('+o.children.length+')').join(' '))
 for(const o of root.children)if(['B21','B31','B71','B42','B61','B1_Static','B65','B33','B51_HR'].includes(o.name))console.log(' ',o.name,o.children.slice(0,6).map(c=>c.name).join(' '))
}
