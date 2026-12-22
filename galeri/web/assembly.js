import * as T from 'three'
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js'
import {mobile} from '../../js/model-bytes.js'

const {smootherstep:smooth}=T.MathUtils
const V=(...a)=>new T.Vector3(...a),pi=Math.PI

// The same path runs in the standalone Atrium and behind the P-17 reader.
export function atriumView(p){
 const t=smooth(p,.025,1),crest=Math.sin(pi*t)**2
 const extra=T.MathUtils.clamp(5.35*innerHeight/innerWidth-6.7,0,3.9)
 const arc=1.17*(1-t),r=6.55+3.6*t+1.42*crest+extra*(1-t)
 return {pos:V(Math.sin(arc)*r,1.74+1.8*(1-t)+4.86*crest,Math.cos(arc)*r),
  look:V(0,2.26+.87*(1-t)-.58*crest,0),fov:(innerWidth/innerHeight<.8?78:63)+6*crest}
}

// The dissolve and its loose flecks share a plane in each Blender part's own coordinates.
// A moving part carries both, so returning through the door traces exactly the same edge.
function materialize(root,schedule,scale=1){
 const pieces=[],lit={value:false}
 let seed=17
 const random=()=>(seed=seed*16807%2147483647)/2147483647
 root.updateWorldMatrix(true,true)
 root.traverse(o=>{
  if(!o.isMesh||!o.material.visible)return
  const timing=schedule(o)
  if(!timing)return
  const [start,duration]=timing
  const g=o.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const size=g.boundingBox.getSize(V()),width=Math.max(size.x,size.y,size.z)
  if(!width)return
  const axis=V(.76,1,-.46)
  axis.normalize().multiplyScalar(1/width)
  const extent=Math.abs(axis.x)*size.x+axis.y*size.y+Math.abs(axis.z)*size.z
  axis.divideScalar(extent)
  const cut=new T.Vector4(axis.x,axis.y,axis.z,.5-axis.dot(g.boundingBox.getCenter(V())))
  const u={lit,birth:{value:2},cut:{value:cut},density:{value:96/width}}
  const m=o.material=o.material.clone()
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,u)
   shader.vertexShader='uniform vec4 cut;uniform float density;varying vec4 cell;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    cell=vec4(position*density,dot(cut,vec4(position,1.)));
   `)
   shader.fragmentShader='uniform bool lit;uniform float birth;varying vec4 cell;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
    #include <clipping_planes_fragment>
    float fire=0.;
    if(birth<1.1){
     vec3 p=fract(floor(cell.xyz)*vec3(.1031,.1030,.0973));
     p+=dot(p,p.yzx+33.33);
     float grain=fract((p.x+p.y)*p.z);
     float edge=birth-(.1+.8*cell.w+.17*(grain-.5));
     if(edge<0.&&!lit)discard;
     fire=(1.-smoothstep(.0,.10,abs(edge)))*(.34+.94*grain);
    }
   `).replace('#include <opaque_fragment>',`
    outgoingLight+=vec3(2.3,.69,.12)*fire;
    #include <opaque_fragment>
   `)
  }
  let cloud
  const length=width*o.getWorldScale(V()).length()*.577/scale
  if(!o.isSkinnedMesh&&length>.043){
   const count=Math.min(mobile?510:870,Math.round((mobile?450:780)*length))
   const points=new T.BufferGeometry(),pos=[],salt=[],v=V()
   const surface=new MeshSurfaceSampler(o).setRandomGenerator(random).build()
   for(let i=0;i<count;i++){
    surface.sample(v)
    pos.push(v.x,v.y,v.z)
    salt.push(random(),random(),random())
   }
   points.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   points.setAttribute('salt',new T.Float32BufferAttribute(salt,3))
   cloud=new T.Points(points,new T.ShaderMaterial({
    uniforms:{...u,reach:{value:scale}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec3 salt;uniform vec4 cut;uniform float reach,birth;varying float heat,light;
     void main(){
      float arrival=.1+.8*dot(cut,vec4(position,1.));
      float age=birth-arrival+.09*(salt.y-.5);
      float drift=smoothstep(-.01,.61,-age);
      float spin=6.283185*salt.x+drift*2.1;
      vec4 v=modelViewMatrix*vec4(position,1.);
      v.xyz+=reach*drift*(.13+.66*salt.z)*vec3(cos(spin),sin(spin)*.7+.62,salt.y-.4);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((2.5+8.*salt.y*salt.y)*reach/max(.2,-v.z),1.,4.);
      heat=salt.y;
      light=smoothstep(-.54,-.13,age)*(1.-smoothstep(-.03,.12,age));
     }`,
    fragmentShader:`varying float heat,light;void main(){
     vec2 d=abs(gl_PointCoord-.5);
     float core=1.-smoothstep(.14,.5,max(d.x,d.y));
     gl_FragColor=vec4(1.,.34+.52*heat,.08+.38*heat,light*core);
    }`
   }))
   cloud.visible=false;cloud.frustumCulled=false;cloud.layers.mask=o.layers.mask
   // A particle must never intercept a tap on a risk key or file.
   cloud.raycast=()=>{}
   o.add(cloud)
  }
  pieces.push({start,duration,u,cloud})
 })
 return (p,highlight=false)=>{
  lit.value=highlight
  for(const {start,duration,u,cloud} of pieces){
   const age=p===1?2:(p-start)/duration
   u.birth.value=age
   if(cloud)cloud.visible=age>-.55&&age<1.14
  }
 }
}

export function exhibit(rig){
 const root=rig.model.children[0],modules=root.children.filter(o=>!o.name.startsWith('CAM'))
 const order=new Map()
 modules.forEach((m,i)=>order.set(m,[i===0?-.09:.015+.51*i/modules.length,i===0?.375:.305]))
 if(rig.key==='B4')order.set(root.getObjectByName('B41'),[-.045,.46])
 // Separate the cells and files even though they share their parent and material.
 return materialize(root,mesh=>{
  for(let o=mesh;o!==root;o=o.parent){
   const d=o.userData
   if(d.type==='cell')return [.075+.061*(d.row+d.col),.255]
   if(d.folio!=null)return [.105+.52*d.folio/92,.184]
   if(/^Z0[1-8]$/.test(o.name))return [.12+.063*(Number(o.name[2])-1),.28]
   if(order.has(o))return order.get(o)
  }
 })
}

export function corePixels(shell,skins,rings,centre){
 const sections=materialize(shell,m=>{
  const i=skins.indexOf(m.parent)
  if(i>=0)return [-.09+.031*Math.abs(i-9),.30]
 },2.9)
 const orbits=rings.map((group,i)=>materialize(group,()=>[-.035+.10*i,.365],3.9))
 const pedestal=materialize(centre,m=>m.material.transparent?null:[.08,.38],4)
 return p=>{
  sections(p);pedestal(p)
  for(const reveal of orbits)reveal(p)
 }
}

// Survey lines follow the actual shelf radii and ceiling ribs. The masonry overtakes them.
export function survey(scene){
 const points=[]
 const mark=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r]
 for(let i=0;i<144;i++){
  const a=pi*i/72,b=a+pi/72
  for(const [r,y] of [[2.63,.1],[4.74,.1],[11.85,.1],[13.76,4.28],[13.76,8.16],[13.76,11.6],[4.2,11.6]]){
   points.push(...mark(a,r,y),...mark(b,r,y))
  }
  if(i%4===2){
   points.push(...mark(a,2.5,.045),...mark(a,13.76,.045),
    ...mark(a,13.76,0),...mark(a,13.76,11.6),...mark(a,13.76,11.6),...mark(a,4.2,11.6))
   for(let j=1;j<24;j++)points.push(...mark(a,13.76,.47*j),...mark(a+.012,13.76,.47*j))
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const pen=new T.ShaderMaterial({uniforms:{phase:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`varying float d;void main(){
   d=length(position.xz)+position.y+max(0.,11.-length(position.xz))*step(10.,position.y);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`uniform float phase; varying float d;void main(){
   float age=phase-d;
   float alpha=smoothstep(0.,.8,age)*(1.-smoothstep(2.,19.,age));
   gl_FragColor=vec4(1.,.54,.22,alpha*(.36+.55*exp(-age*age*.4)));
  }`})
 const lines=new T.LineSegments(geometry,pen)
 lines.visible=false;scene.add(lines)
 return p=>{
  lines.visible=p<.85
  pen.uniforms.phase.value=55*p+4
 }
}
