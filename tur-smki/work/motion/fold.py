from pathlib import Path
f=Path('galeri/web/portal.js')
s=f.read_text().replace(' let cam,win,info',' let cam,win,info,paper').replace("  if(o.name==='WINDOW'&&o.isMesh)win=o","""  if(o.name==='WINDOW'&&o.isMesh)win=o
  if(o.material?.name==='S07_Map')paper=o.material""")
s=s.replace(" win.add(new T.Mesh(win.geometry,face))",""" win.add(new T.Mesh(win.geometry,face))
 // The centre half of the folded map must match WINDOW before the final sheet lies flat.
 if(paper)paper.onBeforeCompile=shader=>{
  shader.uniforms.inset=face.uniforms.dest
  shader.uniforms.viewport=face.uniforms.area
  shader.fragmentShader='uniform sampler2D inset;uniform vec4 viewport;\\n'+shader.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
   vec2 photo=(vMapUv-.5)*vec2(2.,-2.);
   if(max(abs(photo.x),abs(photo.y))<.5){
    float aspect=(16./9.)*viewport.w/viewport.z;
    gl_FragColor.rgb=texture2D(inset,.5+photo*min(vec2(aspect,1./aspect),1.)).rgb;
   }`)
 }""")
f.write_text(s)
