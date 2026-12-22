from pathlib import Path
f=Path('galeri/web/assembly.js')
s=f.read_text().replace('  parent.add(carrier);carrier.add(o)\n  const seat=bounds.setFromObject(o).getCenter(V()).applyMatrix4(local)','  const seat=bounds.setFromObject(o).getCenter(V()).applyMatrix4(local)\n  parent.add(carrier);carrier.add(o);carrier.updateWorldMatrix(false,true)')
s=s.replace('rig.key===\'B3\'?.29:.66',"""rig.key==='B3'?.14:.48""")
s=s.replace('desk?.197:1','desk?.222:1')
f.write_text(s)
