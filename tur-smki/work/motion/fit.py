from pathlib import Path
for file in ('galeri/web/atrium.js','world/atrium.js'):
 f=Path(file)
 s=f.read_text()
 a=s.index(" if(page==='map')return {pos:V(0,10.86,1.68)")
 b=s.index('\n',a)
 s=s[:a]+""" if(page==='map'){
  // Reserve space above desk 04 for the toolbar and below 08 for the exit.
  const margin=h<=520?80:111
  const fit=Math.max(1.52,1.12/ratio,1.105*h/Math.max(100,h-2*margin))
  return {pos:V(0,10.86,1.68),look:V(0,0,1.67),fov:Math.min(137,2*Math.atan(fit)*180/PI)}
 }"""+s[b:]
 f.write_text(s)
f=Path('css/atrium.css')
s=f.read_text().replace('#path button{width:min(38px,10vw)}','''body.mapping #nav{bottom:max(42px,calc(env(safe-area-inset-bottom) + 26px))}
body.mapping #goal{width:max-content}
@media(min-width:561px){#compass{left:3vw;width:auto;text-align:left}}
@media(max-height:520px){
 body.mapping #nav{bottom:max(30px,calc(env(safe-area-inset-bottom) + 19px))}
 body.mapping #goal button{padding:8px 14px}
 .mapping #compass,.mapping .pin span{display:none}
}
#path button{width:min(38px,10vw)}''')
f.write_text(s)
