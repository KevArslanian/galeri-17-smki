import * as T from 'three'
const {smootherstep:ease,lerp,clamp}=T.MathUtils
const point=(...v)=>new T.Vector3(...v)
const pi=Math.PI

// Match the square view of the binding while the browser transfers between scenes.
export function coverView(){
 const size=5.31/Math.max(1,innerWidth/innerHeight)
 return [2.983,6.33,.012,2.983,.818,0,2*Math.atan(size/11.024)*180/pi,0,0]
}

export function crane(open,final,aspect=innerWidth/innerHeight){
 const from=coverView()
 const wide=innerWidth/innerHeight
 const high=[-3.87,12.65,8.62,.12,.805,.017,39.66,.19,1.493]
 const arc=ease(open,.093,.551),rest=ease(open,.336,1)
 const shot=from.map((x,i)=>lerp(lerp(x,high[i],arc),final[i],rest))
 shot[0]=lerp(lerp(from[0],high[0],arc*arc),final[0],rest)
 shot[2]+=1.43*Math.sin(pi*rest)
 // Interpolate the actual lens at portrait ratios, including the first frame at the clock.
 const lens=(a,ratio=wide)=>Math.atan(Math.tan(a[6]*pi/360)*Math.max(1,a[8]/ratio))*360/pi
 shot[6]=lerp(lerp(from[6],lens(high),arc),lens(final,aspect),rest)
 shot[8]=0
 return shot
}

// Each folded letter flies from the clock to the chapter it unfolds.
function postalRoute(i,lot,wing,material){
 const end=point(lot[0],lot[1]<-.8?.73:.314,lot[1])
 const start=point(-.19,2.874,-.101)
 const side=Math.sign(end.x),height=[5.4,6.68,4.79,6.173,5.26,4.54,5.681,7.23][i]
 const path=new T.CubicBezierCurve3(start,
  point(-.18+side*.38,height,2.03+i%3*.52),
  point(end.x*1.59,height-.24,end.z+.73),end)
 const trail=new T.Mesh(new T.TubeGeometry(path,80,.017,5,false),material)
 const group=new T.Group()
 const plane=wing.clone()
 plane.visible=true
 group.add(trail,plane)
 const forward=point(0,0,-1)
 const delay=[.245,.134,.068,.087,0,.19,.27,.157][i]
 return {group,curve:path,delay,move(t){
  const u=(t-delay)/.517
  group.visible=u>0&&u<1.326
  if(!group.visible)return
  const p=clamp(u,0,1)
  const head=Math.ceil(p*80)
  const tail=Math.floor(clamp((u-.278)/1.048,0,1)*80)
  trail.geometry.setDrawRange(tail*30,(head-tail)*30)
  plane.position.copy(path.getPoint(p))
  plane.quaternion.setFromUnitVectors(forward,path.getTangent(p))
  plane.rotateZ(side*.54*Math.cos(p*pi*1.6))
  plane.scale.setScalar(1.323*ease(p,0,.19)*(1-ease(p,.744,.966)))
 }}
}

function flecks(routes){
 const count=routes.length*94
 const locations=new Float32Array(count*3),phase=new Float32Array(count)
 T.MathUtils.seededRandom(17)
 for(let j=0;j<count;j++){
  const route=routes[j%routes.length],t=T.MathUtils.seededRandom()
  const v=route.curve.getPoint(t)
  for(const a of ['x','y','z'])v[a]+=(T.MathUtils.seededRandom()-.5)*.53
  v.toArray(locations,j*3)
  phase[j]=route.delay+t*.517+.079*T.MathUtils.seededRandom()
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(locations,3))
 geo.setAttribute('birth',new T.BufferAttribute(phase,1))
 const mat=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  uniforms:{time:{value:0}},
  vertexShader:`attribute float birth; uniform float time; varying float alpha;
   void main(){
    float t=clamp((time-birth)/.205,0.,1.);
    vec3 p=position;
    p.y-=t*t*.812;
    p.x+=t*.218*sin(2214.*birth);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    alpha=sin(t*3.14159);
    gl_PointSize=clamp((29.+22.*sin(birth*1328.))*alpha/(-v.z),1.,11.);
   }`,
  fragmentShader:`varying float alpha;
   void main(){
    float f=max(0.,1.-length(gl_PointCoord-.5)*2.);
    gl_FragColor=vec4(1.6,.77,.18,alpha*f*f);
   }`})
 return new T.Points(geo,mat)
}

export function clockwork(city){
 const {parts}=city
 const paper=parts.paperWing
 paper.visible=parts.jacket.visible=false
 const ray=new T.MeshBasicMaterial({color:new T.Color(5.4,2.38,.414),transparent:true,depthWrite:false})
 const routes=city.motion.lots.map((lot,i)=>postalRoute(i,lot,paper,ray))
 const dust=flecks(routes)
 const glow=new T.Group()
 glow.add(dust,...routes.map(r=>r.group))
 glow.visible=false
 city.root.add(glow)
 const dispose=city.dispose
 city.dispose=()=>{dust.material.dispose();ray.dispose();dispose()}
 const buildings=routes.map((r,i)=>parts['lot'+(i+1)])
 function rise(t,letters=true){
  glow.visible=letters&&t>0&&t<1
  if(glow.visible){
   dust.material.uniforms.time.value=t
   ray.opacity=.9*ease(t,0,.091)*(1-ease(t,.785,.966))
  }
  for(let i=0;i<routes.length;i++){
   const path=routes[i]
   path.move(t)
   const b=buildings[i]
   const k=path.delay
   const u=i===4?ease(t,-.247,.056):ease(t,k+.24,k+.716)
   b.scale.y=.002+.998*u
   b.rotation.x=-.67*(1-u)
   b.position.y=b.userData.rest.y*ease(t,-.237,.054)
   b.visible=u>.003
  }
 }
 function unfold(t,letters=true){
  const angle=ease(t,.123,.52)
  parts.leftBinding.rotation.z=-pi*(1-angle)
  parts.jacket.visible=angle<.998
  parts.minutes.rotation.z=-.688*angle
  parts.compass.rotation.z=.776*angle
  parts.needle1.rotation.z=parts.needle1.userData.rot.z+angle*2*pi
  for(let i=0;i<4;i++){
   const page=parts['folio'+i]
   const progress=ease(t,.213+.046*i,.48+.029*i)
   page.visible=progress>.002&&progress<.998
   page.rotation.z=pi*progress
   page.position.y=-.034+(.079+.006*(4-i))*ease(progress,0,.052)*(1-ease(progress,.934,1))
  }
  const base=ease(t,.524,.702)
  for(const side of [-1,1]){
   const chart=parts['chart'+side]
   chart.rotation.z=side<0?parts.leftBinding.rotation.z:0
   chart.visible=angle>.045&&base<.957
   chart.position.y=-.074*ease(base,.476,.975)
  }
  for(const part of [parts.district,parts.tram]){
   part.visible=base>.014
   part.scale.y=.003+.997*base
   part.position.y=part.userData.rest.y*base
  }
  rise((t-.61)/.39,letters)
 }
 unfold(1)
 return {unfold,rise}
}

