import {test,url,nap} from './phonebase.mjs'
const id=process.argv[2]||'S00',touch=process.argv[3]!='wide',engine=process.argv[4]||'chrome',mode=process.argv[5]||'lancar'
const name='t'+id+engine+(touch?'p':'w')
const {p,b,shot,errors}=await test(name,{width:touch?393:1280,height:touch?852:720,touch,engine,mode})
p.setDefaultTimeout(31000)
try{
 await p.goto(url+'?qa')
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await nap(1200);await shot('intro')
 await p.evaluate(id=>{document.querySelector('#hud').hidden=true;__walk.pause=true;__walk.arm(id)},id)
 await p.waitForFunction(id=>__walk.arm(id).shot,id)
 const len=await p.evaluate(id=>__walk.length(id),id)
 for(let [i,s] of [-1.35,-1.08,-.9,-.68,-.55,-.39,-.2,-.07,0,.14,.43,.68,.95,1.62,2.4].entries()){
  await p.evaluate(([id,t,s])=>{
   if(s<=0)__walk.frame(id,t)
   else {const w=__walk.arm(id);w.el.className='forming';w.el.contentWindow.portalGrow(s/(id==='S00'?4.45:3.36),.016)}
  },[id,len+s,s]);await nap(36)
  await p.screenshot({path:name+'-'+i+'.jpg',quality:93,scale:'css'})
 }
 console.log('Done',name,errors.length)
}catch(e){console.log('failed',String(e).slice(0,300));await shot('err')}finally{await b.close()}
