import {chromium,webkit,devices} from 'playwright'
import {fileURLToPath} from 'node:url'
import {strict as assert} from 'node:assert'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const site=process.env.SITE||'http://127.0.0.1:5195/',prefix=process.env.SITE?'ver':'loc'
for(const name of ['Pixel 7','iPhone 15 Pro']){
 const b=name==='Pixel 7'?await chromium.launch({channel:'chrome'}):await webkit.launch()
 const p=await b.newPage({...devices[name],reducedMotion:'reduce'})
 const errs=[]
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,135))})
 p.setDefaultTimeout(40000)
 try{
 await p.goto(site)
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await p.locator('#pair button').first().tap()
 await p.waitForSelector('iframe.arrived')
 const f=p.frameLocator('iframe.arrived')
 await f.locator('#goal button').waitFor()
 const check=async()=>{let r=await f.locator('#goal button').boundingBox();let {width,height}=p.viewportSize()
 console.log(prefix,name,width,height,r);assert(r.y+r.height<=height-7&&r.x>=0&&r.x+r.width<=width&&r.height>=44)}
 await check()
 await p.screenshot({path:prefix+name+'-goal.jpg',quality:93,scale:'css'})
 for(const [width,height] of [[320,568],[844,390]]){await p.setViewportSize({width,height});await p.waitForTimeout(380);await check()}
 await p.setViewportSize(devices[name].viewport);await p.waitForTimeout(380)
 await f.locator('#goal button').tap()
 await f.locator('body.reading #reader h2').waitFor()
 console.log(name,'opened',await f.locator('#reader h2').innerText())
 await f.locator('#gallery').tap()
 await p.waitForSelector('#hud:visible')
 if(process.env.SITE){
  await p.locator('#directory').tap()
  await p.locator('#grid button').nth(1).tap()
  await f.locator('body.ready:not(.no3d)').waitFor()
  await p.waitForTimeout(1400)
  await p.screenshot({path:prefix+name+'-book.jpg',quality:91,scale:'css'})
  console.log(name,'Etika 01',await f.locator('#sheet').innerText().then(s=>s.slice(0,60)))
 }
 assert(!errs.length);console.log(name,'OK')
 }catch(e){console.log('FAIL',name,String(e).slice(0,350),errs.slice(0,5));await p.screenshot({path:prefix+name+'-issue.jpg',scale:'css'});process.exitCode=1}finally{await b.close()}
}
