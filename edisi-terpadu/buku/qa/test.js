import {clockwork,coverView,crane} from '../src/clockwork.js'
import {register,order} from '../src/print.js'
import * as T from 'three'
import {surfaces,fetchSet,buildSet} from '../src/workshop.js'
import {lightStudio} from '../src/light.js'
async function start(){
 const query=new URLSearchParams(location.search)
 const renderer=new T.WebGLRenderer({canvas:document.querySelector('#world'),antialias:true,powerPreference:'high-performance'})
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,innerWidth/innerHeight,.018,160)
 const names=(query.get('sets')||'city,hall').split(',')
 const [mats]=await Promise.all([surfaces(),...names.map(name=>fetchSet(name)),document.fonts.load('600 16px Index'),document.fonts.load('italic 16px Folio')])
 const light=lightStudio(renderer,scene,camera)
 if(names.includes('shop')){
  register(mats)
  order(mats,4,2)
 }
 const sets=names.map(k=>buildSet(k,mats))
 for(const set of sets){set.parts.skylight?.traverse(o=>o.castShadow=false);scene.add(set.root)}
 const diorama=names.includes('city')?clockwork(sets[0]):null
 Object.assign(window,{diorama,coverView,crane,T,sets,mats,light,renderer,scene,camera})
 light.resize(innerWidth,innerHeight,!query.has('lite'))
 window.shot=([x,y,z,a,b,c,fov,dof=0])=>{
  camera.position.set(x,y,z)
  const at=new T.Vector3(a,b,c)
  camera.lookAt(at)
  camera.fov=fov
  camera.updateProjectionMatrix()
  const d=camera.position.distanceTo(at)
  light.render(d,dof,.016)
 }
 window.shot([3,6,14,0,.56,0,32])
 document.body.replaceChildren(renderer.domElement);document.body.className=''
 document.body.dataset.ready=1
}
start()
