import {test,url,nap} from './base.mjs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const {b,p,errors,shot}=await test('flow',{width:1280,height:720,mode:'imersif'})
const loaded=async()=>p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:65000})
const arrived=async id=>p.waitForFunction(id=>{
 const d=document.querySelector('iframe.arrived')?.contentDocument
 return d?.body.classList.contains('reading')&&d.querySelector('#reader h2').textContent===d.defaultView.book.lesson[id].title
},id,{timeout:22000})
const choose=async id=>p.evaluate(id=>{
 document.querySelector('#directory').click()
 document.querySelectorAll('#grid button')[2*(id-1)].click()
},id)
try{
 await p.goto(pathToFileURL(resolve('../outputs/Galeri_XVII_Serambi.html')).href,{timeout:55000})
 await loaded()
 await choose(3)
 await p.waitForSelector('#jump:visible')
 await nap(1060)
 await shot('annex')
 await p.locator('#cancel').click()
 await p.waitForFunction(()=>document.querySelector('#jump').hidden&&!document.querySelector('#hud').hidden)
 console.log('S03 cancel')
 await choose(2)
 await p.waitForSelector('#jump:visible')
 await nap(800)
 await p.locator('#jump').click()
 await arrived(2)
 await nap(1710);await shot('jump')
 assert.equal(await p.locator('#jump').isVisible(),false)
 console.log('S02 skip',await p.evaluate(()=>document.querySelector('iframe.arrived').contentDocument.querySelector('#reader h2').textContent))
 await p.evaluate(()=>window.galeriBack())
 await p.waitForFunction(()=>!document.querySelector('#hud').hidden&&!document.querySelector('iframe.arrived'))
 console.log('S02 reverse')
 await choose(7)
 await p.waitForSelector('#jump:visible')
 await nap(680)
 await p.emulateMedia({reducedMotion:'reduce'})
 await arrived(7)
 await nap(190);await shot('reduce')
 console.log('S07 reduced motion during arrival',await p.evaluate(()=>document.querySelector('iframe.arrived').contentDocument.querySelector('#reader h2').textContent))
 assert.equal(errors.length,0)
 console.log('END',errors.length)
}finally{await b.close()}
