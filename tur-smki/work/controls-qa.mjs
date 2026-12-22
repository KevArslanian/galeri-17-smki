import {test,nap,url} from './phonebase.mjs'
import assert from 'node:assert/strict'
const [label='before',place='stand',device='chrome',shape='tall']=process.argv.slice(2)
const [width,height]=shape==='tall'?[393,801]:[844,390]
const {b,p,errors}=await test('controls/'+label,{width,height,touch:true,engine:device,mode:'lancar'})
const host=process.env.SITE||url
const snap=async name=>p.screenshot({path:'controls/'+label+'-'+name+'.jpg',scale:'css',quality:87})
try{
 p.setDefaultTimeout(55000)
 let f=p
 if(place==='stand'){
  await p.goto(host+'atrium/?qa',{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#skipIntro:visible')
  await p.locator('#skipIntro').tap()
 }else{
  await p.goto(host,{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#jump:visible');await p.locator('#jump').tap()
  await p.locator('#pair button').first().tap()
  await p.waitForSelector('iframe.arrived')
  f=await (await p.locator('iframe.arrived').elementHandle()).contentFrame()
 }
 await f.waitForSelector('#stick:visible')
 await nap(390)
 const pos=()=>f.evaluate(()=>{let c=window.__atrium?.cam;return {yaw:c?.rotation.y,pos:c?.position.toArray(),speed:window.__atrium?.walk,stick:document.querySelector('#stick i').style.transform,page:window.__atrium?.page}})
 const rect=await f.locator('#stick').boundingBox()
 const walk={x:Math.round(rect.x+rect.width/2),y:Math.round(rect.y+rect.height/2)-29,id:1}
 const cam={x:Math.round(.76*width),y:Math.round(.57*height),id:2}
 const turn={...cam,x:cam.x-109,y:cam.y-14}
 await f.evaluate(()=>{
  window.report=[]
  for(const ev of ['pointerdown','pointerup','pointercancel','lostpointercapture','gotpointercapture']) document.addEventListener(ev,e=>report.push([e.type,e.target.id,e.pointerId,e.isPrimary].join('/')),true)
 })
 const cdp=device==='chrome'?await p.context().newCDPSession(p):null
 const down=async pt=>touch('touchStart',pt)
 const move=async pt=>touch('touchMove',pt)
 const up=async pt=>touch('touchEnd',pt)
 const touches=new Map()
 async function touch(type,pt){
  const was=touches.get(pt.id)
  if(type==='touchStart')pt={...pt,primary:!touches.size}
  else pt={...pt,primary:was.primary}
  if(type==='touchEnd'||type==='touchCancel') touches.delete(pt.id)
  else touches.set(pt.id,pt)
  if(cdp)await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:(type==='touchEnd'?[pt]:[...touches.values()]).map(({x,y,id})=>({x,y,id}))})
  else await f.evaluate(({pt,type})=>{
   const el=document.getElementById(pt.id===1?'stick':'world')
   el.setPointerCapture=()=>{};el.hasPointerCapture=()=>true
   el.dispatchEvent(new PointerEvent(({touchStart:'pointerdown',touchMove:'pointermove',touchEnd:'pointerup',touchCancel:'pointercancel'})[type],{pointerType:'touch',pointerId:pt.id,isPrimary:pt.primary,clientX:pt.x,clientY:pt.y,bubbles:true,buttons:type==='touchEnd'?0:1}))
  },{pt,type})
  await nap(48)
 }
 async function swipe(a,b){for(let k=1;k<=6;k++)await move({...b,x:Math.round(a.x+(b.x-a.x)*k/6),y:Math.round(a.y+(b.y-a.y)*k/6)});await nap(150)}
 const first=await pos()
 console.log(label,place,device,'start',first,rect)
 await snap('start')
 await down(walk);await nap(190);await down(cam)
 const a=await pos()
 await swipe(cam,turn)
 const d=await pos();await snap('turn')
 await up(turn);await nap(190);const e=await pos()
 await down(cam);await swipe(cam,turn)
 const g=await pos()
 await up(walk);await nap(240)
 await swipe(turn,cam);const h=await pos()
 await up(cam);await nap(420)
 const idle=await pos()
 await down(cam);await down(walk)
 await swipe(cam,turn);const i=await pos();await snap('reverse')
 await up(walk);await up(turn);await nap(420)
 const stop=await pos()
 console.log('values',JSON.stringify([a,d,e,g,h,idle,i,stop]))
 console.log('trace',await f.evaluate(()=>report.join(' ')))
 console.log('errors',errors.length)
 assert.equal(errors.length,0)
 assert.equal(e.stick.includes('translate'),true)
 assert.equal(h.stick,'none')
 assert.equal(stop.stick,'none')
 if(place==='stand'){
  const delta=[d.yaw-a.yaw,g.yaw-e.yaw,g.yaw-h.yaw,i.yaw-idle.yaw]
  console.log('angles',delta)
  assert(delta.every(x=>x>.28))
  assert(Math.hypot(e.speed.x,e.speed.z)>1)
  assert(Math.hypot(stop.speed.x,stop.speed.z)<.15)
 }
 console.log('PASS')
}catch(e){console.log('FAIL',e.stack?.slice(0,380));await snap('failed');process.exitCode=1}finally{await b.close()}
