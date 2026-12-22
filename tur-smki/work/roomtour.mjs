import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const [label='old',path='E02',engine='chrome',mode='lancar',shape='wide',action='snap']=process.argv.slice(2)
const [width,height]=shape==='wide'?[1100,634]:shape==='land'?[844,390]:[393,801]
const {p,b,errors}=await test('return/'+label,{engine,width,height,mode,touch:shape!=='wide',reduce:action==='reduce'})
const requests=[]
let id='start'
const snap=async n=>p.screenshot({path:'return/'+label+'-'+id+'-'+n+'.jpg',scale:'css',quality:90})
const sample=async tag=>{const f=await p.evaluate(()=>{const a=fps.splice(0).sort((a,b)=>a-b);return [a.length,a[a.length>>1],a[Math.floor(a.length*.95)],a.at(-1),a.filter(q=>q>50).length]});console.log(id,tag,f,errors.length)}
async function wait(test,tag,gap=340){
 const start=Date.now()
 let k=0
 if(action==='snap'){
  while(!await p.evaluate(test)){
   if(Date.now()-start>26000)throw Error(tag+' timeout')
   await snap(tag+k++)
   await nap(Math.max(0,start+k*gap-Date.now()))
  }
 }else await p.waitForFunction(test,null,{timeout:30000})
 console.log(id,tag,k,Date.now()-start)
 await sample(tag)
}
try{
 p.setDefaultTimeout(50000)
 p.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url().split('/').at(-1))})
 await p.goto(process.env.SITE||url,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 if(await p.locator('#jump').isVisible())await p.locator('#jump').click()
 await p.waitForFunction(()=>!document.querySelector('#hud').inert)
 await nap(340)
 requests.length=0
 for(id of path.split(',')){
  const smki=id[0]==='S',num=+id.slice(1)
  await p.locator('#directory').click();await nap(230)
  await sample('prior')
  if(num===0)await p.locator(smki?'#extra':'#ethStart').click()
  else await p.locator('#grid button').nth((num-1)*2+(smki?0:1)).click()
  await wait(()=>!!document.querySelector('iframe.arrived'),'in')
  const f=p.frameLocator('iframe.arrived')
  if(!smki&&action==='snap')await wait(()=>!document.querySelector('iframe.arrived').contentDocument.body.classList.contains('flying'),'seek',245)
  await nap(smki?880:action==='snap'?350:3180)
  console.log(id,await f.locator("body").evaluate(el=>[el.className,el.querySelector('#reader h2,#sheet h1')?.innerText,el.ownerDocument.defaultView.STAGE?.R?.info.memory]))
  assert(!await f.locator('body.no3d,body.text-only').count())
  await snap('room')
  await sample('enter')
  await f.locator(smki?'#gallery':'#btn-galeri').click()
  await wait(()=>!document.querySelector('#hud').hidden&&!document.querySelector('iframe.arrived'),'back',242)
  await nap(280);await snap('outside')
  if(await p.locator('#pair button').count()===2&&await p.locator('#pair button').first().innerText().then(t=>t.includes('Kembali'))){
   await p.locator('#pair button').first().click()
   await wait(()=>!document.querySelector('#hud').hidden,'exit',152)
   await nap(460);await snap('hall')
  }
 }
 console.log('END',requests.length,errors.length)
 assert(!requests.length&&!errors.length)
}catch(e){console.log('FAIL',String(e).slice(0,300));await snap('failed');process.exitCode=1}finally{await b.close()}
