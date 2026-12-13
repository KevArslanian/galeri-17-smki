from pathlib import Path as P
import json,base64,shutil,subprocess
root=P(__file__).resolve().parent.parent.parent
import os
os.chdir(root)
es=next(x for x in [P('node_modules/.bin/esbuild'),P(os.environ.get('ESBUILD','no-bin')),P(shutil.which('esbuild') or 'none')] if x.is_file())
subprocess.run([str(es),'galeri/web/atrium.js','--bundle','--minify','--target=es2020','--alias:postprocessing=./vendor/postprocessing/index.js','--outfile=galeri/web/game.js'],check=True)
d={k:json.loads(P('data/'+k+'.json').read_text()) for k in ['annex','ucd','tasks']}
plan=json.loads(P('SMKI_V2.plan.json').read_text())
d.update({k:plan[k] for k in ['assets','sources']})
d['lesson']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/lesson').glob('*.json'))}
d['beats']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/beats').glob('*.json'))}
js='window.book='+json.dumps(d,ensure_ascii=False).replace('</','<\\/')+';window.models='+json.dumps({x.stem:base64.b64encode(x.read_bytes()).decode() for x in P('models').glob('*.glb')})+';'
style=P('galeri/web/style.css').read_text()
html=P('galeri/web/frame.htm').read_text().replace('__CSS__',style).replace('__DATA__',js).replace('__APP__',P('galeri/web/game.js').read_text().replace('</script','<\\/script'))+'<!-- '+P('LICENSE-Three.txt').read_text()+' -->'
import re
base=P('galeri/web')
subprocess.run([str(es),str(base/'arcade.js'),'--bundle','--minify','--target=es2020','--outfile=galeri/web/walk.js'],check=True)
eth=P('galeri/etika.htm').read_text().replace('T.PCFSoftShadowMap','T.PCFShadowMap')
eth=re.sub(r'^<link [^>]*fonts\.[^>]*>|^<script type="importmap">[^\n]*','',eth,flags=re.M)
eth=re.sub(r'  const THREE_URL =[^\n]*\n  Promise.all\(\[import\(THREE_URL\)[^\n]*','  Promise.resolve(window.GALERI_LIB)',eth)
eth=eth.replace("const hashKey = location.hash.slice(1);","const hashKey = 'bab'+parent.chapter;")
eth=re.sub(r"history.replaceState\(null, '', [^;]+\);","void 0;",eth)
assert 'import(THREE_URL)' not in eth and 'window.GALERI_LIB' in eth
subprocess.run([str(es),str(base/'buku.js'),'--bundle','--minify','--target=es2020','--outfile=galeri/web/etika3d.js'],check=True)
eth=eth.replace('</head>','<script>'+ (base/'etika3d.js').read_text().replace('</script','<\\/script')+'</script></head>',1)
def embed(v):return json.dumps(v,ensure_ascii=False).replace('<','\\u003c')
data='window.plans='+P('galeri/ruang.json').read_text()+';window.ethics='+embed(eth)+';window.smki='+embed(html)+';'
game=(base/'arcade.htm').read_text().replace('__GALERY__',(base/'walk.js').read_text().replace('</script','<\\/script')).replace('__CONTENT__',data)
P('galeri/index.html').write_text(game)
P('../outputs').mkdir(exist_ok=True)
shutil.copyfile('galeri/index.html','../outputs/Galeri_17.html')
print(len(game))
