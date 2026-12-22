import {readFileSync} from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:2,height:2})
const load=async path=>{const b=readFileSync(path);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
for(const name of ['B1','B2','B3','B4','B5','B6','B7']){
 const {scene,animations}=await load('models/'+name+'.glb'),root=scene.children[0]
 const scale=1.51/Math.max(...new T.Box3().setFromObject(scene).getSize(new T.Vector3()).toArray())
 scene.updateMatrixWorld(true)
 const b=new T.Box3()
 console.log(name,scale.toFixed(2),root.rotation.toArray().slice(0,3),root.children.filter(o=>!o.name.startsWith('CAM')).map(o=>o.name+':'+b.setFromObject(o).getCenter(new T.Vector3()).multiplyScalar(scale).toArray().map(x=>x.toFixed(1)).join('/')).join(' '))
}
