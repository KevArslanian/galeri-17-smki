from pathlib import Path
f=Path('galeri/web/arcade.js')
s=f.read_text()
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
sub("import {entrance}", "import {modelBytes} from '../../js/model-bytes.js'\nimport {entrance}")
sub("Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer","modelBytes(b64)")
sub("renderer.setPixelRatio(Math.min(devicePixelRatio,m==='lancar'?1:innerWidth<780?1.5:1.6))","")
sub("renderer.setSize(innerWidth,innerHeight,false)","const budget=grafis==='lancar'?2.1e6:3.6e6\n renderer.setDrawingBufferSize(innerWidth,innerHeight,Math.min(devicePixelRatio,grafis==='lancar'?1:1.6,Math.sqrt(budget/(innerWidth*innerHeight))))")
sub("if(salon.visible){","if(salon.visible&&salon.name!==key){\n  salon.name=key")
sub("if(front)lobby(false)\n iris=0;baseLens()", "if(front&&renderer)lobby(false)\n iris=0;baseLens()")
sub("if(flight||tour||frame)return\n if(hud.hidden","if(flight||tour||frame||!renderer)return\n if(hud.hidden")
sub("if(phone)for(const k in worlds)if(worlds[k]!==frame){worlds[k].el.remove();delete worlds[k]}","if(phone)for(const k in worlds)if(worlds[k]!==frame){worlds[k].still?.dispose();worlds[k].el.remove();delete worlds[k]}")
sub("const W=Math.min(1600,source.width),H=Math.round(source.height*W/source.width)","const W=Math.min(1600,source.width),H=Math.max(1,Math.round(source.height*W/source.width))")
sub("w.el.className='parked';w.el.inert=true;w.el.setAttribute('aria-hidden','true');w.armed=null","w.el.className='parked';w.el.inert=true;w.el.setAttribute('aria-hidden','true');w.armed=w.want=null")
sub("transfer=null;opening=false;tip.hidden=true\n}", "transfer=null;opening=false;tip.hidden=true;$('cancel').hidden=true\n}")
sub("if(warmed&&list.every(w=>w.ready))enter()", "if(warmed&&list.every(w=>w.ready))enter()")
sub("if(!reduce){\n  iris=1", "if(!reduce&&renderer){\n  iris=1")
sub("  el.animate([{clipPath:'inset(0 0 0 0)',opacity:1},{clipPath:'inset(0 49.98% 0 49.98%)',opacity:0}],{duration:820,easing:'cubic-bezier(.72,0,.24,1)',fill:'forwards'})","  el.style.opacity='0'")
sub("setTimeout(()=>el.hidden=true,reduce?0:825);canvas.focus()", "setTimeout(()=>{el.hidden=true;if(renderer&&!frame)canvas.focus()},reduce?0:600)")
sub("function boot(){", """function directoryOnly(){
 renderer=null;flight=null;selected=null;tour=false;stopAt=0
 $('loader').hidden=canvas.hidden=hud.hidden=$('end').hidden=$('close').hidden=true
 $('extra').textContent='Baca materi kartu P–17'
 index.querySelector('p').textContent='Tampilan 3D tidak tersedia. Pilih bab untuk membaca materi dan mengerjakan latihan.'
 index.oncancel=e=>e.preventDefault()
 if(transfer&&!transfer.reverse)return
 discard()
 if(!frame&&!index.open)index.showModal()
}
canvas.addEventListener('webglcontextlost',directoryOnly)
function boot(){""")
sub("if(!phone){world(-1);world(1)}","if(!phone)world(-1)")
sub("placeGates(gates);windowFX.warm(scene,cam);warmed=true;loading()})", """if(!renderer)return
  placeGates(gates);windowFX.warm(scene,cam);warmed=true;loading()
 }).catch(err=>{console.error(err);directoryOnly()})""")
sub("setTimeout(()=>$('skip').hidden=false,20000)","setTimeout(()=>{if(warmed)$('skip').hidden=false},12000)")
sub("if(frame||opening)return\n const w=prepare", "if(frame||opening)return\n const w=prepare")
sub("opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true", "opening=true;hud.hidden=true;keys={};drag=null;scroll=0;tip.hidden=true\n $('cancel').hidden=false")
sub("w.el.contentWindow.document.querySelector('.pager')", "$('cancel').hidden=true\n w.el.contentWindow.document.querySelector('.pager')")
sub("const p=transfer,w=worlds[p.s]\n if(p.grow", """const p=transfer,w=worlds[p.s]
 if(w.ready&&(!renderer||!w.el.contentWindow.portalSeek||reduce)){
  if(p.reverse)return home(p,w)
  return reveal()
 }
 if(p.grow""")
sub(" if(w.ready&&(!renderer||reduce||!w.el.contentWindow.portalSeek))return reveal()\n","")
sub("if(!w.ready||w.armed!==p.door||!w.shot){\n  if(renderer)renderer.render(scene,cam)\n  tip.hidden=true", """if(!w.ready||w.armed!==p.door||!w.shot){
  if(!p.waiting){p.waiting=performance.now();if(renderer)renderer.render(scene,cam)}
  $('cancel').textContent='Membuka '+code(p.s,p.i)+' · Batalkan'
  if(w.ready&&performance.now()-p.waiting>4000)return reveal()""")
sub(" tip.hidden=true\n const t=p.t+dt"," $('cancel').textContent='Batalkan'\n tip.hidden=true\n const t=p.t+dt")
sub("if(!renderer||reduce){w.el.contentWindow.portalHold=true;park(w);canvas.focus();display();if(!renderer)index.showModal();return}","if(!renderer||reduce||!w.el.contentWindow.portalSeek){canvas.focus();park(w);display();if(!renderer)index.showModal();return}")
sub("function cancelTour(){", """function cancelEntry(){
 if(!renderer){discard();index.showModal();return}
 if(front){flight=null;discard();lobby(true);pose(start);baseLens();display()}
 else cancelTour()
}
$('cancel').onclick=cancelEntry
function cancelTour(){""")
sub("const i=selected?.i??0;selected=null;showRoom('',0);pose(view(0,1.66,-i*5.6+2.1));display()", """const i=selected?.i??0;selected=null;showRoom('',0)
 if(i<0){lobby(true);pose(start)}else pose(view(0,1.66,-i*5.6+2.1))
 display()""")
sub("if(opening&&e.code==='Escape'){if(front){discard();lobby(true);pose(start);baseLens();display()}else cancelTour();return}", "if(opening&&e.code==='Escape'&&!transfer?.reverse)return cancelEntry()")
sub("if(frame||opening||index.open||e.ctrlKey", "if(!renderer||!$('loader').hidden||frame||opening||index.open||e.ctrlKey")
sub("if(flight||tour||opening)return;canvas.focus()", "if(!e.isPrimary||flight||tour||opening)return;canvas.focus()")
sub("if(flight||tour||opening)return\n\n if(drag)", "if(!e.isPrimary||flight||tour||opening)return\n if(drag)")
sub("canvas.onpointerup=e=>{\n", "canvas.onpointerup=e=>{\n if(!e.isPrimary)return\n")
sub("canvas.onpointercancel=()=>drag=null","canvas.onpointercancel=e=>{if(e.isPrimary)drag=null}")
sub("if(!selected&&!flight&&!tour)scroll=clamp(scroll+e.deltaY*.066", "if(!selected&&!flight&&!tour&&!opening&&!e.ctrlKey)scroll=clamp(scroll+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)*.066")
sub("if(document.hidden||frame||index.open)return", "if(document.hidden||frame||index.open||!$('loader').hidden&&!$('loader').dataset.leaving)return")
sub("if(flight)tickFlight(dt);else if(!tour)walk(dt)", "if(flight)tickFlight(dt);else if(!tour)walk(dt)\n $('cancel').hidden=tour||(!flight&&!opening)")
sub("if(!w.ready)return\n w.shot", "if(!w.ready)return\n w.shot")
sub("audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state!=='running')audio.resume()", "const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio??=new Audio();if(audio.state!=='running')audio.resume().catch(()=>{})")
sub("try{setup();display();requestAnimationFrame(loop);boot()}\ncatch(err){console.error(err);renderer=null;put('hint','Perangkat ini tidak dapat menampilkan ruang 3D, jadi materi dibuka melalui daftar ruang.');$('loader').hidden=true;index.showModal()}", """requestAnimationFrame(loop)
try{setup();display();boot()}
catch(err){console.warn(err);directoryOnly()}""")
sub("if(!frame||opening)return\n const w=frame;frame=null", "if(!frame||opening)return\n const w=frame;frame=null;canvas.focus()")
sub("if(!reduce){", "if(!reduce){") if False else None
s=s.replace(' grafis=m\n \n',' grafis=m\n')
f.write_text(s)
f=Path('galeri/web/arcade.htm')
s=f.read_text()
sub('<button id="end"', '<button id="cancel" hidden>Batalkan</button>\n<button id="end"')
sub('</style></head>', '''#cancel,#end{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:5;background:#181813ed;color:#fff1d3;border:1px solid #bba57e;min-height:44px;padding:10px 16px}
#loader{touch-action:none}
#grid button{overflow-wrap:anywhere}
@media(max-width:760px){
 #hud header,#hud footer{background:#12110dec;left:0;right:0;padding-inline:12px}
 #hud header{top:0;padding-top:max(6px,env(safe-area-inset-top));padding-bottom:6px}
 #hud footer{bottom:0;padding-top:10px;padding-bottom:max(12px,env(safe-area-inset-bottom))}
 #hud header nav{gap:0 4px;margin-left:auto}
 .grafis{margin:0}header button,.grafis button{min-height:36px}
 #hud header strong{font-size:18px}#hud header nav button{font-size:12px;padding:6px}
 #pair button{padding:8px 5px}#pair{margin-top:6px}
 #grid button{min-height:48px}
}
@media(max-height:480px){#hud footer{display:flex;flex-wrap:nowrap}#hud footer small,#hint{display:none}#name{font-size:18px}#pair{display:flex;flex-wrap:nowrap;margin:0;gap:5px}#pair button{padding:6px}}
</style></head>''')
f.write_text(s)
