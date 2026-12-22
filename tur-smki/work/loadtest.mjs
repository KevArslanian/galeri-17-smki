import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
for(const cfg of ['retry','nocontext','reduce','file']){
 const {p,b,errors,shot}=await test('warm/'+cfg,{width:cfg==='retry'?568:393,height:cfg==='retry'?320:812,engine:cfg==='reduce'?'webkit':'chrome',touch:true,reduce:true,noGL:cfg==='nocontext'})
 p.setDefaultTimeout(22000)
 try{
  let missing=true
  if(cfg==='retry')await p.route('**/assets/hall-*.html',r=>missing?r.abort():r.continue())
  await p.goto(cfg==='file'?pathToFileURL('../outputs/Galeri_XVII_Serambi.html').href:url,{waitUntil:'domcontentloaded'})
  if(cfg==='retry'){
   await p.waitForSelector('#retry:visible')
   await p.waitForSelector('#skip:visible')
   assert.notEqual(await p.locator('#load-value').textContent(),'100%')
   await shot('error')
   missing=false;await p.locator('#retry').tap()
  }
  await p.waitForFunction(()=>document.querySelector('#loader').hidden)
  await nap(270);await shot('home')
  console.log(cfg,await p.evaluate(()=>[...document.querySelectorAll('iframe')].map(f=>[f.className,f.contentWindow.portalHold])))
  if(cfg==='nocontext'){await p.waitForSelector('#index[open]');await p.locator('#extra').tap()}
  else{
   assert.equal(await p.locator('iframe.parked').count(),2)
   await p.locator('#pair button').first().tap()
  }
  await p.waitForSelector('iframe.arrived')
  await nap(460);await shot('smki')
  assert(await p.frameLocator('iframe.arrived').locator('#gallery').isVisible())
  if(cfg==='reduce'||cfg==='file'){
   await p.frameLocator('iframe.arrived').locator('#gallery').tap()
   await p.locator('#directory').tap()
   await p.locator('#grid button').nth(3).tap()
   await p.waitForSelector('iframe.arrived')
   await nap(600);await shot('ethics')
   assert(await p.frameLocator('iframe.arrived').locator('#btn-galeri').isVisible())
  }
  console.log('passed',cfg,errors.map(a=>a.slice(0,170)))
  if(cfg!=='retry')assert(!errors.length)
 }catch(e){console.log('FAIL',cfg,e.stack.slice(0,420));await shot('failed');process.exitCode=1}finally{await b.close()}
}
