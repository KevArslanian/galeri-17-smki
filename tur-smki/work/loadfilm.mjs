import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('./warm/',import.meta.url)))
const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
const p=await b.newPage({viewport:{width:1280,height:720},recordVideo:{dir:'film',size:{width:1280,height:720}}})
const video=p.video()
try{
 p.on('pageerror',e=>console.log(e.message))
 await p.goto('https://galeri-17-smki.vercel.app/',{waitUntil:'domcontentloaded',timeout:90000})
 await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:75000})
 console.log('open',await p.evaluate(()=>performance.now()))
 await p.waitForTimeout(1800)
}finally{await p.close();await video.saveAs('gate.webm');await b.close()}
