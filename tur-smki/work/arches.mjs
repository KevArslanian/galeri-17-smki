import {test,url,nap} from './phonebase.mjs'
const [tag='before',engine='chrome',mode='imersif',layout='wide']=process.argv.slice(2)
const mobile=layout!=='wide'
const name='arches/'+[tag,engine,mode,layout].join('-')
const {p,b,errors}=await test(name,{width:mobile?393:1478,height:mobile?852:868,touch:mobile,engine,mode,reduce:true})
try{
 if(tag==='trial'){
   await p.addInitScript(()=>{
    Object.defineProperty(window,'plans',{set(d){
     for(const a of d.B)if(a[0].startsWith('Vault.')&&a[2]==='bronze'&&a[10]!==0)a[7]=.235
     Object.defineProperty(window,'plans',{value:d})
    },configurable:true})
   })
 }
 await p.goto(process.env.SITE||url)
 await p.waitForFunction(()=>document.querySelector('#loader').hidden&&!document.querySelector('#walk').hidden)
 await p.locator('#pair button').last().click()
 await p.waitForFunction(()=>document.querySelector('#area').textContent.startsWith('Lorong'))
 await p.keyboard.press('h')
 await nap(280)
 const drag=async(dx,dy)=>{
  const x=mobile?190:735,y=mobile?457:460
  await p.mouse.move(x,y)
  await p.mouse.down()
  await p.mouse.move(x+dx,y+dy,{steps:4})
  await p.mouse.up()
  await nap(130)
 }
 const snap=async label=>p.screenshot({path:name+'-'+label+'.png',scale:'css'})
 await drag(14,mobile?-85:-79);await snap('up')
 await drag(-13,-14);await snap('mid')
 await drag(60,-30);await snap('side')
 await p.keyboard.down('w');await nap(500);await p.keyboard.up('w');await nap(100);await snap('close')
 await drag(-61,-100);await snap('under')
 console.log(name,await p.evaluate(()=>Array.from(new Set(plans.B.filter(a=>a[0].startsWith('Vault.')&&a[10]).map(a=>a[2]+' '+a[7])))),errors)
 if(errors.length)process.exitCode=1
}finally{await b.close()}
