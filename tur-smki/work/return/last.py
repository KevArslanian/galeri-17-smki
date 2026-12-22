from pathlib import Path as P
import json,hashlib,re,shutil,os,sys
work=P(os.environ["W"])
src=work/'site'
dest=P('../galeri-17-smki')
assert json.loads((dest/'.vercel/project.json').read_text())['projectName']=='galeri-17-smki'
old=work/'return/deployed'
assert (dest/'index.html').read_bytes() == (old/'index.html').read_bytes()
assert (dest/'vercel.json').read_bytes()==(src/'vercel.json').read_bytes()
queue=['index.html','atrium/index.html']
seen=set()
while queue:
 f=queue.pop()
 if f in seen:continue
 seen.add(f)
 data=(src/f).read_bytes()
 if f.startswith('assets/'):
  assert hashlib.sha256(data).hexdigest()[:12] in f,f
 if f.endswith('.html'):
  queue.extend(m[1:] for m in re.findall(r'/assets/[a-zA-Z0-9_.-]+', data.decode()))
print('checked',len(seen),'files')
changes=[]
for f in sorted(seen):
 d=dest/f
 if d.exists() and d.read_bytes()==(src/f).read_bytes():continue
 assert not d.exists() or not f.startswith('assets/')
 changes.append(f)
print(changes)
if '--publish' in sys.argv:
 if not (old/'atrium.html').exists():shutil.copyfile(dest/'atrium/index.html',old/'atrium.html')
 for f in changes:shutil.copyfile(src/f,dest/f)
 for f in seen:assert (src/f).read_bytes()==(dest/f).read_bytes()
