import {nap,test,url} from './base.mjs'
const name=process.argv[2]||'g'
const {b,p,shot,info,perf,errors}=await test(name,{width:960,height:560})
try{
await p.goto(url+'galeri/?qa')
await p.waitForFunction(()=>window.__walk&&document.querySelector('#loader').hidden,null,{timeout:60000})
await info();await perf()
await p.evaluate(()=>{__walk.pause=true})
for (let i=7;i<=7;i++){
const door='S0'+i
await p.evaluate(d=>{__walk.arm(d)},door)
for(const n of [0.57,0.61,0.64,0.68,0.715,0.73,0.74,0.76,0.81]){
 await p.evaluate(([d,t])=>{__walk.frame(d,__walk.length(d)*t)},[door,n])
 await nap(60);await shot(door+'-'+n)
}
console.log('checked',door)
}
console.log('errors',errors.length)
}finally{await b.close()}
