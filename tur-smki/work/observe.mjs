import {test,url,nap} from './phonebase.mjs'
const {b,p,errors}=await test('observe',{width:412,height:839,touch:true,mode:process.argv[2]||'lancar'})
try{
 await p.addInitScript(()=>{
  if(window===top){window.events=[]; window.alloc={}}
  if(!window.WebGL2RenderingContext)return
  const gl=WebGL2RenderingContext.prototype
  const group=x=>x.canvas.id||'Etika'
  for(const id of ['texStorage2D','texImage2D','bufferData']){
   const old=gl[id]
   gl[id]=function(...v){
    const n=group(this)+'-'+id
    let bytes=id==='bufferData'?(v[1]?.byteLength||+v[1]):id==='texStorage2D'?v[3]*v[4]*4*(v[1]>1?1.33:1):v.length>=9?v[3]*v[4]*4:v[5]?.width*v[5]?.height*4
    top.alloc[n]=(top.alloc[n]||0)+(bytes||0)
    return old.apply(this,v)
   }
  }
  if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame'))new PerformanceObserver(list=>{for(const e of list.getEntries())if(e.duration>55)top.events.push([Math.round(e.startTime+performance.timeOrigin-top.performance.timeOrigin),Math.round(e.duration),Math.round(e.styleAndLayoutStart-e.startTime),e.scripts.slice(0,4).map(s=>[s.sourceFunctionName,s.invoker,Math.round(s.duration)])])}).observe({type:'long-animation-frame'})
 })
 await p.goto(url)
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await nap(450)
 console.log('boot',await p.evaluate(()=>[Math.round(performance.now()),Object.fromEntries(Object.entries(alloc).map(([k,v])=>[k,Math.round(v/1e6)])),JSON.stringify(events)]))
 await p.evaluate(()=>{
 let i=0
 for(let w of document.querySelectorAll('iframe')){
 const inner=w.contentWindow
 for(const m of ['portalGo','portalSeek','portalArm','portalShot','portalGrow','portalEnter']){
 const fn=inner[m]
 if(!fn)continue
 inner[m]=(...args)=>{const t=performance.now();const v=fn(...args),d=performance.now()-t;if(d>25)events.push([m,Math.round(t),Math.round(d)]);return v}
 }
 }
 events.length=0;fps.length=0
 })
 await p.locator('#pair button').first().tap()
 await p.waitForSelector('iframe.arrived');await nap(400)
 console.log('after',await p.evaluate(()=>[Math.round(performance.now()),Math.max(...fps),JSON.stringify(events)]))
 console.log(errors)
}finally{await b.close()}
