import {loadModel} from '../../js/model-bytes.js'
import {warpField,crossingTime,runUp,extra} from './warp.js'
import {gild} from './foil.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

const smooth=T.MathUtils.smoothstep,V=()=>new T.Vector3()

// The face a gate ends on (WINDOW) shows a still of the world behind the door. Early on the still follows the face's
// own UV; over the last stretch it is laid out in screen space, so the final frame of the crossing is that still,
// pixel for pixel, and the live world can replace it without a cut. The still is display-ready, so no tone mapping.
function cover(){
 return new T.ShaderMaterial({
  uniforms:{pivot:{value:V()},origin:{value:new T.Vector2()},archive:{value:0},dest:{value:null},reveal:{value:0},screen:{value:0},area:{value:new T.Vector4(0,0,1,1)}},
  vertexShader:`varying vec2 vUv;uniform vec3 pivot;uniform float reveal,archive;
  void main(){
   vUv=uv;
   float lift=archive*smoothstep(.04,.67,reveal);
   vec3 corner=pivot+(position-pivot)*(1.+lift*.83);
   vec4 eye=modelViewMatrix*vec4(corner,1.);
   eye.z*=1.-lift*.21;
   gl_Position=projectionMatrix*eye;
   // Once the pixels leave the paper, they must also clear the raised frame around it.
   gl_Position.z-=archive*smoothstep(.01,.24,reveal)*.32*gl_Position.w;
  }`,
  fragmentShader:`uniform sampler2D dest;uniform float reveal,screen,archive;uniform vec4 area;uniform vec2 origin;varying vec2 vUv;
  float rand2(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
  }
  float field(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(rand2(i),rand2(i+vec2(1,0)),f.x),mix(rand2(i+vec2(0,1)),rand2(i+1.),f.x),f.y)-.5;
  }
  void main(){
   vec2 s=(gl_FragCoord.xy-area.xy)/area.zw;
   vec2 uv=vec2(vUv.x,1.-vUv.y);
   if(archive>.5){
    if(reveal<=0.)discard;
    vec2 xy=(s-origin)*vec2(area.z/area.w,1.);
    float start=smoothstep(.0,.40,reveal),rush=smoothstep(.52,1.,reveal);
    vec2 q=abs(uv-.5)*vec2(1.54,1.19);
    float radius=pow(dot(q*q,q*q),.25);
    vec2 scatter=xy*(1.-.42*reveal)+vec2(.013,-.052)*reveal;
    float grain=.125*field(scatter*11.)+.052*field(scatter*42.)+.035*field(scatter*139.);
    float dist=radius-.38*start-.083*reveal-.62*rush+.08*(1.-start)+grain;
    float rim=1.-smoothstep(.0,.112,abs(dist));
    vec2 cell=xy*clamp(area.w*.52,180.,440.);
    float seed=rand2(floor(cell));
    float fleck=1.-smoothstep(.16,.49,length(fract(cell)-.5));
    float spray=fleck*step(.49,seed)*rim;
    float coat=smoothstep(-.013,.013,-dist+rim*.064*(seed-.5));
    float opacity=mix(coat,1.,spray)*smoothstep(.0,.095,reveal);
    vec2 ray=s-mix(origin,vec2(.5),rush);
    float pull=1.-smoothstep(.11,.96,reveal);
    vec2 offset=ray*(1.+.86*pull+rim*(seed-.5)*.055);
    vec2 soft=sign(offset)*(.3+.2*(1.-exp(-5.*max(abs(offset)-.3,0.))));
    vec2 pos=mix(offset,soft,smoothstep(.3,.45,abs(offset)));
    vec3 room=texture2D(dest,.5+mix(pos,ray,rush)).rgb;
    room+=vec3(1.,.51,.17)*(.78*spray+.17*exp(-abs(dist)*74.))*(1.-smoothstep(.86,1.,reveal));
    gl_FragColor=vec4(room,opacity);
    return;
   }
   vec2 d=min(uv,1.-uv);
   float border=min(d.x,d.y);
   float wave=sin(3.14159265*reveal)*(1.-screen);
   float arc=length((uv-.5)*vec2(1.32,1.));
   float spark=wave*exp(-abs(arc-reveal*.89)*46.);
   vec2 pos=mix(uv,s,screen);
   vec2 bend=(pos-.5)*(.055*wave+.018*spark);
   vec3 col=texture2D(dest,pos-bend).rgb;
   col.r=mix(col.r,texture2D(dest,pos-bend*1.24).r,wave);
   col.b=mix(col.b,texture2D(dest,pos-bend*.76).b,wave);
   float gleam=exp(-border*67.)*.84+exp(-border*12.)*.19;
   col+=vec3(1.,.68,.32)*(wave*gleam+.16*spark);
   float front=clamp(1.-border*2.,0.,1.);
   float opacity=smoothstep(front*.72,.28+front*.72,reveal);
   float seal=exp(-abs(reveal-(.14+front*.72))*40.)*wave;
   gl_FragColor=vec4(col+vec3(.68,.43,.12)*seal,opacity);
  }`,
  transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2
 })
}

// One Blender gate: its parts, its animated camera, the WINDOW face, and the face's centre and spans in its own space.
function rig(gltf){
 const root=gltf.scene,clip=gltf.animations.find(a=>a.name==='gate'),mixer=new T.AnimationMixer(root)
 mixer.clipAction(clip).play()
 let cam,win,info,paper
 root.traverse(o=>{
  if(o.name==='CAM'&&o.isCamera)cam=o
  if(o.name==='WINDOW'&&o.isMesh)win=o
  if(o.material?.name==='S07_Map')paper=o.material
  if(o.userData.gate)info=typeof o.userData.gate==='string'?JSON.parse(o.userData.gate):o.userData.gate
 })
 // Leave the editor visible as soon as the lid clears sleep glass.
 const boot=root.getObjectByName('E07_Layer1')
 if(boot)boot.visible=false
 win.material=win.material.clone();const face=cover()
 win.add(new T.Mesh(win.geometry,face))
 // The centre half of the folded map must match WINDOW before the final sheet lies flat.
 if(paper)paper.onBeforeCompile=shader=>{
  shader.uniforms.inset=face.uniforms.dest
  shader.uniforms.viewport=face.uniforms.area
  shader.fragmentShader='uniform sampler2D inset;uniform vec4 viewport;\n'+shader.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
   vec2 photo=(vMapUv-.5)*vec2(2.,-2.);
   if(max(abs(photo.x),abs(photo.y))<.5){
    float aspect=(16./9.)*viewport.w/viewport.z;
    gl_FragColor.rgb=texture2D(inset,.5+photo*min(vec2(aspect,1./aspect),1.)).rgb;
   }`)
 }
 // Solve one triangle's positions against its UVs: the face's centre and the vectors spanning u and v from 0 to 1.
 const g=win.geometry,ix=g.index?[0,1,2].map(i=>g.index.getX(i)):[0,1,2]
 const P=ix.map(i=>new T.Vector3().fromBufferAttribute(g.attributes.position,i)),U=ix.map(i=>new T.Vector2().fromBufferAttribute(g.attributes.uv,i))
 const du1=U[1].x-U[0].x,dv1=U[1].y-U[0].y,du2=U[2].x-U[0].x,dv2=U[2].y-U[0].y,det=du1*dv2-du2*dv1
 const e1=P[1].clone().sub(P[0]),e2=P[2].clone().sub(P[0])
 const right=e1.clone().multiplyScalar(dv2).addScaledVector(e2,-dv1).divideScalar(det)
 const down=e2.clone().multiplyScalar(du1).addScaledVector(e1,-du2).divideScalar(det)
 const centre=P[0].clone().addScaledVector(right,.5-U[0].x).addScaledVector(down,.5-U[0].y)
 mixer.setTime(0)
 face.uniforms.pivot.value.copy(centre)
 // glTF UVs run downward, so the face's up is the negative v span.
 return {root,mixer,cam,win,face,info,duration:info.duration,local:{centre,right:centre.clone().add(right),up:centre.clone().sub(down)}}
}

export function portalFX(renderer){
 const ink=gild()
 let warp
 const loader=new GLTFLoader(),gates={},buf=new T.Vector2()
 const composite=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const blurU={outside:{value:null},speed:{value:0}}
 const blur=new T.ShaderMaterial({uniforms:blurU,depthTest:false,depthWrite:false,toneMapped:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D outside;uniform float speed;
  void main(){vec3 c=vec3(0.);vec2 d=(v-.5)*speed*.097;for(int i=0;i<9;i++)c+=texture2D(outside,v+d*(float(i)*.125-.5)).rgb;gl_FragColor=vec4(c/9.,1.);}`})
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),blur);screen.frustumCulled=false;composite.add(screen)
 const corridor={value:null}
 function copy(u){
  renderer.getDrawingBufferSize(buf)
  let tex=u.value
  if(!tex||tex.image.width!==buf.x||tex.image.height!==buf.y){
   tex?.dispose();tex=new T.FramebufferTexture(buf.x,buf.y)
   tex.minFilter=tex.magFilter=T.LinearFilter;u.value=tex
  }
  renderer.copyFramebufferToTexture(tex)
 }
 async function load(list,progress){
  warp=await warpField()
  const queue=Object.entries(list),count=queue.length
  async function next(){
   while(queue.length){
    const [code,source]=queue.shift()
    gates[code]=rig(await loadModel(loader,source))
    progress(Object.keys(gates).length/count)
   }
  }
  await Promise.all([next(),next(),next(),next()])
  return gates
 }
 // Draw everything once into a small target with culling off, so every program, buffer and texture is on the GPU
 // before the first door; compile() alone leaves the uploads to the first real frame.
 function warm(scene,cam){
  // Drawn to the canvas itself, under the loader: a render target compiles without tone mapping and sRGB output, so
  // every program would be built a second time on the first real frame of each door.
  const off=[],culled=[],faces=Object.values(gates).map(g=>g.face.uniforms)
  scene.traverse(o=>{if(!o.visible){off.push(o);o.visible=true}if(o.frustumCulled){culled.push(o);o.frustumCulled=false}})
  faces.forEach(f=>f.reveal.value=.5)
  renderer.render(scene,cam)
  warp(renderer,.5,false)
  faces.forEach(f=>f.reveal.value=0)
  off.forEach(o=>o.visible=false);culled.forEach(o=>o.frustumCulled=true)
 }
 const pose={p:V(),q:new T.Quaternion(),s:V()},fit={p:V(),q:new T.Quaternion()},look=new T.Matrix4()
 const c=V(),r=V(),u=V(),n=V()
 // Where the camera must stand so WINDOW covers the whole screen, square to it and level with its own up.
 function fitPose(g,cam){
  const w=g.win.matrixWorld
  c.copy(g.local.centre).applyMatrix4(w)
  r.copy(g.local.right).applyMatrix4(w).sub(c)
  u.copy(g.local.up).applyMatrix4(w).sub(c)
  n.crossVectors(r,u).normalize()
  // The risk matrix leaves a narrow aperture in front of the photograph.
  const d=Math.min(u.length(),r.length()/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360))*(g.info.code==='S02'?.81:.985)
  fit.p.copy(c).addScaledVector(n,d)
  look.lookAt(fit.p,c,u.normalize());fit.q.setFromRotationMatrix(look)
 }
 // Sets `cam` from the gate's Blender camera at time t, eased in from `from` and out onto the covering pose. With
 // `hold`, the camera stops short of the face at about that distance instead, easing in rather than halting.
 function steer(g,t,cam,from,hold){
  g.mixer.setTime(Math.min(t,g.duration-1e-4));g.root.updateMatrixWorld(true)
  g.cam.matrixWorld.decompose(pose.p,pose.q,pose.s)
  // Start from the sampled rotation. slerpQuaternions would overwrite its own destination here.
  if(from&&t<g.duration*.17){
   const weight=1-T.MathUtils.smootherstep(t,0,g.duration*.17)
   pose.p.lerp(from.p,weight);pose.q.slerp(from.q,weight)
  }
  fitPose(g,cam)
  const k=T.MathUtils.smootherstep(t,g.duration*.71,g.duration)
  cam.position.lerpVectors(pose.p,fit.p,k);cam.quaternion.slerpQuaternions(pose.q,fit.q,k)
  // Held back, the camera also turns to face the centre of WINDOW, as far as it was held back.
  if(hold){
   const d=r.copy(cam.position).sub(c),x=d.length(),y=(x**6+hold**6)**(1/6)
   cam.position.copy(c).addScaledVector(d,y/x)
   look.lookAt(cam.position,c,u.set(0,1,0));fit.q.setFromRotationMatrix(look);cam.quaternion.slerp(fit.q,Math.min(1,(y-x)/(hold*.5)))
  }
  cam.updateMatrixWorld(true)
 }
 function shade(g,t,dest,cam){
  renderer.getDrawingBufferSize(buf)
  const f=g.face.uniforms,[a,b]=g.info.reveal
  f.archive.value=g.archive?1:0;f.dest.value=dest
  if(g.archive){
   const center=c.copy(g.local.centre).applyMatrix4(g.win.matrixWorld).project(cam)
   f.origin.value.set(.5+.5*center.x,.5+.5*center.y)
   f.reveal.value=T.MathUtils.clamp((t-a)/(g.duration+extra-a),0,1)
  }else f.reveal.value=T.MathUtils.smootherstep(t,a,b)
  f.screen.value=T.MathUtils.smootherstep(t,g.duration*.72,g.duration*.982)
  f.area.value.set(0,0,buf.x,buf.y)
 }
 // Every door is one leg: from the corridor into the gate's face, which holds the destination's own frame. From the
 // moment the face starts to show, the destination's opening move is already playing in it (see arcade's crossing).
 function live(code){return code==='E00'?2.15:gates[code].info.reveal[0]}
 function length(code){return code==='E00'?2.42:gates[code].duration+(code[0]==='S'?extra:0)}
 function draw(code,t,scene,cam,from,still,hold){
  const g=gates[code]
  g.archive=code[0]==='S'
  if(ink.group.parent!==g.root)g.root.add(ink.group)
  ink.play(code,t/g.duration)
  let time=t
  if(g.archive&&t>live(code)){
   // Let the object open fully before the camera catches up with the expanding face.
   const a=live(code),span=g.duration-a,dt=t-a
   const coast=.32*span*(1-Math.exp(-dt/(.32*span)))
   time=a+coast+(span-coast)*T.MathUtils.smootherstep(dt/(span+extra),.54,1)
  }
  steer(g,time,cam,from,hold);shade(g,t,still,cam)
  renderer.render(scene,cam)
 }
 function rush(code,t,cam,lancar){
  const g=gates[code],phase=crossingTime*(1+(t-length(code))/runUp)
  if(phase<=0)return
  const center=c.copy(g.local.centre).applyMatrix4(g.win.matrixWorld).project(cam)
  center.multiplyScalar(1-smooth(phase,.22,crossingTime))
  warp(renderer,phase,lancar,center)
 }
 // A gate is closed whenever the corridor shows it outside a crossing.
 function rest(code){ink.group.visible=false;const g=gates[code];if(g){g.mixer.setTime(0);g.face.uniforms.reveal.value=0}}
 function smudge(speed){
  copy(corridor);blurU.outside.value=corridor.value;blurU.speed.value=speed;renderer.render(composite,lens)
 }
 return {load,warm,draw,rush,length,live,rest,smudge,gates}
}
