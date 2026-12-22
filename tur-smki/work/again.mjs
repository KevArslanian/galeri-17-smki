import {test,url,nap} from './base.mjs'
import assert from 'node:assert/strict'
const name=process.argv[2]||'repeat'
const {p,b,errors,shot}=await test(name,{width:1180,height:745,reduce:true})
const open=async n=>{
 await p.evaluate(n=>{document.querySelector('#directory').click();document.querySelectorAll('#grid button')[n].click()},n)
 await p.waitForFunction(()=>document.querySelector('iframe.arrived'));await nap(930)
}
const back=async()=>{await p.evaluate(()=>window.galeriBack());await p.waitForFunction(()=>!document.querySelector('iframe.arrived'));await nap(200)}
try{
await p.goto(url+'galeri/')
await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:42000})
await open(2)
const f=p.frames().at(-1)
await f.evaluate(()=>{const r=document.querySelector('#reader');r.scrollTop=r.scrollHeight})
await nap(650)
console.log('Saved',await f.evaluate(()=>Object.keys(localStorage).filter(k=>localStorage[k].includes('"read"')).map(k=>JSON.parse(localStorage[k]).read)))
await back()
await open(2)
await shot('again')
console.log('Reopened',await f.evaluate(()=>[document.body.className,document.querySelector('#reader h2')?.textContent]))
await back()
await open(1)
const book=p.frames().at(-1)
await book.evaluate(()=>{window.STAGE.R.getContext().getExtension('WEBGL_lose_context')?.loseContext()})
await nap(700)
await shot('lost')
console.log('Lost',await book.evaluate(()=>document.body.className))
await back()
await open(3)
console.log('E02',await book.evaluate(()=>[document.body.className,document.querySelector('#sheet h1').innerText]))
console.log('END',errors.length)
}finally{await b.close()}
