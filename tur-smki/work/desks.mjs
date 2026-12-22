import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const [name='before',engine='chrome',mode='imersif',layout='wide',route='solo']=process.argv.slice(2)
const mobile=layout==='phone',pair=route==='main',prefix='pillars/'+name+'-'
const {p,b,errors}=await test('pillars/'+name,{width:mobile?393:1334,height:mobile?852:878,touch:mobile,engine,mode,reduce:true})
const snap=label=>p.screenshot({path:prefix+label+'.png',scale:'css'})
p.setDefaultTimeout(40000)
try{
 const host=process.env.SITE||url
 let q=p
 if(pair){
  await p.goto(host)
  await p.waitForFunction(()=>document.querySelector('#loader').hidden)
  await p.locator('#pair button').first().click()
  const frame=await p.waitForSelector('iframe.arrived');q=await frame.contentFrame()
 }else{
  await p.goto(host+'atrium/?qa')
  await q.waitForFunction(()=>document.querySelector('#loading').hidden&&window.__atrium?.objects?.filter(Boolean).length===9)
 }
 const inspect=async i=>{
  await q.locator('#path [data-go="'+i+'"]').click()
  await q.waitForFunction(()=>document.body.classList.contains('study')&&document.querySelector('#readout [data-back]'))
  await nap(480)
 }
 const leave=async()=>{
  if(await q.evaluate(()=>document.body.classList.contains('reading')))await p.keyboard.press('Escape')
  await nap(180)
  await p.keyboard.press('Escape')
  await q.waitForFunction(()=>!document.body.classList.contains('study'))
  await nap(400)
 }
 if(name==='before'||name==='local'){await snap('start')}
 await inspect(8);await snap('read');await leave();await snap('back')
 await p.keyboard.press('h');await nap(160)
 await snap('front')
 if(!pair){
   console.log('returned',await q.evaluate(()=>[__atrium.cam.position.toArray(),__atrium.cam.rotation.toArray(),__atrium.page]))
   const pose=async(x,z,y=1.73)=>{await q.evaluate(([x,z,y])=>__atrium.cam.position.set(x,y,z),[x,z,y]);await nap(175)}
   await pose(0,5.15);await snap('hall')
   await pose(0,7.1);await snap('centre')
   for(const x of [1.55,-1.55]){await pose(x,7.1);await snap(x>0?'left':'right')}
   await pose(0,7.1)
 }else{
   await p.keyboard.down('s');await nap(565);await p.keyboard.up('s');await nap(490);await snap('centre')
 }
 await p.keyboard.press('h');await nap(320)
 const pin=q.locator('#pins [data-go="8"]')
 if(await pin.isVisible()){
   console.log('pin',await pin.boundingBox())
   await pin.click({timeout:3700})
   await q.waitForFunction(()=>document.body.classList.contains('study'))
   await nap(380)
 }else throw Error('Missing 08 pin')
 if(name==='before'||name==='local'){
  for(const i of [1,2,3,4,5,6,7]){
   await inspect(i);await leave()
   await p.keyboard.press('h');await nap(145);await snap('b'+i)
   await p.keyboard.press('h');await nap(230)
  }
 }
 console.log('END',name,errors);assert.equal(errors.length,0)
}catch(e){console.log('FAIL',e.stack?.slice(0,530));await snap('error');process.exitCode=1}finally{await b.close()}
