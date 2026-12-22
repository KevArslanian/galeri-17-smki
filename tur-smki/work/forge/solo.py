from pathlib import Path
import os
w=Path(os.environ['W'])/'forge'
f=Path('world/atrium.js')
s=(w/f).read_text().replace("from './hall.js'", "from '../galeri/web/hall.js'\nimport {atriumView} from '../galeri/web/assembly.js'")
s=s.replace(" if(!room||pad.open||ev.ctrlKey||ev.metaKey||ev.altKey)return\n  const c=ev.code",""" if(!room||pad.open||ev.ctrlKey||ev.metaKey||ev.altKey)return
  if(fly?.intro&&ev.code!=='Tab'){finishIntro();ev.preventDefault();return}
  const c=ev.code""")
s=s.replace('let errors=0',"""function finishIntro(){
 if(!fly?.intro)return
 setIntro(1)
 fly=null;syncLook();body.classList.remove('assembling')
 $('#skipIntro').hidden=true;world.focus()
}
function setIntro(t){
 const v=atriumView(t)
 cam.position.copy(v.pos);cam.lookAt(v.look);cam.fov=v.fov;cam.updateProjectionMatrix()
 room.animate(clock,trained(),false);room.form(t);tickLod();draw()
}
let errors=0""")
s=s.replace(' if(!pad.open&&!reduce)clock+=dt',""" if(!pad.open&&!reduce)clock+=dt
 if(fly?.intro){
  fly.t+=dt/fly.sec
  if(fly.t>=1||reduce)finishIntro()
  else setIntro(fly.t)
  return
 }""")
s=s.replace(' if(!reduce){cam.position.z=11.04;cam.position.y=2.19;cam.lookAt(0,2.92,0)}\n','')
s=s.replace(' await loadModels()',' await Promise.all([loadModels(),room.ready])')
s=s.replace(" if(!reduce)moveTo(origin,false,2.35)",""" if(!reduce&&page==='free'&&!pad.open){
  fly={intro:true,t:0,sec:5}
  $('#skipIntro').onclick=finishIntro
  $('#skipIntro').hidden=false;body.classList.add('assembling')
  setIntro(0);prev=performance.now()
 }""")
s=s.replace(" body.className='text-only'"," body.className='text-only';$('#skipIntro').hidden=true")
f.write_text(s)
f=Path('world/frame.htm')
s=(w/f).read_text().replace('<div id="loading">','<button id="skipIntro" hidden>Lewati animasi</button>\n<div id="loading">')
f.write_text(s)
f=Path('world/style.css')
s=(w/f).read_text()
s+="""\n.assembling :is(#veil,#hud,#nav,#pins,#path,#aim,#stick,#compass){visibility:hidden}
.assembling #world{pointer-events:none}
#skipIntro{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));min-height:44px;border:1px solid #fff8;background:#0b1115da;padding:10px 16px;z-index:5}
"""
f.write_text(s)
