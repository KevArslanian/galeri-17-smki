import {chromium,webkit,devices} from 'playwright'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('./warm/',import.meta.url)))
const [label='base',engine='chrome',mode='lancar',list='S00,E00,S02']=process.argv.slice(2)
const host=process.env.SITE||'http://127.0.0.1:5195/'
const b=engine==='webkit'?await webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-gpu']})
const device=engine==='chrome'?'Pixel 7':engine==='webkit'?'iPhone 15 Pro':null
const p=await b.newPage({...device?devices[device]:{viewport:{width:1366,height:820}},reducedMotion:process.env.REDUCE?'reduce':'no-preference'})
const nap=ms=>new Promise(r=>setTimeout(r,ms))
const name=label+'-'+engine+'-'+mode
p.setDefaultTimeout(75000)
const errors=[]
let requests=[]
p.on('pageerror',e=>{console.log('ERROR',e.message.slice(0,200));errors.push(e.message)})
p.on('console',m=>{if(m.type()==='log')console.log('ts',m.text().slice(0,120));if(m.type()==='error'){errors.push(m.text().slice(0,160));console.log(m.type(),errors.at(-1))}})
p.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url().split('/').at(-1))})
p.on('response',r=>{if(r.status()>=400)errors.push(r.status())})
const snap=async id=>p.screenshot({path:name+'-'+id+'.jpg',scale:'css',quality:88})
try{
 await p.addInitScript(m=>{
  try{localStorage.setItem('galeri-grafis',m)}catch{}
  const native=window.requestAnimationFrame
  if(self!==top){
    window.requestAnimationFrame=function(cb){return native.call(window,function(t){const a=performance.now();cb.call(this,t);const ms=performance.now()-a;if(ms>30&&parent.ts)console.log('child',Math.round(a-parent.ts),Math.round(ms),cb.name)})}
    return
  }
  document.addEventListener("DOMContentLoaded",()=>{
    const ready=window.portalLoaded
    window.portalLoaded=win=>{
      if(win.portalRedraw&&win.portalSeek){
        const R=win.STAGE.R
        const gl=R.getContext()
        for(const key of ['getProgramParameter','compileShader','shaderSource','texImage2D','texSubImage2D','linkProgram','getShaderParameter','getUniformLocation','getShaderInfoLog','getProgramInfoLog','drawArrays','drawElements','useProgram','drawElementsInstanced','checkFramebufferStatus']){
          const method=gl[key]
          gl[key]=function(...args){const t=performance.now(),r=method.apply(this,args),dt=performance.now()-t;if(dt>5||key==='texSubImage2D')console.log('gl',key,Math.round(dt),args.at(-1)?.width,args.at(-1)?.height);return r}
        }
        for(const k of ['render','setSize']){
          const fn=R[k]
          R[k]=function(...args){
            const a=time()
            if(k==='setSize'){
              const sz=this.getSize(new win.GALERI_LIB[0].Vector2())
              console.log('size',sz.x,sz.y,args[0],args[1])
              if(sz.x===args[0]&&sz.y===args[1])return
            }
            const before=this.info.programs.length
            const result=fn.apply(this,args)
            if(time()-a>6||!window.ts)console.log('stats',a,Math.round(time()-a),before,this.info.programs.length,this.info.memory.textures,this.info.render.calls, args[1]?.position?.toArray().map(x=>x.toFixed(1)).join(','))
            if(time()-a>10)console.log('task',k,a,time()-a)
            return result
          }
        }
        console.log("preview")
        win.portalHold=false
        win.portalSeek(0)
        win.portalHold=true
      }
      return ready(win)
    }
  })
  window.ts=0
  const time=()=>Math.round(performance.now()-window.ts)
  window.requestAnimationFrame=function(cb){
   return native.call(window,function(t){const start=time();cb.call(this,t);const end=time();if(end-start>28&&window.ts)console.log('script',start,end,cb.name)})
  }
  setInterval(()=>{for(const f of document.querySelectorAll('iframe')){
   const w=f.contentWindow
   if(!w?.portalGo||w.__patch)continue
   w.__patch=true
   for(const k of ['portalGo','portalSeek','portalEnter','portalRedraw','portalMute']){
    const v=w[k];if(v)w[k]=function(...args){const a=time();const r=v.apply(this,args);const b=time();if(window.ts&&(k!=='portalSeek'||b-a>10))console.log(k,a,b);return r}
   }
  }},150)
  const obs=new MutationObserver(()=>{if(window.ts)console.log('frame',time(),document.querySelector("iframe:not(.parked)")?.className)})
  document.addEventListener('DOMContentLoaded',()=>obs.observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']}),{once:true})
  
  window.ms=[];window.progress=[];let last
  requestAnimationFrame(function tick(t){
   const $=s=>document.querySelector(s)
   const pct=$('#load-text')?.textContent,loader=$('#loader')
   if(!loader?.hidden&&pct&&progress.at(-1)?.[1]!==pct)progress.push([Math.round(t),pct])
   if(window.ts&&last&&t-last>40)console.log('hitch',time(),Math.round(t-last),Math.round(performance.now()-t));if(last)ms.push([+(t-last).toFixed(1),!loader?.hidden?'boot':$('#preload')?.hidden===false?'wait':$('iframe:not(.parked)')?.className||'hall'])
   last=t;requestAnimationFrame(tick)
  })
 },mode)
 const stats=async()=>p.evaluate(()=>{
  const a=ms.splice(0)
  const agg=b=>{const l=b.map(x=>x[0]).sort((a,b)=>a-b);return [Math.round(l.reduce((a,b)=>a+b,0)),l[Math.floor(l.length*.95)],l.at(-1),l.filter(x=>x>50).length]}
  return Object.fromEntries([...new Set(a.map(x=>x[1]))].map(k=>[k,agg(a.filter(x=>x[1]===k))]))
 })
 await p.route('**/assets/book-*.html',async route=>{
  const response=await route.fetch()
  const body=(await response.text()).replace("const drawHeads = (lt, rt) => {","const drawHeads = (lt, rt) => {console.log('heads',parent.ts,lt,rt);")
     .replace("setOpen(0); coverView(); camPos.set(PW / 2, 3.2, 2.4);","setOpen(1);showPage({kind:'toc',bab:0});camPos.set(0,3,3.4);")
  await route.fulfill({response,body})
 })
 await p.goto(host,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('#loader')?.hidden)
 console.log(name,'start',await p.evaluate(()=>[Math.round(performance.now()),innerWidth,innerHeight,document.querySelectorAll('iframe').length,performance.memory?.usedJSHeapSize]),requests.length,await stats())
 console.log('load',JSON.stringify(await p.evaluate(()=>progress)))
 requests=[];await nap(390);await stats()
 for(const id of list.split(',').filter(Boolean)){
  await p.evaluate(()=>window.ts=performance.now());const smki=id[0]==='S',num=+id.slice(1)
  if(num===0&&await p.locator("#pair button").count()===3)await p.locator('#pair button').nth(smki?0:1).click()
  else{await p.locator('#directory').click();if(num===0)await p.locator(smki?"#extra":"#ethStart").click();else await p.locator('#grid button').nth((num-1)*2+(smki?0:1)).click()}
  await p.waitForSelector('iframe.arrived')
  console.log(name,id,JSON.stringify(await stats()),'requests',requests.length,requests.slice(0,3))
  requests=[];await nap(smki?420:1100)
  const f=p.frameLocator('iframe.arrived')
  console.log('room',await f.locator('body').evaluate(el=>[el.className,el.querySelector('#reader h2,#sheet h1')?.innerText,el.ownerDocument.defaultView.STAGE?.R?.info.memory]))
  await snap(id)
  if(smki)assert(!await f.locator('body.text-only').count())
  else assert(!await f.locator('body.no3d').count())
  await stats()
  await f.locator(smki?'#gallery':'#btn-galeri').click()
  await p.waitForFunction(()=>!document.querySelector('iframe.arrived')&&!document.querySelector('#hud').hidden)
  await nap(290);console.log(name,id,'back',JSON.stringify(await stats()))
 }
 console.log('END',name,errors)
 assert(!errors.length)
}catch(e){console.log('FAIL',String(e).slice(0,600));await snap('err');process.exitCode=1}finally{await b.close()}
