import os,json,re,io,gzip,struct
from pathlib import Path as P
from PIL import Image
dst=P(os.environ['W'])/'site'
refs=set()
for path in dst.rglob('*.html'):
 refs.update(re.findall(r'"/assets/([^"]+)"',path.read_text()))
actual=set(x.name for x in (dst/'assets').iterdir())
print('references',len(refs),'assets',len(actual),'diff',actual^refs)
assert refs==actual
def measure(buf):
 end=20+struct.unpack_from('<I',buf,12)[0];g=json.loads(buf[20:end])
 assert len(buf)==struct.unpack_from('<I',buf,8)[0]
 for v in g['bufferViews']:
  assert v.get('byteOffset',0)+v['byteLength']<=len(buf)-end-8
 size=0
 for i in g.get('images',[]):
  v=g['bufferViews'][i['bufferView']];p=v.get('byteOffset',0)+end+8
  im=Image.open(io.BytesIO(buf[p:p+v['byteLength']]))
  size+=im.size[0]*im.size[1]*4
  im.verify()
 return (len(g['meshes']),len(g.get('animations',[])),len(g['nodes']),len(g['accessors'])),size
data={}
for path in (dst/'assets').glob('*.gz'):
 raw=gzip.decompress(path.read_bytes());signature,tex=measure(raw)
 key=path.stem.split('-')[0]
 data.setdefault(key,[]).append((signature,tex,len(raw),path.stat().st_size))
for k,variants in data.items():assert len(set(v[0] for v in variants))==1
for label,group in [('gallery',[k for k in data if re.match('[SE]0[0-7]',k) or k in ['salon','facade','shutters']]),('atrium',[k for k in data if k in ['H','HW','Iris','F'] or re.match('B[1-7]',k)]),('etika',['KAMAR'])]:
 print(label,len(group))
 for func in [max,min]:
  print(func.__name__,'image bytes, GLBs, packed',*(sum(func(v[j] for v in data[k]) for k in group) for j in [1,2,3]))
