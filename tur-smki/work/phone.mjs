import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const {p,b,errors,shot,info}=await test('phone',{width:360,height:740,touch:true,engine:process.argv[2]||'chrome'})
p.setDefaultTimeout(31000)
const enter=async n=>{await p.locator('#directory').tap(); await p.locator('#grid button').nth(n).tap()}
const wait=async ()=>await p.waitForFunction(()=>!!document.querySelector('iframe.arrived'))
const home=async()=>await p.waitForFunction(()=>!document.querySelector('iframe.arrived')&&!document.querySelector('#hud').hidden)
const back=async()=>{await p.evaluate(()=>document.querySelector('iframe.arrived').contentDocument.querySelector('#gallery,#btn-galeri').click());await home()}
try{
 await p.goto(url,{timeout:55000});await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await enter(10);await nap(480);await p.locator('#cancel').tap();await home()
 console.log('tap cancel');await shot('cancel')
 await enter(2);await p.waitForSelector('iframe.forming');await p.keyboard.press('Escape');await home();console.log('Escape');await shot('esc')
 await enter(2);await nap(1500);await p.emulateMedia({reducedMotion:'reduce'});await wait();await nap(400);await shot('reader');await info()
 await p.setViewportSize({width:740,height:360});await nap(400);await shot('rotation')
 await back();await p.setViewportSize({width:360,height:740})
 await p.emulateMedia({reducedMotion:'no-preference'})
 await enter(1);await wait();await nap(2000);await info();await shot('etika')
 await back();console.log('E01 reverse')
 await enter(6);await wait();await nap(2700);await info();await shot('s04')
 await back();console.log('S04 reverse')
 assert.equal(errors.length,0)
 console.log('END')
}catch(e){console.log('FAILED',e.message.slice(0,880));await info();await shot('error');process.exitCode=1}finally{await b.close()}
