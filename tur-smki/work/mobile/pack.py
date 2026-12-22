import hashlib,os,sys
from pathlib import Path as P
sys.path.insert(0, str(P('galeri/web').resolve()))
from site_assets import compact
root=P(os.environ['W'])/'mobile'
for pattern,limit in [('galeri/models/gate/*.glb',640),('galeri/models/corridor/*.glb',512),('galeri/models/kamar/*.glb',896),('models/*.glb',960)]:
 for path in sorted(P('.').glob(pattern)):
    if path.stem=='BENCH':continue
    buf=path.read_bytes()
    out=compact(buf,limit)
    (root/path.name).write_bytes(out)
    print(path.name,len(buf),len(out),flush=True)
