from pathlib import Path
for src in ('world','galeri/web'):
 g=Path(src)
 f=g/'atrium.js'
 s=f.read_text()
 s=s.replace('shot={w:0,px:0,py:0,pz:0,lx:0,ly:0,lz:0}', 'shot={w:0,pos:V(),look:V()}')
 a=s.index(' P.applyAxisAngle(V(0,1,0),orbit.pan)')
 b=s.index('\n}',a)
 s=s[:a]+""" // Travel around the exhibit instead of cutting through it between two close-ups.
 const yaw=Math.atan2(P.x,P.z)+orbit.pan,pitch=Math.acos(clamp(P.y,-1,1))
 if(!shot.ready||shot.w<.02){
  shot.yaw=yaw;shot.pitch=pitch;shot.distance=d;shot.look.copy(L);shot.ready=true
 }else{
  const turn=yaw-shot.yaw
  ease(shot,'yaw',shot.yaw+Math.atan2(Math.sin(turn),Math.cos(turn)),.24)
  ease(shot,'pitch',pitch,.24);ease(shot,'distance',d,.24)
  for(const key of ['x','y','z'])ease(shot.look,key,L[key],.24)
 }
 shot.pos.setFromSphericalCoords(shot.distance,shot.pitch,shot.yaw).add(shot.look)"""+s[b:]
 s=s.replace('V(shot.px,shot.py,shot.pz)','shot.pos').replace('V(shot.lx,shot.ly,shot.lz)','shot.look').replace('delete shot.__damp;delete foc','delete shot.__damp;delete shot.look.__damp;delete foc')
 s=s.replace(' if(reduce)assemble(1,0,false)\n resize()',' if(reduce)assemble(1,0,false)')
 s=s.replace('el.style.opacity=\'\';el.animate([{opacity:0,filter:"blur(4px)"},{opacity:1,filter:"none"}],{duration:reduce?0:480,delay:reduce?0:130',"""el.style.opacity='';if(!reduce)el.animate([{opacity:0},{opacity:1}],{duration:480,delay:130""")
 s=s.replace(" const d=landing(1)\n if(!fly&&cam.position.distanceTo(d.pos)<.2"," const d=landing(1),distance=cam.position.distanceTo(d.pos)\n if(!fly&&!viewed&&distance<.2").replace(" moveTo(d,true,1.5);return fly.sec"," moveTo(d,true,clamp(.58+distance*.1,.75,1.5));return fly.sec")
 f.write_text(s)
 f=g/'hall.js'
 s=f.read_text().replace('const skins=[],rings=[]','const skins=[],rings=[],inclination=[.32,-.55,.12]').replace('[.32,-.55,.12][i]','inclination[i]').replace('damp(aligned,map?1:0,4,step)','damp(aligned,map?1:0,2.8,step)')
 f.write_text(s)
f=Path('galeri/web/arcade.js')
s=f.read_text().replace('if(!reduce&&!tour&&!f.click','if(!reduce&&!tour&&!f.back&&!f.click')
s=s.replace('let shutters,shutterClock,enamel','let shutters,shutterClock,unlockClip,enamel').replace('shutterClock.clipAction(casework.animations[0]).play()',"""unlockClip=casework.animations[0]
 shutterClock.clipAction(unlockClip).play()""").replace('shutterClock.setTime(1.5999*unlock)','shutterClock.setTime((unlockClip.duration-.0001)*unlock)')
f.write_text(s)
