from pathlib import Path as P
import os,subprocess,shutil
os.chdir(P(__file__).resolve().parent.parent.parent)
es=next(x for x in [P('node_modules/.bin/esbuild'),P(os.environ.get('ESBUILD','no-bin')),P(shutil.which('esbuild') or 'none')] if x.is_file())
base=P('galeri/web')
src=(base/'arcade.js').read_text().replace('if(document.hidden||frame','if(encoding||document.hidden||frame')+'\n'+(base/'portalfilm.js').read_text()
src=src.replace('if(source&&source.width&&source.height&&windowFX)req.hasImage=true','if(source&&source.width&&source.height&&windowFX){req.hasImage=true;captureStage(source)}')
(base/'record.js').write_text(src)
subprocess.run([str(es),str(base/'record.js'),'--bundle','--minify','--target=es2020','--outfile=galeri/web/record.min.js'],check=True)
html=P('galeri/index.html').read_text()
def safe_script(name):return (base/name).read_text().replace('</script',r'<\/script')
assert safe_script('walk.js') in html
P('galeri/portalfilm.html').write_text(html.replace(safe_script('walk.js'),safe_script('record.min.js')))
