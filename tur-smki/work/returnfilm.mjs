import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('./return/',import.meta.url)))
const b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--no-first-run']})
const viewport={width:1280,height:720}
const p=await b.newPage({viewport,recordVideo:{dir:'film',size:viewport}})
const video=p.video()
const start=Date.now()
const log=(label)=>console.log(label, (Date.now()-start)/1000)
p.setDefaultTimeout(60000)
try{
 p.on('pageerror',e=>console.log('error',e.message))
 p.on('console',m=>{if(m.type()==='error')console.log('error',m.text().slice(0,104))})
 await p.goto(process.env.SITE||'https://galeri-17-smki.vercel.app/',{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('#loader')?.dataset.leaving)
 log('doors')
 await p.waitForFunction(()=>!document.querySelector('#hud').inert&&!document.querySelector('#hud').hidden)
 log('entered')
 for(const smki of [true,false]){
  await p.waitForTimeout(720)
  await p.locator('#directory').click()
  await p.waitForTimeout(530)
  await p.locator('#grid button').nth(smki?2:3).click()
  await p.mouse.move(1262,704)
  log('go')
  await p.waitForSelector('iframe.arrived')
  log('room')
  await p.waitForTimeout(smki?1140:3550)
  await p.frameLocator('iframe.arrived').locator(smki?'#gallery':'#btn-galeri').click()
  log('back')
  await p.waitForSelector('#hud:visible')
  await p.waitForTimeout(430)
  await p.locator('#pair button').first().click()
  log('exit')
  await p.waitForSelector('#hud:visible')
  log('back in hall')
 }
 await p.waitForTimeout(1300)
}finally{await p.close();await video.saveAs('visit.webm');await b.close()}
