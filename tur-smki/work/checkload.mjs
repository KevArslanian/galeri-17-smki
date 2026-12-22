import {test,url,nap} from './phonebase.mjs'
const [label,engine='chrome',shape='wide',route='']=process.argv.slice(2)
const sizes={wide:[1366,766],phone:[393,812],flat:[844,390],tiny:[320,568],small:[568,320]}
const [width,height]=sizes[shape]
const {p,b,errors}=await test('warm/'+label,{engine,width,height,mode:shape==='wide'?'imersif':'lancar',touch:shape!=='wide'})
const snap=async n=>p.screenshot({path:'warm/'+label+'-'+n+'.jpg',quality:93,scale:'css'})
let resume
const release=new Promise(r=>resume=r)
try{
 const id=route?'#loading':'#loader'
 await p.route('**/assets/'+(route?'B2':'facade')+'-*.gz',async r=>{await release;await r.continue()})
 await p.goto((process.env.SITE||url)+route,{waitUntil:'domcontentloaded'})
 await nap(400);await snap('first')
 await nap(2100);await snap('wait')
 console.log(label,await p.evaluate(()=>{const t=document.querySelector('.entry-type');return [t.innerText,t.getBoundingClientRect().bottom,innerHeight,document.querySelectorAll('iframe').length]}))
 resume()
 await p.waitForSelector(id+'[data-leaving]',{state:'attached',timeout:40000})
 const begin=Date.now()
 for(const u of [150,700,985,1170,1300,1470,1600,1800]){
  await nap(Math.max(0,begin+u-Date.now()))
  await snap(String(u))
 }
 await p.waitForFunction(id=>document.querySelector(id).hidden,id)
 console.log('done',label,errors)
}catch(e){console.log('FAIL',e.message.slice(0,430));await snap('error')}finally{resume();await b.close()}
