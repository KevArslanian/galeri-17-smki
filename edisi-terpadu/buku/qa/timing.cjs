const {chromium}=require('playwright')
const base=process.env.URL||'http://127.0.0.1:8858/hukum-siber/'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const width=+process.env.W||1440
 const p=await b.newPage({viewport:{width,height:+process.env.H||900},hasTouch:width<721,deviceScaleFactor:+process.env.DPR||2})
 p.on('pageerror',e=>console.log('ERROR',e.message))
 p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('3D'))console.log(m.text().slice(-232))})
 await p.addInitScript(t=>{
   if(t)localStorage.setItem('galeri-grafis',t)
   window.intervals=[]
   let last=0
   const raf=v=>{
    if(last)intervals.push(v-last);last=v
    window.requestAnimationFrame(raf)
   }
   window.requestAnimationFrame(raf)
 },process.env.T)
 await p.goto(base+'#sampul',{waitUntil:'domcontentloaded'})
 const wait=()=>p.waitForFunction(()=>document.body.dataset.page===location.hash&&!document.body.hasAttribute('aria-busy'))
 await wait()
 console.log('start',await p.evaluate(()=>{
  const c=document.querySelector('#world')
  const g=c.getContext('webgl2')
  const first=intervals.slice(-212)
  return [Math.round(performance.now()),Math.round(first.length*1000/first.reduce((a,b)=>a+b,0)),Math.round(Math.max(...first)),c.width,c.height,g?.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),Math.round(performance.getEntriesByType('resource').reduce((a,b)=>a+b.transferSize,0)/1024)]
 }))
 console.log('action | frames | duration | fps | p95 | peak | >=50 ms | heap MB')
 const stats=async (act,v)=>{
  await p.evaluate(()=>{intervals.length=0})
  await act()
  await wait()
  console.log(v,...await p.evaluate(()=>[intervals.length,Math.round(intervals.reduce((a,b)=>a+b,0)),Math.round(intervals.length*1000/intervals.reduce((a,b)=>a+b,0)),Math.round([...intervals].sort((a,b)=>a-b)[Math.floor(intervals.length*.95)]),Math.round(Math.max(...intervals)),intervals.filter(x=>x>49).length,Math.round(performance.memory.usedJSHeapSize/1e6)]))
 }
 for(const v of [2000,'#daftar-isi','#bab-1-ringkasan',1,'@zoom',0,'@zoom','#bab-1-ringkasan-5',0,1,'#bab-5-ringkasan-2',1,0,'#bab-5-ringkasan-4',0,1,'#bab-6-ringkasan',0,1,'#bab-6-ringkasan-2',0,'#bab-1-latihan','#daftar-isi','#bab-8-ringkasan','#bab-2-ringkasan','#bab-3-ringkasan','#bab-4-ringkasan','#bab-5-ringkasan','#bab-7-ringkasan','#bab-1-ringkasan']){
  await stats(async()=>{
   if(v==='@zoom')await p.evaluate(()=>document.querySelector('[data-do="zoom"]').click())
   else if(typeof v==='string')await p.evaluate(h=>location.hash=h,v)
   else if(v>5)await p.waitForTimeout(v)
   else await p.evaluate(j=>document.querySelectorAll('.choices button')[j].click(),v)
  },v)
 }
 }finally{await b.close()}
})()
