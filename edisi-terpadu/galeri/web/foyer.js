import * as T from 'three'
const ease=T.MathUtils.smootherstep
export function entrance(scene){
 const panels=[]
 for(const s of [-1,1]){
  const group=new T.Group()
  group.position.set(3.3*s,0,5.6);group.rotation.y=-s*Math.PI/2;scene.add(group)
  const m=new T.ShaderMaterial({
   uniforms:{picture:{value:null},mixIn:{value:0},aspect:{value:1},size:{value:new T.Vector2()}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 v; uniform sampler2D picture;uniform float mixIn,aspect;uniform vec2 size;void main(){vec2 d=(v-.5)*min(vec2(.82/aspect,aspect/.82),1.)+.5;vec2 uv=mix(d,gl_FragCoord.xy/size,mixIn);gl_FragColor=vec4(texture2D(picture,uv).rgb,1.);}'
  })
  const screen=new T.Mesh(new T.PlaneGeometry(2.56,3.18),m);screen.position.set(0,1.49,-.18);group.add(screen);screen.visible=false
  const seal=document.createElement('canvas');seal.width=seal.height=512
  const ctx=seal.getContext('2d')
  ctx.strokeStyle='#ecc383';ctx.lineJoin='round'
  ctx.fillStyle=s<0?'#10392f':'#642615'
  for(const r of [243,224,198]){
   ctx.beginPath();ctx.arc(256,256,r,0,2*Math.PI);ctx.lineWidth=r===243?13:3;if(r===243)ctx.fill();ctx.stroke()
  }
  ctx.lineWidth=10
  ctx.stroke(new Path2D(s<0?'M256 114L370 162V251Q363 336 256 405Q149 336 142 251V162Z M201 252L237 289L310 204':'M256 204Q202 158 110 178V337Q202 319 256 365Q310 319 402 337V178Q310 158 256 204V365'))
  const tex=new T.CanvasTexture(seal);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  const emblem=new T.Mesh(new T.PlaneGeometry(.49,.49),new T.MeshBasicMaterial({map:tex,alphaTest:.4,toneMapped:false}))
  emblem.position.set(0,3.864,.343);group.add(emblem)
  const lamp=new T.PointLight(s<0?0x9dffda:0xffb278,3.7,3.8);lamp.position.set(0,2.75,.95);group.add(lamp)
  panels.push({s,screen,lamp})
 }
 function reset(){for(const p of panels)p.screen.visible=false}
 function draw(s,t,duration,cam,still,renderer,from){
  const panel=panels[s<0?0:1],m=panel.screen.material.uniforms
  panel.screen.visible=true
  m.picture.value=still;m.mixIn.value=ease(t,duration*.30,duration*.89);m.aspect.value=cam.aspect
  renderer.getDrawingBufferSize(m.size.value)
  const f=ease(t,0,duration),u=ease(t,0,duration*.83)
  const origin=from.p,dy=1.52-origin.y
  cam.position.set(T.MathUtils.lerp(origin.x,3.28*s,f*f*(1.65-.65*f)),origin.y+dy*f+.11*Math.sin(Math.PI*f),T.MathUtils.lerp(origin.z,5.6,1-(1-f)**1.55))
  cam.lookAt(3.48*s,1.52,5.6)
  cam.quaternion.slerp(from.q,1-ease(t,0,Math.min(duration*.59,1.48)))
  cam.rotateZ(-s*.026*Math.sin(u*Math.PI))
  cam.fov=T.MathUtils.lerp(from.fov,cam.aspect<.86?81:65,u)+3*Math.sin(Math.PI*f)
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  renderer.render(scene,cam)
 }
 function highlight(side,dt){
  for(const p of panels)p.lamp.intensity=T.MathUtils.damp(p.lamp.intensity,side===p.s?8:3.7,7,dt)
 }
 return {draw,reset,highlight}
}
