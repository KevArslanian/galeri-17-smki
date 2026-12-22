from pathlib import Path as P
w=P('galeri/web')
p=w/'entryway.htm'
s=p.read_text().replace('transform:translateZ(0)}100%{transform:translateZ(calc(var(--size)*.94))','transform:scale(1)}100%{transform:scale(12)').replace('animation:stepIn 1.1s .24s cubic-bezier(.52,0,.6,1) both','animation:stepIn 1.2s .41s cubic-bezier(.78,0,.986,.094) both')
s=s.replace('.entry-sky{background:', '.entry-sky{transform-origin:50% var(--mid);background:')
s=s.replace('animation:vanish .27s ease-in both','animation:vanish .28s .32s ease-in both').replace('swing 1.08s .16s','swing 1.08s .39s').replace('vanish .17s 1.18s','vanish .14s 1.49s')
s=s.replace('opacity:0}12%,68%', 'opacity:0}12%,68%')
s=s.replace('<button id="skip" hidden>', '<button id="retry" hidden>Coba lagi</button><button id="skip" hidden>')
s=s.replace('#skip{margin-top:12px;', '#skip,#retry{margin-top:8px;padding:6px 9px;').replace('}#skip{margin:0}', '}#skip,#retry{margin:0}')
p.write_text(s)
p=w/'entryway.js'
s=p.read_text().replace(" document.getElementById('skip').hidden=true"," for(const b of entry.querySelectorAll('button'))b.hidden=true").replace('reduce?0:1360','reduce?0:1640')
p.write_text(s)
p=w/'arcade.js'
s=p.read_text().replace('  if(want','  if(want')
s=s.replace("  put('load-text','Sebagian ruang belum termuat')\n  $('skip').hidden=false\n  $('skip').onclick=warmed?enter:directoryOnly","""  put('load-text','Sebagian ruang belum termuat')
  $('retry').hidden=false
  $('skip').hidden=!warmed
  $('skip').onclick=enter""")
s=s.replace('function enter(){',"""$('retry').onclick=()=>{
 $('retry').hidden=$('skip').hidden=true
 world(-1);world(1);loading()
}
function enter(){""")
s=s.replace('delay:1000,duration:700','delay:1380,duration:660')
s=s.replace(" if(ready){\n  progress(1,'Galeri siap')",""" if(ready){
  progress(1,'Galeri siap')""")
s=s.replace("if(w.want)arm(w,w.want);loading()", "if(w.want)arm(w,w.want);else if(w.s>0&&!reduce&&renderer)win.portalRedraw?.();loading()")
s=s.replace('  prepareAudio()\n','')
s=s.replace(' world(-1);world(1)\n loading()', ' prepareAudio()\n world(-1);world(1)\n loading()')
s=s.replace("  const skip=$('skip')\n  skip.textContent=warmed?'Masuk tanpa menunggu':'Buka daftar ruang'","  const skip=$('skip')\n  skip.textContent=warmed?'Masuk tanpa menunggu':'Buka daftar ruang'")
s=s.replace("  $('skip').hidden=!warmed\n  $('skip').onclick=enter","  if(warmed){$('skip').textContent='Tetap masuk';$('skip').hidden=false;$('skip').onclick=enter}")
p.write_text(s)
p=w/'atrium.js'
s=p.read_text().replace('if(!reduce){draw();parent.portalShot(window,world)}','if(!reduce)assemble(0,0,true)')
p.write_text(s)
p=P('world/atrium.js')
s=p.read_text().replace(" progress(.08,'Menyiapkan Atrium SMKI')",""" setTimeout(()=>{
  if($('#loading').hidden||$('#loading').dataset.leaving)return
  const skip=$('#skip')
  skip.textContent='Baca materi tanpa 3D';skip.onclick=textMode;skip.hidden=false
 },12000)
 progress(.08,'Menyiapkan Atrium SMKI')""")
p.write_text(s)
