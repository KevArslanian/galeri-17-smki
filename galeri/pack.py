from pathlib import Path as P
import zipfile,json
import os
os.chdir(P(__file__).resolve().parent.parent)
out=P('../outputs')
f=out/'Semilir_Studio.zip'
data=json.loads(P('galeri/ruang.json').read_text())
assert len(data['B'])==18637
groups={a[0] for a in data['B']}
for i in range(1,8):
 for s in 'ES':
  code=s+'0'+str(i)
  assert {'Facade.'+code,'Salon.'+code,'Emblem.'+code,'Door.'+code+'.-1','Door.'+code+'.1'}<=groups
 assert P('models/B%d.glb'%i).is_file()
 assert 'BAB[%d] ='%i in P('galeri/etika.htm').read_text()
 assert P('data/lesson/%d.json'%i).is_file()
zfiles=[]
for pattern in ['galeri/*.blend','galeri/arsitek.py','galeri/galeri_blender.py','galeri/ruang.json','galeri/etika.htm','galeri/Selasar.png','galeri/Etika.png','galeri/Detail.png','galeri/web/*.py','galeri/web/*.js','galeri/web/*.htm','galeri/web/*.css','js/rig.js','js/labs.js','js/identity.js','js/data/*.js','js/logic/*.js','vendor/maath/**/*','vendor/postprocessing/*','vendor/n8ao/*','models/*.glb','data/**/*.json','LICENSE-Three.txt','SMKI_V2.plan.json','qa/logic.test.mjs','studio/tex/*','studio/rooms/*.py','studio/lib/*.py','studio/build.py','studio/build/*.json','studio/tex*.py','studio/B?.blend','studio/H.blend','studio/F.blend']:
 zfiles.extend(p for p in P('.').glob(pattern) if p.is_file() and not p.name.startswith('.') and p.name not in ['game.js','walk.js','record.js','record.min.js','etika3d.js'])
with zipfile.ZipFile(f,'w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
 for p in sorted(set(zfiles)):z.write(p)
 z.write('galeri/README.md','README.md')
 for filename in ['Galeri_17_Semilir.html','Semilir_E07.mp4','Galeri_17_Tur.mp4','Taman_E07.png']:z.write(out/filename,filename)
 pkg=json.loads(P('package.json').read_text());pkg['scripts']={'build':'python3 galeri/web/build.py','test':'node --test qa/logic.test.mjs'}
 z.writestr('package.json',json.dumps(pkg,indent=2))
with zipfile.ZipFile(f) as z:
 assert not z.testzip()
 print('14 rooms verified',len(z.namelist()),f.stat().st_size)

