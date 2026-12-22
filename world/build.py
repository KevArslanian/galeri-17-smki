from pathlib import Path as P
import json,base64,shutil,subprocess
root=P(__file__).resolve().parent.parent
import os,sys
sys.path.insert(0,str(root/'galeri/web'))
from entryway import entrance
os.chdir(root)
es=next(x for x in [P('node_modules/.bin/esbuild'),P(os.environ.get('ESBUILD','no-bin')),P.home()/'Documents/Codex/deepfake-self-diagnose/node_modules/esbuild/bin/esbuild',P(shutil.which('esbuild') or 'none')] if x.is_file())
subprocess.run([str(es),'world/atrium.js','--bundle','--minify','--target=es2020','--loader:.glb=base64','--alias:postprocessing=./vendor/postprocessing/index.js','--outfile=world/game.js'],check=True)
d={k:json.loads(P('data/'+k+'.json').read_text()) for k in ['annex','ucd','tasks']}
plan=json.loads(P('SMKI_V2.plan.json').read_text())
d.update({k:plan[k] for k in ['assets','sources']})
d['lesson']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/lesson').glob('*.json'))}
d['beats']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/beats').glob('*.json'))}
d['quiz']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/quiz').glob('*.json'))}
js='window.book='+json.dumps(d,ensure_ascii=False).replace('</','<\\/')+';window.models='+json.dumps({x.stem:base64.b64encode(x.read_bytes()).decode() for x in P('models').glob('*.glb') if x.stem!='Iris'})+';'
style=P('world/style.css').read_text()+P('css/atrium.css').read_text()
html=P('world/frame.htm').read_text().replace('__LOADER__',entrance('loading','Atrium SMKI')).replace('__CSS__',style).replace('__DATA__',js).replace('__APP__',P('world/game.js').read_text().replace('</script','<\\/script'))+'<!-- '+P('LICENSE-Three.txt').read_text()+' -->'
P('world/index.html').write_text(html)
P('../outputs').mkdir(exist_ok=True)
shutil.copyfile('world/index.html','../outputs/SMKI_Atrium_17.html')
