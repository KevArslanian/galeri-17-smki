import {chromium,webkit,devices} from 'playwright'
import {fileURLToPath} from 'node:url'
import {strict as assert} from 'node:assert'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const host=process.env.SITE||'http://127.0.0.1:5195/'
const nap=n=>new Promise(r=>setTimeout(r,n))
const browser=process.argv[2],mode=process.argv[3]||'lancar',name=(host.includes('vercel')?'prod':'test')+browser+mode
const android=browser==='chrome'
const b=await (android?chromium.launch({channel:'chrome',args:['--enable-gpu']}):webkit.launch())
const device=android?'Pixel 7':'iPhone 15 Pro'
assert(devices[device])
const p=await b.newPage({...devices[device]})
p.setDefaultTimeout(55000)
const errors=[]
const shot=async id=>p.screenshot({path:name+'-'+id+'.jpg',quality:91,scale:'css'})
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,178))})
p.on('pageerror',m=>errors.push(m.message.slice(0,218)))
p.on('response',r=>{if(r.status()>399)errors.push(r.status()+' '+r.url().slice(0,99))})
p.on('requestfailed',r=>errors.push(r.failure().errorText+' '+r.url().slice(0,99)))
const nav=async()=>p.evaluate(()=>[innerWidth,innerHeight,devicePixelRatio,matchMedia('(pointer:coarse)').matches,document.querySelector('[aria-pressed=true]')?.textContent,Math.round(performance.now()),performance.getEntriesByType('resource').reduce((n,v)=>n+v.encodedBodySize,performance.getEntriesByType('navigation')[0].encodedBodySize),!!document.querySelector('#walk')?.getContext('webgl2'),document.documentElement.scrollWidth])
try{
 await p.goto(host,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await nap(900);console.log(name,'startup',device,await nav())
 await shot('home');assert.equal((await nav())[4],'Lancar')
 if(mode==='imersif'){await p.locator('[data-grafis=imersif]').tap();await nap(700)}
 await p.evaluate(()=>{
 window.times={};let prev
 requestAnimationFrame(function run(t){
  const w=document.querySelector('iframe:not(.parked)')
  const key=!document.querySelector('#preload').hidden?'wait':w?.className||'corridor'
  if(prev)(times[key]??=[]).push(t-prev)
  prev=t;requestAnimationFrame(run)
 })
 })
 for(const id of [0,2]){
  if(id){await p.locator('#directory').tap();await p.locator('#grid button').nth(2).tap()}
  else await p.locator('#pair button').first().tap()
  await p.waitForFunction(()=>document.querySelector('iframe.arrived'))
  const stats=await p.evaluate(()=>{
   let time=window.times;window.times={}
   return Object.fromEntries(Object.entries(time).map(([k,a])=>{
    a.sort((a,b)=>a-b)
    return [k,[a.length,Math.round(a.reduce((x,y)=>x+y,0)),+a[Math.floor(.95*a.length)].toFixed(1),+a.at(-1).toFixed(1),a.filter(x=>x>50).length]]
   }))
  })
  console.log(name,id,JSON.stringify(stats))
  await nap(800)
  const frame=p.frameLocator('iframe.arrived')
  if(id)await frame.locator('body.reading #reader h2').waitFor()
  await shot('S0'+id)
  const info=await p.evaluate(()=>{
   const doc=document.querySelector('iframe.arrived').contentDocument
   return [doc.body.className,doc.querySelector('#reader h2')?.textContent,doc.documentElement.scrollWidth,doc.defaultView.innerWidth,doc.querySelector('canvas')?.width,doc.querySelector('[aria-pressed=true]')?.textContent]
  })
  console.log('visible',info)
  assert(!info[0].includes('text-only'));assert(info[2]<=info[3])
  if(id===2){
   await p.setViewportSize({width:devices[device].viewport.height,height:devices[device].viewport.width})
   await nap(500);await shot('wide')
   assert(await frame.locator('#gallery').isVisible())
   await p.setViewportSize(devices[device].viewport)
   await nap(430)
  }
  await frame.locator('#gallery').tap()
  await p.waitForFunction(()=>!document.querySelector('iframe.arrived')&&!document.querySelector('#hud').hidden)
  await nap(400)
  await p.evaluate(()=>{window.times={}})
 }
 await p.goto(host+'atrium/',{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#skipIntro:visible')
 await nap(750);await shot('atr')
 await p.locator('#skipIntro').tap()
 await p.waitForFunction(()=>!document.querySelector('body.assembling'))
 await nap(400);await shot('land')
 console.log(name,'END',errors.length,errors.slice(0,5))
 assert.equal(errors.length,0)
}catch(e){console.log(name,'FAIL',String(e).slice(0,350),errors.slice(0,6));await shot('problem');process.exitCode=1}
finally{await b.close()}
