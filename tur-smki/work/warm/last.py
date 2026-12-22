from pathlib import Path as P
w=P('galeri/web')
p=w/'arcade.js'
s=p.read_text().replace("window.portalLoaded=win=>{const w=owner(win);if(!w)return;w.ready=true;w.progress=1;if(w.want)arm(w,w.want);else if(w.s>0&&!reduce&&renderer)win.portalRedraw?.();loading()}","""window.portalLoaded=win=>{
 const w=owner(win)
 if(!w)return
 w.ready=true;w.progress=1
 if(w.want)arm(w,w.want)
 else if(w.s>0&&!reduce&&renderer)win.portalRedraw?.()
 loading()
}""").replace(" w.el.contentWindow.portalGo?.(Number(door.slice(1)))"," if(w.s>0)w.el.contentWindow.portalHold=false\n w.el.contentWindow.portalGo?.(Number(door.slice(1)))")
s=s.replace("depart(reduce,()=>{if(renderer&&!frame)canvas.focus()})","depart(reduce,()=>{hud.inert=false;if(renderer&&!frame)canvas.focus()})")
s=s.replace('function boot(){\n prepareAudio()', 'function boot(){\n hud.inert=true\n prepareAudio()')
s=s.replace("for(const kind of ['pointerdown','keydown'])addEventListener(kind,()=>{unlocked=true", "for(const kind of ['pointerdown','pointerup','keydown'])addEventListener(kind,()=>{unlocked=true")
s=s.replace("function directoryOnly(){\n renderer=null","function directoryOnly(){\n hud.inert=false;renderer=null")
p.write_text(s)
p=w/'build.py'
s=p.read_text().replace('window.portalHold=!reduce;','window.portalHold=true;')
s=s.replace('eth=eth.replace("const hashKey = location.hash.slice(1);"',"""eth=eth.replace("if (A) ac = new A();","if (A) ac = parent.galeriAudio?.() || new A();")
eth=eth.replace("const hashKey = location.hash.slice(1);" """.rstrip())
p.write_text(s)
p=P('world/atrium.js')
s=p.read_text().replace("  if(!room||pad.open||ev.ctrlKey", "  if(!room||!$('#loading').hidden||pad.open||ev.ctrlKey")
p.write_text(s)
