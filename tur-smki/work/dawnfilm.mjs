import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('./dawn/',import.meta.url)))
const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
const viewport={width:1440,height:810}
const p=await b.newPage({viewport,recordVideo:{dir:'film',size:viewport}})
const video=p.video()
try{
 p.on('pageerror',e=>console.log(e.message))
 await p.goto('https://galeri-17-smki.vercel.app/',{waitUntil:'domcontentloaded',timeout:90000})
 await p.waitForFunction(()=>document.querySelector('#loader')?.dataset.leaving,null,{timeout:70000})
 console.log('doors',await p.evaluate(()=>performance.now()))
 await p.waitForFunction(()=>!document.querySelector('#hud').inert&&!document.querySelector('#hud').hidden)
 console.log('entered',await p.evaluate(()=>performance.now()))
 await p.waitForTimeout(1550)
}finally{await p.close();await video.saveAs('formation.webm');await b.close()}
