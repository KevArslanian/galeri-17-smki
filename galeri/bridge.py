from pathlib import Path
base=Path(__file__).parent/'web'
def read(n):return (base.parent/'versi_sebelum_portal'/n).read_text()
def put(n,s):(base/n).write_text(s)
s=read("arcade.js")
s="import {portalFX} from './portal.js'\n"+s
s=s.replace('let renderer,flight','let windowFX,transfer,preparing,renderer,flight')
s=s.replace(' resize()\n}', ' windowFX=portalFX(renderer)\n resize()\n}',1)
s=s.replace(' selected={s,i};',' if(auto&&!tour)preload(s,i)\n selected={s,i};')
s=s.replace('ang,.10),1.29','ang,.10),.86').replace('ang,.045),1.25','ang,.045),.91').replace('ang,.091),1.77','ang,.091),1.14').replace('ang-s*.108,.027),1.02','ang-s*.108,.027),.61').replace('dist*.099,1.16,3.8','dist*.067,.83,2.5')
a=s.index('function read(s,i)')
b=s.index('function shade(on)')
s=s[:a]+"""function discard(){
 if(preparing){clearTimeout(preparing.fallback);preparing.el.remove();preparing=null}
 transfer=null;opening=false
}
function preload(s,i){
 if(preparing&&preparing.s===s&&preparing.i===i)return
 discard()
 const el=document.createElement('iframe')
 el.title=course(s)+' · '+(i<0?'Atrium':label(s,i))
 el.className='preparing';el.inert=true;el.setAttribute('aria-hidden','true')
 window.chapter=i+1
 const req=preparing={s,i,el,ready:false,hasImage:false}
 req.fallback=setTimeout(()=>{if(preparing===req){
   el.contentDocument?.body?.classList.add('ready')
   req.ready=true
 }},15000)
 el.srcdoc=s===1?window.ethics:window.smki
 document.body.appendChild(el)
}
window.portalReady=(w,source)=>{
 const req=preparing
 if(!req||req.el.contentWindow!==w)return
 if(source&&windowFX){
  try{if(!req.hasImage||transfer)windowFX.paint(source,!req.hasImage);req.hasImage=true}
  catch(err){req.hasImage=false}
 }
 clearTimeout(req.fallback);req.ready=true
}
function read(s,i){
 if(frame||opening)return
 preload(s,i)
 opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true
 const begin=()=>{
  if(!preparing)return
  transfer={age:0,s,i,origin:cam.position.clone(),fov:cam.fov,yaw,pitch}
 }
 if(selected&&!reduce&&renderer){
  const y=-i*5.6
  cue(view(s*4.75,1.97,y,-s*pi/2,.004),Math.abs(Math.sin(yaw+s*pi/2))>.1?.44:.18,2,begin)
 }else begin()
}
function reveal(){
 if(!preparing)return
 const {s,i,el,fallback}=preparing
 clearTimeout(fallback);frame=el;preparing=null;opening=false
 if(transfer){cam.fov=transfer.fov;cam.position.copy(transfer.origin);cam.updateProjectionMatrix();transfer=null}
 $('back').querySelector('span').textContent=i<0?'SMKI':code(s,i)+' · '+course(s)
 $('back').hidden=false
 el.className='arrived';el.inert=false;el.removeAttribute('aria-hidden')
 el.focus();el.contentWindow.portalEnter?.()
 if(!reduce)el.animate([{opacity:0},{opacity:1}],{duration:235,easing:'ease-out'})
}
function crossing(dt){
 const p=transfer
 if(!preparing.ready){
   if(renderer)renderer.render(scene,cam)
   return
 }
 if(!renderer||reduce||!preparing.hasImage){reveal();return}
 const t=p.age=Math.min(1,p.age+Math.min(.072,dt)/1.37)
 const speed=Math.pow(Math.sin(pi*t),1.6)
 const jump=T.MathUtils.smoothstep(t,.38,1)
 cam.fov=p.fov+speed*18
 cam.position.x=p.origin.x+p.s*1.69*jump
 cam.updateProjectionMatrix()
 renderer.render(scene,cam)
 windowFX.draw(.5,.5,t,speed,now,p.s)
 if(t>=1)reveal()
}
"""+s[b:]
s=s.replace("frame.remove();frame=null;", "frame.remove();frame=null;")
s=s.replace("tour=false;$('end').hidden=true;", "if(transfer){cam.fov=transfer.fov;cam.updateProjectionMatrix()}discard();tour=false;$('end').hidden=true;")
s=s.replace('if(flight||tour)return;canvas.focus()','if(flight||tour||opening)return;canvas.focus()').replace('if(flight||tour)return\\n','if(flight||tour||opening)return\\n')
s=s.replace("if(frame||opening||index.open||e.ctrlKey", "if(opening&&e.code==='Escape'){cancelTour();return}\n if(frame||opening||index.open||e.ctrlKey")
s=s.replace("if(document.hidden||frame||index.open||!renderer)return", "if(document.hidden||frame||index.open)return\n if(transfer){now+=dt;crossing(dt);return}\n if(!renderer)return")
s=s.replace(" renderer.render(scene,cam)\n}\n$('full')", """ renderer.render(scene,cam)
 if(flight&&!reduce&&!tour&&flight.open===2){
  const v=Math.pow(Math.sin(flight.t*pi),2)
  if(v>.04)windowFX.draw(.5,.5,0,.43*v,now,selected?.s||1)
 }
}
$('full')""")
s=s.replace("if(!renderer){read(s,i);return}", "if(!renderer){read(s,i);return}")
s=s.replace("if(!frame)return\n $('back')","if(!frame)return\n $('back')")
s=s.replace("canvas.focus();shade(false);display()","canvas.focus();shade(false);display();if(!renderer)index.showModal()")
put("arcade.js",s)
s=read('arcade.htm')
s=s.replace('</style>', '''iframe.preparing{opacity:.001;pointer-events:none;z-index:0}iframe.arrived{opacity:1;z-index:3}#shade:before{display:none}#shade{background:#13120f}
</style>''')
put('arcade.htm',s)
s=read('atrium.js').replace("if(parent.chapter>0)focus(parent.chapter)","if(parent.chapter>0)focus(parent.chapter)")
s=s.replace("draw();govern()", """draw();govern()
 if(parent.portalReady&&!fly&&objects[parent.chapter||0]&&(!parent.chapter||k===parent.chapter))parent.portalReady(window,world)""")
s=s.replace("if(!room){journal();","parent.portalReady?.(window);if(!room){journal();")
s=s.replace("for(let i of [0,1,7,2,6,3,5,4,8])", "for(let i of new Set([parent.chapter||0,0,1,7,2,6,3,5,4,8]))")
put('atrium.js',s)
s=read('build.py')
s=s.replace("def embed(v)",'''eth=eth.replace('<div id="loader">Menyiapkan meja belajar</div>', '')
eth=eth.replace("intro = { t0: performance.now() + 350, dur: 4800 };","intro = { t0: Infinity, dur: 1680 }; window.portalEnter = () => { if(intro) intro.t0=performance.now()-100; wake(2350); };")
eth=eth.replace("canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });","")
eth=eth.replace("fire('stage:ready');","window.warmStage=true; fire('stage:ready'); if(!on)parent.portalReady?.(window);")
eth=eth.replace("      R.render(scene, cam);","      R.render(scene, cam); if(window.warmStage)parent.portalReady?.(window,canvas);")
eth=eth.replace("on3d = false; btn3d.disabled","parent.portalReady?.(window); on3d = false; btn3d.disabled")
eth=eth.replace("setTimeout(() => document.body.classList.add('ready'), 6000);","")
eth=eth.replace("if (!on || !visible || document.hidden)", "if (!on || ((!visible || document.hidden) && !window.warmStage))")
eth=eth.replace("if (!on || ((!visible || document.hidden) && !window.warmStage))", "if (!on || document.hidden || (!visible && !window.warmStage))")
assert 'Menyiapkan meja belajar' not in eth and 'parent.portalReady?.(window,canvas)' in eth
def embed(v)''')
s=s.replace("P('galeri/index.html').write_text(game)","P('galeri/index.html').write_text(game)")
s=s.replace('../outputs/Galeri_17.html','../outputs/Galeri_17_Portal.html')
put('build.py',s)

