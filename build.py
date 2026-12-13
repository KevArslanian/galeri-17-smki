import json,base64,re,subprocess as sp,shutil
from pathlib import Path as P
p=P('SMKI_V2.plan.json');plan=json.loads(p.read_text())
es=next(x for x in [P('node_modules/.bin/esbuild'),P.home()/'Documents/Codex/deepfake-self-diagnose/node_modules/esbuild/bin/esbuild',P(shutil.which('esbuild') or 'none')] if x.is_file())
sp.run([str(es),'js/app.js','--bundle','--minify','--target=es2020','--outfile=app.bundle.js'],check=True)
data={x:json.loads(P('data/'+x+'.json').read_text()) for x in ('annex','ucd')}
d=P('data/tasks.json')
if not d.exists():
 tasks={}
 for key in ['tanyaklausul','tanyaannex5','latihan68']:
  text=P('../buku-saku-smki/sumber-teks/'+key+'/001.txt').read_text()
  if key=='tanyaklausul':
   tasks[key]=[]
   for block in re.split(r'(?m)^Klausul ',text)[1:]:
    for q in re.split(r'(?m)^\s*\d+\.\s+',block)[1:]:tasks[key].append('Klausul '+block.split()[0]+' · '+' '.join(q.split()))
  else:tasks[key]=[x.split('|')[1].strip() for x in text.splitlines() if re.match(r'^\s*\d+\s*\|',x)]
 d.write_text(json.dumps(tasks,ensure_ascii=False,indent=1))
data.update(tasks=json.loads(d.read_text()),assets=plan['assets'],sources=plan['sources'])
print({k:len(v) for k,v in data.items()})
html=P('template.htm').read_text().replace('__CSS__',P('css/style.css').read_text())
js='window.book='+json.dumps(data,ensure_ascii=False).replace('</','<\\/')+';'
P('index.html').write_text(html.replace('__DATA__',js).replace('__APP__','<script src="app.bundle.js"></script>'))
def encode(d,e):
 return json.dumps({x.stem:base64.b64encode(x.read_bytes()).decode() for x in P(d).glob('*.'+e)})
out=P('../outputs');out.mkdir(exist_ok=True)
(out/'Buku_SMKI_V2.html').write_text(html.replace('__DATA__',js+'window.prints='+encode('data','jpg')+';window.models='+encode('models','glb')+';window.posters='+encode('posters','jpg')+';').replace('__APP__','<script>'+P('app.bundle.js').read_text().replace('</script','<\\/script')+'</script><!--'+P('LICENSE-Three.txt').read_text()+P('vendor/WebGL-Scroll-Sync/LICENSE').read_text()+'-->'))
