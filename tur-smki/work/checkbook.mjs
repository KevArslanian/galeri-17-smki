import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('./warm/',import.meta.url)))
const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1366,height:800},reducedMotion:'no-preference'})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(50000)
await p.addInitScript(()=>{if(self===top)localStorage.setItem('bukusaku-etika-v1',JSON.stringify({last:'bab4'}))})
const last=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('bukusaku-etika-v1')).last)
const snap=async id=>p.screenshot({path:'new-book-'+id+'.jpg',quality:88})
await p.goto('http://127.0.0.1:5195/',{waitUntil:'domcontentloaded'})
await p.waitForFunction(()=>document.querySelector('#loader').hidden)
console.log('retained',await last())
assert.equal(await last(),'bab4')
await p.locator('#pair button').nth(1).click()
await p.waitForSelector('iframe.arrived')
await p.waitForTimeout(3750)
const frame=p.frameLocator('iframe.arrived')
await snap('contents')
const resume=frame.locator('#sheet-body button[data-go="bab4"]').first()
assert.equal(await last(),'bab4')
assert(await resume.isVisible())
console.log('resume',await resume.textContent())
await resume.click({force:true})
await p.waitForTimeout(1900)
console.log('chapter',await last())
assert.equal(await last(),'bab4')
await snap('chapter')
console.log('errors',errors)
assert(!errors.length)
}finally{await b.close()}
