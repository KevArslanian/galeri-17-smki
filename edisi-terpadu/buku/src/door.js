import * as T from 'three'
import {screen} from './city.js'
const ease=t=>{t=T.MathUtils.clamp(t,0,1);return t*t*(3-2*t)}
export function entrance(binder,p,image){
 const {pop,camera,crop}=binder
 const tram=p.k===2
 const left=pop.root.getObjectByName(tram?'tramDoor11-1':'leaf'+p.n+'L')
 const right=pop.root.getObjectByName(tram?'tramDoor111':'leaf'+p.n+'R')
 const startL=left.rotation.y,startR=right.rotation.y
 const {mesh,texture}=screen(image)
 const node=left.parent
 const scale=left.scale.clone()
 if(tram){
  mesh.position.set(.734,.405,.289)
  mesh.scale.set(.389,.583,1)
 }else{
  mesh.position.set(.27,.373,-.011).multiply(scale).applyQuaternion(left.quaternion).add(left.position)
  mesh.quaternion.copy(left.quaternion)
  mesh.scale.copy(scale)
 }
 node.add(mesh)
 mesh.updateWorldMatrix(true,false)
 const project=(x,y)=>mesh.localToWorld(new T.Vector3(x,y,0)).project(camera)
 const point=project(0,0)
 const a=project(.27,0).sub(point),b=project(0,.365).sub(point)
 const power=1.13*Math.max((Math.abs(a.x)+Math.abs(a.y)),Math.abs(b.x)+Math.abs(b.y))/Math.abs(a.x*b.y-b.x*a.y)
 const lx=left.position.x,rx=right.position.x
 return {
  move(t){
   const open=ease((t-.234)/.436)
   if(tram){
    left.position.x=lx-open*.117
    right.position.x=rx+open*.117
   }else{
    left.rotation.y=startL-open*1.531
    right.rotation.y=startR+open*1.531
   }
   mesh.material.uniforms.close.value=ease((t-.602)/.231)
   crop(point,power,ease(t))
  },
  dispose(){
   left.rotation.y=startL;right.rotation.y=startR
   left.position.x=lx;right.position.x=rx
   mesh.removeFromParent()
   mesh.material.uniforms.view.value=null;texture.dispose()
  }
 }
}
