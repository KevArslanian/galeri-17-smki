import {test,url,nap} from './base.mjs'
for(const [name,opts] of [['plain',{width:375,height:667,noGL:true}],['phone',{width:360,height:740,touch:true,reduce:true}],['desk',{width:1280,height:760}]]){
const {b,p,shot,perf,info,errors}=await test(name,opts)
p.setDefaultTimeout(9000)
try{
await p.goto(url+'galeri/?qa')
await p.locator('#loader').waitFor({state:'hidden',timeout:45000})
await nap(800);await info();await perf()
await shot('go')
if(!opts.noGL)await p.click('#directory')
await p.locator('#grid button').nth(2).click()
await p.waitForSelector('iframe.arrived',{timeout:30000})
const f=p.frames().find(f=>f.parentFrame())
await f.waitForSelector('#reader h2');await nap(1450);await shot('s02');await info();await perf()
console.log('back',await f.evaluate(()=>{const e=document.querySelector('#gallery'),r=e.getBoundingClientRect();return [getComputedStyle(e).pointerEvents,r.x,r.y,r.width,r.height,document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.outerHTML.slice(0,120)]}))
if(name==='desk'){
 await f.locator('#reader').evaluate(e=>e.scrollTop=1100)
 await nap(900);await shot('scroll')
 await f.locator('#map').click({timeout:3500})
 await nap(2600);await shot('map');await f.locator('#map').click();await nap(2400);await shot('restore')
}
await f.locator('#gallery').click({timeout:3000})
await p.waitForSelector('iframe.arrived',{state:'detached'})
await nap(300);await shot('out');console.log(name,'ok errors',errors)
}catch(e){console.log(name,e.message.slice(0,1000));await shot('error')}finally{await b.close()}
}
