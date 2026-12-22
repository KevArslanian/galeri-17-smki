from pathlib import Path as P
def change(p,original,updated):
 s=p.read_text()
 assert original in s,(str(p),original)
 p.write_text(s.replace(original,updated,1))
def block(p,first,after,new):
 s=p.read_text()
 a=s.index(first)
 p.write_text(s[:a]+new+s[s.index(after,a):])
w=P('galeri/web')
p=w/'arcade.js'
change(p,"import {duration}","import {progress,depart} from './entryway.js'\nimport {duration}")
change(p,'// Preload the Atrium on desktop. The book can wait until an Etika door is chosen.','// Keep both prepared rooms asleep between visits so changing subjects needs no new download.')
change(p,'let warmed=false','let warmed=false,gatesReady=0,corridorReady=false')
change(p," if(phone)for(const k in worlds)if(worlds[k]!==frame){worlds[k].still?.dispose();worlds[k].el.remove();delete worlds[k]}\n",'')
change(p,"if(worlds[s]===w)el.srcdoc=html","if(worlds[s]===w){el.srcdoc=html;w.progress=.08;loading()}")
change(p,'w.progress=f;loading()', 'w.progress=Math.max(w.progress,f);loading()')
block(p,'function loading(){','function placeGates(gates){',"""function loading(){
 const el=$('loader')
 if(el.hidden||el.dataset.leaving)return
 const hall=worlds[-1],book=worlds[1]
 const ready=warmed&&hall?.ready&&book?.ready
 if(ready){
  progress(1,'Galeri siap')
  enter()
  return
 }
 if(!hall||!book){
  put('load-text','Sebagian ruang belum termuat')
  $('skip').hidden=false
  $('skip').onclick=warmed?enter:directoryOnly
  return
 }
 const fraction=.22*gatesReady+(corridorReady?.08:0)+(warmed?.09:0)+.4*hall.progress+.2*book.progress
 progress(fraction,!warmed?'Menyiapkan koridor':!hall.ready?'Menyiapkan Atrium SMKI':'Menyiapkan ruang Etika')
}
function enter(){
 if($('loader').hidden||$('loader').dataset.leaving)return
 if(!reduce&&renderer){
  iris=1;cam.position.z=11.39;cam.position.y=1.49;cam.fov+=6;cam.updateProjectionMatrix()
  hud.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{delay:1000,duration:700,easing:'ease-out',fill:'backwards'})
 }
 depart(reduce,()=>{if(renderer&&!frame)canvas.focus()})
}
""")
change(p," if(!phone&&!window.smki.startsWith('/assets/'))world(-1)\n Promise.all([windowFX.load(window.gates),corridor()])", """ world(-1);world(1)
 loading()
 const gates=windowFX.load(window.gates,f=>{gatesReady=f;loading()})
 Promise.all([gates,corridor().then(()=>{corridorReady=true;loading()})])""")
change(p,"  if($('loader').hidden)return\n  const skip=", "  if($('loader').hidden||$('loader').dataset.leaving)return\n  const skip=")
change(p,"  if(!warmed)skip.textContent='Buka daftar ruang'", "  skip.textContent=warmed?'Masuk tanpa menunggu':'Buka daftar ruang'")
change(p,"  warmed=true;loading()", """  renderer.render(scene,cam)
  requestAnimationFrame(()=>{warmed=true;loading()})""")
change(p,"try{setup();if(renderer){display();boot()}}\ncatch(err){console.warn(err);directoryOnly()}\nshade(false)", """shade(false)
// Present the entrance before the first WebGL context is created.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
 try{setup();if(renderer){display();boot()}}
 catch(err){console.warn(err);directoryOnly()}
}))""")
p=w/'portal.js'
change(p,'async function load(list){','async function load(list,progress){')
change(p,'  const queue=Object.entries(list)','  const queue=Object.entries(list),count=queue.length')
change(p,'    gates[code]=rig(await loadModel(loader,source))','    gates[code]=rig(await loadModel(loader,source))\n    progress(Object.keys(gates).length/count)')
p=w/'build.py'
change(p,'str((root/\'galeri/web\'))','str(root/\'galeri/web\')')
change(p,"window.warmStage=true; fire('stage:ready');", "window.warmStage=true; window.portalHold=!reduce; fire('stage:ready');")
change(p,'eth=eth.replace("fire(\'stage:ready\');"',"""eth=eth.replace('room.add(g.scene);\x5cn      const n = k =>', 'parent.portalProgress?.(window,.62); room.add(g.scene);\x5cn      const n = k =>')
eth=eth.replace('const warm = () => {','const warm = () => { parent.portalProgress?.(window,.85);')
eth=eth.replace("fire('stage:ready');" """.rstrip())
p=w/'hall.js'
change(p,' if(window.models?.HW)loadModel(', ' const surfaces=window.models?.HW&&loadModel(')
change(p,'return {terminals,targets,floor,animate,glow,shadow,mirror,form}', 'return {terminals,targets,floor,animate,glow,shadow,mirror,form,surfaces}')
p=w/'atrium.js'
change(p,'const order=[0,1,7,2,6,3,5,4,8],parsed=await Promise.all(order.map(i=>{','const order=[0,1,7,2,6,3,5,4,8]\n let decoded=0\n const parsed=await Promise.all(order.map(async i=>{')
change(p,'  return model\n','  const result=await model\n  parent.portalProgress?.(window,.12+.5*++decoded/order.length)\n  return result\n')
change(p,'parent.portalProgress?.(window,objects.filter(Boolean).length/9)','parent.portalProgress?.(window,.62+.26*(j+1)/order.length)')
change(p,' await room.ready',' await Promise.all([room.ready,room.surfaces])')
change(p,"  if(fx&&!reduce){draw();parent.portalShot(window,world)}","  if(!reduce){draw();parent.portalShot(window,world)}\n  await new Promise(resolve=>requestAnimationFrame(resolve))")
p=P('world/atrium.js')
change(p,"import {warpField}", "import {progress,depart} from '../galeri/web/entryway.js'\nimport {warpField}")
change(p,"const order=[0,1,7,2,6,3,5,4,8],parsed=await Promise.all(order.map(i=>{","const order=[0,1,7,2,6,3,5,4,8]\n let decoded=0\n const parsed=await Promise.all(order.map(async i=>{")
change(p,'  return model\n',"""  const result=await model
  progress(.08+.52*++decoded/order.length,'Memuat koleksi')
  return result
""")
change(p,"  if(k===i)showPart()\n  await new Promise", "  if(k===i)showPart()\n  progress(.60+.28*(j+1)/order.length,'Menyiapkan meja')\n  await new Promise")
block(p,' draw()\n requestAnimationFrame(loop)\n await Promise.all([loadModels(),room.ready])','function textMode(){',""" progress(.08,'Menyiapkan Atrium SMKI')
 await Promise.all([loadModels(),room.ready,room.surfaces])
 if(!room)return
 progress(.93,'Menyiapkan animasi')
 warmAll();tickLod();draw()
 progress(1,'Atrium siap')
 depart(reduce,()=>{
  if(!room)return
  if(!reduce&&page==='free'&&!pad.open){
   fly={intro:true,t:0,sec:5}
   $('#skipIntro').onclick=finishIntro
   $('#skipIntro').hidden=false;body.classList.add('assembling')
   setIntro(0)
  }
  prev=performance.now();requestAnimationFrame(loop)
 })
}
""")
change(p,'init().catch(err=>{console.warn(err);textMode()})','requestAnimationFrame(()=>requestAnimationFrame(()=>init().catch(err=>{console.warn(err);textMode()})))')
