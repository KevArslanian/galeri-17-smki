import {test,url,nap} from './phonebase.mjs'
const {p,b,errors}=await test("return/check",{width:1160,height:754,mode:"imersif"})
try{
 await p.goto(process.env.SITE||url,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('#loader')?.dataset.leaving,null,{timeout:70000})
 const t=Date.now()
 for(let i=0;i<21;i++){
  await nap(Math.max(0,2640+i*98+t-Date.now()))
  await p.screenshot({clip:{x:280,y:0,width:600,height:224},path:'return/light'+i+'.jpg',quality:95,scale:'css'})
 }
 await p.waitForFunction(()=>!document.querySelector('#hud').inert)
 console.log('light elapsed',Date.now()-t,errors.length)
}finally{await b.close()}
