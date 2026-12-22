from pathlib import Path as P
import os,subprocess
w=P(os.environ['W'])/'grain'
s=(w/'portal.js').read_text()
orig=subprocess.check_output(['git','show','HEAD:galeri/web/portal.js'],text=True)
noise=orig[orig.index('  float rand2'):orig.index('  void main(){\n   float t=phase;')]
s=s.replace("import {warpField,crossingTime,runUp}","import {warpField,crossingTime,runUp,extra}")
s=s.replace('function cover(){','function cover(){')
s=s.replace('uniforms:{archive:', 'uniforms:{pivot:{value:V()},origin:{value:new T.Vector2()},archive:')
s=s.replace("vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',","""vertexShader:`varying vec2 vUv;uniform vec3 pivot;uniform float reveal,archive;
  void main(){
   vUv=uv;
   float lift=archive*smoothstep(.04,.67,reveal);
   vec3 corner=pivot+(position-pivot)*(1.+lift*.83);
   vec4 eye=modelViewMatrix*vec4(corner,1.);
   eye.z*=1.-lift*.19;
   gl_Position=projectionMatrix*eye;
  }`,""")
s=s.replace("uniform vec4 area;varying vec2 vUv;\n  void main(){","uniform vec4 area;uniform vec2 origin;varying vec2 vUv;\n"+noise+"  void main(){")
s=s.replace("   vec2 d=min(uv,1.-uv);","""   if(archive>.5){
    if(reveal<=0.)discard;
    vec2 xy=(s-origin)*vec2(area.z/area.w,1.);
    float start=smoothstep(.0,.40,reveal),rush=smoothstep(.52,1.,reveal);
    vec2 q=abs(uv-.5)*vec2(1.53,1.);
    float radius=pow(dot(q*q,q*q),.25);
    vec2 scatter=xy*(1.-.42*reveal)+vec2(.013,-.052)*reveal;
    float grain=.125*field(scatter*11.)+.052*field(scatter*42.)+.035*field(scatter*139.);
    float dist=radius-.38*start-.11*reveal-.47*rush+.08*(1.-start)+grain;
    float rim=1.-smoothstep(.0,.112,abs(dist));
    vec2 cell=xy*clamp(area.w*.52,180.,440.);
    float seed=rand2(floor(cell));
    float fleck=1.-smoothstep(.16,.49,length(fract(cell)-.5));
    float spray=fleck*step(.49,seed)*rim;
    float coat=smoothstep(-.013,.013,-dist+rim*.064*(seed-.5));
    float opacity=mix(coat,1.,spray)*smoothstep(.0,.095,reveal);
    vec2 ray=s-mix(origin,vec2(.5),rush);
    vec2 pos=.5+ray*(1.+.92*(1.-smoothstep(.11,.96,reveal)))+rim*(seed-.5)*.055*ray;
    vec3 room=texture2D(dest,clamp(pos,.001,.999)).rgb;
    room+=vec3(1.,.51,.17)*(.78*spray+.17*exp(-abs(dist)*74.))*(1.-smoothstep(.86,1.,reveal));
    gl_FragColor=vec4(room,opacity);
    return;
   }
   vec2 d=min(uv,1.-uv);""")
start=s.index('   float ratio=area.z/area.w;')
end=s.index('   vec2 bend=',start)
s=s[:start]+s[end:]
s=s.replace('   bend+=ray*pull*.086;\n','').replace('max(wave,rim)','wave').replace('mix(vec3(1.,.68,.32),vec3(.93,.51,.33),archive)','vec3(1.,.68,.32)')
s=s[:s.index('   vec2 pixel=floor')]+"""   float opacity=smoothstep(front*.72,.28+front*.72,reveal);
   float seal=exp(-abs(reveal-(.14+front*.72))*40.)*wave;
"""+s[s.index('   gl_FragColor=vec4(col+'):]
s=s.replace(' // glTF UVs run downward',' face.uniforms.pivot.value.copy(centre)\n // glTF UVs run downward')
s=s.replace(' function shade(g,t,dest){',' function shade(g,t,dest,cam){')
s=s.replace("""  // Printed gates take the real destination as their photograph. The card reader stays dark until it accepts the card.
  f.reveal.value=g.archive&&g.info.code!=='S00'?T.MathUtils.smootherstep(t,.03,.34):T.MathUtils.smootherstep(t,a,b)""","""  if(g.archive){
   const center=c.copy(g.local.centre).applyMatrix4(g.win.matrixWorld).project(cam)
   f.origin.value.set(.5+.5*center.x,.5+.5*center.y)
   f.reveal.value=T.MathUtils.clamp((t-a)/(g.duration+extra-a),0,1)
  }else f.reveal.value=T.MathUtils.smootherstep(t,a,b)""")
s=s.replace("return code==='E00'?2.42:gates[code].duration","return code==='E00'?2.42:gates[code].duration+(code[0]==='S'?extra:0)")
s=s.replace("  steer(g,t,cam,from,hold);shade(g,t,still)","""  let time=t
  if(g.archive&&t>live(code)){
   // Let the object open fully before the camera catches up with the expanding face.
   const a=live(code),span=g.duration-a,dt=t-a
   const coast=.32*span*(1-Math.exp(-dt/(.32*span)))
   time=a+coast+(span-coast)*T.MathUtils.smootherstep(dt/(span+extra),.54,1)
  }
  steer(g,time,cam,from,hold);shade(g,t,still,cam)""")
s=s.replace("  const g=gates[code],phase=crossingTime*(1+(t-g.duration)/runUp)","  const g=gates[code],phase=crossingTime*(1+(t-length(code))/runUp)")
P('galeri/web/portal.js').write_text(s)
s=(w/'warp.js').read_text().replace("export const crossingTime=.58,runUp=1.44","""export const crossingTime=.58,runUp=1.44,extra=1.04
export const duration=door=>(door==='S00'?4.45:3.36)-extra""")
P('galeri/web/warp.js').write_text(s)
s=(w/'arcade.js').read_text()
s="import {duration} from './warp.js'\n"+s.replace("const duration=door=>door==='S00'?4.45:3.36\n","")
P('galeri/web/arcade.js').write_text(s)
s=P('galeri/web/atrium.js').read_text().replace('warpField,crossingTime,runUp','warpField,crossingTime,runUp,duration').replace('p*(gateDesk?3.36:4.45)*crossingTime','p*duration(gateDesk?\'desk\':\'S00\')*crossingTime')
s=s.replace('const handoff=.115','const handoff=.265')
s=s.replace("const u=T.MathUtils.smootherstep(p,.075,1),rise=Math.sin(PI*u)","const u=T.MathUtils.smootherstep(p,.12,1),rise=Math.sin(PI*u)")
s=s.replace(""" const a=side*(portrait?.57:1)*(1-.54*u),radius=portrait?4.68:3.18
 const pos=point(gateDesk,Math.sin(a)*radius,height+.48*rise,Math.cos(a)*radius).lerp(dock.pos,u)
 const look=point(gateDesk,0,2.19+.21*rise,0).lerp(dock.look,u)
 return {pos,look,fov:lerp((portrait?76:56)+2*rise,dock.fov,u)}""",""" const low=[2,4,7].includes(gateDesk)
 const a=side*(portrait?.68:1)*(1-.55*u)
 const radius=portrait?Math.max(2.35,1.24*innerHeight/innerWidth):low?1.38:1.88
 const level=low?1.25:1.47
 const pos=point(gateDesk,Math.sin(a)*radius,level+(height-level)*.65+.18*rise,Math.cos(a)*radius).lerp(dock.pos,u)
 const look=point(gateDesk,0,level+.085*rise,0).lerp(dock.look,u)
 return {pos,look,fov:lerp(portrait?70:48,dock.fov,u)}""")
P('galeri/web/atrium.js').write_text(s)
