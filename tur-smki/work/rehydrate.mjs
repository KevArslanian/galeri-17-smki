import {test,url,nap} from './phonebase.mjs'
import {strict as assert} from 'node:assert'
const {p,b,errors,shot}=await test('recover',{touch:true,width:375,height:690})
p.setDefaultTimeout(22000)
let fail=true
try{
 await p.route('**/assets/hall-*.html',async route=>{
  if(fail)return route.abort()
  await nap(900)
  await route.continue()
 })
 await p.goto(url);await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await p.locator('#pair button').first().tap()
 await p.waitForSelector('#failure[open]')
 await shot('dialog')
 await p.locator('#failure button').tap()
 fail=false
 await p.locator('#directory').tap()
 await p.locator('#grid button').nth(2).tap()
 await p.waitForSelector('#preload:visible')
 await shot('wait');await p.locator('#cancel').tap()
 await p.waitForSelector('#hud:visible');await nap(300)
 await p.locator('#directory').tap()
 await p.locator('#grid button').nth(2).tap()
 await p.waitForSelector('#jump:visible')
 await p.locator('#jump').tap()
 await p.waitForFunction(()=>document.querySelector('iframe.arrived')?.contentDocument.body.classList.contains('reading'))
 assert.match(await p.frameLocator('iframe.arrived').locator('#reader h2').innerText(),/Penilaian Risiko/)
 console.log('Offline notice, cancel preparation, retry, skip and correct lesson OK. Expected one aborted request.',errors.map(s=>s.slice(0,80)))
}catch(e){console.log('FAIL',String(e).slice(0,240));await shot('error');process.exitCode=1}finally{await b.close()}
