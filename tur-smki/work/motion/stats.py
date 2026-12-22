import json,struct
from pathlib import Path
b=Path('galeri/models/corridor/shutters.glb').read_bytes()
j=json.loads(b[20:20+struct.unpack_from('<I',b,12)[0]])
print(len(b),[(a['name'],len(a['channels'])) for a in j.get('animations',[])])
for m in j['meshes']:
 print(m['name'],sum(j['accessors'][p['indices']]['count']//3 for p in m['primitives']),sum(j['accessors'][p['attributes']['POSITION']]['count'] for p in m['primitives']))
