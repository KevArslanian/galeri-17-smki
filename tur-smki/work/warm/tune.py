from pathlib import Path as P
w=P('galeri/web')
p=w/'arcade.js'
s=p.read_text().replace("c.width=1024;c.height=Math.max(64,Math.round(c.width*h/w*1.49))","c.width=phone?(str.length<=4?256:512):1024;c.height=Math.max(64,Math.round(c.width*h/w*1.49))")
s=s.replace("const fraction=.22*gatesReady+(corridorReady?.08:0)+(warmed?.09:0)+.4*hall.progress+.2*book.progress\n progress(fraction,!warmed?'Menyiapkan koridor':!hall.ready?'Menyiapkan Atrium SMKI':'Menyiapkan ruang Etika')","""const fraction=.22*gatesReady+(corridorReady?.08:0)+(warmed?.09:0)+.4*hall.progress+.2*book.progress
 const stage=gatesReady<.6?'Menyiapkan koridor':hall.progress<.62?'Memuat koleksi SMKI':book.progress<.62?'Memuat ruang Etika':'Menyiapkan animasi'
 progress(fraction,stage)""")
s=s.replace('  placeGates(gates);windowFX.warm(scene,cam)','  placeGates(gates);windowFX.warm(scene,cam)\n  prepareAudio()')
s=s.replace("  requestAnimationFrame(()=>{warmed=true;loading()})","  requestAnimationFrame(()=>{warmed=true;loading()})")
s=s.replace('let audio=null\nwindow.galeriAudio=()=>audio','''let audio=null,unlocked=false
function prepareAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio||audio)return
 try{audio=new Audio()}catch{return}
 if(!unlocked&&audio.state==='running')audio.suspend().catch(()=>{})
}
window.galeriAudio=()=>unlocked?audio:null''')
s=s.replace("()=>{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio??=new Audio();if(audio.state!=='running')audio.resume().catch(()=>{})}","()=>{unlocked=true;prepareAudio();if(audio&&audio.state!=='running')audio.resume().catch(()=>{})}")
s=s.replace("if(skip","if(skip")
p.write_text(s)
p=w/'entryway.htm'
s=p.read_text()
s=s.replace('transform-style:preserve-3d;animation:driftIn 8s ease-in-out infinite alternate','transform-style:preserve-3d')
s=s.replace('animation:vanish .75s .24s ease-in-out both','''--x:calc(var(--size)/6 - 1px);--y:calc(var(--size)/4 - 1px);
 clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,calc(50% - var(--x)) calc(var(--mid) - var(--y)),calc(50% + var(--x)) calc(var(--mid) - var(--y)),calc(50% + var(--x)) calc(var(--mid) + var(--y)),calc(50% - var(--x)) calc(var(--mid) + var(--y)),calc(50% - var(--x)) calc(var(--mid) - var(--y)));
 animation:stepIn 1.1s .24s cubic-bezier(.52,0,.6,1) both''')
s=s.replace('@keyframes driftIn{from{transform:translateZ(calc(var(--size)*-.08))}to{transform:translateZ(calc(var(--size)*.035))}}\n','')
s=s.replace('animation:vanish .32s 1.03s both','animation:vanish .17s 1.18s both')
s=s.replace('86deg);opacity:0}12%,68%','86deg);opacity:0}12%,68%')
p.write_text(s)
p=w/'entryway.js'
s=p.read_text().replace(" entry.dataset.leaving='1'"," entry.dataset.leaving='1'\n document.getElementById('skip').hidden=true")
p.write_text(s)
p=w/'site_assets.py'
s=p.read_text().replace('            if max(image.size)>limit:',"""            # Keep printed material sharp. Lighting maps and timber only carry surface detail.
            name=images[i].get('name','')
            size=min(limit,384) if name.endswith(('_n','_mr','_normal','_rough','_oak','_walnut')) else limit
            if max(image.size)>size:""").replace('image.thumbnail((limit,limit)','image.thumbnail((size,size)').replace("KAMAR.glb'),896","KAMAR.glb'),640")
p.write_text(s)
p=P('world/atrium.js')
s=p.read_text().replace(" warmAll();tickLod();draw()"," warmAll()\n if(reduce){tickLod();draw()}else setIntro(0)")
p.write_text(s)
