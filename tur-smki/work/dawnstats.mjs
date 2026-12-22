import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const [label,engine='chrome',shape='wide',mode=shape==='wide'?'imersif':'lancar',go]=process.argv.slice(2)
const [width,height]=shape==='wide'?[1366,766]:engine==='chrome'?[412,839]:[393,659]
const {p,b,errors}=await test('dawn/'+label,{engine,width,height,mode,touch:shape!=='wide'})
try{
 const req=[]
 p.on('request',r=>{if(r.url().startsWith('http'))req.push(r.url().split('/').pop())})
 await p.addInitScript(()=>{
  if(self!==top)return
  window.dt=[]
  let last
  requestAnimationFrame(function frame(t){
   const el=document.querySelector('#loader')
   if(el?.dataset.leaving){
    if(!window.startTime)window.startTime=t
    if(last)window.dt.push(+(t-last).toFixed(1))
    if(!document.querySelector('#hud').inert){window.endTime=t;return}
    last=t
   }
   requestAnimationFrame(frame)
  })
 })
 await p.goto(process.env.SITE||url,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>window.startTime,null,{timeout:65000})
 const loaderRequests=req.splice(0).length
 await p.waitForFunction(()=>window.endTime,null,{timeout:25000})
 console.log(label,JSON.stringify(await p.evaluate(()=>{const a=dt.sort((a,b)=>a-b);return {ready:Math.round(startTime),anim:Math.round(endTime-startTime),n:a.length,median:a[a.length>>1],p95:a[Math.floor(a.length*.95)],worst:a.at(-1),jank:a.filter(n=>n>50).length,pct:document.querySelector('#loader').hidden}})),loaderRequests,req.length)
 await nap(510)
 const snap=id=>p.screenshot({path:'dawn/'+label+'-'+id+'.jpg',quality:88,scale:'css'})
 await snap('done')
 assert.equal(await p.locator('#jump').isVisible(),false)
 if(go){
  await p.locator('#pair button').nth(0).click()
  await p.waitForSelector('iframe.arrived',{timeout:40000})
  await nap(770);await snap('atrium')
  await p.frameLocator('iframe.arrived').locator('#gallery').click()
  await p.waitForSelector('#hud:visible')
  await p.locator('#directory').click();await p.locator('#ethStart').click()
  await p.waitForSelector('iframe.arrived',{timeout:40000})
  await nap(760);await snap('ethics')
 }
 console.log('END',label,'new requests',req,'errors',errors.length)
 assert(!req.length&&!errors.length)
}finally{await b.close()}
