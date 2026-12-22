from pathlib import Path as P
def edit(f,*pairs):
 p=P(f);s=p.read_text()
 for a,b in pairs:
  assert a in s,(f,a)
  s=s.replace(a,b)
 p.write_text(s)
for f in ['world/atrium.js','galeri/web/atrium.js']:
 edit(f,('import {modelBytes}', 'import {loadModel,mobile}'),
 ("const order=[0,1,7,2,6,3,5,4,8],parsed=order.map(i=>{const key=focusKey(i),buf=modelBytes(window.models[key]);delete window.models[key];return loader.parseAsync(buf,'')})",
 """const order=[0,1,7,2,6,3,5,4,8],parsed=order.map(i=>{
  const key=focusKey(i),model=loadModel(loader,window.models[key])
  delete window.models[key]
  return model
 })"""),
 ("const gl=await parsed[j]","const gl=(await parsed)[j]"),
 ("parsed=order.map(i=>{","parsed=Promise.all(order.map(i=>{"),
 ("return model\n })","return model\n }))"),
 ("const budget=grafisMode==='lancar'?2.1e6:3.6e6","const budget=mobile?(grafisMode==='lancar'?520000:880000):grafisMode==='lancar'?2.1e6:3.6e6"),
 ("grafisMode==='lancar'?1:1.75","grafisMode==='lancar'?1:mobile?1.35:1.75"))
edit("galeri/web/hall.js",("import {modelBytes}","import {loadModel}"),("new GLTFLoader().parseAsync(modelBytes(window.models.HW),'')","loadModel(new GLTFLoader(),window.models.HW)"))
edit("galeri/web/portal.js",("import {modelBytes}","import {loadModel}"),
 ("""  for(const [code,b64] of Object.entries(list)){
   gates[code]=rig(await loader.parseAsync(modelBytes(b64),''))
  }""","""  await Promise.all(Object.entries(list).map(async ([code,source])=>{
   gates[code]=rig(await loadModel(loader,source))
  }))"""))
edit('galeri/web/assembly.js',("import {modelBytes}","import {loadModel}"),(""" const bytes=modelBytes(window.models.Iris)
 delete window.models.Iris
 const {scene:rig,animations:[clip]}=await new GLTFLoader().parseAsync(bytes,'')""",""" const {scene:rig,animations:[clip]}=await loadModel(new GLTFLoader(),window.models.Iris)
 delete window.models.Iris"""))
edit("galeri/web/arcade.js",("import {modelBytes}","import {loadModel,mobile as phone}"),("const phone=innerWidth<780||matchMedia('(pointer:coarse)').matches\n",""),
 ("const parse=b64=>new GLTFLoader().parseAsync(modelBytes(b64),'')","const parse=source=>loadModel(new GLTFLoader(),source)"),
 ("const budget=grafis==='lancar'?2.1e6:3.6e6","const budget=phone?(grafis==='lancar'?520000:880000):grafis==='lancar'?2.1e6:3.6e6"),
 ("grafis==='lancar'?1:1.6","grafis==='lancar'?1:phone?1.35:1.6"),
 (" el.srcdoc=s>0?window.ethics:window.smki\n document.body.appendChild(el)\n return worlds[s]={el,s,ready:false,progress:0,want:null,armed:null}",""" const page=s>0?window.ethics:window.smki
 const w=worlds[s]={el,s,ready:false,progress:0,want:null,armed:null}
 if(page.startsWith('/assets/')){
  fetch(page).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(html=>{
   if(worlds[s]===w)el.srcdoc=html
  }).catch(()=>{
   if(worlds[s]!==w)return
   el.remove();delete worlds[s]
   if(transfer?.s===s||selected?.s===s){
    cancelEntry()
    $('failure').showModal()
   }
   loading()
  })
 }else el.srcdoc=page
 document.body.appendChild(el)
 return w"""),
 ("const W=Math.min(1600,source.width),H=Math.max(1,Math.round(source.height*W/source.width))","const scale=Math.min(1,(phone?1000:1600)/Math.max(source.width,source.height))\n const W=Math.max(1,Math.round(source.width*scale)),H=Math.max(1,Math.round(source.height*scale))"),
 ("if(!phone)world(-1)","if(!phone&&!window.smki.startsWith('/assets/'))world(-1)"),
 ("if(!w.ready||w.armed!==p.door||!w.shot){","if(!w.ready||w.armed!==p.door||!w.shot){"),
 ("if(w.ready&&performance.now()-p.waiting>4000)return reveal()","if(!w.ready&&w.progress!==p.progress){p.progress=w.progress;put('cancel','Membuka '+p.door+(p.progress?' · '+Math.round(p.progress*100)+'%':'')+' · Batalkan')}\n  if(w.ready&&performance.now()-p.waiting>4000)return reveal()"))
edit("galeri/web/arcade.htm",('<div id="shade">','<dialog id="failure"><form method="dialog"><p>Materi belum dapat dimuat. Periksa koneksi internet, lalu buka kembali pintunya.</p><button>Tutup</button></form></dialog>\n<div id="shade">'),
 ("</style></head>", """@media (pointer:coarse){
 #hud header,#hud footer{left:0;right:0;padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}
 #hud header{top:0;padding-top:max(6px,env(safe-area-inset-top))}
 #hud footer{bottom:0;padding-bottom:max(10px,env(safe-area-inset-bottom))}
 #hud button,#starts button,#close{min-height:44px}
 button{touch-action:manipulation}
}
#failure{max-width:min(380px,90vw);background:#171610;color:#f7ecd9}
</style></head>"""))
