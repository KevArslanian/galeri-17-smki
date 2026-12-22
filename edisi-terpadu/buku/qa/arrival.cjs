const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {URL,WK,W,H,P,MOVE,REDUCE}=process.env
const base=URL||'http://127.0.0.1:8858/'
;(async()=>{
 const browser=WK?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:+W||922,height:+H||642},hasTouch:+W<640,reducedMotion:REDUCE?'reduce':'no-preference'})
  const alerts=[]
  p.setDefaultTimeout(97500)
  p.on('pageerror',e=>alerts.push(e.message))
  p.on('console',e=>{if(e.type()==='error'||/GL_INVALID|^3D |^Return /.test(e.text()))alerts.push(e.text().slice(0,180))})
  await p.addInitScript(()=>{
   if(window.top!==window)return
   window.samples=[]
   const sample=id=>{
    const el=document.getElementById(id)
    if(!el)return 0
    const s=getComputedStyle(el)
    return s.display==='none'||s.visibility==='hidden'?0:+s.opacity
   }
   const frame=t=>{
    if(document.body&&location.pathname.endsWith('/hukum-siber/')){
     samples.push([Math.round(t),sample('wait'),sample('tools'),sample('town'),document.body.classList.contains('travelling')])
     if(document.body.dataset.page)return
    }
    requestAnimationFrame(frame)
   }
   requestAnimationFrame(frame)
  })
  const shot=s=>p.screenshot({path:'qa/'+(P||'arrival')+'-'+s+'.jpg',quality:93})
  const point=()=>p.mouse.move((+W||922)/2,(+H||642)/2)
  const held=async(key,ms)=>{
   await p.keyboard.down(key);await p.waitForTimeout(ms);await p.keyboard.up(key)
  }
  await p.goto(base,{waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>document.getElementById('loader')?.hidden)
  if(await p.locator('#jump').isVisible())await p.locator('#jump').click()
  await p.waitForTimeout(1920)
  await point()
  await p.waitForTimeout(240)
  await shot('before')
  if(MOVE){
   await held('w',670)
   await p.waitForTimeout(1210)
   await shot('walk')
   assert(!await p.locator('#tip').isVisible())
   await held('s',815)
   await p.waitForTimeout(1610)
   await p.mouse.move(12,115);await point()
   await p.waitForTimeout(211)
   await shot('restored')
   assert(await p.locator('#tip').isVisible())
   await p.keyboard.press('3')
   await p.waitForTimeout(689)
   await p.keyboard.press('Escape')
   await p.waitForFunction(()=>!document.getElementById('hud').inert)
   await p.waitForTimeout(441)
   assert.equal(p.url(),base)
   assert(await p.locator('#hud').isVisible())
   await shot('cancel')
  }
  if(+W<640)await p.touchscreen.tap(+W/2,+H/2)
  else await p.mouse.click((+W||922)/2,(+H||642)/2)
  await p.waitForURL(base+'hukum-siber/',{waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>document.body.dataset.page&&!document.body.hasAttribute('aria-busy'))
  await p.waitForTimeout(260)
  const frames=await p.evaluate(()=>samples)
  const ride=frames.filter(f=>f[4])
  console.log('Frames',frames.length,'travelling',ride.length)
  for(const k of [2,3]){
   const initial=frames.findIndex(f=>f[k]>.001)
   assert(initial>=0&&frames.slice(initial+1).every((f,i)=>f[k]+.001>=frames[initial+i][k]),'Controls disappeared after becoming visible')
   const overlap=frames.filter(f=>f[1]>.001&&f[k]>.001)
   assert.equal(overlap.length,0,'Controls flashed under the tram')
   if(!REDUCE)assert(frames[initial][0]-ride[0][0]>3850,'Controls appeared early')
   console.log(k===2?'Toolbar':'Chapter controls','overlap',overlap.length,'first',ride.length?frames[initial][0]-ride[0][0]:'direct')
  }
  if(REDUCE)assert.equal(ride.length,0)
  assert.deepEqual(alerts,[])
  await shot('town')
  console.log('OK')
 }finally{await browser.close()}
})()
