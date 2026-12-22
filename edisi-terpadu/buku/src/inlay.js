import * as T from 'three'

// The contour and the motes use one clock so each point leaves its own piece of wood or brass.
const contour=`
 uniform float retreat;
 float releaseAt(vec3 p){
  return .455+.231*(1.-smoothstep(.01,1.58,p.y))+.068*abs(p.x)+.018*sin(8.*p.z+2.*p.x);
 }
`
export function inlay(root,anchors){
 const phase={value:0},materials=new Set()
 root.traverse(o=>{if(o.isMesh)materials.add(o.material)})
 for(const m of materials){
  m.onBeforeCompile=s=>{
   s.uniforms.retreat=phase
   s.vertexShader='varying vec3 site;\n'+s.vertexShader.replace('#include <project_vertex>',`
    site=(modelMatrix*vec4(transformed,1.)).xyz;
    #include <project_vertex>`)
   s.fragmentShader=contour+'varying vec3 site;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(retreat>.42){
     vec3 cell=fract(floor(site*84.)*vec3(.1031,.1137,.0973));
     cell+=dot(cell,cell.yzx+33.33);
     float grain=fract((cell.x+cell.y)*cell.z);
     float front=releaseAt(site)-retreat+.044*(grain-.5);
     if(front<0.)discard;
     outgoingLight+=vec3(2.85,1.27,.24)*(1.-smoothstep(.0,.029,front))*(.4+grain);
    }
    #include <opaque_fragment>`)
  }
  m.customProgramCacheKey=()=> 'cabinet-inlay'
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(anchors.map(v=>v*.001),3))
 const gold=new T.Points(geometry,new T.ShaderMaterial({
  uniforms:{retreat:phase},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:contour+`
   varying float intensity,heat;
   void main(){
    vec3 salt=fract(float(gl_VertexID)*vec3(.618,.371,.2177));
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    float age=retreat-releaseAt(p);
    float t=smoothstep(-.02,.21+.07*salt.y,age);
    float lift=sin(t*3.14159);
    vec3 end=vec3(sign(p.x)*(salt.x>.5?2.38:1.70),.036,p.z-2.-6.*salt.z);
    p=mix(p,end,t);
    p.y+=lift*(.18+.47*salt.x);
    p.x+=lift*(salt.y-.5)*.46;
    vec4 v=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((12.+salt.x*17.)/max(1.,-v.z),1.,9.);
    intensity=smoothstep(-.026,.018,age)*(1.-smoothstep(.45,1.,t))*(1.-smoothstep(.87,1.,retreat));
    heat=salt.z;
   }`,
  fragmentShader:`varying float intensity,heat;
   void main(){
    float f=max(0.,1.-2.*length(gl_PointCoord-.5));
    gl_FragColor=vec4(1.,.39+.4*heat,.105+.28*heat,intensity*.72*f*f);
   }`
 }))
 gold.frustumCulled=false
 gold.visible=false
 root.add(gold)
 return t=>{
  phase.value=t
  gold.visible=t>.415&&t<1
 }
}
