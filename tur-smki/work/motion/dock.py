from pathlib import Path
p=Path('galeri/web/atrium.js')
s=p.read_text()
a=s.index(" if(page==='inspect'){\n  let low=")
b=s.index(" return {pos:V(0,1.74",a)
c=s.index('let elevation=',b)
desk=s[a:b].splitlines()[1:-1]
s=s[:a]+""" if(page==='inspect')return deskView(k,orbit,foc,shot)
"""+s[b:c]+"""function deskView(k,orbit,foc,shot){
 const ratio=innerWidth/innerHeight
"""+'\n'.join(l[1:] for l in desk)+'\n}\n'+s[c:]
a=s.index('// The reverse flight')
b=s.index('function assemble(',a)
s=s[:a]+"""// Side, height and inward bend follow the orientation of each Blender exhibit.
const approaches=[null,[3.45,2.15,.88],[-2.86,5.34,-.61],[3.72,4.06,-.8],
 [-1.35,6.12,-1.47],[3.14,2.72,1.03],[-3.54,2.34,.84],[1.44,6.63,1.32]]
const neutral={pan:0,tilt:0,zoom:0,a:0,w:0}
function landing(p){
 const u=T.MathUtils.smootherstep(p,0,1),rise=Math.sin(PI*u)
 const fov=(innerWidth/innerHeight<.8?78:63)+5*rise
 if(!gateDesk){
  const arc=(1-u)*.36,radius=7.1+3.05*u
  return {pos:V(Math.sin(arc)*radius,1.74+1.66*rise+.97*(1-u),Math.cos(arc)*radius),look:V(0,2.26+.74*(1-u),0),fov}
 }
 const [side,height,bend]=approaches[gateDesk]
 const dock=deskView(gateDesk,neutral,neutral,neutral)
 const angle=room.terminals[gateDesk].angle,up=V(0,1,0)
 const pos=V(side,height,-3.76).applyAxisAngle(up,angle).lerp(dock.pos,u)
 pos.add(V(bend*rise,.57*rise,0).applyAxisAngle(up,angle))
 const look=V(side*.24,2.14,-8.68).applyAxisAngle(up,angle).lerp(dock.look,u)
 return {pos,look,fov:lerp(fov,dock.fov,u)}
}
"""+s[b:]
s=s.replace(' const d=landing(p)\n',' room.form(gateDesk?.73+.27*p:.34+.66*p)\n const d=landing(p)\n').replace('room.animate(clock,trained(),false);room.form(gateDesk?.67+.33*p:.27+.73*p)','room.animate(clock,trained(),false)')
s=s.replace(" if(gateDesk){focus(gateDesk);autoRead=true}else world.focus()", """ if(gateDesk){
  focus(gateDesk);autoRead=true
  // The approach already ends on the desk. Reuse its normal arrival without a second stop.
  fly.sec=.001;cam.fov=fly.next;cam.updateProjectionMatrix()
 }else world.focus()""")
s=s.replace(' elapsed=0;formed=false;handoff=0',''' elapsed=0;formed=false;handoff=0
 if(i){
  const start=stageOf(i,0)
  animate(i,start.ids,start.params)
 }''')
s=s.replace('const d=landing(1)\n if(!fly', 'const d=landing(1)\n if(!fly')
s=s.replace("  if(!formed&&","  if(!formed&&")
p.write_text(s)
for d in ['galeri/web','world']:
 p=Path(d)/'hall.js'
 s=p.read_text().replace(' function animate(t,progress,skim){',''' let aligned=0
 function animate(t,progress,skim,map=false,step=0){
  // The three axes settle into concentric rings under the map camera.
  aligned=T.MathUtils.damp(aligned,map?1:0,4,step)
  const level=T.MathUtils.smootherstep(aligned,0,1)''')
 s=s.replace('shell.rotation.set(.2*Math.sin(t*.32),t*.26,.45+.2*Math.sin(t*.39))','shell.rotation.set(.2*Math.sin(t*.32)*(1-level),t*.26+level*1.4,(.45+.2*Math.sin(t*.39))*(1-level))')
 s=s.replace('skins.forEach((s,i)=>{s.rotation.y=t*.082*i;s.position.y=1.42*Math.cos((i+.55)/19*PI)*(1+.14*(.5+.5*Math.sin(t*1.1)))})',"""skins.forEach((s,i)=>{
   const y=Math.cos((i+.55)/19*PI)
   s.rotation.y=t*.082*i+level*(i%2?-.9:.9)
   s.position.y=1.42*y*(1+.09*(.5+.5*Math.sin(t*1.1)))+.09*level*Math.sign(y)
  })""")
 s=s.replace('rings.forEach((r,i)=>{r.rotation.z=t*(i%2?-.17:.14);r.rotation.y=Math.sin(t*(.22+i*.065)+i*2.05)*1.43})',"""rings.forEach((r,i)=>{
   const u=T.MathUtils.smootherstep(aligned,i*.12,.76+i*.12)
   r.rotation.x=T.MathUtils.lerp([.32,-.55,.12][i],PI/2,u)
   r.rotation.y=Math.sin(t*(.22+i*.065)+i*2.05)*1.43*(1-u)
   r.rotation.z=t*(i%2?-.17:.14)+(i%2?-1:1)*u*1.45
  })""")
 p.write_text(s)
 p=Path(d)/'atrium.js'
 s=p.read_text().replace('cameraTick();tickObjects();tickLod();room.animate(clock,trained(),false)',"cameraTick();tickObjects();tickLod();room.animate(clock,trained(),false,page==='map',reduce?0:dt)")
 p.write_text(s)
p=Path('galeri/web/arcade.js')
s=p.read_text().replace("function discard(){\n if(transfer", "function discard(){\n if(!transfer&&selected?.s<0)worlds[-1]?.el.contentWindow?.portalMute?.(true)\n if(transfer")
s=s.replace('const GROW=1.27','const GROW=1.44')
p.write_text(s)
