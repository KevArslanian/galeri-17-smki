import {test,url,nap} from './base.mjs'
const name=process.argv[2]||'mapcheck'
const {b,p,shot,errors}=await test(name,{width:1280,height:720,reduce:true})
try{
 await p.goto(url+'world/?qa',{timeout:55000})
 await p.waitForFunction(()=>document.querySelector('#loading').hidden,null,{timeout:55000})
 await p.locator('#map').click()
 for(const [width,height] of [[1280,720],[1366,768],[960,590],[820,650],[640,480],[568,320],[740,360],[844,390],[320,568],[360,740],[390,850],[1024,768]]){
  await p.setViewportSize({width,height})
  await nap(290)
  const issues=await p.evaluate(()=>{
    const results=[]
    const overlap=(a,b)=>a.x<b.right&&a.right>b.x&&a.y<b.bottom&&a.bottom>b.y
    const text=document.querySelector('#compass')
    const range=document.createRange();range.selectNodeContents(text)
    const targets=[range.getBoundingClientRect(), ...Array.from(document.querySelectorAll('#hud button,#goal button,#pins span')).map(el=>el.getBoundingClientRect())].filter(r=>r.width)
    targets.forEach((r,i)=>targets.slice(i+1).forEach((q,k)=>{if(overlap(r,q))results.push('text overlap at '+[Math.round(q.x),Math.round(q.y)])}))
    document.querySelectorAll('#pins button').forEach((e,i)=>{
     let r=e.getBoundingClientRect()
     if(!e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))results.push('unavailable '+i)
    })
    return results
  })
  console.log(width,height,JSON.stringify(issues));await shot(width)
 }
 console.log('END',errors.length)
}finally{await b.close()}
