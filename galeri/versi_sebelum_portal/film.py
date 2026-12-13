from pathlib import Path as P
import os,subprocess,shutil
os.chdir(P(__file__).resolve().parent.parent.parent)
es=next(x for x in [P('node_modules/.bin/esbuild'),P(os.environ.get('ESBUILD','no-bin')),P(shutil.which('esbuild') or 'none')] if x.is_file())
base=P('galeri/web')
src=(base/'arcade.js').read_text().replace('if(document.hidden||frame','if(encoding||document.hidden||frame')+'\n'+(base/'film.js').read_text()
(base/'record.js').write_text(src)
subprocess.run([str(es),str(base/'record.js'),'--bundle','--minify','--target=es2020','--outfile=galeri/web/record.min.js'],check=True)
html=(base/'arcade.htm').read_text().replace('__GALERY__',(base/'record.min.js').read_text().replace('</script','<\\/script')).replace('__CONTENT__','window.plans='+P('galeri/ruang.json').read_text())
P('galeri/rekam.html').write_text(html)
