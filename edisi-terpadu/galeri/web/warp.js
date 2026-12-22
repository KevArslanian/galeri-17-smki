import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {loadModel,mobile} from '../../js/model-bytes.js'
import card from '../models/warp/CARD.glb'

// The two WebGL contexts sample the same flight, including when the visitor goes back.
export const crossingTime=.58,runUp=1.44,extra=1.04
export const duration=atrium=>(atrium?4.45:3.36)-extra
const path=`
 uniform float t,speed,distanceTravelled,fade;
 uniform vec2 center;
 attribute vec4 seed;
 varying float light;
 vec3 flight(float z,float angle,float radius){
  float turn=angle+t*.98+z*(.008+.028*speed);
  float clear=-z*(.17+.16*smoothstep(.17,.46,t));
  return vec3(sqrt(clear*clear+radius*radius)*vec2(cos(turn),sin(turn)),z);
 }
 vec4 project(vec3 p){
  vec4 clip=projectionMatrix*vec4(p,1.);
  clip.xy+=center*clip.w;
  return clip;
 }
 float depthAt(float d){return -17.+mod(seed.y*17.+d,17.);}
 float visibility(float z){
  return smoothstep(-17.,-13.,z)*(1.-smoothstep(-2.5,-.9,z))*fade;
 }
`
const paper=`
 ${path}
 varying vec2 face;
 varying float shade;
 void main(){
  float z=depthAt(distanceTravelled);
  float a=seed.x*6.283185,r=1.02+seed.z*2.63+smoothstep(.63,.95,t)*2.2;
  vec3 p=flight(z,a,r);
  vec2 n=normalize(p.xy);
  float s=(2.35+seed.w*2.24)*(.78+.22*smoothstep(.42,.84,t));
  vec3 q=position*s;
  float f=smoothstep(.57,.97,speed);
  float theta=(seed.y-.5)*1.1+t*(seed.w-.5)*4.;
  vec2 xy=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q.xy;
  vec3 edge=vec3(vec2(-n.y,n.x)*q.y*.29-n*q.z,q.x*5.8);
  p+=mix(vec3(xy,q.z),edge,f);
  float cell=floor(seed.w*8.);
  face=(uv+vec2(mod(cell,4.),floor(cell*.25)))*vec2(.25,.5);
  light=visibility(z)*smoothstep(.015,.14,t)*(.84+.16*sin(a+t*11.));
  shade=.55+.45*abs(cos(theta));
  gl_Position=project(p);
 }`
const dust=`
 ${path}
 varying vec2 v;
 varying float hue;
 void main(){
  float z=depthAt(distanceTravelled*(.68+seed.z*.64));
  float a=seed.x*6.283185;
  float radius=(1.16+seed.z*2.48)*(.74+.26*smoothstep(.1,.45,t))+1.75*smoothstep(.6,.97,t);
  float len=.044+(.12+seed.w*3.1)*speed*speed;
  vec3 p=flight(z-uv.y*len,a-.13*uv.y*speed*seed.w,radius);
  vec2 tangent=normalize(vec2(-p.y,p.x));
  p.xy+=tangent*position.x*(.011+.051*seed.w*seed.w);
  v=uv;
  hue=seed.z;
  light=visibility(z)*(.32+.68*seed.w);
  gl_Position=project(p);
 }`

export async function warpField(){
 const {scene:rig}=await loadModel(new GLTFLoader(),card)
 let src;rig.traverse(o=>{if(o.isMesh)src=o})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.05,26),size=new T.Vector2()
 const u={atlas:{value:src.material.map},center:{value:new T.Vector2()},t:{value:0},speed:{value:0},distanceTravelled:{value:0},fade:{value:0}}
 let seed=17
 const random=()=>(seed=seed*16807%2147483647)/2147483647
 function batch(source,count,vertexShader,fragmentShader,blending){
  const geo=new T.InstancedBufferGeometry()
  geo.index=source.index
  for(const k of ['position','uv'])geo.setAttribute(k,source.getAttribute(k))
  geo.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:count*4},random),4))
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:u,side:T.DoubleSide,depthWrite:false,depthTest:false,transparent:true,blending})
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false;scene.add(mesh)
  return geo
 }
 const sheets=batch(src.geometry,148,paper,`
  varying vec2 face;varying float light,shade;uniform sampler2D atlas;uniform float speed;
  void main(){
   vec4 c=texture2D(atlas,face);
   gl_FragColor=vec4(mix(c.rgb*shade,vec3(1.,.50,.115),speed*speed),c.a*light);
   #include <colorspace_fragment>
  }`,T.NormalBlending)
 // The glowing dust follows the ring on the reader, then spreads out past the camera.
 const sparks=batch(new T.PlaneGeometry(),5100,`
  ${path}
  varying vec2 v;
  varying float hue;
  void main(){
   float a=seed.x*6.283185;
   float wind=smoothstep(.12,.77,t);
   float angle=a+wind*(1.06+seed.y*.8);
   float drift=(seed.z+seed.y-1.);
   float r=1.32+sin(3.*angle+wind*7.)*.094+drift*(.32+wind*1.72)+2.2*wind*wind;
   float z=-6.6+wind*7.2+(seed.w-.5)*(.63+wind);
   vec2 tangent=vec2(-sin(angle),cos(angle));
   vec2 xy=r*vec2(cos(angle),sin(angle));
   xy+=.024*(.45+seed.w)*mat2(tangent,vec2(tangent.y,-tangent.x))*position.xy;
   gl_Position=project(vec3(xy,z));
   light=fade*smoothstep(.07,.28,t)*(1.-smoothstep(.42,.68,t))*(.38+.62*seed.w);
   v=uv-.5;hue=seed.z;
  }`,`
  varying vec2 v;varying float hue,light;
  void main(){
   gl_FragColor=vec4(1.,.31+hue*.46,.12+hue*.25,light*(1.-smoothstep(.0,.25,dot(v,v))));
  }`,T.AdditiveBlending)
 const trails=batch(new T.PlaneGeometry(1,1,1,3),2120,dust,`
  varying vec2 v;varying float light,hue;
  void main(){
   float edge=abs(2.*v.x-1.);
   float tail=smoothstep(0.,.08,v.y)*(1.-v.y);
   float hot=1.-smoothstep(0.,.26,edge);
   vec3 gold=mix(vec3(1.,.28,.06),vec3(1.,.75,.39),hue);
   gl_FragColor=vec4(gold+hot*vec3(.0,.26,.46),light*tail*(hot+.48*(1.-edge)));
  }`,T.AdditiveBlending)
 return (renderer,t,lightweight,origin)=>{
  if(t<=0||t>=1)return
  const low=lightweight||mobile
  sheets.instanceCount=low?84:148;trails.instanceCount=low?1080:2120
  sparks.instanceCount=low?2400:5100
  renderer.getDrawingBufferSize(size)
  cam.aspect=size.x/size.y
  cam.fov=cam.aspect<1?2*Math.atan(.68/cam.aspect)*180/Math.PI:68
  cam.updateProjectionMatrix()
  const phase=2*Math.PI*t
  u.t.value=t;u.speed.value=.5-.5*Math.cos(phase)
  u.distanceTravelled.value=38*(t-Math.sin(phase)/(2*Math.PI))
  u.fade.value=T.MathUtils.smoothstep(t,0,.23)*(1-T.MathUtils.smoothstep(t,.67,1))
  u.center.value.set(origin?.x||0,origin?.y||0)
  const auto=renderer.autoClear
  renderer.autoClear=false
  renderer.render(scene,cam)
  renderer.autoClear=auto
 }
}
