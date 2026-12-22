from pathlib import Path as P
def edit(f,*pairs):
 p=P(f)
 s=p.read_text()
 for a,b in pairs:
  assert a in s,(f,a)
  s=s.replace(a,b)
 p.write_text(s)
edit("galeri/web/portal.js",
 ("eye.z*=1.-lift*.19;","eye.z*=1.-lift*.21;"),
 ("gl_Position=projectionMatrix*eye;", """gl_Position=projectionMatrix*eye;
   // Once the pixels leave the paper, they must also clear the raised frame around it.
   gl_Position.z-=archive*smoothstep(.01,.24,reveal)*.32*gl_Position.w;"""),
 ("vec2 q=abs(uv-.5)*vec2(1.53,1.);","vec2 q=abs(uv-.5)*vec2(1.54,1.19);"),
 ("float dist=radius-.38*start-.11*reveal-.47*rush+.08*(1.-start)+grain;","float dist=radius-.38*start-.083*reveal-.62*rush+.08*(1.-start)+grain;"),
 ("""    vec2 ray=s-mix(origin,vec2(.5),rush);
    vec2 pos=.5+ray*(1.+.92*(1.-smoothstep(.11,.96,reveal)))+rim*(seed-.5)*.055*ray;
    vec3 room=texture2D(dest,clamp(pos,.001,.999)).rgb;""","""    vec2 ray=s-mix(origin,vec2(.5),rush);
    float pull=1.-smoothstep(.11,.96,reveal);
    vec2 offset=ray*(1.+.86*pull+rim*(seed-.5)*.055);
    vec2 soft=sign(offset)*(.3+.2*(1.-exp(-5.*max(abs(offset)-.3,0.))));
    vec2 pos=mix(offset,soft,smoothstep(.3,.45,abs(offset)));
    vec3 room=texture2D(dest,.5+mix(pos,ray,rush)).rgb;"""))
edit("galeri/web/warp.js",("export const duration=door=>(door==='S00'?4.45:3.36)-extra","export const duration=atrium=>(atrium?4.45:3.36)-extra"))
edit("galeri/web/arcade.js",("duration(p.door)","duration(p.door==='S00')"))
edit('galeri/web/atrium.js',("duration(gateDesk?'desk':'S00')","duration(!gateDesk)"),
 ("if(i>0&&i<8)objects[i].assemble=exhibit(r)","objects[i].assemble=exhibit(r)"),
 ("tickObjects();objects[gateDesk]?.assemble?.(p);tickLod();draw()", """tickObjects();tickLod()
 objects[gateDesk]?.assemble(gateDesk?p:T.MathUtils.smootherstep(p,.54,.96))
 draw()"""))
edit("world/atrium.js",("import {atriumView}","import {atriumView,exhibit}"),
 ("height:r.root.position.y,lod:makeProxy(r)}","height:r.root.position.y,lod:makeProxy(r),assemble:exhibit(r)}"),
 ("room.form(t);tickLod();draw()","room.form(t);tickLod();objects[0].assemble(T.MathUtils.smootherstep(t,.54,.96));draw()"))
edit("galeri/web/assembly.js",
 (" const pieces=[]"," const pieces=[],lit={value:false}"),
 ("const u={birth:","const u={lit,birth:"),
 ("uniform float birth;varying vec4 cell;","uniform bool lit;uniform float birth;varying vec4 cell;"),
 ("if(edge<0.)discard;","if(edge<0.&&!lit)discard;"),
 ("smoothstep(.0,.10,edge)","smoothstep(.0,.10,abs(edge))"),
 (" return p=>{\n  for(const {start,duration,u,cloud}", " return (p,highlight=false)=>{\n  lit.value=highlight\n  for(const {start,duration,u,cloud}"),
 ("length>.075","length>.043"),
 ("Math.min(mobile?410:860,Math.round((mobile?320:640)*length))","Math.min(mobile?510:870,Math.round((mobile?450:780)*length))"),
 ("1.9+8.*salt.y*salt.y","2.5+8.*salt.y*salt.y"),
 ("modules.forEach((m,i)=>order.set(m,[i===0?-.065:.055+.49*i/modules.length,i===0?.405:.29]))","""modules.forEach((m,i)=>order.set(m,[i===0?-.09:.015+.51*i/modules.length,i===0?.375:.305]))
 if(rig.key==='B4')order.set(root.getObjectByName('B41'),[-.045,.46])"""),
 ("[.13+.056*(d.row+d.col),.265]","[.075+.061*(d.row+d.col),.255]"),
 ("[.125+.52*d.folio/92,.184]","[.105+.52*d.folio/92,.184]"))
for f in ['galeri/web/atrium.js','world/atrium.js']:
 edit(f,('  if(far===a.lod.far)continue',"""  const arriving=fly?.bell&&k===i&&fly.sec>.1&&!reduce
  if(arriving||a.lit)a.assemble(arriving?T.MathUtils.smoothstep(fly.t,.36,1):1,true)
  a.lit=arriving
  if(far===a.lod.far)continue"""))
edit('galeri/web/hall.js',("  plate.scale.setScalar(smooth(.28,.45,p))","  badges.forEach(b=>b.scale.x=.34*smooth(.28,.45,p))"))
