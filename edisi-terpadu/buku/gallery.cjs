const fs=require('fs')
const path=require('path')
const esbuild=require('esbuild')
const dir=path.resolve(process.env.G||'../galeri','web')
const base=process.env.SITE||'../site'
const original=fs.readFileSync(dir+'/arcade.js','utf8')
const index=fs.readFileSync(base+'/index.html','utf8')
function bundle(contents){
 return esbuild.buildSync({stdin:{contents,resolveDir:dir,loader:'js'},alias:{'three/addons':path.dirname(require.resolve('three'))+'/../examples/jsm',three:require.resolve('three').replace('three.cjs','three.module.js'),'@admission':path.resolve('src/arrival.js')},
  bundle:true,loader:{'.glb':'base64','.woff2':'dataurl'},minify:true,target:'es2020',write:false}).outputFiles[0].text
}
const previous=fs.readFileSync(dir+'/walk.js','utf8')
if(!index.includes(previous))throw Error('This version of the corridor differs from the release')
let entry=original
function replace(a,b){
 if(!entry.includes(a))throw Error('Source does not contain '+a)
 entry=entry.replace(a,()=>b)
}
replace('let foyer,front=true',`import {admission} from '@admission'
let foyer,front=true,bookstand
const returning=()=>document.getElementById('return-clock')
function visitBook(){
 if(opening||flight||frame||tour)return
 if(!renderer||!front||!bookstand||reduce||buildCorridor){
  location.assign('/hukum-siber/')
  return
 }
 if(index.open)index.close()
 opening=true
 keys={};scroll=0;drag=hover=null
 calm()
 bookstand.enter(reduce,hud,renderer,()=>{
  opening=false
  tip.hidden=true
  canvas.focus()
  display()
 })
}
for(const a of document.querySelectorAll('a.cyber'))a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button>0)return
 if(renderer&&front&&!tour&&!flight&&!frame&&!buildCorridor&&!reduce){
  e.preventDefault();visitBook()
 }
})`)
replace(' world(-1);world(1)\n loading()',` if(returning())bookstand=admission(scene,cam)
 else{world(-1);world(1)}
 loading()`)
replace(' const hall=worlds[-1],book=worlds[1]',` const poster=returning()
 if(poster){
  if(!warmed||!bookstand)return
  el.hidden=true
  el.replaceChildren()
  pose(view(0,1.66,11.13,0,.045));baseLens()
  opening=true
  hud.hidden=true
  $('jump').hidden=false
  buildCorridor=null
  bookstand.returnBook(poster,formAisle,()=>{
   opening=false
   finishIntro()
   canvas.focus()
  }).catch(err=>{console.warn(err);poster.remove();directoryOnly()})
  return
 }
 const hall=worlds[-1],book=worlds[1]`)
replace('function directoryOnly(){',`function directoryOnly(){
 returning()?.remove()`)
replace(' const skip=$(\'skip\')',` if(!worlds[-1]&&!worlds[1]){world(-1);world(1)}
  const skip=$('skip')`)
replace("$('jump').onclick=()=>{",`$('jump').onclick=()=>{\n if(bookstand?.path)return bookstand.path.cancel()`)
replace('function cancelEntry(){',`function cancelEntry(){
 if(bookstand?.path)return bookstand.path.cancel()`)
replace('  placeGates(gates)\n','  placeGates(gates)\n  bookstand??=admission(scene,cam)\n')
replace(' return ray.intersectObjects(targets,false)'," if(front&&bookstand?.hit(ray.ray))return {book:true}\n return ray.intersectObjects(targets,false)")
replace("put('tip',code(d.s,d.i)","put('tip',d.book?'Buka Hukum Siber':code(d.s,d.i)")
replace('  if(d)spot(d.s,d.i)','  if(d?.book)visitBook()\n  else if(d)spot(d.s,d.i)')
replace(" if(opening&&e.code==='Escape'", " if(bookstand?.path&&e.code==='Escape')return bookstand.path.cancel()\n if(opening&&e.code==='Escape'")
replace(" if(e.code==='Digit2')return startCourse(1)", " if(e.code==='Digit2')return startCourse(1)\n if(e.code==='Digit3')return visitBook()")
replace('if(d)selected?read(d.s,d.i):spot(d.s,d.i)','if(d?.book)visitBook();else if(d)selected?read(d.s,d.i):spot(d.s,d.i)')
replace('studio.update(now,dt,transfer?null:flight?.path?selected:hover,','studio.update(now,dt,transfer||hover?.book?null:flight?.path?selected:hover,')
replace('lobby(false);hud.hidden=true;cue(view(0,1.66,2.58),1.92,0,display)',`lobby(false);cue(view(0,1.66,2.58),1.92,0,display)
   if(reduce){hud.hidden=true;return}
   const leaving=flight
   hud.inert=true
   $('cancel').animate({opacity:[0,1]},{duration:215,delay:179,fill:'backwards'})
   const fade=hud.animate({opacity:[1,0]},{duration:385,easing:'ease-in-out',fill:'both'})
   fade.onfinish=()=>{
    if(flight===leaving)hud.hidden=true
    hud.inert=false
    fade.cancel()
   }`)
replace(' if(transfer){now+=dt;crossing(dt);return}',` if(bookstand?.path){
  $('cancel').hidden=true
  if(mirror&&bookstand.path.forming)mirror.visible=false
  bookstand.path.tick(dt);renderer.render(scene,cam);return
 }
 bookstand?.update(dt,front&&!opening&&!flight&&!transfer&&!selected&&!tour&&(!buildCorridor||introTime>2.51),reduce,hover?.book)
 if(hover?.book&&bookstand.clearing){hover=null;tip.hidden=true}
 if(transfer){now+=dt;crossing(dt);return}`)
replace('Pilih pintu di kiri atau kanan, atau berjalan lurus untuk menjelajahi bab.','Pilih pintu di kiri atau kanan, atau buka buku Hukum Siber di tengah.')
const compiled=bundle(entry)
const transfer=`<script>
${fs.readFileSync("src/transfer.js","utf8").replace("export function","function")}
try{
 const back=performance.getEntriesByType('navigation')[0]?.type==='back_forward'
 const fromBook=Number(sessionStorage.getItem('hs:return')||(back&&sessionStorage.getItem('hs:back')))
 sessionStorage.removeItem('hs:return')
 sessionStorage.removeItem('hs:back')
 if(fromBook&&Date.now()-fromBook<30000&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const cover=timepiece('return-clock','/hukum-siber/renders/pulang.webp',fromBook)
  for(const name of ['city','welcome']){
   const link=document.createElement('link')
   link.rel='preload';link.as='script';link.href='/hukum-siber/sets/'+name+'.js'
   document.head.append(link)
  }
  setTimeout(()=>{
   if(!document.getElementById('loader')?.hidden)cover.remove()
  },20000)
 }
}catch{}
</script>`
// Both editions use the same desk controls and scenery. Preserve their existing
// loader, lesson data, model URLs and license when rebuilding the interface.
function buildHall(source,route){
 const original=fs.readFileSync(base+route,'utf8')
 const read=name=>fs.readFileSync(source+'/'+name,'utf8')
 const app=esbuild.buildSync({
  entryPoints:[source+'/atrium.js'],bundle:true,minify:true,write:false,target:'es2020',
  nodePaths:[path.resolve(require.resolve('three'),'../../..')],
  alias:{postprocessing:path.resolve(dir,'../../vendor/postprocessing/index.js')},
  loader:{'.glb':'base64'},logOverride:{'duplicate-object-key':'silent'}
 }).outputFiles[0].text
 const template=read('frame.htm')
 const start=original.indexOf('<script>window.book='),end=original.lastIndexOf('</script><script>')
 const loader=original.indexOf('<style>',original.indexOf('id="skipIntro"'))
 if(start<0||end<start||template.includes('__LOADER__')&&loader<0)throw Error('Unexpected Atrium template in '+route)
 return template.replace('__CSS__',()=>read('style.css')+fs.readFileSync(dir+'/../../css/atrium.css','utf8'))
  .replace('__LOADER__',()=>original.slice(loader,start).trimEnd())
  .replace('__DATA__',()=>original.slice(start+8,end))
  .replace('__APP__',()=>app.replaceAll('</script','<\\/script'))+original.slice(original.lastIndexOf('<!-- The MIT License'))
}
const hallURL=index.match(/window\.smki="([^"]+)"/)[1]
const hall=buildHall(dir,hallURL)
const hallName='/assets/hall-'+require('node:crypto').createHash('sha256').update(hall).digest('hex').slice(0,12)+'.html'
const output=index.replace(hallURL,hallName).replace('<body>','<body>'+transfer).replace(previous,()=>compiled.replaceAll('</script','<\\/script')).replace('Koridor 3D dua mata kuliah','Koridor Galeri XVII, SMKI, Hukum Siber, dan Etika Profesi')
for(const file of ['assets','atrium','vercel.json']){
 if(!fs.existsSync('build/'+file))fs.cpSync(base+'/'+file,'build/'+file,{recursive:true})
}
fs.writeFileSync('build/atrium/index.html',buildHall(dir+'/../../world','/atrium/index.html'))
fs.writeFileSync('build'+hallName,hall)
fs.writeFileSync('build/index.html',output)
console.log('Atrium',hallName)
console.log('Corridor',previous.length,'to',compiled.length)
