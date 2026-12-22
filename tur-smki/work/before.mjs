import {test,url,nap} from './base.mjs'
for(const [name,opts] of [['old',{noGL:true,width:375,height:667}],['orig',{}],['oldmobile',{width:360,height:740,touch:true,reduce:true}]]){
 const {b,p,shot,info,perf}=await test(name,opts)
 try{
 await p.goto(url+'galeri/?qa')
 await p.waitForSelector('#loader',{state:'hidden',timeout:22000}).catch(()=>{})
 await nap(1200);await info();await shot('go');await perf()
 if(!opts.noGL)await p.click('#directory',{timeout:2000})
 await nap(650);await shot('menu')
 await p.locator('#grid button').nth(2).click({timeout:2000})
 await p.waitForSelector('iframe.arrived',{timeout:16000}).catch(()=>{})
 await nap(1800);await info();await perf();await shot('s02')
 if(!opts.noGL)await p.frameLocator('iframe.arrived').locator('#gallery').click({timeout:2000})
 await nap(800);await shot('out')
 }catch(err){console.log(err.message.slice(0,220))}finally{await b.close()}
}
