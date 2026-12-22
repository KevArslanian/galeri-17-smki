from pathlib import Path
p=Path('galeri/web/portal.js')
s="import {modelBytes} from '../../js/model-bytes.js'\n"+p.read_text()
s=s.replace("const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0))\n   gates[code]=rig(await loader.parseAsync(bin.buffer,''))","gates[code]=rig(await loader.parseAsync(modelBytes(b64),''))")
s=s.replace("const d=Math.min(u.length(),r.length()/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360))*.985", """// The risk matrix leaves a narrow aperture in front of the photograph.
  const d=Math.min(u.length(),r.length()/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360))*(g.info.code==='S02'?.81:.985)""")
s=s.replace("const k=T.MathUtils.smootherstep(t,g.duration*.66,g.duration)", "const k=T.MathUtils.smootherstep(t,g.duration*.71,g.duration)")
s=s[:s.index(' function live(code)')]+""" function live(code){return code==='E00'?2.15:gates[code].info.reveal[0]}
 function length(code){return code==='E00'?2.42:gates[code].duration}
 function draw(code,t,scene,cam,from,still,hold){
  const g=gates[code]
  g.archive=code[0]==='S'
  if(ink.group.parent!==g.root)g.root.add(ink.group)
  ink.play(code,t/g.duration)
  steer(g,t,cam,from,hold);shade(g,t,still)
  renderer.render(scene,cam)
 }
"""+s[s.index(' // A gate is closed'):]
s=s.replace("if(g.originalTint)g.win.material.color.copy(g.originalTint);","")
p.write_text(s)
p=Path('galeri/web/arcade.js')
s=p.read_text().replace("const GROW=1.12","const GROW=1.48").replace("p.reverse?-1.38:1","p.reverse?-1.6:1")
s=s.replace("windowFX.length(p.door)-windowFX.live(p.door))","windowFX.length(p.door)-windowFX.live(p.door),GROW)").replace('windowFX.length(door)-windowFX.live(door))','windowFX.length(door)-windowFX.live(door),GROW)')
s=s.replace("const speed=T.MathUtils.smootherstep(u,.62,.88)*(1-T.MathUtils.smootherstep(u,.88,1))","const speed=T.MathUtils.smootherstep(u,.48,.72)*(1-T.MathUtils.smootherstep(u,.72,.94))")
s=s.replace("if(!w.ready||w.armed!==p.door||!w.shot){","if(!w.ready||w.armed!==p.door||!w.shot){")
s=s.replace(" $('cancel').textContent='Batalkan'"," if(p.waiting){p.waiting=null;$('cancel').textContent='Batalkan'}").replace(" $('cancel').hidden=false"," $('cancel').textContent='Batalkan';$('cancel').hidden=false")
s=s.replace("if(flight){cancelTour();return}", "if(flight)return cancelEntry()")
s=s.replace("if(!phone)world(-1)","if(!phone)world(-1)")
s=s[:s.index('// Both worlds load')]+"""// Preload the Atrium on desktop. The book can wait until an Etika door is chosen.
"""+s[s.index('const phone='):]
s=s.replace("Galeri sedang menyiapkan ruang SMKI dan ruang Etika Profesi, ","Galeri sedang menyiapkan ruangan, ")
p.write_text(s)
