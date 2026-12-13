import * as T from 'three'
export function gild(){
 const group=new T.Group(),m={progress:{value:0},variation:{value:0},scale:{value:1}},seed=[]
 for(let i=0;i<630;i++)seed.push((i*.6180339887)%1,(i*.414213562)%1,(i*.732050807)%1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(seed,3))
 const paper=new T.Points(geo,new T.ShaderMaterial({
  uniforms:m,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  vertexShader:`uniform float progress,variation,scale;varying float light;varying float tilt;
  void main(){
   float t=progress;
   float wave=smoothstep(.0,.28,t)*(1.-smoothstep(.62,.93,t));
   float v=position.y,spin=t*(4.7+variation*.34)+position.x*6.283185;
   float radius=(.72+v*.46)*sin(3.14159*clamp(.23+.8*t,0.,1.));
   float h=(position.z-.5)*.56+(t-.48)*1.68+.33*sin(spin*2.+variation);
   vec3 p=vec3(radius*cos(spin),1.92+h,radius*sin(spin)*.68+.05);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   tilt=spin*3.+position.y*21.;
   light=wave*(.14+.82*pow(abs(sin(tilt)),6.))*smoothstep(.09,.64,-eye.z);
   gl_PointSize=clamp((2.+11.*position.z*position.z)*scale/max(.22,-eye.z),1.,13.);
  }`,
  fragmentShader:`varying float light;varying float tilt;void main(){
   float s=sin(tilt),c=cos(tilt);
   vec2 k=mat2(c,-s,s,c)*(gl_PointCoord-.5);
   float sharp=1.-smoothstep(.09,.19,abs(k.x)+abs(k.y)*.34);
   float glow=exp(-16.*dot(k,k));
   gl_FragColor=vec4(1.,.6+.32*sharp,.21+.48*sharp,light*(glow*.6+sharp));
  }`}))
 paper.frustumCulled=false
 group.add(paper)
 // Three thin strands trace a transient looping signature, following the item's own local coordinates.
 const strands=[]
 for(let k=0;k<3;k++){
  const coords=new Float32Array(110*3),g=new T.BufferGeometry()
  const attr=new T.BufferAttribute(coords,3);attr.setUsage(T.DynamicDrawUsage);g.setAttribute('position',attr)
  const material=new T.LineBasicMaterial({color:k===0?0xffdf87:0xff9742,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const strand=new T.Line(g,material);strand.frustumCulled=false;group.add(strand)
  strands.push({attr,material})
 }
 function play(code,t){
  group.visible=code[0]==='E'&&t>.001&&t<.935
  if(!group.visible)return
  const n=Number(code.slice(1))
  m.progress.value=t;m.variation.value=n
  m.scale.value=Math.min(1.5,innerHeight/780)
  const fade=T.MathUtils.smoothstep(t,.02,.29)*(1-T.MathUtils.smoothstep(t,.49,.87))
  strands.forEach(({attr,material},j)=>{
   material.opacity=fade*(j===0?.68:.29)
   for(let i=0;i<110;i++){
     const l=i/109,v=t-(1-l)*.27*fade,a=v*(5.4+n*.34)+n+j*.097
     const r=(.99+j*.037)*Math.sin(Math.PI*(.23+.8*v))
     attr.setXYZ(i,r*Math.cos(a),1.92+(v-.48)*1.68+.33*Math.sin(a*2+n)+.022*j,r*Math.sin(a)*.68+.05)
   }
   attr.needsUpdate=true
  })
 }
 group.visible=false
 return {group,play}
}

