import * as T from 'three'
import {mobile} from '../../js/model-bytes.js'

// Use the final world coordinates for both the stonework and the loose pixels.
// Compress the distant bays in time so the wave is readable near the camera.
const arrival=`
 uniform float exitBay;
 float arrival(vec3 p){
  float bay=clamp((p.z+36.)/47.,0.,1.);
  if(exitBay<11.)bay=clamp(1.+(p.z-exitBay)/min(17.,exitBay+36.),0.,1.);
  float run=exitBay<11.?1.-bay*bay:bay*bay;
  float x=abs(p.x);
  if(p.y<.015)return .045+.34*run+.035*x;
  float wall=.115+.36*run+.045*p.y+.028*cos(p.z*2.244);
  float skylight=.415+.35*run+.022*(3.3-x);
  return mix(wall,skylight,smoothstep(5.68,6.02,p.y));
 }
`
function prepare(material,phase,bay){
 const lamp=material.name==='LIGHT'||(material.isMeshBasicMaterial&&!material.map)
 const base=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>key+(lamp?'/lamp':'/entrance')
 material.onBeforeCompile=function(shader,renderer){
  base.call(this,shader,renderer)
  shader.uniforms.buildPhase=phase;shader.uniforms.exitBay=bay
  shader.vertexShader='uniform float buildPhase; varying vec3 site;\n'+arrival+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   if(buildPhase<1.){
    #ifdef USE_INSTANCING
     mat4 part=modelMatrix*instanceMatrix;
    #else
     mat4 part=modelMatrix;
    #endif
    site=(part*vec4(transformed,1.)).xyz;
    vec3 c=part[3].xyz;
    float travel=1.-smoothstep(-.065,.093,buildPhase-arrival(c));
    // Keep both trims, the arch segments and the light strips on their shared supports.
    vec3 offset=c.y<.015?vec3(0.,-.52,0.):vec3(sign(c.x)*.28,-.11,0.)*(1.-smoothstep(1.6,2.72,c.y));
    mvPosition.xyz+=mat3(viewMatrix)*offset*travel;
    gl_Position=projectionMatrix*mvPosition;
   }
  `)
  shader.fragmentShader='uniform float buildPhase; varying vec3 site;\n'+arrival+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   float flame=0.,power=1.;
   if(buildPhase<1.){
    vec3 q=fract(floor(site*20.)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    float salt=fract((q.x+q.y)*q.z);
    float age=buildPhase-arrival(site);
    ${lamp?`
    if(age<-.01)discard;
    power=smoothstep(-.01,.144,age-.018*(salt-.5));
    flame=power*(1.-power)*(.4+.48*salt);`:`
    age-=.073*(salt-.5);
    if(age<0.)discard;
    flame=(1.-smoothstep(0.,.056,age))*(.22+.94*salt);`}

   }
  `).replace('#include <opaque_fragment>',`
   outgoingLight=outgoingLight*power+vec3(2.45,.74,.14)*flame;
   #include <opaque_fragment>
  `)
 }
}

export function corridorIntro(scene,mirror){
 const phase={value:1},bay={value:11},materials=new Set()
 scene.traverseVisible(o=>{
  if(o.isMesh&&o.material.visible&&!o.material.isShaderMaterial)materials.add(o.material)
 })
 for(const m of materials)prepare(m,phase,bay)
 if(mirror){
  const m=mirror.material
  m.uniforms.buildPhase=phase;m.uniforms.exitBay=bay
  m.vertexShader='varying vec3 tile;\n'+m.vertexShader.replace('vUv = textureMatrix', 'tile=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix')
  m.fragmentShader='varying vec3 tile;uniform float buildPhase;\n'+arrival+m.fragmentShader.replace('#include <tonemapping_fragment>',`
   gl_FragColor.a*=smoothstep(.055,.145,buildPhase-arrival(tile));
   #include <tonemapping_fragment>
  `)
 }
 const geometry=new T.BufferGeometry(),points=[]
 let seed=17
 const random=()=>(seed=seed*16807%2147483647)/2147483647
 // Sample the brass floor inlays, both facades and the arch radius in each bay.
 for(let i=0;i<(mobile?11500:23500);i++){
  const side=i%2?1:-1,z=11-46*random(),a=random()*Math.PI
  if(i%5===0)points.push(3*Math.cos(a),2.79+3*Math.sin(a),8.52-5.6*Math.floor(random()*8))
  else if(i%5===1)points.push(side*(i%4<2?1.7:2.38),.012,z)
  else if(i%5===2)points.push(side*2.92,random()*5.65,z)
  else if(i%5===3)points.push(side*random()*3,.01,z)
  else points.push(side*(i%4<2?1.39:random()*3),5.95,z)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const sparks=new T.Points(geometry,new T.ShaderMaterial({
  uniforms:{buildPhase:phase,exitBay:bay},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:arrival+`
   uniform float buildPhase;varying float energy,heat;
   void main(){
    vec3 salt=fract(vec3(float(gl_VertexID))*vec3(.76157,.45329,.64089));
    float age=buildPhase-arrival(position)+.05*(salt.x-.5);
    float drift=1.-smoothstep(-.235,.015,age);
    bool trim=gl_VertexID%5<2;
    if(trim)drift=drift*drift*drift;
    float angle=salt.z*6.283+drift*2.6;
    vec3 p=position+drift*vec3(1.38*cos(angle),sin(angle)+.65,4.*salt.y-2.);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((10.+26.*salt.x)/max(1.,-v.z),1.2,6.);
    heat=salt.y;
    energy=smoothstep(-.245,-.07,age)*(1.-smoothstep(-.03,.08,age))*(trim?1.28:.91);
   }`,
  fragmentShader:`varying float energy,heat;void main(){
   vec2 d=abs(gl_PointCoord-.5);
   gl_FragColor=vec4(1.,.36+.52*heat,.1+.46*heat,energy*(1.-smoothstep(.28,.5,max(d.x,d.y))));
  }`
 }))
 sparks.frustumCulled=false;sparks.visible=false
 scene.add(sparks)
 const night=new T.Color(0x0e0d10),sky=scene.background.clone(),fog=scene.fog.color.clone()
 return (t,origin=11)=>{
  phase.value=t;bay.value=origin;sparks.visible=t<1
  const light=T.MathUtils.smootherstep(t,.31,.95)
  scene.background.copy(night).lerp(sky,light)
  scene.fog.color.copy(night).lerp(fog,light)
 }
}
