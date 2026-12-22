from pathlib import Path
p=Path('galeri/web/build.py')
s=p.read_text().replace("corridor={'facade':","corridor={'shutters':base64.b64encode((cor/'shutters.glb').read_bytes()).decode(),'facade':")
p.write_text(s)
p=Path('galeri/web/arcade.js')
s=p.read_text().replace("async function corridor(){","let shutters,shutterClock,enamel\nasync function corridor(){")
s=s.replace("const [front,room]=await Promise.all([parse(window.corridor.facade),parse(window.corridor.salon)])","const [front,room,casework]=await Promise.all([parse(window.corridor.facade),parse(window.corridor.salon),parse(window.corridor.shutters)])")
s=s.replace(" podium=['PODIUM','PODIUM_TOP']", """ shutters=casework.scene;shutters.position.z=-3.64;salon.add(shutters)
 shutters.traverse(o=>{if(o.material?.name==='Enamel')enamel=o.material})
 shutterClock=new T.AnimationMixer(shutters)
 shutterClock.clipAction(casework.animations[0]).play()
 podium=['PODIUM','PODIUM_TOP']""")
s=s.replace('function showRoom(key,open){','function showRoom(key,open,unlock=open){')
s=s.replace(" if(salon.visible&&salon.name!==key){",""" if(salon.visible){
  shutters.visible=key!=='S00'
  if(shutters.visible)shutterClock.setTime(1.5999*unlock)
 }
 if(salon.visible&&salon.name!==key){""")
s=s.replace("  // The P-17 card", """  enamel.color.set(b.s<0?0x13594b:0x802d1b)
  shutters.scale.y=key==='E06'?1.18:1
  shutters.position.y=1.13*(1-shutters.scale.y)
  // The P-17 card""")
s=s.replace("  f.blur=a.blur;f.opened=a.door;showRoom(f.key,a.door)", """  const unlock=reduce?1:clamp(1-(f.back?f.t:1-f.t)*f.sec/(f.back?1.13:1.48),0,1)
  if(!reduce&&!tour&&!f.click&&f.s<0&&unlock>.08&&f.key!=='S00'){
   f.click=true;worlds[-1]?.el.contentWindow?.portalLatch?.()
  }
  f.blur=a.blur;f.opened=a.door;showRoom(f.key,a.door,unlock)""")
s=s.replace('const GROW=1.48','const GROW=1.27')
s=s.replace("  w.el.contentWindow?.portalMute?.(false)","  w.el.contentWindow?.portalMute?.(false)")
s=s.replace(' if(p.t>=windowFX.length(p.door)){',' if(p.t>=windowFX.length(p.door)){')
s=s.replace("const hideCancel=tour||(!flight&&!opening)", "const hideCancel=tour||(!flight&&!opening)")
p.write_text(s)
p=Path('galeri/web/portal.js')
s=p.read_text().replace("f.reveal.value=T.MathUtils.smootherstep(t,a,b);f.screen.value", """// Printed gates take the real destination as their photograph. The card reader stays dark until it accepts the card.
  f.reveal.value=g.archive&&g.info.code!=='S00'?T.MathUtils.smootherstep(t,.03,.34):T.MathUtils.smootherstep(t,a,b)
  f.screen.value""").replace("f.dest.value=dest;// Printed","f.dest.value=dest\n  // Printed")
p.write_text(s)
