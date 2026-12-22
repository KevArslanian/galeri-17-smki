from pathlib import Path
for f in [Path('world/atrium.js'),Path('galeri/web/atrium.js')]:
 s=f.read_text().replace("box3.setFromObject(objects[k].r.parts.B26_Layer6).getCenter(L)\n   hv=.0295;ar=1.58","""box3.setFromObject(objects[k].r.parts.B26_Layer6).getBoundingSphere(sph)
   L.copy(sph.center);hv=sph.radius*.64;ar=1.5""")
 s=s.replace('if(fly&&fly!==heardFly)', 'if(!reduce&&fly&&fly!==heardFly)')
 s=s.replace('if(!room||page!==\'inspect\')return\n let info', "if(!room||page!=='inspect')return\n let info")
 s=s.replace("const d=desired();cam.clearViewOffset();viewed=false;", "const d=desired();cam.clearViewOffset();viewed=false;")
 s=s.replace(" if(!room||!innerHeight||!innerWidth)return", " if(!room||!innerHeight||!innerWidth)return")
 s=s.replace("if(!reduce&&!parent.portalLoaded)", "if(!reduce&&!parent.portalLoaded)")
 s=s.replace("if(!room)return\n requestAnimationFrame(loop)", "if(!room)return\n requestAnimationFrame(loop)")
 s=s.replace("if(pad.open&&!fly&&!active.size&&objects.filter(Boolean).length===9)return","if(pad.open&&!fly&&!active.size&&objects.filter(Boolean).length===9)return")
 s=s.replace("const d=desired();cam.clearViewOffset();viewed=false;", "const d=desired();cam.clearViewOffset();viewed=false;")
 s=s.replace(" if(parent.portalLoaded)warmAll()\n parent.portalLoaded?.(window);if(parent.portalLoaded)window.portalHold=true"," if(parent.portalLoaded)warmAll()\n parent.portalLoaded?.(window)")
 if 'galeri' in str(f):
  s=s.replace(" requestAnimationFrame(loop)\n $('#loading').style", " window.portalHold=!!parent.portalLoaded\n requestAnimationFrame(loop)\n $('#loading').style")
  s=s.replace(" if(!reduce&&!parent.portalLoaded){cam.position.z=11.04;cam.position.y=2.19;cam.lookAt(0,2.92,0);moveTo(origin,false,2.35)}\n","")
  s=s.replace("if(!fly&&cam.position.distanceTo(d.pos)<.2&&cam.getWorldDirection(V()).dot(d.look.clone().sub(d.pos).normalize())>.999)return 0","if(!fly&&cam.position.distanceTo(d.pos)<.2&&cam.getWorldDirection(V()).dot(d.look.clone().sub(d.pos).normalize())>.999)return 0")
 s=s.replace("if(!room){\n  if(pad.open)","if(!room){\n  if(pad.open)")
 s=s.replace("if(k===2&&b.set", "if(k===2&&b.set")
 s=s.replace("const first=shot.w<.02||!shot.ready", "const first=shot.w<.02||!shot.ready")
 s=s.replace("if(!reading)return\n reading=false;", "if(!reading)return\n reading=false;")
 s=s.replace(" if(!room)return journal()"," if(!room)return journal()")
 s=s.replace("  if(!pad.open)", "  if(!pad.open)")
 s=s.replace("if(!room||!innerHeight||!innerWidth)return\n const budget", "if(!room||!innerHeight||!innerWidth)return\n const budget")
 s=s.replace("if(!room)return\n if(parent.portalLoaded)warmAll()","if(!room)return\n if(parent.portalLoaded)warmAll()")
 f.write_text(s)
f=Path('galeri/web/build.py')
s=f.read_text().replace("eth=eth.replace('<header class=\"bar\">',","""eth=eth.replace('if (!canvas || !window.WebGLRenderingContext) return fail();', "if (!canvas || !canvas.getContext('webgl2', {antialias:true,powerPreference:'high-performance'})) return fail();")
eth=eth.replace("innerWidth >= 760 && innerWidth / innerHeight > .85", "innerWidth >= 1000 && innerHeight >= 620 && innerWidth / innerHeight > .85")
eth=eth.replace('<header class="bar">',""")
s=s.replace('window.portalArm?.(); };','if (!document.body.classList.contains(\'no3d\')) window.portalArm?.(); };')
s=s.replace("window.portalEnter = () => { for", "window.portalEnter = () => { if (document.body.classList.contains('no3d')) { endIntro(); return; } for")
s=s.replace('eth=eth.replace(\'</body>\',',"""eth=eth.replace('</head>', '''<style>
.no3d .bar .grafis,.no3d .bar #btn-3d:disabled{display:none}
@media(max-width:740px){
 .bar{flex-wrap:wrap;height:auto;gap:0 4px;padding-inline:10px;background:#251911}
 .bar-actions{display:contents}
 .bar .bar-title{flex:1;min-width:110px}
 .bar .bar-actions .grafis{margin:0}
 .bar .bar-actions button{padding-inline:7px;min-height:36px}
 .bar .bar-actions .grafis button{min-width:0;font-size:12px;padding-inline:6px}
 #btn-sound{margin-right:auto}
 #sound-panel{top:92px}
 body.no3d{--stage-h:112px}
}
@media(max-width:560px){
 .bar{padding-bottom:5px}
 .bar .bar-actions .grafis{order:0}
 .bar-title{justify-content:center}
 .bar-title b{font-size:13px}
 .bar .bar-actions button{font-size:13px;flex:1}
 .bar .bar-actions .grafis button{flex:none}
 .bar .bar-actions #btn-close{margin-left:auto}
}
@media(max-width:354px){.bar .bar-actions .grafis button{font-size:11px;padding-inline:4px}.bar .bar-title{min-width:95px;padding:3px}}
</style></head>''',1)
eth=eth.replace('</body>',""")
f.write_text(s)
