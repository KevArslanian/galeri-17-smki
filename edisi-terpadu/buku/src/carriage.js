import * as T from 'three'
import {buildSet} from './workshop.js'
import {buildPortal,screen,frameTexture} from './city.js'
import {arrivalView} from './entrance-view.js'

const {lerp,smoothstep:ease}=T.MathUtils
export function aboard(mats,renderer,environment,town){
 const carriage=buildSet('carriage',mats)
 const {parts}=carriage
 const cab=new T.Scene(),eye=new T.PerspectiveCamera(54,1,.011,32)
 cab.environment=environment
 cab.environmentIntensity=.418
 cab.background=new T.Color(0x244343)
 cab.fog=new T.FogExp2(0x925739,.039)
 const sun=new T.HemisphereLight(0xffeed3,0x9c5931,1.38)
 cab.add(carriage.root,sun)
 for(let i=0;i<4;i++){
  const bulb=new T.PointLight(0xffc381,5.4,4.61,1.73)
  bulb.position.set(0,2.548,1.1+i*2.2)
  cab.add(bulb)
 }
 const crown=new T.PointLight(0xffde96,3.9,3.55)
 crown.position.set(-.735,1.63,1.545)
 cab.add(crown)
 const straps=Object.entries(parts).filter(([name])=>name.startsWith('loop')).map(([,o])=>o)
 const tram=town.parts.tram
 const door=screen(frameTexture(renderer)).mesh
 tram.add(door)
 door.position.set(.734,.405,.289)
 door.scale.set(.389,.583,1)
 const exit=buildPortal()
 exit.position.set(0,1.27,-.084)
 exit.scale.set(4.24,3.54,1)
 exit.material.uniforms.view.value=frameTexture(renderer)
 exit.material.uniforms.close.value=1
 exit.material.uniforms.size.value.set(renderer.domElement.width,renderer.domElement.height)
 cab.add(exit)
 const view=arrivalView(),aspect=renderer.domElement.width/renderer.domElement.height
 const fov=aspect<.88?67:55
 const snap=surface=>renderer.copyFramebufferToTexture(surface.material.uniforms.view.value)
 function inside(t){
  const u=(t-.094)/.556
  const roll=Math.sin(Math.PI*u)
  parts.avenue.position.z=-8*(1-ease(t,.088,.438))
  const open=ease(t,.424,.627)
  for(const k of [-1,1])parts['cab'+k].position.x=k*1.115*open
  for(const grip of straps)grip.rotation.z=.107*roll*Math.sin(7.9*u+grip.position.z*.38)
  eye.aspect=aspect
  eye.position.set(.275*Math.sin(u*5.59)*roll,1.39+.239*roll,8.46-8.226*u)
  eye.lookAt(0,1.357,0)
  eye.rotateZ(.031*roll*Math.cos(u*6.2))
  eye.fov=fov+roll*4.5
  eye.updateProjectionMatrix()
  const old=renderer.toneMapping
  renderer.toneMapping=T.ACESFilmicToneMapping
  if(!renderer.autoClear)renderer.clear()
  renderer.render(cab,eye)
  renderer.toneMapping=old
 }
 return {
  prepare:async()=>{
   const old=renderer.toneMapping
   renderer.toneMapping=T.ACESFilmicToneMapping
   const ready=renderer.compileAsync(cab,eye)
   renderer.toneMapping=old
   await ready
   inside(.094);snap(door)
  },
  frame(t,draw,final){
   if(t<.231){
    if(t>.094){inside(t);snap(door)}
    const u=ease(t,0,.248)
    const open=ease(t,.008,.164)
    tram.position.x=-.734
    for(const k of [-1,1]){
     const half=town.parts['tramDoor11'+k]
     half.position.x=half.userData.rest.x+k*.12*open
    }
    door.material.uniforms.close.value=ease(t,.071,.175)
    draw([0,lerp(view[1],.458,u),lerp(view[2],2.957,u),0,.457,2.919,lerp(view[6],fov,ease(t,0,.22)),0,0])
    return
   }
   if(t>.424){
    const u=ease(t,.503,.947)
    const push=ease(t,.421,.702)
    const crane=ease(t,.581,.99)
    tram.position.x=-3.875+3.875*ease(t,.597,.977)
    const near=[1.49-3.256*push,1.014+.71*push,5.382-.85*push,-.151,1.397+1.467*push,0,fov+push*9,0,0]
    draw(near.map((x,i)=>lerp(x,final[i],i===0?u:crane)),ease(t,.799,1))
    if(t>=.65)return
    snap(exit)
   }
   inside(t)
  },
  dispose(){
   for(const k of [-1,1]){
    const half=town.parts['tramDoor11'+k]
    half.position.copy(half.userData.rest)
   }
   for(const mesh of [door,exit]){
    mesh.removeFromParent()
    mesh.material.uniforms.view.value.dispose()
    mesh.material.uniforms.view.value=null
   }
   exit.geometry.dispose();exit.material.dispose()
   carriage.dispose()
  }
 }
}
