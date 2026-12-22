import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const engine=process.argv[2]||'chrome',noGL=!!process.argv[3],name=engine+(noGL?'-no':'-yes')
const {b,p,shot,errors,info}=await test(name,{engine,noGL,reduce:true,width:engine==='chrome'?1152:820,height:engine==='chrome'?728:660})
p.on('console',m=>{if(m.type()==='warning'&&/(Error|failed|GLTFLoader)/i.test(m.text()))console.log('warn',m.text().slice(0,200))})
p.setDefaultTimeout(22000)
p.on('response',r=>{if(r.status()>399)console.log('HTTP',r.url().slice(0,110))})
try{
await p.goto(url+'?qa',{timeout:60000})
await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:60000})
for(const d of ((engine==='chrome'||noGL)?['S00','S01','S02','S03','S04','S05','S06','S07','E00','E01','E02','E03','E04','E05','E06','E07','S03']:['S00','S07','S04','E01','S01'])){
 const id=Number(d.slice(1)),sm=d[0]=='S'
 await p.evaluate(([id,sm])=>{
 const sel=s=>document.querySelector(s)
 if(!sel('#index').open)sel('#directory').click()
 ;(id?sel('#grid').children[2*id-(sm?2:1)]:sel(sm?'#extra':'#ethStart')).click()
 },[id,sm])
 await p.waitForFunction(()=>document.querySelector('iframe.arrived'))
 const f=p.frames().find(f=>f.parentFrame()&&f.url().includes('srcdoc')&&f.name()!==null&&f!==p.mainFrame())
 if(sm){
 await p.waitForFunction(id=>{const doc=document.querySelector('iframe.arrived').contentDocument;return id===0?!doc.querySelector('.study')||doc.body.classList.contains('text-only'):doc.body.classList.contains('reading')&&doc.querySelector('#reader h2')?.textContent===doc.defaultView.book.lesson[id].title},id)
 }else{
 await p.waitForFunction(()=>document.querySelector('iframe.arrived').contentDocument.body.classList.contains('ready'))
 }
 await nap(sm?350:550)
 const result=await p.evaluate(()=>{
 const doc=document.querySelector('iframe.arrived').contentDocument
 return [doc.body.className, doc.body.innerText.slice(0,135).replaceAll('\n',' '),doc.querySelector('#reader h2')?.innerText || doc.querySelector('#sheet')?.innerText.slice(0,80),doc.documentElement.scrollWidth]
 })
 console.log(name,d,JSON.stringify(result))
 if(['S00','E01','S07','E07'].includes(d))await shot(d)
 await p.evaluate(()=>document.querySelector('iframe.arrived').contentDocument.querySelector('#gallery,#btn-galeri').click())
 await p.waitForFunction(()=>!document.querySelector('iframe.arrived'))
 await nap(40)
}
console.log('END',name,errors.length)
}catch(e){console.log('FAILED',e.message.slice(0,850));await info();await shot('error');process.exitCode=1}
finally{await b.close()}
