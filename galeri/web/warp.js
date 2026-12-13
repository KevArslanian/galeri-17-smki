import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// The light jump of the SMKI doors: archive cards (galeri/models/warp/CARD.glb, built in Blender) stream out of the
// opening gate, stretch into streaks of light while the Atrium forms around the visitor, then slow back into cards,
// drift aside and dissolve. The field is drawn in camera space with its own fixed camera, and every card's place is a
// pure function of the jump time, so the corridor and the forming hall draw the same picture of it on either side of
// the handover without sharing state.
// Jump time runs from 0, `lead` seconds before the hall starts forming; the cards are fastest at `peak` and gone by
// `end`. Backward, the cards fly back into the gate while the hall takes itself apart, and are gone by `back`.
export const JUMP={lead:.8,peak:1.6,end:4.2,back:2.4}
const VMAX=44,L=40
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function state(tau,dir){
 const P=JUMP.peak,Q=JUMP.end-JUMP.peak,F0=VMAX*P/3
 if(dir<0){const x=Math.min(1,Math.max(0,tau/JUMP.back)),k=VMAX*.6;return {v:-k*Math.sin(Math.PI*x)**2,flow:-k*JUMP.back*(x/2-Math.sin(2*Math.PI*x)/(4*Math.PI)),fade:smooth(0,.15,x)*(1-smooth(.6,1,x)),spread:0,post:0,wrap0:0}}
 if(tau<=P){const x=Math.max(0,tau)/P;return {v:VMAX*x*x,flow:F0*x**3,fade:smooth(0,.4,tau),spread:0,post:0,wrap0:0}}
 const u=Math.min(1,(tau-P)/Q)
 return {v:VMAX*(1-u)**3,flow:F0+VMAX*Q*(1-(1-u)**4)/4,fade:1-smooth(.5,1,u),spread:1.3*smooth(0,.8,u),post:1,wrap0:F0}
}
const VERT=`attribute vec4 a0;attribute vec4 a1;attribute vec2 a2;
uniform float flow,speed,fade,time,reach,spread,post,wrap0;
varying vec2 vUv;varying float vCell,vGlow,vShade,vFade;
vec3 rot(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){
 // Cards wrap round a ${L} m tube along the view axis and come toward the camera as the field flows. Once the jump
 // has peaked, a card that has passed the camera does not come round again, so the field empties as it slows.
 float raw=a0.z*${L}.+flow,z=-${L-3}.+mod(raw,${L}.);
 float gone=post*step(floor((a0.z*${L}.+wrap0)/${L}.)+.5,floor(raw/${L}.));
 float st=clamp(abs(speed)/26.,0.,1.);
 // Cards grow in from the far end so none pops into view, and shrink away in the last two metres, so none ever fills
 // the screen with its 512 px face.
 float s=a0.w*(1.-gone)*smoothstep(-${L-3}.,-${L-12}.,z)*(1.-smoothstep(-2.6,-.7,z));
 vFade=smoothstep(a2.y*.7,a2.y*.7+.3,fade);
 vec3 p=position*s,n=normal;
 // A slow card faces the camera with a small tilt and a gentle sway, so its typed face reads.
 float ang=(a1.w-3.14)*.22+sin(time*(.6+a0.w*.2)+a1.w)*.12;
 vec3 pt=rot(p,a1.xyz,ang),nt=rot(n,a1.xyz,ang);
 // At speed it turns edge-on along its line of flight, facing the axis, and stretches into a streak.
 vec2 r=normalize(a0.xy);vec3 ex=vec3(0.,0.,1.),ez=vec3(-r,0.),ey=cross(ez,ex);
 vec3 pa=ex*p.x+ey*p.y+ez*p.z,na=ex*n.x+ey*n.y+ez*n.z;
 float m=smoothstep(.2,.75,st);
 vec3 q=mix(pt,pa,m);
 q.z*=1.+m*reach*abs(speed)*.05/(.127*a0.w+1e-3);
 vUv=uv;vCell=a2.x;vGlow=st;vShade=.55+.45*abs(dot(normalize(mix(nt,na,m)),vec3(.3,.6,.74)));
 // While the field slows, the cards drift outward and clear the middle of the view for the hall.
 gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(a0.xy*(1.+spread),z)+q,1.);
}`
// The cells of the atlas are picked per card; a card dissolves in paper-fibre blocks rather than shrinking away.
const PICK=`vec4 t=texture2D(atlas,(vUv+vec2(mod(vCell,4.),floor(vCell/4.)))/vec2(4.,2.));
 float h=fract(sin(dot(floor(vUv*vec2(40.,28.)),vec2(12.9898,78.233))+vCell*7.31)*43758.5453);
 if(t.a<.5||h>vFade)discard;`
const BODY=`uniform sampler2D atlas;varying vec2 vUv;varying float vCell,vGlow,vShade,vFade;
void main(){
 ${PICK}
 vec3 c=gl_FrontFacing?t.rgb:mix(t.rgb,vec3(.8,.75,.66),.8);
 gl_FragColor=vec4(mix(c*vShade,vec3(1.,.8,.62),vGlow*.4),1.);
 #include <colorspace_fragment>
}`
const GLOW=`uniform sampler2D atlas;varying vec2 vUv;varying float vCell,vGlow,vShade,vFade;
void main(){
 ${PICK}
 gl_FragColor=vec4(vec3(1.,.46,.2)*vGlow*vGlow*.5,1.);
 #include <colorspace_fragment>
}`

export async function warpField(b64){
 const gltf=await new GLTFLoader().parseAsync(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer,'')
 let src;gltf.scene.traverse(o=>{if(o.isMesh)src=o})
 const geo=new T.InstancedBufferGeometry()
 geo.index=src.geometry.index
 for(const k of ['position','normal','uv'])geo.setAttribute(k,src.geometry.attributes[k])
 // A fixed seed, so both canvases lay out the same field.
 const N=440,a0=new Float32Array(N*4),a1=new Float32Array(N*4),a2=new Float32Array(N*2)
 let seed=17;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 for(let i=0;i<N;i++){
  // Never nearer than 0.7 m to the axis, so no card passes across the middle of the view. Cards are drawn at two to
  // three times their real size, so their typed faces read at the distances they fly past.
  const ang=rnd()*Math.PI*2,r=.7+3.1*rnd()**.8
  a0.set([Math.cos(ang)*r,Math.sin(ang)*r,rnd(),2.2+1.2*rnd()],i*4)
  const ax=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize()
  a1.set([ax.x,ax.y,ax.z,rnd()*6.28],i*4)
  a2.set([Math.floor(rnd()*8),rnd()],i*2)
 }
 geo.setAttribute('a0',new T.InstancedBufferAttribute(a0,4))
 geo.setAttribute('a1',new T.InstancedBufferAttribute(a1,4))
 geo.setAttribute('a2',new T.InstancedBufferAttribute(a2,2))
 const atlas=src.material.map
 const u={flow:{value:0},speed:{value:0},fade:{value:0},time:{value:0},reach:{value:1},spread:{value:0},post:{value:0},wrap0:{value:0},atlas:{value:atlas}}
 const glowU={...u,reach:{value:1.7}}
 // Opaque, alpha-tested card bodies sort themselves by depth; only the glow over them is added light.
 const body=new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,vertexShader:VERT,fragmentShader:BODY,side:T.DoubleSide}))
 const glow=new T.Mesh(geo,new T.ShaderMaterial({uniforms:glowU,vertexShader:VERT,fragmentShader:GLOW,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 glow.renderOrder=1
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.05,60),size=new T.Vector2()
 for(const m of [body,glow]){m.frustumCulled=false;scene.add(m)}
 const ahead=new T.Vector3(0,0,-1),axis=new T.Vector3()
 // Draws the field over whatever the renderer has just drawn. `lancar` halves the field. `aim`, in camera space, is
 // where the cards come from; straight ahead when it is left out.
 function draw(renderer,tau,dir,lancar,aim){
  const s=state(tau,dir)
  if(s.fade<=0)return
  for(const x of [u,glowU])for(const k of ['flow','fade','spread','post','wrap0'])x[k].value=s[k]
  for(const x of [u,glowU]){x.speed.value=s.v;x.time.value=tau}
  geo.instanceCount=lancar?N/2:N
  if(aim)axis.fromArray(aim);else axis.copy(ahead)
  for(const m of [body,glow])m.quaternion.setFromUnitVectors(ahead,axis)
  renderer.getSize(size);cam.aspect=size.x/size.y;cam.updateProjectionMatrix()
  const auto=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth()
  renderer.render(scene,cam);renderer.autoClear=auto
 }
 // Compiles both programs and uploads the atlas before the first door.
 function warm(renderer){draw(renderer,JUMP.peak,1,false)}
 return {draw,warm}
}
