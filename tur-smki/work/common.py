from pathlib import Path
for prefix,rel in [('galeri/web','../../'),('world','../')]:
 g=prefix!='world'
 folder=Path(prefix)
 f=folder/'build.py'
 s=f.read_text().replace("style=P('"+prefix+"/style.css').read_text()","style=P('"+prefix+"/style.css').read_text()+P('css/atrium.css').read_text()")
 if not g:s=s.replace("P.home()/'Documents/Codex/deepfake-self-diagnose/node_modules/esbuild/bin/esbuild'","P(os.environ.get('ESBUILD','no-bin'))")
 f.write_text(s)
 f=folder/'hall.js'
 s="import {modelBytes} from '"+rel+"js/model-bytes.js'\n"+f.read_text().replace("Uint8Array.from(atob(window.models.HW),c=>c.charCodeAt(0)).buffer","modelBytes(window.models.HW)")
 assert s.count('modelBytes')==2
 f.write_text(s)
 f=folder/'atrium.js'
 s="import {modelBytes} from '"+rel+"js/model-bytes.js'\n"+f.read_text()
 def sub(a,b):
  global s
  assert a in s,a
  s=s.replace(a,b)
 sub("Uint8Array.from(atob(window.models[key]),x=>x.charCodeAt(0)).buffer","modelBytes(window.models[key])")
 sub("const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp", """const motion=matchMedia('(prefers-reduced-motion: reduce)')
let reduce=motion.matches
motion.onchange=()=>{reduce=motion.matches;if(reduce&&fly)fly.t=1}
const clamp""")
 sub("function save(s){state=s;P.save(store,state);stats()}","""let unsaved=false
function save(s){
 state=s
 if(!P.save(store,state)&&!unsaved){unsaved=true;say('Progres hanya tersimpan selama halaman ini terbuka.')}
 stats()
}""")
 sub("const L=lessons[i]\n return", """const L=lessons[i]
 const action=room?'<button class="go" data-unread>Lihat peragaan 3D</button>':i>0&&i<8?'<button class="go" data-lab>Latihan bab</button>':'<button class="go" data-journal>Jurnal</button>'
 return""")
 sub('<button class="x" data-unread aria-label="Tutup materi">×</button>', '''${room?'<button class="x" data-unread aria-label="Tutup materi">×</button>':'<button data-journal>Daftar bab</button>'}''')
 sub('<nav><button class="go" data-unread>Lihat peragaan 3D</button>', '<nav>${action}')
 sub("if(Number.isInteger(first)&&first!==part)", "if(room&&Number.isInteger(first)&&first!==part)")
 sub("function spy(){","function spy(){\n if(!reading)return")
 sub('if(beats[k]){', 'if(!room)return\n if(beats[k]){')
 sub("const list=[...box.querySelectorAll('section')]","const list=box.querySelectorAll('section')")
 sub("const top=box.getBoundingClientRect().top,line=box.clientHeight*.38,ps=[...box.querySelectorAll('p[data-b]')]\n  let cur=ps[0];for(const x of ps)if(x.getBoundingClientRect().top-top<=line)cur=x", """const ps=box.querySelectorAll('p[data-b]')
  let cur=ps[0];for(const x of ps){if(x.offsetTop>mid)break;cur=x}""")
 sub("if(!room){openLab(i);return}","""if(!room){
  if(pad.open)pad.close()
  k=i;part=0;page='inspect';stats();openReader(i,true);return
 }""")
 sub("if(k>=0&&k!==i)animate(k)", """if(k>=0&&k!==i)animate(k)
 shot.w=0;foc.a=foc.x=foc.y=foc.z=0
 delete shot.__damp;delete foc.__damp;delete orbit.__damp""")
 sub("if('quiz'in d){closeReader(true);quiz(k)}","if('quiz'in d){if(room)closeReader(true);quiz(k)}")
 sub("if(d.grafis){try", "if(d.grafis&&room&&d.grafis!==grafisMode){try")
 sub("if(d.jump){$('#reader').querySelectorAll('section')[+d.jump]?.scrollIntoView({behavior:reduce?'auto':'smooth'});return}","""if(d.jump){
  const box=$('#reader'),section=box.querySelectorAll('section')[+d.jump]
  b.closest('details').open=false
  box.focus({preventScroll:true})
  box.scrollTo({top:section.offsetTop-box.querySelector('header').offsetHeight-14,behavior:reduce?'instant':'smooth'})
  return
 }""")
 sub("if('read'in d)openReader(k,true)", "if('read'in d){if(reading)$('#reader').focus({preventScroll:true});else openReader(k,true)}")
 sub("if(pad.open||ev.ctrlKey", "if(!room||pad.open||ev.ctrlKey")
 sub("if(reading&&ev.target.closest?.('#reader')&&c!=='Escape'&&c!=='KeyR')return","if(reading&&ev.target.closest?.('#reader')&&!['Escape','KeyR','KeyM','KeyJ'].includes(c))return")
 sub("if(c==='Space'&&ev.target.closest('button'))return","if(c==='Space'&&ev.target.closest?.('button,summary'))return")
 sub("world.onpointerdown=ev=>{cancelFly()", "world.onpointerdown=ev=>{if(!ev.isPrimary)return;cancelFly()")
 sub("if(!drag||page==='map'", "if(!ev.isPrimary||!drag||page==='map'")
 sub("world.onpointerup=ev=>{\n", "world.onpointerup=ev=>{\n  if(!ev.isPrimary)return\n")
 sub("world.onpointercancel=()=>drag=null","world.onpointercancel=ev=>{if(ev.isPrimary)drag=null}")
 sub("  ev.preventDefault()\n  if(page==='inspect')zoom=clamp(zoom-ev.deltaY*.001", """  if(ev.ctrlKey)return
  ev.preventDefault()
  const delta=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?innerHeight:1)
  if(page==='inspect')zoom=clamp(zoom-delta*.001""")
 sub("clamp(-ev.deltaY*.009","clamp(-delta*.009")
 sub("if(page==='inspect')readout()", "if(room&&page==='inspect')readout()")
 sub("if(!room)return journal()", "if(!room)return journal()")
 sub("if(!pad.open&&!reduce)clock+=dt","if(!pad.open&&!reduce)clock+=dt")
 sub("function loop(t){\n requestAnimationFrame(loop)", "function loop(t){\n if(!room)return\n requestAnimationFrame(loop)")
 sub("function resize(){\n cam.aspect=innerWidth/innerHeight;", """function resize(){
 if(!room||!innerHeight||!innerWidth)return
 const budget=grafisMode==='lancar'?2.1e6:3.6e6
 const density=Math.min(devicePixelRatio,grafisMode==='lancar'?1:1.75,Math.sqrt(budget/(innerWidth*innerHeight)))
 if(renderer.getPixelRatio()!==density)renderer.setPixelRatio(density)
 cam.aspect=innerWidth/innerHeight;""")
 sub(" renderer.setPixelRatio(Math.min(devicePixelRatio,m==='lancar'?1:clamp(Math.sqrt(3.6e6/(innerWidth*innerHeight)),1,1.75)))\n", "")
 sub("cam.fov=desired().fov;cam.updateProjectionMatrix()", """const dest=desired()
 if(fly){
  fly.next=dest.fov
  if(page==='inspect'&&!fly.restore){
   fly.end.copy(dest.pos)
   fly.goal.setFromRotationMatrix(new T.Matrix4().lookAt(dest.pos,dest.look,cam.up))
   fly.r2=Math.hypot(dest.pos.x,dest.pos.z)
  }
 }else cam.fov=dest.fov
 cam.updateProjectionMatrix()
 if(reading)spy()""")
 sub("if(e.key===GRAFIS)applyMode(chosenMode())", "if(room&&e.key===GRAFIS&&grafisMode!==chosenMode())applyMode(chosenMode())")
 sub("const W=innerWidth,H=innerHeight,wide=W>820", "const W=innerWidth,H=innerHeight,wide=W>820||W>H&&H<=510")
 sub("const top=wide?92:100,bottom=wide?(r.height?Math.min(H,r.top-8):H):H*.44","const top=H<=510?58:96,bottom=wide?(r.height&&H>510?Math.min(H,r.top-8):H):H*.44")
 sub("if(page!=='inspect')return\n let info", "if(!room||page!=='inspect')return\n let info")
 sub("const first=shot.w<.02", "const first=shot.w<.02||!shot.ready")
 sub("if(!s)return\n const L=V(),P=V()", "if(!s){if(shot.w===0)shot.ready=false;return}\n const L=V(),P=V()")
 sub("k6.forEach((key,n)=>first?shot[key]=v[n]:ease(shot,key,v[n],.24))", "k6.forEach((key,n)=>first?shot[key]=v[n]:ease(shot,key,v[n],.24));shot.ready=true")
 sub("shot.w=0;foc.a=foc.x=foc.y=foc.z=0\n delete", "shot.w=0;shot.ready=false;foc.a=foc.x=foc.y=foc.z=0\n delete")
 sub("if(!pad.open)pad.showModal()", "if(!pad.open)pad.showModal()")
 sub("world.addEventListener('wheel',ev=>{","world.addEventListener('wheel',ev=>{")
 sub("if(!fx||document.hidden||dt>=.09)return","if(!fx||document.hidden||!dt)return")
 sub("if(!reduce)","if(!reduce)") if False else None
 sub("if(page==='free'&&visible){","if(page==='free'&&visible){")
 sub("el.style.left=x+'px';el.style.top=y+'px';occupied.push([x,y])","el.style.translate=x+'px '+y+'px';occupied.push([x,y])") if False else None
 if g:
  sub("room.form(gateDesk?.44+.56*p:p)","room.form(gateDesk?.67+.33*p:.27+.73*p)")
  sub("if(fromMap){last=null;shot.w=0;foc.a=foc.x=foc.y=foc.z=0}", "if(fromMap)last=null")
  sub("if(page==='map'){if(fly?.air)fly.next=desired().fov;else guideLight(1,k)}", "if(page==='map'&&!fly)guideLight(1,k)")
  sub("document.documentElement.classList.remove(\"forming\")\n guideLight","document.documentElement.classList.remove(\"forming\")\n readShift.x=readShift.y=0;readShift.s=1;delete readShift.__damp\n guideLight")
  sub("window.portalHold=false;prev=document.timeline.currentTime", "window.portalHold=false;prev=performance.now()")
  sub("if(gateDesk)focus(gateDesk)", "if(gateDesk)focus(gateDesk);else world.focus()")
  sub("if(document.hidden||window.portalHold)return", "if(document.hidden||window.portalHold){prev=t;return}")
  sub("if(!formed&&t>0)", "if(!formed&&t>0)")
  sub("if(parent.portalLoaded)warmAll()", "if(!room)return\n if(parent.portalLoaded)warmAll()")
  sub(" if(!reduce){cam.position.z=11.04;", " if(!reduce&&!parent.portalLoaded){cam.position.z=11.04;")
  sub("const order=[...new Set([parent.chapter||0,0,1,7,2,6,3,5,4,8])]", "const order=[0,1,7,2,6,3,5,4,8]")
 else:
  sub("if(document.hidden)return","if(document.hidden){prev=t;return}")
  sub("if(page==='map')moveTo(desired(),false,.2)","")
  sub("if(page==='map'&&last){let x=last;last=null;world.focus();if(x.k>=0){focus(x.k);part=x.part}else{mode('free');k=-1;moveTo(x,false)}return}", """if(page==='map'&&last){
  const x=last;last=null;world.focus();k=x.k;part=x.part;autoRead=false
  mode(k>=0?'inspect':'free');moveTo(x.pending?desired():x,false)
  if(x.reading)fly.restore=x
  return
 }""")
  sub("if(fly&&page==='free'){cam.position.copy(fly.end);cam.quaternion.copy(fly.goal);cam.fov=fly.next;fly=null}\n last={k,part,pos:","last={k,part,reading:reading||!!fly?.restore,scroll:$('#reader').scrollTop,pending:!!fly,pos:")
  sub("if(t>.8&&!f.shown){f.shown=true;if(page==='inspect'){showPart();if(autoRead){autoRead=false;openReader(k)}}}", """if(t>.8&&!f.shown){f.shown=true;if(page==='inspect'){showPart();if(f.restore){
    reading=true;body.classList.add('reading');const box=$('#reader')
    box.inert=false;box.setAttribute('aria-hidden','false');box.scrollTop=f.restore.scroll;spy()
   }else if(autoRead){autoRead=false;openReader(k)}}}""")
  sub("if(!room){\n  if(pad.open)", "if(page==='map')last=null\n if(!room){\n  if(pad.open)")
  sub("u=swoop(t)", "u=t*t*(3-2*t)")
  sub("cam.quaternion.slerpQuaternions(f.rot,f.goal,u);cam.fov=lerp(f.fov,f.next,u);cam.updateProjectionMatrix()", """cam.quaternion.slerpQuaternions(f.rot,f.goal,u)
  const rise=reduce?0:Math.sin(u*PI)**2
  if(f.arc)cam.rotateZ(-Math.sign(f.d)*.031*rise)
  if(f.end.y>10||f.start.y>10){cam.position.y+=.82*rise;cam.rotateX(-.13*rise)}
  cam.fov=lerp(f.fov,f.next,u)+rise*(f.arc?4.2:1.3);cam.updateProjectionMatrix()""")
  sub("await loadModels()\n warmAll()", "await loadModels()\n if(!room)return\n warmAll()")
 sub("const gl=await parsed[j]", "const gl=await parsed[j]\n  if(!room)return")
 sub("dt=Math.min(.095,(t-prev)*.001)", "dt=clamp((t-prev)*.001,0,.095)")
 if 'swoop(' not in s:s='\n'.join(x for x in s.split('\n') if not x.startswith('const swoop='))
 s=s[:s.index('init().catch(err=>')]+"""function textMode(){
 if(body.classList.contains('text-only'))return
 room=null;fly=null;clean=false
 document.documentElement.classList.remove('forming')
 body.className='text-only'
 $('#loading').hidden=true
 $('#hud').style.opacity=$('#path').style.opacity=''
 const scroll=reading?$('#reader').scrollTop:0
 focus(k<0?0:k)
 $('#reader').scrollTop=scroll
"""+(""" window.portalGo=focus;window.portalSeek=window.portalEnter=window.portalCapture=null
 parent.portalLoaded?.(window)
""" if g else "")+"""}
world.addEventListener('webglcontextlost',textMode)
init().catch(err=>{console.warn(err);textMode()})
"""
 s=s.replace('if(!room)return\n if(parent.portalLoaded)warmAll()', 'if(!room)return\n if(parent.portalLoaded)warmAll()')
 s=s.replace("if(reading)spy()\n \n","if(reading)spy()\n")
 f.write_text(s)
