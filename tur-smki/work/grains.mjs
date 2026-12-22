import {test,url,nap} from './phonebase.mjs'
const [tag,eng,shape,mode,...doors]=process.argv.slice(2)
const touch=shape!='desk',vw=touch?390:1152,vh=touch?790:648
const {p,b,errors}=await test(tag,{width:vw,height:vh,engine:eng,touch,mode})
const root=process.env.SITE||url
p.setDefaultTimeout(40000)
p.on('console',m=>{if((m.type()==='warning'&&/compile|shader|failed|error/i.test(m.text()))||m.type()==='error')console.log(m.text().slice(-530))})
try{
 await p.goto(root+'?qa')
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await p.evaluate(()=>{document.querySelector('#hud').hidden=true;__walk.pause=true})
 for(const id of doors){
  await p.evaluate(id=>__walk.arm(id)&&0,id)
  await p.waitForFunction(id=>__walk.arm(id).shot,id)
  const len=await p.evaluate(id=>__walk.length(id),id)
  const samples=process.env.PHASES?.split(',').map(Number)||[-.68,-.53,-.36,-.14,0,.08,.16,.25,.36,.48,.56,.65,.74,.82,.94,1]
  for(let [i,s] of samples.entries()){
   await p.evaluate(([id,t,s])=>{
    const w=__walk.arm(id)
    if(s<=0){w.el.className='preparing';__walk.frame(id,t)}
    if(s>=0){w.el.className='forming';w.el.contentWindow.portalGrow(s,.022)}
   },[id,len+Math.min(s,0),s]);await nap(21)
   await p.screenshot({path:'grain/'+tag+id+'-'+i+'.jpg',quality:93,scale:'css'})
  }
  console.log(id,errors.length)
 }
 console.log('END',tag,errors.length)
}catch(e){console.log('FAIL',String(e).slice(0,450));process.exitCode=1}finally{await b.close()}
