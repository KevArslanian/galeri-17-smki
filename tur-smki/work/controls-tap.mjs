import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const {p,b,errors}=await test('controls/tap',{width:393,height:801,touch:true,engine:'chrome',mode:'lancar',reduce:true})
try{
 await p.goto(url+'atrium/?qa',{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.getElementById('loading').hidden&&window.__atrium?.page==='free',null,{timeout:45000})
 await nap(420)
 const loc=async()=>p.evaluate(()=>[window.__atrium.page,...window.__atrium.cam.position.toArray(),document.elementFromPoint(192,596).id])
 const start=await loc()
 console.log('start',start)
 await p.touchscreen.tap(192,596);await nap(530)
 const end=await loc()
 console.log('after',end)
 await p.screenshot({path:'controls/tap.jpg',scale:'css'})
 assert(start[4]==='world'&&end[3]<start[3]-.15)
 assert(!errors.length)
 console.log('PASS')
}finally{await b.close()}
