import {test,url,nap} from './phonebase.mjs'
const [label='a',engine='chrome',shape='wide',mode=shape==='wide'?'imersif':'lancar',action]=process.argv.slice(2)
const sizes={wide:[1366,766],phone:[393,812],flat:[844,390],tiny:[320,568],small:[568,320]}
const [width,height]=sizes[shape]
const {p,b,errors}=await test('dawn/'+label,{engine,width,height,mode,touch:shape!=='wide',reduce:action==='reduce'})
const snap=async n=>p.screenshot({path:'dawn/'+label+'-'+n+'.jpg',quality:92,scale:'css'})
try {
 await p.goto(process.env.SITE||url,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#loader[data-leaving]',{state:'attached',timeout:50000})
 const begin=Date.now()
 if(action!=='reduce'){
  if(!action)for(const n of [1040,1330,1590,1870,2170,2460,2680,2940,3190,3490,3770,4070,4420,4810,5520]){
   await nap(Math.max(0,n+begin-Date.now())); await snap(n)
  }
  else{
   await p.waitForSelector('#jump:visible',{timeout:6000})
   if(action==='skip')await p.locator('#jump').click()
   if(action==='tap')await p.touchscreen.tap(width/2,height/2)
   if(action==='key')await p.keyboard.press('Escape')
   if(action==='motion')await p.emulateMedia({reducedMotion:'reduce'})
   if(action==='rotate')await p.setViewportSize({width:height,height:width})
  }
 }
 await p.waitForFunction(()=>!document.querySelector('#hud').inert&&!document.querySelector('#hud').hidden&&!document.querySelector('#jump').hidden===false,null,{timeout:8500})
 console.log('home',label,Date.now()-begin,errors.length)
 await nap(300);await snap('home')
 await p.locator('#directory').click({timeout:3000});await p.waitForSelector('dialog#directory,dialog[open]',{timeout:3000})
 console.log('menu',await p.locator('#grid button').count())
 if(errors.length)throw Error(errors.join(';').slice(0,350))
}catch(e){console.log('FAIL',e.message.slice(0,480));await snap('error');process.exitCode=1}finally{await b.close()}
