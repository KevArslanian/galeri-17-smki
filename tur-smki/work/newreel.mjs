import {chromium} from 'playwright'
import {url,nap} from './phonebase.mjs'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
const p=await b.newPage({viewport:{width:1280,height:720},recordVideo:{dir:'./rec',size:{width:1280,height:720}}})
p.on('pageerror',err=>console.log('error',err.message.slice(0,260)))
await p.addInitScript(()=>{
 localStorage.setItem('galeri-grafis','imersif')
 if(window!==top)return
 const connect=AudioNode.prototype.connect
 AudioNode.prototype.connect=function(dest,...a){
  if(dest===this.context.destination){
   const out=this.context.createMediaStreamDestination(),chunks=[]
   connect.call(this,out)
   const recorder=new MediaRecorder(out.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:160000})
   recorder.ondataavailable=e=>chunks.push(e.data)
   recorder.start()
const start=Date.now()
   window.finishSound=()=>new Promise(resolve=>{
    recorder.onstop=async()=>{
     const file=new Uint8Array(await new Blob(chunks).arrayBuffer())
     let raw=''
     for(let n=0;n<file.length;n+=12000)raw+=String.fromCharCode(...file.subarray(n,n+12000))
     resolve({start,data:btoa(raw)})
    }
    recorder.stop()
   })
  }
  return connect.call(this,dest,...a)
 }
})
await p.goto(url,{timeout:65000})
await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:55000})
await p.evaluate(()=>document.querySelector('#directory').addEventListener('click',()=>window.menuAt=Date.now(),{once:true}))
const start=Date.now()
await nap(1900)
await p.locator('#directory').click()
await nap(900)
const click=async id=>await p.evaluate(selector=>document.querySelector('iframe.arrived').contentDocument.querySelector(selector).click(),id)
const events=[]
for(const id of [0,2,3,7]){
 if(id){
  await p.locator('#directory').click()
  await nap(670)
  await p.locator('#grid button').nth(2*(id-1)).click()
 }else await p.locator('#extra').click()
 await p.waitForSelector('#jump:visible',{timeout:26000})
 const a=(Date.now()-start)/1000
 await p.waitForFunction(id=>!!document.querySelector('iframe.arrived')&&(!id||document.querySelector('iframe.arrived').contentDocument.querySelector('body.reading #reader h2')),id,{timeout:15000})
 const b=(Date.now()-start)/1000
 events.push([id,a,b])
 console.log('Scene',id,a,b)
 await nap(id===7?2700:1320)
 if(id!==7){
  await click('#gallery')
  await p.waitForFunction(()=>!document.querySelector('#hud').hidden&&!document.querySelector('iframe.arrived'))
  await nap(350)
  await p.locator('#pair button').first().click()
  await p.waitForFunction(()=>!document.querySelector('#hud').hidden)
  await nap(370)
 }
}
writeFileSync('grain/times.json',JSON.stringify(events))
const audio=await p.evaluate(()=>window.finishSound?.())
if(audio){
 writeFileSync('grain/tour-audio.webm',Buffer.from(audio.data,'base64'))
 writeFileSync('grain/offset',String((audio.start-start)/1000))
 writeFileSync('grain/menu',String(((await p.evaluate(()=>window.menuAt))-start)/1000))
 console.log('audio',audio.data.length,'starts',(audio.start-start)/1000)
}
const dur=(Date.now()-start)/1000
const file=await p.video().path()
await p.context().close();await b.close()
writeFileSync('grain/recording',file+'\n'+dur+'\n')
console.log(file,dur)
