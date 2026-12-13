from pathlib import Path
f=Path('world/atrium.js')
s=f.read_text().replace("let state=P.load(store)", """TOUR[1].push({sel:{s:2},title:'Uji pemulihan',text:'Sistem sudah menyala kembali. Coba buka daftar nilai terbaru. Apakah dosen sudah bisa memakainya sebelum batas pengumpulan?',src:'Simulasi · Ketersediaan'})
TOUR[6][3].text='Selisih antara ketentuan dan fakta. Untuk akun P–17, penonaktifan membutuhkan 28 jam, padahal batasnya 24 jam.'
let altitude=1.73,clean=false
let state=P.load(store)""")
s=s.replace("1.52:1.77","1.72:k===1?2.36:2.14").replace(".26:.195",".215:.157").replace("low?1.30:1.47","low?1.30:k===1?1.60:1.49").replace("1.32,1.14/ratio","1.52,1.12/ratio").replace("V(0,10.86,1.45),look:V(0,0,.63)","V(0,10.86,1.68),look:V(0,0,1.67)")
s=s.replace("Math.min(.051","Math.min(.095")
s=s.replace("let dx=+","""altitude=clamp(altitude+((keys.Space?1:0)-(keys.KeyC?1:0))*dt*3.5,1.73,9.25)
  let dx=+""").replace("if(keys.ArrowRight","if(keys.ArrowRight")
s=s.replace("if(Math.abs(p.x)<x", "if(altitude<4.6&&Math.abs(p.x)<x")
s=s.replace("pos.y=1.73+Math.sin(walkTime)*.019","pos.y=exp(pos.y,altitude+(altitude<2?Math.sin(walkTime)*.019:0))").replace("exp(cam.position.y,1.73)","exp(cam.position.y,altitude)")
s=s.replace("let past=k","altitude=1.73;let past=k").replace("if('start'in d){pad.close();","if('start'in d&&room){pad.close();altitude=1.73;")
s=s.replace("if(c.startsWith('Arrow'))","if(c==='Space'&&ev.target.closest('button'))return\n  if(c.startsWith('Arrow')||c==='Space')").replace("if(c==='KeyM')map()", """if(c==='KeyH'||(clean&&c==='Escape')){clean=!clean;body.classList.toggle('clean',clean);return}
  if(c==='KeyP')photo()
  if(c==='KeyM')map()""")
s=s.replace("function controls(){","""function photo(){
 if(!room)return
 renderer.render(scene,cam)
 const a=document.createElement('a')
 a.href=world.toDataURL('image/png')
 a.download='Atrium_17.png'
 a.click();tone(830,.13)
}
$('#photo').onclick=photo
function controls(){""")
s=s.replace('Shift untuk berjalan cepat.','Shift untuk berjalan cepat. Tekan dan tahan spasi untuk terbang, C untuk turun.').replace('<b>M</b> &nbsp; Denah','<b>H</b> &nbsp; Sembunyikan atau munculkan antarmuka<br><b>P</b> &nbsp; Simpan foto ruangan<br><b>M</b> &nbsp; Denah')
s=s.replace("if(pad.open)pad.close()","if(pad.open)pad.close();world.focus()").replace("let x=last;last=null;","let x=last;last=null;world.focus();").replace("k=-1;mode('free')","k=-1;world.focus();mode('free')")
s=s.replace("if(delta.lengthSq()>.001){\n   walkTime","if(delta.lengthSq()>.001||Math.abs(cam.position.y-altitude)>.035){\n   walkTime")
s=s.replace("if(delta.length()<.13)","if(delta.length()<Math.max(.13,dt*3))")
s=s.replace("if(page==='free'&&visible){","if(page==='free'&&visible){").replace("if(visible){\n   el.style","if(visible){\n   el.style")
s=s.replace("if(!pad.open&&!reduce)clock+=dt","if(!pad.open&&!reduce)clock+=dt\n if(pad.open&&!fly&&!active.size&&objects.filter(Boolean).length===9)return")
s=s.replace("if(!room)return journal()","if(!room)return journal()").replace("if(page==='map')return leave()", "if(page==='map')return leave()\n if(fly&&page==='free'){cam.position.copy(fly.end);cam.quaternion.copy(fly.goal);cam.fov=fly.next;fly=null}")
f.write_text(s)
f=Path('world/hall.js')
s=f.read_text().replace("[4.25,1,11.54,black]", "[13.41,.64,11.60,steel],[4.25,1.8,11.95,black]").replace("for(let i=0;i<3;i++)cyl(fixed", "band(fixed,steel,12.91,14,9.85)\n for(let i=0;i<3;i++)cyl(fixed")
s=s.replace('-11.79,','-11.00,').replace('-11.74,','-10.95,').replace('-11.735,','-10.945,').replace('-11.737,','-10.947,').replace("box(flank,amber","for(const x of [-.97,.97])box(flank,steel,x,10.32,-11,.029,3.3,.029)\n  box(flank,amber")
f.write_text(s)
f=Path('world/frame.htm')
s=f.read_text().replace('<button id="audio"','<button id="photo" aria-label="Ambil foto" title="Simpan foto ruangan (P)"><svg viewBox="0 0 24 24"><path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/></svg></button>\n<button id="audio"').replace('Jalan &nbsp; / &nbsp; Seret untuk melihat','Jalan &nbsp; / &nbsp; Seret untuk melihat &nbsp; / &nbsp; Spasi untuk terbang')
f.write_text(s)
f=Path('world/style.css')
s=f.read_text().replace('min(41vw,490px)','min(37vw,490px)')+"""
.clean :is(#nav,#hud,#pins,#veil,#readout,#aim,#compass,#stick){display:none!important}
@media(max-width:1150px){#readout .back{position:static}#walk{font-size:11px;max-width:245px}}
@media(max-width:440px){#menu #photo{display:none}}
@media(max-width:360px){#badge strong{font-size:15px}#menu button{padding:5px}}
"""
f.write_text(s)
