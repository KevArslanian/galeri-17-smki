from pathlib import Path
f=Path('galeri/web/atrium.js')
s=f.read_text()
a=s.index('// Side, height')
b=s.index('function assemble(',a)
s=s[:a]+"""// Start on the working side of each device, above flat documents and level with the vertical files.
const approaches=[null,[.92,2.23],[-1.05,3.89],[.88,2.61],
 [-.82,4.15],[1.03,2.74],[-.93,2.48],[.76,4.53]]
const neutral={pan:0,tilt:0,zoom:0,a:0,w:0}
function landing(p){
 if(!gateDesk)return atriumView(p)
 const u=T.MathUtils.smootherstep(p,.075,1),rise=Math.sin(PI*u)
 const [side,height]=approaches[gateDesk]
 const dock=deskView(gateDesk,neutral,neutral,neutral)
 const portrait=innerWidth/innerHeight<.8
 const a=side*(1-.54*u),radius=portrait?4.48:3.18
 const pos=point(gateDesk,Math.sin(a)*radius,height+.48*rise,Math.cos(a)*radius).lerp(dock.pos,u)
 const look=point(gateDesk,0,1.94+.16*rise,0).lerp(dock.look,u)
 return {pos,look,fov:lerp((portrait?76:56)+2*rise,dock.fov,u)}
}
"""+s[b:]
f.write_text(s)
f=Path('galeri/web/assembly.js')
s=f.read_text()
s=s.replace("  parts.push({carrier,offset,start,turn})","""  const seat=bounds.setFromObject(o).getCenter(V()).applyMatrix4(local)
  parts.push({carrier,offset,start,turn,seat})""")
s=s.replace('const v=V(c.x*.96,.48+.97*t,c.z*.67)','const v=V(c.x*.91,.31+.82*t,c.z*.67)').replace('joint(o,V(0,.37+.46*Math.sin(t*pi),0),.4+.25*t,0)',"""const cell=o.name.startsWith('B21_')
  const shift=cell?(i%5-2)*.055:0
  joint(o,V(shift,.29+.39*Math.sin(t*pi),0),.36+.29*t,0)""")
s=s.replace(' return p=>{\n  for(const {carrier,offset,start,turn} of parts){',""" const tracks=new T.BufferGeometry()
 const line=new T.BufferAttribute(new Float32Array(6*parts.length),3)
 tracks.setAttribute('position',line)
 const threads=new T.LineSegments(tracks,new T.LineBasicMaterial({color:0xff8a35,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 threads.frustumCulled=false;threads.visible=false;threads.layers.set(1)
 rig.root.parent.add(threads)
 const v=V()
 return p=>{
  threads.visible=p<.93
  threads.material.opacity=(rig.key==='B3'?.29:.66)*(1-smooth(p,.55,.93))
  parts.forEach(({carrier,offset,start,turn,seat},i)=>{""")
s=s.replace('   carrier.rotation.y=turn*a\n  }','''   carrier.rotation.y=turn*a
   line.setXYZ(2*i,seat.x,seat.y,seat.z)
   v.copy(seat)
   for(let o=carrier;o!==rig.root.parent;o=o.parent){
    if(o.userData.shift)v.add(o.userData.shift)
   }
   line.setXYZ(2*i+1,v.x,v.y,v.z)
  })
  line.needsUpdate=true''')
s=s.replace("  offset.applyMatrix4", "  const shift=offset.clone()\n  carrier.userData.shift=V()\n  offset.applyMatrix4")
s=s.replace("offset,start,turn,seat", "offset,start,turn,shift,seat")
s=s.replace('   v.copy(seat)','   carrier.userData.shift.copy(shift).multiplyScalar(a)\n   v.copy(seat)')
s=s.replace("const a=pi*i/72,b=", "const a=pi*i/72,b=")
f.write_text(s)
f=Path('galeri/web/hall.js')
s=f.read_text().replace('const light=smooth(.23,.87,p)','const light=smooth(.29,.87,p)**2')
s=s.replace('const stone=smooth(.37,.765,p)','const stone=smooth(.285,.742,p)').replace('const delay=.36+.17','const delay=.305+.17')
s=s.replace("   if(!q)s.at.makeScale(0,0,0)", """   if(q===1&&stone===1)s.at.copy(s.m)
   else if(!q)s.at.makeScale(0,0,0)""")
f.write_text(s)
