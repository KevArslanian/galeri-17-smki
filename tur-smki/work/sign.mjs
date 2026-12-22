import {test,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const {p,b,errors}=await test('sign',{width:393,height:852,engine:'webkit',mode:'lancar',touch:true,reduce:false})
try{
 await p.goto('https://galeri-17-smki.vercel.app/')
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await p.locator('#pair button').first().tap()
 const q=await (await p.waitForSelector('iframe.arrived',{timeout:60000})).contentFrame()
 await nap(780)
 await q.locator('#path [data-go="8"]').tap()
 await q.waitForFunction(()=>document.body.classList.contains('reading'))
 await nap(1160);await p.keyboard.press('Escape');await nap(590);await p.keyboard.press('Escape')
 await q.waitForFunction(()=>!document.body.classList.contains('study'))
 await nap(1470)
 await p.screenshot({path:'pillars/live-phone.png',scale:'css'})
 await p.touchscreen.tap(268,309)
 await q.waitForFunction(()=>document.body.classList.contains('study'),null,{timeout:3500})
 await q.waitForSelector('body.reading #reader h2:visible')
 console.log('sign selected',await q.locator('#reader h2').innerText(),errors)
 assert.match(await q.locator('#reader h2').innerText(),/Penutup Kasus P.17/);assert(!errors.length)
}catch(e){await p.screenshot({path:'pillars/signerror.png',scale:'css'});throw e}finally{await b.close()}
