from pathlib import Path as P
exec(P(__file__).with_name('code.py').read_text().split('for f in')[0])
for f in ['world/build.py','galeri/web/build.py']:
 edit(f,("'--target=es2020'","'--target=es2020','--loader:.glb=base64'"))
edit('galeri/web/portal.js',
 ("import {gild}","import {warpField,crossingTime} from './warp.js'\nimport {gild}"),
 ("const ink=gild()","const ink=gild()\n let warp"),
 ("  await Promise.all(Object.entries(list)","  warp=await warpField()\n  await Promise.all(Object.entries(list)"),
 ("  faces.forEach(f=>f.reveal.value=0)","  warp(renderer,.5,false)\n  faces.forEach(f=>f.reveal.value=0)"),
 ("  renderer.render(scene,cam)\n }\n // A gate", """  renderer.render(scene,cam)
 }
 function rush(code,t,cam,lancar){
  const g=gates[code],phase=crossingTime*(1+(t-g.duration)/1.44)
  if(phase<=0)return
  const center=c.copy(g.local.centre).applyMatrix4(g.win.matrixWorld).project(cam)
  center.multiplyScalar(1-smooth(phase,.22,crossingTime))
  warp(renderer,phase,lancar,center)
 }
 // A gate"""), ("return {load,warm,draw,length", "return {load,warm,draw,rush,length"),
 ("pos-=rim*(pos-.5)*dot(pos-.5,pos-.5)*.16;", """vec2 ray=pos-.5;
   float pull=rim*dot(ray,ray);
   pos-=pull*(ray*.65+vec2(-ray.y,ray.x)*.22);
   pos+=vec2(.008,-.009)*spark*archive;"""),
 ("vec3 col=texture2D(dest,pos-bend).rgb;", "bend+=ray*pull*.086;\n   vec3 col=texture2D(dest,pos-bend).rgb;"),
 ("1.18).r,wave);","1.24).r,max(wave,rim));"), (".82).b,wave);",".76).b,max(wave,rim));"))
edit("galeri/web/arcade.js",
 ("if(p.s<0&&!reduce&&grafis==='imersif'){","if(p.s<0&&!reduce){"),
 ("if(speed>.01)windowFX.smudge(.38*speed)","if(speed>.01&&grafis==='imersif')windowFX.smudge(.48*speed)\n  windowFX.rush(p.door,p.t,cam,grafis==='lancar')"),
 ("if(grafis==='imersif'&&!reduce)windowFX.smudge(0)","if(grafis==='imersif'&&!reduce)windowFX.smudge(0)"))
for standalone,f in enumerate(['galeri/web/atrium.js','world/atrium.js']):
 path='../galeri/web/' if standalone else './'
 edit(f,("import {loadModel,mobile}",f"import {{warpField,crossingTime}} from '{path}warp.js'\nimport {{loadModel,mobile}}"),
 ("function warmAll(){","let warp\nfunction warmAll(){"),
 ("off.forEach(o=>o.visible=false);culled.forEach(o=>o.frustumCulled=true)","warp?.(renderer,.5,true)\n off.forEach(o=>o.visible=false);culled.forEach(o=>o.frustumCulled=true)"),
 ("room=hall(scene,renderer)","room=hall(scene,renderer)\n room.ready=Promise.all([room.ready,warpField().then(drawWarp=>{warp=drawWarp})])"))
if True:
 edit("galeri/web/atrium.js",
 ("assemble(lerp(handoff,1,p),step,copy)", """assemble(lerp(handoff,1,p),step,copy)
 if(!reduce&&!copy)warp(renderer,crossingTime+p*(gateDesk?3.36:4.45)*crossingTime/1.44,grafisMode==='lancar')"""),
 ("sfx.play('form',span+tail)","sfx.play('flight',span*1.55);sfx.play('form',span+tail)"))
 edit('world/atrium.js',("room.animate(clock,trained(),false);room.form(t);tickLod();draw()","room.animate(clock,trained(),false);room.form(t);tickLod();draw()\n if(!reduce)warp(renderer,t*2.28,grafisMode==='lancar')"),("import {warpField,crossingTime}","import {warpField}"))
