from pathlib import Path
import os
w=Path(os.environ['W'])/'forge'
f=Path('galeri/web/hall.js')
s=(w/f).read_text().replace("import {modelBytes}", "import {mechanism,survey} from './assembly.js'\nimport {modelBytes}")
s=s.replace(" const lightSky=scene.background.clone(),dawn=new T.Color(0x352829),mist=scene.fog.color.clone()", """ const outline=survey(scene)
 let iris
 const ready=mechanism(scene).then(fn=>{iris=fn})
 const lightSky=scene.background.clone(),dawn=new T.Color(0x10151b),mist=scene.fog.color.clone()""")
s=s.replace(' float dist=abs(front-len);',' float dist=abs(front-len*length(modelMatrix[0].xyz));') if False else s
a=s.index(' function form(p){')
b=s.index(' // Lancar mode',a)
s=s[:a]+""" function form(p,desk=0){
  const light=smooth(.23,.87,p)
  scene.background.copy(dawn).lerp(lightSky,light)
  scene.fog.color.copy(dawn).lerp(mist,light)
  outline(p)
  const f=4.56+11.54*smooth(0,.48,p)
  edge.value=lerp(3,20,smooth(.02,.59,p))
  floor.scale.set(f/16.1,f/16.1,1)
  ground.scale.set(Math.min(1,f/12),1,Math.min(1,f/12))
  ground.rotation.y=(1-smooth(0,.52,p))*.56
  const plinth=smooth(.04,.33,p)
  raise(centre,.82,plinth);raise(plate,.82,plinth)
  const join=smooth(.06,.55,p)
  ball.scale.setScalar(.16+.84*join)
  lamp.intensity*=1+1.8*Math.sin(join*PI)
  skins.forEach((s,i)=>{
   const gap=1-smooth(.035+Math.abs(i-9)*.014,.43+Math.abs(i-9)*.013,p)
   s.position.y+=gap*(9-i)*.135
   s.rotation.y+=gap*1.9
  })
  rings.forEach((r,i)=>{
   const gap=1-smooth(.08+i*.07,.5+i*.07,p)
   r.rotation.x+=gap*(i===1?-1:1)*1.64
   r.rotation.z+=gap*2.5
   r.scale.setScalar(1+.32*gap)
  })
  const stone=smooth(.37,.765,p)
  raise(fixed,12.7,stone)
  fixed.rotation.y=(1-stone)*.26
  const cap=smooth(.49,.91,p)
  roof.visible=cap>0;roof.position.y=7.6*(1-cap);roof.rotation.y=-.64*(1-cap)
  for(const t of terminals){
   const start=t.i===0?.47:.29+.17*Math.abs(t.angle)/PI
   const u=t.i===desk&&desk?1:smooth(start,start+.34,p)
   raise(t.g,4.8,u)
   t.g.rotation.y=(1-u)*.64
  }
  iris?.(p,desk?terminals[desk]:null)
  slots.forEach((s,k)=>{
   const delay=.36+.17*(.5+.5*Math.cos(s.bay*PI/9))+(s.m.elements[13]>4?.083:0)
   const q=smooth(delay,delay+.29,p)
   if(!q)s.at.makeScale(0,0,0)
   else{
    const angle=s.bay*PI/18+.26*(1-stone)
    const radius=13.83-1.54*(1-q)
    s.at.makeRotationY(angle+(1-q)*.56)
    s.at.setPosition(-radius*Math.sin(angle),s.m.elements[13]-9.2*(1-q),-radius*Math.cos(angle))
   }
   far.setMatrixAt(k,s.at)
  })
  far.instanceMatrix.needsUpdate=true;far.frustumCulled=false;picked=''
  dust.material.opacity=.64*smooth(.03,.4,p)
  beams.forEach(b=>{b.visible=p>.41;b.scale.x=b.scale.z=smooth(.41,.84,p)})
 }

"""+s[b:]
s=s.replace('return {terminals,targets,floor,animate,glow,shadow,mirror,form}', 'return {terminals,targets,floor,animate,glow,shadow,mirror,form,ready}')
f.write_text(s)
