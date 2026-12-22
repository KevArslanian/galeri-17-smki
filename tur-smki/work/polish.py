from pathlib import Path
f=Path('galeri/web/portal.js')
s=f.read_text().replace("  if(from){const k=T.MathUtils.smootherstep(t,0,g.duration*.17);pose.p.lerpVectors(from.p,pose.p,k);pose.q.slerpQuaternions(from.q,pose.q,k)}","""  // Start from the sampled rotation. slerpQuaternions would overwrite its own destination here.
  if(from&&t<g.duration*.17){
   const weight=1-T.MathUtils.smootherstep(t,0,g.duration*.17)
   pose.p.lerp(from.p,weight);pose.q.slerp(from.q,weight)
  }""")
f.write_text(s)
f=Path('galeri/web/arcade.js')
s=f.read_text().replace(",reduce=matchMedia('(prefers-reduced-motion:reduce)').matches", """,motion=matchMedia('(prefers-reduced-motion:reduce)')
let reduce=motion.matches
motion.onchange=()=>{
 reduce=motion.matches
 if(reduce){iris=0;calm();if(flight)flight.t=1}
}""")
s=s.replace("if(!renderer)return\n const budget","if(!renderer||!innerWidth||!innerHeight)return\n const budget")
s=s.replace("if(transfer?.form&&!transfer.reverse){transfer.form.k=1;return}","").replace(" if(transfer?.form&&!transfer.reverse&&e.code!=='Escape'){transfer.form.k=1;return}\n","")
s=s.replace("if(w.ready&&(!renderer||!w.el.contentWindow.portalSeek||reduce)){","if(w.ready&&(!renderer||!w.el.contentWindow.portalSeek||w.el.contentDocument.body.classList.contains('no3d')||reduce)){")
s=s.replace("if(!renderer||reduce||!w.el.contentWindow.portalSeek){canvas.focus();park(w);display();if(!renderer)index.showModal();return}", """if(!renderer||reduce||!w.el.contentWindow.portalSeek||w.el.contentDocument.body.classList.contains('no3d')){
  park(w);display();if(!renderer)index.showModal()
  return
 }""")
s=s.replace(" if(!renderer){$('loader').hidden=true;return}\n","")
s=s.replace("renderer=new T.WebGLRenderer({canvas,alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'})","""const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
 if(!context)return directoryOnly()
 renderer=new T.WebGLRenderer({canvas,context,alpha:true})""")
s=s.replace("try{setup();display();boot()}","try{setup();if(renderer){display();boot()}}")
f.write_text(s)
for g in ('world','galeri/web'):
 f=Path(g)/'atrium.js'
 s=f.read_text()
 alpha='true' if g!='world' else 'false'
 s=s.replace("renderer=new T.WebGLRenderer({canvas:world,antialias:true,powerPreference:'high-performance',alpha:"+alpha+"})","""const context=world.getContext('webgl2',{antialias:true,powerPreference:'high-performance',alpha:"""+alpha+"""})
 if(!context)return textMode()
 renderer=new T.WebGLRenderer({canvas:world,context,alpha:"""+alpha+"""})""")
 s=s.replace("if(k===2&&b.set&&'a' in b.set&&!b.set.clause)cellText(b.set.a,b.set.b)","""const section=lessons[k].bagian[j]
 if(k===2&&b.set&&'a' in b.set&&!b.set.clause){
  $('#readout small').textContent=section.h
  cellText(b.set.a,b.set.b)
 }else{
  $('#readout h2').textContent=section.h
  $('#readout p').textContent=''
  $('#readout small').textContent=topics[k]+' · '+(j+1)+' / '+lessons[k].bagian.length
 }""")
 s=s.replace("if((max<=0||box.scrollTop>=max-40)&&k>=0&&!state.read?.[k]){save({...state,read:{...state.read,[k]:1}});readout()}","if((max<=0||box.scrollTop>=max-40)&&k>=0&&!state.read?.[k])save({...state,read:{...state.read,[k]:1}})")
 s=s.replace("if(s.c){s.t.getWorldPosition(L);s.c.getWorldPosition(P);hv=P.distanceTo(L)*Math.tan(SHOT_FOV/2);ar=1.45;P.sub(L).normalize()}","""if(s.c){
  s.t.getWorldPosition(L);s.c.getWorldPosition(P)
  hv=P.distanceTo(L)*Math.tan(SHOT_FOV/2);ar=1.45;P.sub(L).normalize()
  // Fit both columns of the clause card into the space beside the lesson.
  if(/^CAM_B26_s0[23]$/.test(s.c.name)){
   box3.setFromObject(objects[k].r.parts.B26_Layer6).getCenter(L)
   hv=.0295;ar=1.58
  }
 }""")
 s=s.replace("if(f.restore){\n    reading=true;", "if(f.restore){\n    beatKey='';reading=true;")
 s=s.replace("<header><small>Materi ·", "<header><small>${room?'Materi':'Mode baca'} ·")
 s=s.replace("'<button data-journal>Daftar bab</button>'","i<8?`<button data-go=\"${i+1}\">Berikutnya →</button>`:'<button data-go=\"0\">Kartu P–17</button>'")
 s=s.replace("if(fly?.air&&!fly.air.up&&fly.restore)reading=true\n last={k,part,reading,scroll:", "last={k,part,reading:reading||!!fly?.restore,scroll:")
 s=s.replace("d.grafis==='lancar'?'Mode Lancar: efek cahaya dan pantulan lantai dimatikan.':'Mode Super imersif: semua efek gambar menyala.'","d.grafis==='lancar'?'Mode Lancar aktif.':'Mode Super imersif aktif.'")
 f.write_text(s)
for f in [Path('galeri/web/arcade.htm'),Path('galeri/web/frame.htm'),Path('world/frame.htm')]:
 s=f.read_text().replace('<head>','<head><link rel="icon" href="data:,">',1)
 f.write_text(s)
