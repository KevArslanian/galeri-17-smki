from pathlib import Path as P
import json,base64,shutil,subprocess,sys
root=P(__file__).resolve().parent.parent.parent
import os
os.chdir(root)
sys.path.insert(0,str(root/'galeri/web'))
from entryway import entrance
es=next(x for x in [P('node_modules/.bin/esbuild'),P(os.environ.get('ESBUILD','no-bin')),P(shutil.which('esbuild') or 'none')] if x.is_file())
subprocess.run([str(es),'galeri/web/atrium.js','--bundle','--minify','--target=es2020','--loader:.glb=base64','--alias:postprocessing=./vendor/postprocessing/index.js','--outfile=galeri/web/game.js'],check=True)
d={k:json.loads(P('data/'+k+'.json').read_text()) for k in ['annex','ucd','tasks']}
plan=json.loads(P('SMKI_V2.plan.json').read_text())
d.update({k:plan[k] for k in ['assets','sources']})
d['lesson']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/lesson').glob('*.json'))}
d['beats']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/beats').glob('*.json'))}
d['quiz']={x.stem:json.loads(x.read_text()) for x in sorted(P('data/quiz').glob('*.json'))}
js='window.book='+json.dumps(d,ensure_ascii=False).replace('</','<\\/')+';window.models='+json.dumps({x.stem:base64.b64encode(x.read_bytes()).decode() for x in P('models').glob('*.glb') if x.stem!='Iris'})+';'
style=P('galeri/web/style.css').read_text()+P('css/atrium.css').read_text()
html=P('galeri/web/frame.htm').read_text().replace('__CSS__',style).replace('__DATA__',js).replace('__APP__',P('galeri/web/game.js').read_text().replace('</script','<\\/script'))+'<!-- '+P('LICENSE-Three.txt').read_text()+' -->'
import re
base=P('galeri/web')
subprocess.run([str(es),str(base/'arcade.js'),'--bundle','--minify','--target=es2020','--loader:.glb=base64','--outfile=galeri/web/walk.js'],check=True)
eth=P('galeri/etika.htm').read_text().replace('T.PCFSoftShadowMap','T.PCFShadowMap')
eth=re.sub(r'^<link [^>]*fonts\.[^>]*>|^<script type="importmap">[^\n]*','',eth,flags=re.M)
eth=re.sub(r'  const THREE_URL =[^\n]*\n  Promise.all\(\[import\(THREE_URL\)[^\n]*','  Promise.resolve(window.GALERI_LIB)',eth)
eth=eth.replace("if (A) ac = new A();","if (A) ac = parent.galeriAudio?.() || new A();")
eth=eth.replace("const hashKey = location.hash.slice(1);","const hashKey = 'bab'+parent.chapter;")
eth=re.sub(r"history.replaceState\(null, '', [^;]+\);","void 0;",eth)
eth=eth.replace("new window.GALERI_LIB[2]().parseAsync(bytes(parent.kamar), '')","window.loadGalleryModel(new window.GALERI_LIB[2](),parent.kamar)")
assert 'window.loadGalleryModel' in eth
assert 'import(THREE_URL)' not in eth and 'window.GALERI_LIB' in eth
subprocess.run([str(es),str(base/'buku.js'),'--bundle','--minify','--target=es2020','--loader:.glb=base64','--outfile=galeri/web/etika3d.js'],check=True)
eth=eth.replace('</head>','<script>'+ (base/'etika3d.js').read_text().replace('</script','<\\/script')+'</script></head>',1)
eth=eth.replace('<div id="loader">Menyiapkan meja belajar</div>', '')
eth=eth.replace("intro = { t0: performance.now() + 350, dur: 4800 };","intro = { t0: Infinity, dur: 3200, walk: true }; window.portalSeek = s => { window.portalU = s * 1000 / intro.dur; busyUntil = Math.max(busyUntil, performance.now() + 200); cancelAnimationFrame(raf); loop(performance.now()); }; window.portalEnter = () => { if (document.body.classList.contains('no3d')) { endIntro(); for (const el of document.querySelectorAll('.bar, #sheet')) el.style.opacity=''; return; } for (const el of document.querySelectorAll('.bar, #sheet')) { if (el.id === 'sheet' && intro) continue; el.style.opacity=''; el.animate([{opacity:0},{opacity:1}],{duration:reduce?0:530,delay:reduce?0:260,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}); } window.portalHold=false; if(intro) intro.t0=reduce ? -Infinity : performance.now()-(window.portalU||0)*intro.dur; wake(3400); }; window.portalArm = () => { studyPhase = window.prepareStudy(room,desk,props,book); for (const el of document.querySelectorAll('.bar, #sheet')) el.style.opacity=0; window.portalHold=false; window.portalU=0; uyaw = upitch = 0; uzoom = 1; intro = { t0: Infinity, dur: 3200, walk: true }; document.body.classList.add('flying'); wake(150); }; window.portalRedraw = () => { R.render(scene, cam); parent.portalShot?.(window, R.domElement); };")
eth=eth.replace("canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });","")
eth=eth.replace('room.add(g.scene);\n      const n = k =>', 'parent.portalProgress?.(window,.62); room.add(g.scene);\n      const n = k =>')
eth=eth.replace('const warm = () => {','const warm = () => { parent.portalProgress?.(window,.85);')
eth=eth.replace("roomReady.then(() => (R.compileAsync", "let studyPhase; roomReady.then(() => { studyPhase = window.prepareStudy(room,desk,props,book); }).then(() => (R.compileAsync")
eth=eth.replace('if (intro.walk) walkE = e;', '''if (intro.walk) {
          walkE = p*p*(3-2*p);
          studyPhase.value = reduce ? 1 : p;
          lamp.shadow.intensity = smooth(.68,.9,p);
          if (intro.t0 !== Infinity) sheetEl.style.opacity = smooth(.72,.88,p);
        }''')
eth=eth.replace("if (active || !shadowTick) R.shadowMap.needsUpdate = true;", "if (lamp.shadow.intensity > 0 && (active || !shadowTick)) R.shadowMap.needsUpdate = true;")
eth=eth.replace("endIntro = () => { intro = null;", "endIntro = () => { if (studyPhase) studyPhase.value = 1; lamp.shadow.intensity = 1; sheetEl.style.opacity = ''; intro = null;")

eth=eth.replace("fire('stage:ready');","window.warmStage=true; window.portalHold=true; fire('stage:ready'); parent.portalLoaded?.(window);")
eth=eth.replace("on3d = false; btn3d.disabled","parent.portalLoaded?.(window); on3d = false; btn3d.disabled")
# Lay out the contents during loading without playing audio or overwriting the last page read.
eth=eth.replace('else { chrome(PAGES[0]); }', "else { cur = 0; document.body.classList.remove('cover'); mount(PAGES[cur]); chrome(PAGES[cur]); }")
# A hidden book cannot finish a page turn until the portal starts drawing it.
eth=eth.replace('if (!W) { W = buildWorld(n);', 'if (W && n !== WN && !d.turn && frameElement?.inert) { dropPageScene(); dropWorld(W); W = station = null; } if (!W) { W = buildWorld(n);')
eth=eth.replace("setTimeout(() => document.body.classList.add('ready'), 6000);","window.portalGo = n => { const k = n === 0 ? 'daftar-isi' : 'bab' + n, i = PAGES.findIndex(p => p.key === k); if (i < 0) return; if (document.body.classList.contains('cover')) openBook(k); else if (i !== cur) go(i, { instant: true }); if (!document.body.classList.contains('no3d')) window.portalArm?.(); };")
eth=eth.replace("if (!on || !visible || document.hidden)", "if (!on || ((!visible || document.hidden) && !window.warmStage))")
eth=eth.replace("if (!on || ((!visible || document.hidden) && !window.warmStage))", "if (window.portalHold || !on || document.hidden || (!visible && !window.warmStage))")
assert 'Menyiapkan meja belajar' not in eth and eth.count('parent.portalLoaded?.(window)')==2 and 'window.portalGo = n' in eth and 'window.portalHold ||' in eth and 'window.portalArm = ' in eth
eth=eth.replace('const p = clamp((now - intro.t0) / intro.dur, 0, 1)','const p = (intro.t0===Infinity ? (window.portalU||0) : clamp((now - intro.t0) / intro.dur, 0, 1))')
eth=eth.replace('      raf = requestAnimationFrame(loop);\n    }\n    new IntersectionObserver','      if(intro && intro.t0===Infinity){parent.portalShot?.(window,R.domElement);last=0;return;}\n      raf = requestAnimationFrame(loop);\n    }\n    new IntersectionObserver')
assert 'if(intro && intro.t0===Infinity){parent.portalShot?.(window,R.domElement);last=0;return;}' in eth and 'window.portalRedraw = ' in eth
# Inside the gallery the book's own bar carries the way back and the graphics switch, so the gallery lays none over it.
# A switch press is replayed as a storage event, which the book already answers by resetting its resolution.
eth=eth.replace('if (!canvas || !window.WebGLRenderingContext) return fail();', "if (!canvas || !canvas.getContext('webgl2', {antialias:true,powerPreference:'high-performance'})) return fail(); canvas.addEventListener('webglcontextlost', () => fail(), {once:true});")
# WebKit drops the transformed text and Gecko skews its corners. Keep the live desk beside a flat reading pane there.
eth=eth.replace("innerWidth >= 760 && innerWidth / innerHeight > .85", "innerWidth >= 1000 && innerHeight >= 620 && innerWidth / innerHeight > .85 && /(?:Chrome|Chromium)[/]/.test(navigator.userAgent)")
eth=eth.replace("$('#pg-where').innerHTML = pg.bab ?", "$('#pg-where').innerHTML = pg.bab && pg.kind !== 'opener' ?")
eth=eth.replace('<header class="bar">','<header class="bar"><button class="bar-back" id="btn-galeri" aria-label="Kembali ke koridor galeri">← Galeri</button>',1)
eth=eth.replace('<nav class="bar-actions" aria-label="Alat">','<nav class="bar-actions" aria-label="Alat"><span class="grafis" role="group" aria-label="Mode grafis"><button data-grafis="imersif">Super imersif</button><button data-grafis="lancar">Lancar</button></span>',1)
eth=eth.replace('</head>','<style>.bar-back{min-height:40px;padding:0 12px 0 4px;border:0;background:none;font-size:14px;font-weight:600;white-space:nowrap}.bar-back:hover{color:oklch(0.86 0.09 70)}.bar-actions .grafis{display:flex;border:1px solid oklch(1 0 0 / .16);border-radius:8px;overflow:hidden;margin-right:4px}.bar-actions .grafis button{border:0;border-radius:0;background:oklch(0.2 0.014 50 / .7);white-space:nowrap}.bar-actions .grafis [aria-pressed=true]{background:oklch(0.93 0.02 75);color:oklch(0.18 0.014 50)}@media(max-width:700px){.bar-actions .grafis button{padding:0 8px;font-size:12px}}</style></head>',1)
eth=eth.replace('</head>', '''<style>
.no3d .bar .grafis,.no3d .bar #btn-3d:disabled{display:none}
.pager .where,#stage-tip{color:#fff3dd;background:#261b15eb;padding:8px 10px;border-radius:5px}
.pager .where b{color:inherit}
@media(max-width:740px){
 .bar{flex-wrap:wrap;height:auto;gap:0 4px;padding-inline:10px;background:#251911}
 .bar-actions{display:contents}
 .bar .bar-title{flex:1;min-width:110px}
 .bar .bar-actions .grafis{margin:0}
 .bar .bar-actions button{padding-inline:7px;min-height:36px}
 .bar .bar-actions .grafis button{min-width:0;font-size:12px;padding-inline:6px}
 #btn-sound{margin-right:auto}
 #sound-panel{top:92px}
 body.no3d{--stage-h:112px}
}
@media(max-width:560px){
 .bar{padding-bottom:5px}
 .bar .bar-actions .grafis{order:0}
 .bar-title{justify-content:center}
 .bar-title b{font-size:13px}
 .bar .bar-actions button{font-size:13px;flex:1}
 .bar .bar-actions .grafis button{flex:none}
 .bar .bar-actions #btn-close{margin-left:auto}
}
@media(max-width:354px){.bar .bar-actions .grafis button{font-size:11px;padding-inline:4px}.bar .bar-title{min-width:95px;padding:3px}}
</style></head>''',1)
eth=eth.replace('</body>','<script>{const key="galeri-grafis",mark=()=>{let m;try{m=localStorage.getItem(key)}catch{}m=m==="lancar"||m==="imersif"?m:matchMedia("(pointer: coarse)").matches||innerWidth<820?"lancar":"imersif";for(const b of document.querySelectorAll(".grafis button"))b.setAttribute("aria-pressed",b.dataset.grafis===m)};for(const b of document.querySelectorAll(".grafis button"))b.onclick=()=>{try{localStorage.setItem(key,b.dataset.grafis)}catch{}dispatchEvent(new StorageEvent("storage",{key}))};addEventListener("storage",e=>{if(e.key===key)mark()});mark();document.getElementById("btn-galeri").onclick=()=>parent.galeriBack?.()}</script></body>',1)
assert eth.count('id="btn-galeri"')==1 and eth.count('class="grafis"')==1
eth=eth.replace('cam.position.copy(camPos); cam.lookAt(aimS);','cam.position.copy(camPos); cam.lookAt(aimS); if(walkE>=0 && !reduce)cam.rotateZ(.017*Math.sin(walkE*6.283185)*Math.sin(walkE*Math.PI));')
eth=eth.replace("setTimeout(() => { measure(); openBook(false); }, 30);","queueMicrotask(() => { measure(); openBook(true); });")
def embed(v):return json.dumps(v,ensure_ascii=False).replace('<','\\u003c')
# BENCH.glb stays on disk from the old garden route; Etika doors now open straight into the study room.
gates={x.stem:base64.b64encode(x.read_bytes()).decode() for x in sorted(P('galeri/models/gate').glob('*.glb')) if x.stem!='BENCH'}
assert len(gates)==15 and 'S00' in gates,sorted(gates)
# Only the surfaces still drawn as boxes (vault, floor, portico) need the tileable sets; facades and rooms carry their own.
cor=P('galeri/models/corridor');scale=json.loads((cor/'tex/scale.json').read_text())
corridor={'shutters':base64.b64encode((cor/'shutters.glb').read_bytes()).decode(),'facade':base64.b64encode((cor/'facade.glb').read_bytes()).decode(),'salon':base64.b64encode((cor/'salon.glb').read_bytes()).decode(),
 'tex':{n:[base64.b64encode((cor/'tex'/(n+'_albedo.jpg')).read_bytes()).decode(),scale[n]] for n in ['floor','tile','brass','bronze','basalt','walnut','teak']}}
data='window.plans='+P('galeri/ruang.json').read_text()+';window.gates='+json.dumps(gates)+';window.corridor='+json.dumps(corridor)+';window.kamar='+json.dumps(base64.b64encode(P('galeri/models/kamar/KAMAR.glb').read_bytes()).decode())+';window.kamarEntry='+json.dumps(base64.b64encode(P('galeri/models/kamar/ENTRY.glb').read_bytes()).decode())+';window.ethics='+embed(eth)+';window.smki='+embed(html)+';'
game=(base/'arcade.htm').read_text().replace('__LOADER__',entrance('loader','Galeri XVII')).replace('__GALERY__',(base/'walk.js').read_text().replace('</script','<\\/script')).replace('__CONTENT__',data)
P('galeri/index.html').write_text(game)
P('../outputs').mkdir(exist_ok=True)
shutil.copyfile('galeri/index.html','../outputs/Galeri_XVII_Serambi.html')
print(len(game))
if os.environ.get('SITE_DIR'):
 from site_assets import publish
 publish(os.environ['SITE_DIR'],game,html,eth,gates,corridor)
