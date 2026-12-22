import {test,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const {p,b,errors}=await test('return/ios',{engine:'webkit',width:393,height:812,mode:'lancar',touch:true})
const snap=t=>p.screenshot({path:'return/latest-'+t+'.jpg',scale:'css',quality:91})
const frames=async tag=>{const data=await p.evaluate(()=>{const a=fps.splice(0).sort((a,b)=>a-b);return [a.length,a[a.length>>1],a[Math.floor(a.length*.95)],a.at(-1),a.filter(q=>q>50).length]});console.log(tag,data)}
try{
 p.setDefaultTimeout(60000)
 const requests=[]
 p.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url().split('/').pop())})
 await p.goto('https://galeri-17-smki.vercel.app/',{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#loader[data-leaving]',{state:'attached'})
 requests.length=0
 await p.evaluate(()=>fps.length=0)
 await p.waitForFunction(()=>!document.querySelector('#hud').inert&&!document.querySelector('#hud').hidden)
 await frames('intro');await snap('home')
 const pick=async n=>{await p.locator('#directory').tap();await p.locator('#grid button').nth(n).tap()}
 const out=()=>p.waitForSelector('#hud:visible')
 await pick(2);await p.waitForSelector('#cancel:visible');await nap(2430)
 await p.locator('#cancel').tap();await out();await nap(170);await snap('cancel')
 await p.locator('#tour').tap();await p.waitForSelector('#end:visible');await nap(2100)
 await p.locator('#end').tap();await out();await nap(180);await snap('tour')
 await frames('interrupted')
 await pick(3)
 await p.waitForSelector('iframe.arrived');await p.waitForFunction(()=>!document.querySelector('iframe.arrived').contentDocument.body.classList.contains('flying'))
 const f=p.frameLocator('iframe.arrived')
 await frames('book')
 await snap('book')
 assert(await f.locator('body.no3d').count()===0)
 await f.locator('#btn-galeri').tap()
 await out();await snap('back')
 await p.locator('#pair button').first().tap()
 await out();await frames('return');await snap('exit')
 console.log('END',requests.length,errors.length)
 assert(!requests.length&&!errors.length)
}catch(e){console.log('FAIL',e.message.slice(0,380));await snap('failed');process.exitCode=1}finally{await b.close()}
