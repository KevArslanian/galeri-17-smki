from pathlib import Path
f=Path('galeri/web/atrium.js')
s=f.read_text().replace('let errors=0,goTo=null,elapsed=0,formed=false','let gateDesk=0,elapsed=0,formed=false,handoff=0')
s=s.replace("mode('free');k=-1;goTo=i>0?i:null;window.portalHold=true","k=-1;mode('free');gateDesk=i;window.portalHold=true;clean=false;body.classList.remove('clean')")
s=s.replace("elapsed=0;formed=false","elapsed=0;formed=false;handoff=0")
a=s.index('function assemble(')
b=s.index('window.portalCapture=',a)
s=s[:a]+"""// The reverse flight targets the exact pose where the forward flight leaves the Blender gate.
function landing(p){
 const u=T.MathUtils.smootherstep(p,0,1),rise=Math.sin(PI*u)
 const fov=(innerWidth/innerHeight<.8?78:63)+5*rise
 if(!gateDesk){
  const arc=(1-u)*.36,radius=7.1+3.05*u
  return {pos:V(Math.sin(arc)*radius,1.74+1.66*rise+.97*(1-u),Math.cos(arc)*radius),look:V(0,2.26+.74*(1-u),0),fov}
 }
 const angle=room.terminals[gateDesk].angle,side=(gateDesk%2?1:-1)*(1-u)
 const pos=V(2.88*side,2.48+2.23*(1-u)+.56*rise,-4.37+.84*(1-u)).applyAxisAngle(V(0,1,0),angle)
 const look=V(.87*side,1.53+.54*(1-u),-8.68).applyAxisAngle(V(0,1,0),angle)
 return {pos,look,fov}
}
function assemble(p,step,copy){
 dt=step;if(!reduce)clock+=step
 const d=landing(p)
 cam.position.copy(d.pos);cam.lookAt(d.look);cam.rotateZ(.027*Math.sin(2*PI*p)*Math.sin(PI*p))
 cam.fov=d.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 room.animate(clock,trained(),false);room.form(gateDesk?.44+.56*p:p)
 tickObjects();tickLod();draw()
 if(copy)parent.portalShot(window,world)
}
window.portalSeek=(t,span,tail)=>{
 const step=clamp(Math.abs(t-elapsed),0,.095);elapsed=t
 handoff=span/(span+tail)
 if(!formed&&t>0){formed=true;sfx.play('form',span+tail)}
 assemble(handoff*clamp(t/span,0,1),step,true)
}
window.portalMute=on=>sfx.mute(on)
window.portalGrow=(p,step,copy=false)=>{
 document.documentElement.classList.add('forming')
 assemble(lerp(handoff,1,p),step,copy)
}
"""+s[b:]
s=s.replace("if(goTo){const i=goTo;goTo=null;focus(i)}","if(gateDesk)focus(gateDesk)")
s=s.replace("const d=desired()\n if(!fly&&cam.position.distanceTo(d.pos)<.2)return 0", "const d=landing(1)\n if(!fly&&cam.position.distanceTo(d.pos)<.2&&cam.getWorldDirection(V()).dot(d.look.clone().sub(d.pos).normalize())>.999)return 0")
s=s.replace(" if(parent.portalLoaded){\n  warmAll()\n }", " if(parent.portalLoaded)warmAll()")
f.write_text(s)
