const {chromium}=require('playwright'),fs=require('fs')
const {W,H,N,K,I,P,URL,Z,NO,ONLY,STEPS}=process.env
const chapters=JSON.parse(fs.readFileSync('src/book.js','utf8').slice(13))
const list=v=>v?v.split(',').map(Number):null
const steps=list(STEPS)
const width=+W||1440,height=+H||900
const tag=P||'prop'
const base=URL||'http://127.0.0.1:8858/hukum-siber/'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:NO?['--disable-webgl']:[]})
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<600})
 page.on('pageerror',e=>console.error('ERROR',e.stack?.slice(0,250)))
 page.on('console',v=>{if(/error|warning/.test(v.type()))console.log(v.text().slice(-146))})
 const wait=()=>page.waitForFunction(()=>document.body.dataset.page===location.hash&&!document.body.hasAttribute('aria-busy'))
 let start=true
 try{
 for(let n of list(N)||[1,2,3,4,5,6,7,8]){
 const chapter=chapters[n-1]
 for(let k of list(K)||[0]){
 const items=[chapter.topics,chapter.cases,chapter.mcqs.concat(chapter.essays)][k]
 for(let i of list(I)||items.map((_,j)=>j+1)){
  if(i>items.length)continue
  const id=n+'.'+k+'.'+i
  const route='#bab-'+n+'-'+['ringkasan','pembahasan','latihan'][k]+(i>1?'-'+i:'')
  if(start){await page.goto(base+route);start=false}
  else await page.evaluate(u=>location.hash=u,route)
  await wait()
  if(Z){await page.evaluate(()=>document.querySelector('#enlarge').click());await wait()}
  const tests=new Set([0])
  for(const j of tests){
   if(j!==0){
    const reachable=await page.evaluate(target=>{
     const candidates=Array.from(document.querySelectorAll('[data-step]')).filter(o=>+o.dataset.step===target)
     if(!candidates.length)return false
     candidates[candidates.length-1].click()
     return true
    },j)
    if(!reachable)continue
    await wait()
   }
   const [active,possible,mark,overflow,cut]=await page.evaluate(()=>{
    const all=[...document.querySelectorAll('[data-step]')].map(o=>+o.dataset.step)
    const r=document.getElementById('reading'),e=document.getElementById('experiment')
    const point=document.querySelector('#leader circle')
    return [+document.body.dataset.step,all,point?.closest('#leader').hidden?'-':Math.round(point.getAttribute('cx'))+','+Math.round(point.getAttribute('cy')),r.scrollHeight-r.clientHeight,e.scrollHeight-e.clientHeight]
   })
   if(!ONLY)for(const v of possible)if(v>=0)tests.add(v)
   if(!steps||steps.includes(active)){
    const clip=(width>=930&&!Z&&process.env.FULL!=='1')?{x:Math.round(width*.05),width:Math.round(width*.498),y:Math.round(height*.08),height:Math.round(height*.844)}:undefined
    const dest='qa/'+tag+'-'+id+'.'+active+'.jpg'
    await page.screenshot({path:dest,clip,quality:86})
    console.log(tag,id,j,active,mark,overflow,cut)
   }
  }
 }
 }
 }
 }finally{await browser.close()}
})()
