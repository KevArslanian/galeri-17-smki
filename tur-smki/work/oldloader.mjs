import {test,url,nap} from './phonebase.mjs'
const {b,p,shot}=await test('warm/open',{width:1140,height:680,mode:'imersif'})
await p.route('**/assets/facade-*.gz',async r=>{await nap(2700);await r.continue()})
await p.goto(url);await nap(1320);await shot('wait')
await p.waitForFunction(()=>document.querySelector('#loader').hidden);await nap(1860);await shot('ready');await b.close()
