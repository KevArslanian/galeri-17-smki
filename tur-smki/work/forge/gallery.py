from pathlib import Path
import os
w=Path(os.environ['W'])/'forge'
f=Path('galeri/web/atrium.js')
s=(w/f).read_text()
s="import {atriumView,exhibit} from './assembly.js'\n"+s
s=s.replace('const far=!(page===\'inspect\'&&k===i)&&cam','const far=!(page===\'inspect\'&&k===i)&&!(window.portalHold&&gateDesk===i)&&cam')
s=s.replace('  if(k===i)showPart()','  if(i>0&&i<8)objects[i].assemble=exhibit(r)\n  if(k===i)showPart()')
s=s.replace(' if(parent.portalLoaded){\n  warmAll()', ' await room.ready\n if(!room)return\n if(parent.portalLoaded){\n  warmAll()')
s=s.replace('let gateDesk=0,elapsed=0,formed=false,handoff=0','let gateDesk=0,elapsed=0,formed=false,stage=0\nconst handoff=.115')
s=s.replace(' elapsed=0;formed=false;handoff=0',' elapsed=0;formed=false;stage=0')
s=s.replace(' k=-1;mode(\'free\');gateDesk=i;',""" objects[gateDesk]?.assemble?.(1)
 k=-1;mode('free');gateDesk=i;""")
a=s.index('function landing(p){')
b=s.index('window.portalLatch',a)
s=s[:a]+"""function landing(p){
 if(!gateDesk)return atriumView(p)
 const u=T.MathUtils.smootherstep(p,.055,1),rise=Math.sin(PI*u)
 const [side,height,bend]=approaches[gateDesk]
 const dock=deskView(gateDesk,neutral,neutral,neutral)
 const angle=room.terminals[gateDesk].angle,up=V(0,1,0)
 const portrait=innerWidth/innerHeight<.8
 const pos=V(side,height,-3.76).applyAxisAngle(up,angle).lerp(dock.pos,u)
 pos.add(V(bend*rise,.57*rise,0).applyAxisAngle(up,angle))
 const look=V(side*.12,2.12,-8.68).applyAxisAngle(up,angle).lerp(dock.look,u)
 look.y+=.33*rise
 return {pos,look,fov:lerp((portrait?78:61)+5*rise,dock.fov,u)}
}
function assemble(p,step,copy){
 dt=step;if(!reduce)clock+=step
 room.animate(clock,trained(),false)
 room.form(p,gateDesk)
 const d=landing(p)
 cam.position.copy(d.pos);cam.lookAt(d.look);cam.rotateZ(.036*Math.sin(2*PI*p)*Math.sin(PI*p))
 cam.fov=d.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 tickObjects();objects[gateDesk]?.assemble?.(p);tickLod();draw()
 if(copy)parent.portalShot(window,world)
}
window.portalSeek=(t,span,tail)=>{
 const step=clamp(Math.abs(t-elapsed),0,.095);elapsed=t
 if(!formed&&t>0){formed=true;sfx.play('form',span+tail)}
 assemble(handoff*clamp(t/span,0,1),step,true)
}
"""+s[b:]
s=s.replace(' assemble(lerp(handoff,1,p),step,copy)',""" if(stage===0&&p>.21){stage=1;sfx.play('mech',gateDesk)}
 if(stage===1&&p>.56){stage=2;sfx.play('stamp')}
 assemble(lerp(handoff,1,p),step,copy)""")
s=s.replace('window.portalEnter=()=>{','window.portalEnter=(skip=false)=>{').replace(' if(reduce)assemble(1,0,false)',' if(reduce||skip)assemble(1,0,false)')
f.write_text(s)
f=Path('galeri/web/arcade.js')
s=(w/f).read_text()
s=s.replace('function reveal(){','function reveal(skip=false){').replace('w.el.contentWindow.portalEnter?.()',"""$('jump').hidden=true
 w.el.contentWindow.portalEnter?.(skip)""")
s=s.replace('function discard(){',"""function discard(){
 $('jump').hidden=true""")
s=s.replace("const GROW=1.44","""const duration=door=>door==='S00'?4.45:3.36
$('jump').onclick=()=>{
 if(transfer?.grow!=null&&!transfer.reverse)reveal(true)
}""")
s=s.replace("p.grow+dt*(p.reverse?-1.6:1)/GROW","p.grow+dt*(p.reverse?-1/1.83:1/duration(p.door))")
s=s.replace("p.grow=0;w.el.className='forming'","p.grow=0;$('jump').hidden=false;w.el.className='forming'")
s=s.replace('p.door),GROW)','p.door),duration(p.door))').replace('door),GROW)','door),duration(door))')
f.write_text(s)
f=Path('galeri/web/arcade.htm')
s=(w/f).read_text().replace('#cancel,#end{','#jump,#cancel,#end{').replace('#loader{touch-action:none}',"""#jump{right:auto;left:max(16px,env(safe-area-inset-left))}
#loader{touch-action:none}""").replace('<button id="cancel" hidden>', '<button id="jump" hidden>Lewati animasi</button>\n<button id="cancel" hidden>')
f.write_text(s)
