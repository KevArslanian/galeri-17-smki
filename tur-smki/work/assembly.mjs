import {test,url,nap} from './base.mjs'
const name=process.argv[2]||'a'
const {p,b,errors,shot}=await test(name,{width:process.argv[4]?390:960,height:process.argv[4]?780:554,mode:process.argv[5]||'lancar'})
try{
 await p.goto(url+'galeri/?qa')
 await p.waitForFunction(()=>!!window.__walk&&document.querySelector('#loader').hidden,null,{timeout:65000})
 await p.evaluate(()=>{__walk.pause=true;document.querySelector('#hud').hidden=true})
 for(const number of (process.argv[3]||'002').split('')){
  const door='S0'+number
  await p.evaluate(d=>{__walk.arm(d)},door)
  await p.waitForFunction(()=>document.querySelector('iframe')?.contentWindow?.portalGrow&&document.querySelector('iframe').contentDocument.querySelector('#loading').hidden,null,{timeout:40000})
  await p.evaluate(d=>{__walk.frame(d,__walk.length(d));document.querySelector('iframe').className='forming'},door)
  let index=0
  for(const progress of [0,.13,.25,.38,.5,.63,.76,.88,1]){
   await p.evaluate(t=>document.querySelector('iframe').contentWindow.portalGrow(t,.016),progress)
   await nap(65);await shot(door+'-'+index++)
  }
  console.log(door,'done')
 }
 console.log('errors',errors.length)
}finally{await b.close()}
