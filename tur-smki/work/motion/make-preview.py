import os
from pathlib import Path
w=Path(os.environ['W'])
s=(w/'demo.mjs').read_text()
s=s.replace("await p.addInitScript(()=>{localStorage.setItem('galeri-grafis','lancar')})","""await p.addInitScript(()=>{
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
})""")
s=s.replace("await nap(3210)","""await nap(3200)
await p.locator('#directory').click()
await nap(750)
await p.locator('#grid button').nth(12).click()
await p.waitForFunction(()=>document.querySelector('iframe.arrived')?.contentDocument.querySelector('body.reading #reader h2'),null,{timeout:42000})
await nap(3300)
const audio=await p.evaluate(()=>window.finishSound?.())
if(audio){
 writeFileSync('tour-audio.webm',Buffer.from(audio.data,'base64'))
 writeFileSync('offset',String((audio.start-start)/1000))
 console.log('audio',audio.data.length,'starts',(audio.start-start)/1000)
}""")
(w/'show.mjs').write_text(s)
