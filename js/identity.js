import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export function badge(model,textures){
 const frame=new T.Group()
 frame.name='P17_Buckle'
 model.add(frame)
 for(const k of ['H01_Stand','H06'])model.getObjectByName(k).visible=false
 const jaw=model.getObjectByName('H01_Jaw')
 jaw.scale.set(.65,.77,.75);jaw.position.y=2.515
 const metal=new T.MeshStandardMaterial({color:0xaaaaa7,roughness:.22,metalness:.94})
 const black=new T.MeshStandardMaterial({color:0x111110,roughness:.39,metalness:.38})
 model.traverse(o=>{
  let m=o.material
  if(!m)return
  if(m.name==='P17_Front'){m.map=textures.p17;m.roughness=.41;m.metalness=0;m.metalnessMap=null;m.roughnessMap=null}
  if(m.name==='P17_Contact'){m.color.set(0xe4bd73);m.roughness=.26}
  if(m.name==='P17_Film'){m.opacity=.13;m.depthWrite=false}
 })
 function part(geo,mat,x,y,z){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);frame.add(m);return m}
 function bar(w,h,d,x,y,z,mat,r=.01){return part(new RoundedBoxGeometry(w,h,d,3,r),mat,x,y,z)}
 bar(.43,.16,.119,0,2.48,0,black,.04)
 bar(.32,.068,.091,0,2.592,0,metal)
 for(let i of [-1,1]){
  bar(.036,.24,.053,.143*i,2.695,0,metal)
  const pin=part(new T.CylinderGeometry(.032,.032,.014,32),metal,.139*i,2.478,.065)
  pin.rotation.x=Math.PI/2
 }
 const span=part(new T.CylinderGeometry(.029,.029,.331,32),metal,0,2.807,0);span.rotation.z=Math.PI/2
 const strap=new T.MeshStandardMaterial({map:textures.strap,side:T.DoubleSide,roughness:.83,metalness:0})
 function weave(knots,twist,side){
  let path=new T.CatmullRomCurve3(knots.map(p=>new T.Vector3(...p))),verts=[],uv=[],indices=[]
  for(let j=0;j<=130;j++){
   let t=j/130,o=path.getPointAt(t),dir=path.getTangentAt(t),ax=new T.Vector3().crossVectors(dir,new T.Vector3(0,0,1)).normalize().applyAxisAngle(dir,twist(t)),norm=new T.Vector3().crossVectors(ax,dir)
   for(let i=0;i<=20;i++){
    let u=i/20
    let a=o.clone().addScaledVector(ax,(u-.5)*(.247+.17*Math.min(t*9,1))).addScaledVector(norm,.006*Math.sin(Math.PI*u)-.004*Math.cos(Math.PI*i))
    verts.push(...a.toArray());uv.push(u,1-t*2.8)
    if(i*j){let l=j*21+i;indices.push(l-22,l-21,l,l-22,l,l-1)}
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
  part(g,strap,0,0,0).name='Woven_'+side
 }
 weave([[0,2.77,-.038],[.02,3.12,-.1],[-.14,3.45,-.27],[-1.06,4,-.45],[-1.6,4.65,.08],[-.8,5.9,.51],[.25,7.5,.2]],t=>-.4*Math.sin(t*8)+2.3*t,'left')
 weave([[0,2.78,.044],[.02,3.12,.02],[.266,3.5,-.04],[.32,3.95,-.3],[.25,4.4,-.2],[.68,5.3,.07],[1.9,7.5,.15]],t=>.8*Math.sin(t*7.2)+1.7*t,'right')
 bar(.39,.12,.19,.02,3.04,-.034,black,.026)
 for(let j=-7;j<=7;j++)bar(.009,.085,.008,.02+.022*j,3.04,.064,metal)
 return frame
}
