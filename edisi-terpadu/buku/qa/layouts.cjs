const {chromium}=require('playwright')
const fs=require('fs'),esbuild=require('esbuild')
const all=JSON.parse(fs.readFileSync('qa/rendered.json','utf8'))
let src=fs.readFileSync('src/main.js','utf8')+`
import {pages} from './pages.js'
window.checkLayouts=(tests,z)=>{
 state.still=false
 const doc=document.body
 const viewport=innerWidth
 const box=e=>e.getBoundingClientRect()
 const result={overflow:[],cut:[],tall:[],horizontal:new Set(),examples:[],scroll:[],tight:0}
 const inspect=(id,name)=>{
  const div=el(id)
  if(!div.clientWidth)return
  const r=box(div)
  if(div.scrollWidth>div.clientWidth+2||r.right>viewport+1||r.x<-.1)result.horizontal.add(name+' '+id)
 }
 let lastNo=0
 for(const [name,[no,step,k]] of tests){
  const p=pages[no]
  if(no!==lastNo){
   state.mode=z?'zoom':'read'
   state.page=p
   state.step=step
   layout()
   town(state);reader(state);tools(state)
   if(p.k===0&&el('reading').scrollHeight>el('reading').clientHeight+4)result.scroll.push(no)
   for(const key of ['reader','reading','pager','tools'])inspect(key,no)
  }
  if(p.k===2){
   if(p.i>2)for(let j=0;j<3;j++)save(keyFor(p,'nilai')+'-'+j,k[j]||'0')
   else{
    save(keyFor(p,'pilihan'),k.length===2?k[1]:'')
    save(keyFor(p,'sementara'),k.length===1&&k!=='0'?k:'')
   }
  }
  lastNo=no
  state.step=step
  update()
  const a=el('experiment'),r=box(a)
  if(a.classList.contains('tight'))result.tight++
  if(a.scrollHeight>a.clientHeight+2)result.overflow.push([name,a.scrollHeight-a.clientHeight])
  if(!doc.classList.contains('compact')){
   if(r.y<box(el('window')).bottom-1)result.cut.push([name,Math.round(box(el('window')).bottom-r.y)])
   const first=box(a.firstElementChild),last=box(a.lastElementChild)
   if(last.bottom>(z?innerHeight:box(el('pager')).top)-2||first.y<r.y-3)result.tall.push(name)
   if(last.bottom-r.bottom>4&&result.examples.length<4)result.examples.push([name,a.innerText])
  }
  inspect('experiment',name)
  if(window.innerWidth+1<document.documentElement.scrollWidth)result.horizontal.add(name+' screen')
 }
 result.horizontal=[...result.horizontal]
 return result
}`
const bundle=esbuild.buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/src'},loader:{'.geojson':'json'},bundle:true,target:'es2020',format:'iife',alias:{postprocessing:'./vendor/postprocessing.js'},minify:true,write:false}).outputFiles[0].contents
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 p.on('pageerror',e=>console.log(e.message))
 await p.route('**/app.js',r=>r.fulfill({contentType:'application/javascript',body:Buffer.from(bundle)}))
 await p.goto('http://127.0.0.1:8858/hukum-siber/')
 await p.waitForFunction(()=>document.body.dataset.page)
 const reports={}
 const smaller=Object.entries(all).filter(([,v])=>!v[2]||['0','A','vA','000','100','111'].includes(v[2]))
 for(const [width,height] of [[930,673],[984,745],[1170,915],[1170,675],[1225,695],[1366,768],[1440,900],[1920,1080],[1024,768],[1024,1366],[390,844],[320,568],[360,658],[844,390],[390,699],[2560,1440]]){
  await p.setViewportSize({width,height})
  for(const z of [false,true]){
   if(z&&width>1500)continue
   const name=width+'x'+height+(z?'-zoom':'')
   const r=reports[name]=await p.evaluate(([v,a])=>checkLayouts(v,a),[smaller,z])
   console.log(name,r.overflow.length,r.cut.length,r.tall.length,r.horizontal.length,r.scroll.length,'tight',r.tight,r.tall.slice(0,4).join(','))
  }
 }
 fs.writeFileSync('qa/layouts.json',JSON.stringify(reports))
 }finally{await b.close()}
})()
