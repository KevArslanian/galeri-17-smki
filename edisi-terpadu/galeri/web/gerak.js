import * as T from 'three'
const V=(...v)=>new T.Vector3(...v),{clamp,lerp,smoothstep:S,smootherstep:Q,damp}=T.MathUtils,PI=Math.PI
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x))
export function approach(start,yaw,pitch,s,i){
 const z=-i*5.6,dist=Math.abs(start.z-z),sign=Math.sign(start.z-z)||1
 const way=[start.clone()]
 if(dist>4.7)way.push(V(.34*start.x-s*.19,1.7,z+sign*Math.min(dist*.58,5.3)))
 if(dist>2)way.push(V(-.39*s,1.665,z+sign*1.55))
 else if(start.x*s>1.6&&dist>.28)way.push(V(1.13*s,1.655,z+sign*.26))
 if(start.x*s<1.35||dist>.32)way.push(V(.81*s,1.67,z+sign*Math.min(.24,dist*.15)))
 way.push(V(2.52*s,1.78,z+.024*sign),V(3.49*s,1.868,z-.027*sign),V(4.68*s,1.955,z))
 const path=new T.CatmullRomCurve3(way,false,'centripetal')
 path.arcLengthDivisions=460
 const length=path.getLength(),approach=Math.max(0,length-5.65)
 const sec=2.52+Math.min(1.95,Math.sqrt(approach)*.315)+.22*Math.abs(angle(-s*PI/2-yaw))
 const split=clamp(.26+approach*.007,.26,.51),cut=approach/length
 // A monotonic Hermite retiming keeps a common velocity where the long aisle joins the turn.
 const join= Math.min(.85,cut/split,(1-cut)/(1-split))*1.26
 const h=(t,b,c,m,n)=>b+(c-b)*t*t*(3-2*t)+m*t*(1-t)**2-n*t*t*(1-t)
 const initial=Math.atan2(start.x-3.4*s,start.z-z)
 const branch=yaw+angle(initial-yaw)
 const at=t=>{
   t=clamp(t,0,1)
   const d=cut<.07?t*t*(3-2*t):t<split?h(t/split,0,cut,0,join*split):h((t-split)/(1-split),cut,1,join*(1-split),0)
   const p=path.getPointAt(clamp(d,0,1)),remaining=length*(1-d)
   const turn=1-S(remaining,3.25,8.7),pan=Q(t,0,Math.min(.525,1.21/sec))
   const toDoor=Math.atan2(p.x-3.4*s,p.z-z),offset=angle(-s*PI/2-toDoor)
   const ry=lerp(yaw,branch+angle(toDoor+s*PI/2)*(1-turn)-angle(initial+s*PI/2),pan)
   const a=Math.sin(PI*t)**2,bank=-s*.023*a*Math.sin(PI*turn)
   const u=lerp(pitch,.071-.068*turn+.035*Math.sin(PI*turn),pan)
   return {pose:[p.x,p.y,p.z,ry,u],bank,door:1-Q(remaining,2.32,5.09),lens:3.4*a*(1-turn*.88)+1.9*Math.sin(PI*turn),blur:a*.33+.14*Math.sin(PI*turn)}
 }
 return {sec,at}
}

export function atelier(scene){
 const time={value:0},focus={value:new T.Vector4(3.3,0,0,0)},pigment={value:new T.Color(0xffbd5b)}
 const uniforms={sunTime:time,focusBay:focus,accentColor:pigment}
 const root=new T.Group();scene.add(root)
 let seed=7707;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const dust=new T.BufferGeometry(),cloud=[],tags=[]
 for(let i=0;i<2350;i++){
  cloud.push((rand()-.5)*4.86,.1+rand()*5.9,4.1-rand()*40)
  tags.push(rand(),rand(),rand())
 }
 dust.setAttribute('position',new T.Float32BufferAttribute(cloud,3))
 dust.setAttribute('seed',new T.Float32BufferAttribute(tags,3))
 const flecks=new T.Points(dust,new T.ShaderMaterial({
 uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
 vertexShader:`attribute vec3 seed;uniform float sunTime;varying float intensity;
 void main(){
 vec3 p=position;
 p.x+=sin(sunTime*.31+seed.y*83.)*.17;p.z+=cos(sunTime*.22+seed.x*31.)*.11;
 p.y+=.25*sin(sunTime*.44+seed.z*6.28);
 vec4 eye=modelViewMatrix*vec4(p,1.);float d=max(.1,-eye.z);
 intensity=(.055+.38*seed.z*seed.z)*(.6+.4*sin(seed.x*54.+sunTime*1.7))*smoothstep(.4,1.4,d)*(1.-smoothstep(7.,17.,d));
 gl_PointSize=clamp((3.+seed.y*8.)/d,1.,6.);gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`varying float intensity;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.83,.54,intensity*(1.-smoothstep(.1,.5,r)));}`
 }))
 root.add(flecks)
 const threads=new T.Group();root.add(threads)
 // Continuous brass filaments inset around the selected opening.
 const outline=new T.CurvePath()
 const nodes=[[-1.135,.04],[-1.135,2.96],[1.135,2.96],[1.135,.04]]
 for(let j=0;j<3;j++)outline.add(new T.LineCurve3(V(...nodes[j],0),V(...nodes[j+1],0)))
 const wire=new T.TubeGeometry(outline,162,.0075,5,false)
 const edge=new T.Mesh(wire,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`varying float along;void main(){along=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform vec4 focusBay;uniform float sunTime;uniform vec3 accentColor;varying float along;void main(){
   float d=min(along,1.-along)*2.;
   float sweep=exp(-pow(abs(d-fract(sunTime*.47))*13.,2.));
   gl_FragColor=vec4(mix(accentColor,vec3(1.),.38+.6*sweep),focusBay.z*(.28+.72*sweep)*smoothstep(d-.15,d+.15,focusBay.z));}`}))
 threads.add(edge)
 const embers=new T.BufferGeometry(),a=[]
 for(let i=0;i<390;i++)a.push(rand(),rand(),rand())
 embers.setAttribute('position',new T.Float32BufferAttribute(a,3))
 const flow=new T.Points(embers,new T.ShaderMaterial({uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  vertexShader:`uniform float sunTime;uniform vec4 focusBay;varying float f;void main(){
    float t=fract(position.x+sunTime*(.14+.25*position.y));
    float x=sign(position.z-.5)*(1.09+.08*sin(t*4.+position.y*8.));
    vec3 p=vec3(x,t*3.17,.01+position.y*.34);
    p.x*=1.-focusBay.w*.87*t;p.z+=focusBay.w*t*1.36;
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;
    f=sin(t*3.14159)*focusBay.z*(.1+position.y*.71)*smoothstep(.1,1.2,-eye.z);
    gl_PointSize=clamp(8.*position.z/max(.15,-eye.z),1.3,7.);
  }`,
  fragmentShader:`uniform vec3 accentColor;varying float f;void main(){gl_FragColor=vec4(mix(accentColor,vec3(1.),.34),f*(1.-smoothstep(.04,.49,length(gl_PointCoord-.5))));}`}))
 flow.frustumCulled=false;threads.add(flow)
 let active=''
 function update(now,dt,door,progress,lite,reduce){
   time.value=now;root.visible=!reduce;flecks.visible=!lite
   const F=focus.value,id=door?door.s+':'+door.i:''
   if(id!==active&&id&&F.z<.11){
     active=id;F.x=3.3*door.s;F.y=-door.i*5.6
     threads.position.set(2.802*door.s,0,F.y);threads.rotation.y=-door.s*PI/2
     pigment.value.set(door.s<0?0x63eed2:0xffbb61)
   }
   F.z=reduce?0:damp(F.z,id&&id===active?1:0,active===id?8:14,dt)
   F.w=progress;threads.visible=F.z>.01
 }
 return {uniforms,update}
}

