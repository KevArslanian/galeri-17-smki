from pathlib import Path as P
base=P('galeri/web')
orig=P('galeri/satu/asal')
def edit(name):return (orig/name).read_text()
def out(name,s):(base/name).write_text(s)
def splice(s,start,end,v):
 i=s.index(start);return s[:i]+v+s[s.index(end,i):]
s=edit('taman.js')
s=splice(s,' for(let j=0;j<3;j++){\n   const x=-1.09',' mesh(mergeGeometries(wood)','')
s=splice(s,' const local=new T.PointLight',' const shade=document','')
s=s.replace(',[-.225,.646,.388,1.38,.76],[-1.08,.646,.29,.85,.64]','')
s=splice(s,' const path=new',' const smooth=T.MathUtils.smoothstep',""" const path=new T.CatmullRomCurve3([V(-1.4,1.46,8.1),V(-1.03,1.62,7.03),V(-.39,1.65,5.71),V(.11,1.52,4.27),V(.28,1.39,3.03),V(.62,1.355,1.65),V(1.22,1.38,.28),V(2.27,1.43,-.04)])
 const aim=new T.CatmullRomCurve3([V(.14,1.33,.18),V(.53,2.01,.01),V(.68,2.31,-.25),V(.39,1.55,-.16),V(.36,1.23,-.13),V(.72,1.17,-.81),V(1.20,1.24,-1.6),V(2.55,1.31,-2.02)])
""")
s=splice(s,'   const uv=[]','\n }\n return {cam,scene,update}',"""   // Align the edge of the reveal with the real trunk passing the lens.
   const axis=V(1.244,1.38,-.49).project(cam)
   const top=V(1.208,1.81,-.51).project(cam)
   return [axis.x*.5+.5,axis.y*.5+.5,T.MathUtils.clamp((top.x-axis.x)/Math.max(.01,top.y-axis.y),-.12,.12)]""")
out('taman.js',s)
s=edit('portal.js')
s=splice(s,' const buffer=document',' const size=new','')
s=splice(s,' const U={',' const material=',""" const U={outside:val(null),park:val(null),clock:val(0),phase:val(0),aspect:val(1),speed:val(0),trunk:val(new T.Vector3())}
""")
s=s.replace('outside,park,inside;', 'outside,park;').replace('uniform vec2 corner[4];','uniform vec3 trunk;').replace('aspect,speed,panel;', 'aspect,speed;')
s=splice(s,' float cross2',' vec3 blur9','')
s=s.replace('vec2 sweep=p*speed*.074+vec2(.004,.002)*speed;', 'vec2 sweep=(p*.044+vec2(.072,.003)*smoothstep(.67,.87,t))*speed;')
s=splice(s,'    if(t>.38){',' const screen=new',"""    result+=mask*tree;
   }
   float cover=1.;
   if(t>.67){
     float edge=trunk.x+(v.y-trunk.y)*trunk.z;
     float softness=.064+.105*speed;
     float offset=(noise(v*vec2(15.,31.)+clock*.32)-.5)*.01;
     cover=1.-smoothstep(-softness,softness,(v.x-edge)*aspect+offset);
     cover=mix(1.,cover,smoothstep(.67,.81,t));
     cover*=1.-smoothstep(.935,.997,t);
   }
   gl_FragColor=vec4(result*cover,cover);
 }`})
""")
s=splice(s,' let forest,stamp',' function copy(u)',' let forest\n')
s=s.replace('time,side,bar=0','time,side').replace('const uv=forest.update','const axis=forest.update').replace('U.corner.value.forEach((c,i)=>c.copy(uv[i]))','U.trunk.value.fromArray(axis)').replace(';U.panel.value=bar','').replace('{draw,paint,warm}','{draw,warm}')
out('portal.js',s)
s=edit('arcade.htm').replace('iframe.preparing{opacity:.001;pointer-events:none;z-index:0}',"""canvas#walk{z-index:1}main{z-index:2}iframe.preparing{opacity:1;pointer-events:none;z-index:0}""").replace('Galeri 17 •','Galeri 17 · Satu Buku •')
out('arcade.htm',s)
s=edit('arcade.js').replace('{canvas,antialias:true','{canvas,alpha:true,premultipliedAlpha:true,antialias:true')
s=s.replace('function discard(){','function discard(){\n if(transfer?.leaving)transfer.leaving.remove()')
s=splice(s,' if(source&&windowFX){',' clearTimeout(req.fallback)',""" if(source&&source.width&&source.height&&windowFX)req.hasImage=true
""")
s=s.replace(' el.focus();el.contentWindow.portalEnter?.()',' el.focus();if(!el.dataset.started)el.contentWindow.portalEnter?.()')
s=s.replace("   el.animate([{opacity:0},{opacity:1}],{duration:246,easing:'ease-out'})\n","")
s=splice(s,'const flightDuration=','function crossing(dt)',"""const flightDuration=4.22
const glideStart=.722
function zoomAt(t){return Math.max(0,t-glideStart)*flightDuration/2.40}
function breeze(t){return .145*Math.sin(Math.PI*t)**2+.80*Math.exp(-Math.pow((t-.86)/.082,2))*T.MathUtils.smoothstep(1-t,0,.094)}
""")
s=s.replace('   transfer=null;opening=false;canvas.focus();display();renderer.render(scene,cam)','   p.leaving.remove();transfer=null;opening=false;canvas.focus();display();renderer.render(scene,cam)')
s=s.replace('  windowFX.draw(.5,.5,p.age,breeze(p.age)*.86,now,p.s,44/innerHeight)','  windowFX.draw(.5,.5,p.age,breeze(p.age)*.86,now,p.s)')
s=s.replace(""" if(t>.817)preparing.el.contentWindow.portalSeek?.(zoomAt(t))
 windowFX.draw(.5,.5,t,breeze(t),now,p.s,44/innerHeight)""",""" if(t>=glideStart&&!preparing.el.dataset.started){
   preparing.el.dataset.started='1'
   preparing.el.contentWindow.portalEnter?.()
 }
 windowFX.draw(.5,.5,t,breeze(t),now,p.s)""")
s=splice(s,' windowFX.draw(.5,.5,1,0,now,side','\n}\nfunction hit',""" windowFX.draw(.5,.5,1,0,now,side)
 el.className='preparing'
 el.setAttribute('aria-hidden','true')
 canvas.focus()
 transfer={reverse:true,age:1,s:side,fov:cam.fov,leaving:el}""")
out('arcade.js',s)
s=edit('build.py').replace('Galeri_17_Semilir.html','Galeri_17_Satu_Buku.html').replace('dur: 2140','dur: 2400').replace('wake(2350)','wake(2750)')
s=s.replace(' if(intro && intro.t0===Infinity){last=0;return;}','')
s=s.replace('def embed(v)',"""eth=eth.replace('      raf = requestAnimationFrame(loop);\\n    }\\n    new IntersectionObserver','      if(intro && intro.t0===Infinity){last=0;return;}\\n      raf = requestAnimationFrame(loop);\\n    }\\n    new IntersectionObserver')
assert 'if(intro && intro.t0===Infinity){last=0;return;}' in eth
def embed(v)""")
out('build.py',s)
s=edit('portalfilm.py')
s=splice(s,'src=src.replace(',"(base/'record.js')","""src=src.replace('if(source&&source.width&&source.height&&windowFX)req.hasImage=true','if(source&&source.width&&source.height&&windowFX){req.hasImage=true;captureStage(source)}')
""")
out('portalfilm.py',s)
s=edit('portalfilm.js').replace('let encoding=false',"""let encoding=false
const under=document.createElement('canvas'),take=document.createElement('canvas')
for(const o of [under,take]){o.width=1280;o.height=720}
const underCtx=under.getContext('2d'),takeCtx=take.getContext('2d',{alpha:false})
function captureStage(source){
 underCtx.drawImage(source,0,0,1280,720)
 window.forcePaint=false
}""").replace('if(p>.817)','if(p>=glideStart)').replace('Math.min(.86,zoomAt','Math.min(.998,zoomAt')
s=s.replace('   const f=new VideoFrame(canvas,',"""   takeCtx.drawImage(under,0,0)
   takeCtx.drawImage(canvas,0,0)
   const f=new VideoFrame(take,""")
s=s.replace("Semilir_Final.h264","SatuBuku_E07.h264")
out('portalfilm.js',s)

