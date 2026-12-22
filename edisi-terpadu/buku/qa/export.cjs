const {chromium}=require('playwright')
const fs=require('fs'),esbuild=require('esbuild')
const target='renders/'+(process.env.ROOM?'ruang-':'')
fs.mkdirSync('renders/',{recursive:true})
const book=JSON.parse(fs.readFileSync('src/book.js','utf8').slice(13))
const graph=fs.readFileSync('src/main.js','utf8')+`
import {pages} from './pages.js'
import {linksByTopic} from './notes.js'
import {frameName} from './frames.js'
window.pages=pages
window.variants=no=>{
 const p=pages[no]
 const steps=new Set([0])
 if(!p.k)steps.add(linksByTopic[p.n-1][p.i][1]).add(linksByTopic[p.n-1][p.i][3])
 for(const step of steps){
  const a=trial(p,step)
  const next=a.buttons.map(([,v])=>v).concat(Object.values(a.hit))
  for(const v of next)if(typeof v==='number')steps.add(v)
 }
 if(p.k===2){
  const configs=p.i>2?Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0')):['0',...'ABCD','vA','vB','vC','vD']
  return [...configs.map(k=>[0,k,p.no+'-0-'+k]),[1,'',p.no+'-1']]
 }
 return Array.from(steps).sort((a,b)=>a-b).map(n=>[n,'',frameName(p,n)])
}
window.renderFrame=async(no,step,k,zoom)=>{
 const p=pages[no]
 if(state.page!==p){
  await space.prepare(p)
  setup(p)
 }
 state.mode=zoom?'zoom':'read'
 window.mark=null
 state.step=step
 if(p.k===2){
  if(p.i>2)for(let j=0;j<3;j++)save(keyFor(p,'nilai')+'-'+j,k[j]||'0')
  else{
   save(keyFor(p,'pilihan'),k.length===2?k[1]:'')
   save(keyFor(p,'sementara'),k.length===1&&k!=='0'?k:'')
  }
 }
 update()
 state.compact=true
 document.body.classList.toggle('zoom',zoom)
 space.initialize(p)
 const canvas=el('world')
 return [frameName(p,step),canvas.toDataURL('image/webp',zoom?.802:.881).split(',')[1],window.mark]
}
window.landscape=()=>{
 space.layout()
 const canvas=el('world')
 const pins=Array.from(document.querySelectorAll('.stop')).map(e=>[+(parseFloat(e.style.left)/innerWidth).toFixed(5),+(parseFloat(e.style.top)/innerHeight).toFixed(5)])
 return [frameName(state.page,0),canvas.toDataURL('image/webp',.893).split(',')[1],pins]
}`
const surfaces={name:'paper-background',setup(build){
 build.onLoad({filter:/\/(popups|binder|stage)\.js$/},({path})=>{
  const source=fs.readFileSync(path,'utf8')
   .replaceAll('alpha:false','alpha:true')
   .replace('shadeEdges(space)\n const right','renderer.setClearColor(0,0)\n const right')
   .replace('space.add(root,lamp,','space.add(lamp,')
   .replace(' const was=trace.hidden',' window.mark=[+u.toFixed(5),+v.toFixed(5),name,!!title]\n const was=trace.hidden')
  return {contents:source}
 })
}}
;(async()=>{
const bundle=(await esbuild.build({plugins:process.env.ROOM?[]:[surfaces],stdin:{contents:graph,resolveDir:process.cwd()+'/src',loader:'js'},bundle:true,loader:{'.geojson':'json'},format:'iife',target:'es2020',minify:true,write:false,alias:{postprocessing:'./vendor/postprocessing.js'}})).outputFiles[0].contents
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const errors=[]
 try{
 const p=await b.newPage({viewport:{width:897,height:750},reducedMotion:'reduce'})
 p.setDefaultTimeout(30000)
 p.on('pageerror',e=>{console.log('ERROR',e.message,e.stack?.slice(0,255));errors.push(e.message)})
 p.on('console',e=>{if(e.type()==='error')console.log('ERROR',e.text().slice(-270))})
 await p.addInitScript(()=>{localStorage.setItem('galeri-grafis','imersif')})
 await p.route('**/app.js',r=>r.fulfill({contentType:'application/javascript',body:Buffer.from(bundle)}))
 await p.goto('http://127.0.0.1:8858/hukum-siber/#sampul')
 await p.waitForFunction(()=>document.body.dataset.page)
 await p.addStyleTag({content:'body.pinned:not(.travelling) #world,body.pinned:not(.travelling) #window,body.pinned:not(.travelling) #spread,#world,#spread,#window,body.city:not(.zoom) #window{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;margin:0!important;padding:0!important}'})
 if(!process.env.ROOM&&!process.env.SKIP_MAP)for(const [width,height] of [[1350,786],[620,942]]){
  await p.setViewportSize({width,height})
  for(const route of ['sampul','daftar-isi']){
   await p.evaluate(u=>location.hash='#'+u,route)
   await p.waitForFunction(u=>document.body.dataset.page==='#'+u,route)
   await p.waitForTimeout(120)
   const [name,data,pins]=await p.evaluate(()=>landscape())
   console.log(name,pins)
   fs.writeFileSync(target+name+'.webp',Buffer.from(data,'base64'))
  }
 }
 await p.setViewportSize(process.env.ROOM?{width:1024,height:729}:{width:897,height:750})
 await p.waitForTimeout(150)
 let count=0
 const all={}
 const anchors=JSON.parse(fs.readFileSync('src/stillspots.json','utf8'))
 for(let page=1;page<=119;page++){
  const variants=await p.evaluate(n=>variants(n),page)
  if(page<Number(process.env.MIN||1)||page>Number(process.env.MAX||119))continue
  for(const [step,variant,file] of variants){
   all[file]=[page,step,variant]
   if(!process.env.AGAIN&&fs.existsSync(target+file+'.webp'))continue
   const [name,data,mark]=await p.evaluate(v=>renderFrame(...v),[page,step,variant,!!process.env.ROOM])
   if(!process.env.ROOM){
    const key=page+'-'+step
    if(mark)anchors[key]=mark
    else delete anchors[key]
   }
   if(name!==file)throw Error('bad index '+name+' '+file)
   const pic=Buffer.from(data,'base64')
   if(pic.length<5800||pic.slice(8,12).toString()!=='WEBP')throw Error('bad frame at '+file)
   fs.writeFileSync(target+name+'.webp',pic)
   count++
  }
  if(page%5===0||page===1)console.log(new Date().toISOString(),page,count,errors.length)
 }
 if(!process.env.ROOM)fs.writeFileSync('src/stillspots.json',JSON.stringify(anchors)+'\n')
 console.log('exported',count,'total',Object.keys(all).length,'errors',errors.length)
 if(!process.env.ROOM&&!process.env.MIN&&!process.env.MAX)fs.writeFileSync('qa/rendered.json',JSON.stringify(all))
 }finally{await b.close()}
})()
