from pathlib import Path
f=Path('galeri/web/assembly.js')
s=f.read_text().replace("const arc=1.17*(1-t),r=6.55+3.6*t+1.42*crest", """const extra=T.MathUtils.clamp(5.35*innerHeight/innerWidth-6.7,0,3.9)
 const arc=1.17*(1-t),r=6.55+3.6*t+1.42*crest+extra*(1-t)""")
s=s.replace("const q=smooth(p,.14,.64),sink=smooth(p,.57,.76)","const q=T.MathUtils.clamp((p-.13)/.5,0,1),sink=smooth(p,.57,.76)")
s=s.replace('   desk.p.getWorldPosition(rotor.position)\n   rotor.position.y-=.04+.29*sink','   desk.g.getWorldPosition(rotor.position)\n   rotor.position.y+=1.09-.29*sink')
s=s.replace('rotor.rotation.y=(1-q)*1.22','rotor.rotation.y=(1-smooth(q,0,1))*1.22')
s=s.replace('  const shift=offset.clone()\n  carrier.userData.shift=V()','  const startPoint=seatInParent(o,parent)') if False else s
# Track the local destination through the live parent, including rotation and nested carriers.
s=s.replace('  const shift=offset.clone()\n  carrier.userData.shift=V()\n','')
s=s.replace('  parts.push({carrier,offset,start,turn,shift,seat})','  parts.push({carrier,offset,start,turn,seat,anchor:seat.clone().applyMatrix4(transform)})')
s=s.replace('  parts.forEach(({carrier,offset,start,turn,shift,seat},i)=>{','  rig.root.parent.updateWorldMatrix(true,false)\n  local.copy(rig.root.parent.matrixWorld).invert()\n  parts.forEach(({carrier,offset,start,turn,seat,anchor},i)=>{')
a=s.index('   carrier.userData.shift.copy(')
b=s.index('   line.setXYZ(2*i+1',a)
s=s[:a]+"""   carrier.updateWorldMatrix(true,false)
   v.copy(anchor).applyMatrix4(carrier.matrixWorld).applyMatrix4(local)
"""+s[b:]
s=s.replace('const v=V(c.x*.91,.31+.82*t,c.z*.67)','const v=V(c.x*.83,.24+.65*t,c.z*.59)')
f.write_text(s)
f=Path('galeri/web/hall.js')
s=f.read_text().replace('const start=t.i===0?.47:.29+', 'const start=t.i===0?.55:.29+')
s=s.replace('   t.g.rotation.y=(1-u)*.64','''   t.g.rotation.y=(1-u)*.64
   // Clear the hinges before seating the exhibit on its turntable.
   t.p.position.y=1.13+(t.i===desk&&desk?.47*(1-smooth(.435,.676,p)):0)''')
s=s.replace('t.i===desk&&desk?.47','desk&&t.i===desk ? .47')
f.write_text(s)
f=Path('galeri/web/atrium.js')
s=f.read_text().replace('side*(1-.54*u),radius=portrait?4.48:3.18','side*(portrait?.57:1)*(1-.54*u),radius=portrait?4.68:3.18').replace('1.94+.16*rise','2.19+.21*rise')
f.write_text(s)
