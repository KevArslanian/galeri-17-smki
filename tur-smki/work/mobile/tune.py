from pathlib import Path as P
exec(P(__file__).with_name('code.py').read_text().split('for f in')[0])
edit("galeri/web/warp.js",
 ("export const crossingTime=.58","export const crossingTime=.58,runUp=1.44"),
 ("float turn=angle+t*.68+z*(.014+.029*speed);","float turn=angle+t*.98+z*(.008+.028*speed);"),
 ("return vec3(radius*vec2(cos(turn),sin(turn)),z);","""float clear=-z*(.17+.16*smoothstep(.17,.46,t));
  return vec3(sqrt(clear*clear+radius*radius)*vec2(cos(turn),sin(turn)),z);"""),
 ("1.23+seed.z*2.85","1.02+seed.z*2.63"),
 ("(1.45+seed.w*1.75)*(.58+.42*smoothstep(.45,.96,t))","(2.35+seed.w*2.24)*(.78+.22*smoothstep(.42,.84,t))"),
 ("(.2,.94,speed)","(.57,.97,speed)"),("(.07,.25,t)","(.015,.14,t)"),
 ("directly" if False else "float len=.024+(.23+seed.w*3.35)*speed*speed;", """float len=.044+(.12+seed.w*3.1)*speed*speed;"""),
 ("vec3 p=flight(z-uv.y*len,a,radius);","vec3 p=flight(z-uv.y*len,a-.13*uv.y*speed*seed.w,radius);"),
 ("(.008+.043*seed.w*seed.w)","(.011+.051*seed.w*seed.w)"),
 ("const low=lightweight||mobile","const low=lightweight||mobile"),
 (" const sheets=batch(src.geometry,104", " const sheets=batch(src.geometry,148"),
 ("sheets.instanceCount=low?60:104;trails.instanceCount=low?1080:2120","sheets.instanceCount=low?84:148;trails.instanceCount=low?1080:2120\n  sparks.instanceCount=low?2400:5100"),
 (" const trails=batch", """ // The glowing dust follows the ring on the reader, then spreads out past the camera.
 const sparks=batch(new T.PlaneGeometry(),5100,`
  ${path}
  varying vec2 v;
  varying float hue;
  void main(){
   float a=seed.x*6.283185;
   float wind=smoothstep(.12,.77,t);
   float angle=a+wind*(1.06+seed.y*.8);
   float drift=(seed.z+seed.y-1.);
   float r=1.32+sin(3.*angle+wind*7.)*.094+drift*(.32+wind*1.72)+2.2*wind*wind;
   float z=-6.6+wind*7.2+(seed.w-.5)*(.63+wind);
   vec2 tangent=vec2(-sin(angle),cos(angle));
   vec2 xy=r*vec2(cos(angle),sin(angle));
   xy+=.024*(.45+seed.w)*mat2(tangent,vec2(tangent.y,-tangent.x))*position.xy;
   gl_Position=project(vec3(xy,z));
   light=fade*smoothstep(.07,.28,t)*(1.-smoothstep(.42,.68,t))*(.38+.62*seed.w);
   v=uv-.5;hue=seed.z;
  }`,`
  varying vec2 v;varying float hue,light;
  void main(){
   gl_FragColor=vec4(1.,.31+hue*.46,.12+hue*.25,light*(1.-smoothstep(.0,.25,dot(v,v))));
  }`,T.AdditiveBlending)
 const trails=batch"""),
 ("const {scene:rig}=await loadModel", "const {scene:rig}=await loadModel"))
edit("galeri/web/portal.js",("import {warpField,crossingTime}","import {warpField,crossingTime,runUp}"),("(t-g.duration)/1.44","(t-g.duration)/runUp"),
 ("   float opacity=smoothstep(front*.72,.28+front*.72,reveal);","""   vec2 pixel=floor(gl_FragCoord.xy*.66);
   float grain=fract(52.982*fract(dot(pixel,vec2(.06711,.00584))));
   float edge=front*.72+(grain-.5)*.22*archive*wave;
   float opacity=smoothstep(edge,.28+edge,reveal);"""),
 ("float seal=exp(-abs(reveal-(.14+front*.72))*40.)*wave;","float seal=exp(-abs(reveal-(.14+edge))*26.)*wave*(1.+archive*grain*2.4);"),
 ("""  await Promise.all(Object.entries(list).map(async ([code,source])=>{
   gates[code]=rig(await loadModel(loader,source))
  }))""","""  const queue=Object.entries(list)
  async function next(){
   while(queue.length){
    const [code,source]=queue.shift()
    gates[code]=rig(await loadModel(loader,source))
   }
  }
  await Promise.all([next(),next(),next(),next()])"""))
for f in ['galeri/web/atrium.js','world/atrium.js']:
 edit(f,('parsed=Promise.all(order.map','parsed=await Promise.all(order.map'),('const gl=(await parsed)[j]','const gl=parsed[j]'),
 ('// Every texture is uploaded','let warp\n// Every texture is uploaded'),("let warp\nfunction warmAll(){","function warmAll(){"))
edit("galeri/web/atrium.js",("import {warpField,crossingTime}","import {warpField,crossingTime,runUp}"),("crossingTime/1.44","crossingTime/runUp"))
