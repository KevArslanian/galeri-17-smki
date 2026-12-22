from pathlib import Path as P
import os
w=P(os.environ['W'])/'grain'
f=P('galeri/web/assembly.js')
s=(w/'assembly.js').read_text()
s=s[:s.index('import {GLTFLoader}')]+"""import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js'
import {mobile} from '../../js/model-bytes.js'

"""+s[s.index('const {smootherstep'):]
s=s[:s.index('// Each Blender sector')]+(w/'pixels.txt').read_text()+s[s.index('// Survey lines'):]
f.write_text(s)
f=P('galeri/web/hall.js')
s=(w/'hall.js').read_text().replace('import {mechanism,survey}', 'import {corePixels,survey}')
s=s.replace(' shadow(centre,0,.018,0,9,9)',' const pedestalShadow=shadow(centre,0,.018,0,9,9)')
s=s.replace(' let iris\n const ready=mechanism(scene).then(fn=>{iris=fn})',' const pixels=corePixels(shell,skins,rings,centre)')
s=s[:s.index('  const plinth=')]+"""  pixels(p)
  pedestalShadow.material.opacity=.85*smooth(.15,.43,p)
  plate.visible=p>.28
  plate.scale.setScalar(smooth(.28,.45,p))
  const join=smooth(.04,.45,p)
  ball.scale.setScalar(.48+.52*join)
  lamp.intensity*=1+1.25*Math.sin(join*PI)
  skins.forEach((s,i)=>{
   s.rotation.y+=(1-smooth(.04,.53,p))*(i-9)*.11
  })
  rings.forEach((r,i)=>{
   const gap=1-smooth(.03+i*.05,.52+i*.065,p)
   r.rotation.x+=gap*(i===1?-1:1)*1.13
   r.rotation.z+=gap*1.56
  })
"""+s[s.index('  const stone=smooth'):]
s=s[:s.index('   // Clear the hinges')]+"""  }
"""+s[s.index('  slots.forEach((s,k)=>{\n   const delay='):]
s=s.replace('mirror,form,ready}', 'mirror,form}')
f.write_text(s)
for path,src in [('galeri/web/atrium.js','atrium.js'),('world/atrium.js','standalone.js')]:
 f=P(path);s=(w/src).read_text()
 s=s.replace('room.ready=Promise.all([room.ready,warpField().then(drawWarp=>{warp=drawWarp})])','room.ready=warpField().then(drawWarp=>{warp=drawWarp})')
 f.write_text(s)
for path in ['galeri/web/build.py','world/build.py','galeri/web/site_assets.py']:
 f=P(path)
 s=f.read_text().replace("for x in P('models').glob('*.glb')}","for x in P('models').glob('*.glb') if x.stem!='Iris'}")
 f.write_text(s)
