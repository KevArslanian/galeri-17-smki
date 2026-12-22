const fs=require('node:fs')
const {spawn,execFileSync}=require('node:child_process')
const {once}=require('node:events')
const {chromium}=require('playwright')
const fps=process.env.INLAY?60:30,dt=1000/fps
const target='qa/'+(process.env.P||'journey')
const base=process.env.URL||'http://127.0.0.1:8858/'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 let recorder
 try{
 const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1})
 p.setDefaultTimeout(35000)
 const alerts=[]
 p.on('pageerror',e=>{alerts.push(e.message);console.log('error',e.message)})
 p.on('console',e=>{if(e.type()==='error')alerts.push(e.text().slice(-285))})
 await p.addInitScript(()=>{
   localStorage.setItem('galeri-grafis','imersif')
   const raf=window.requestAnimationFrame.bind(window)
   const real=performance.now.bind(performance)
   let t=0,j=90000,manual=location.pathname.includes('hukum-siber')
   const frames=new Map()
   window.freeze=()=>{manual=true;t=real()}
   window.requestAnimationFrame=cb=>{
    const id=++j
    if(!manual)raf(time=>manual?frames.set(id,cb):cb(time))
    else frames.set(id,cb)
    return id
   }
   window.cancelAnimationFrame=id=>frames.delete(id)
   const effects=new Map()
   const animate=Element.prototype.animate
   Element.prototype.animate=function(...args){
    const a=animate.apply(this,args)
    if(manual){a.pause();effects.set(a,t)}
    return a
   }
   window.tick=dt=>{
    t+=dt
    const jobs=[...frames.values()]
    frames.clear()
    for(const cb of jobs)cb(t)
    for(const [a,start] of effects){
     a.currentTime=t-start
     if(t-start>=a.effect.getComputedTiming().endTime){a.finish();effects.delete(a)}
    }
   }
   performance.now=()=>manual?t:real()
   window.AudioContext=function(){
     const ctx=window.soundtrack=new OfflineAudioContext(1,224*48000,48000)
     return new Proxy(ctx,{get(c,k){
       if(k==='currentTime')return t/1000
       if(k==='state')return 'running'
       return typeof c[k]==='function'?c[k].bind(c):c[k]
     }})
   }
 })
 const wait=fn=>p.waitForFunction(fn,null,{polling:25,timeout:60000})
 const save=async name=>p.screenshot({path:target+'-'+name+'.jpg',quality:96})
 if(!process.env.DRY)recorder=spawn('ffmpeg',['-nostdin','-loglevel','error','-y','-f','image2pipe','-r',String(fps),'-vcodec','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-preset','fast','-crf','16','-threads','4',target+'-raw.mp4'],{stdio:['pipe','ignore','inherit']})
 const encoded=recorder&&once(recorder,'exit')
 let frames=0
 const frame=async(repeat=1)=>{
   await p.evaluate(x=>tick(x),dt)
   if(process.env.DRY){frames+=repeat;return}
   const file=await p.screenshot({type:'jpeg',quality:95})
   for(let i=0;i<repeat;i++){
     if(!recorder.stdin.write(file))await once(recorder.stdin,'drain')
     frames++
   }
 }
 const play=async ms=>{
   for(let i=0;i<Math.round(ms/dt);i++)await frame()
 }
 const hold=async ms=>{
   const n=Math.round(ms/dt)
   if(n<=0)return
   await frame(n)
   await p.evaluate(x=>tick(x),(n-1)*dt)
 }
 let lobby=0
 const check=async()=>{
   const status=await p.evaluate(()=>[document.body.dataset.page,document.body.dataset.view,document.body.dataset.step,document.body.matches('.still,[aria-busy],.loading')])
   if(status[3]||alerts.length){
    await save('failure')
    throw Error(JSON.stringify({status,alerts,classes:await p.locator('body').getAttribute('class')}))
   }
   console.log((frames/fps).toFixed(2),status.slice(0,-1).join(' '),new Date().toISOString().slice(11,19))
 }
 let cursor
 const point=async(x,y,down=false,opacity=1)=>{
  await p.mouse.move(x,y)
  await p.evaluate(([x,y,down,opacity])=>{
   const el=document.getElementById('demonstration')
   el.style.opacity=opacity
   el.style.transform='translate('+x+'px,'+y+'px) scale('+(down?.78:1)+')'
  },[x,y,down,opacity])
  cursor=[x,y]
 }
 const aim=async(x,y)=>{
  const [ox,oy]=cursor||[x+81,y+49]
  const steps=cursor?Math.min(18,Math.ceil(Math.hypot(x-ox,y-oy)/57)+6):10
  for(let k=1;k<=steps;k++){
   const f=k/steps,u=f*f*(3-2*f)
   await point(ox+u*(x-ox),oy+u*(y-oy)-Math.sin(Math.PI*f)*9,false,Math.min(1,f*2.4))
   await frame()
  }
 }
 const hide=async()=>{
  if(!cursor)return
  await point(...cursor,false,0)
  await p.mouse.move(2,130)
  cursor=null
 }
 const tap=async(x,y)=>{
  await aim(x,y)
  await p.mouse.down()
  await point(x,y,true)
  await play(96)
  await p.mouse.up()
  await point(x,y)
 }
 const click=async s=>{
   const target=p.locator(s).first()
   const scroll=await target.evaluate(el=>{
    const pane=el.closest('#reading')
    if(!pane)return
    const r=el.getBoundingClientRect(),f=pane.getBoundingClientRect()
    if(r.bottom>f.bottom-2||r.top<f.top+2)return [pane.scrollTop,r.y+r.height*.5-f.y-f.height*.47]
   })
   if(scroll){
    for(let j=1;j<=16;j++){
     await p.evaluate(([start,delta,t])=>document.getElementById('reading').scrollTo({top:start+delta*t*t*(3-2*t),behavior:'instant'}),[...scroll,j/16])
     await frame()
    }
   }
   const r=await target.boundingBox()
   if(!r||r.y+r.height*.5>899||r.y+r.height*.5<0)throw Error(s+' '+JSON.stringify(r))
   await tap(r.x+r.width/2,r.y+r.height/2)
 }
 const drag=async(x,y,dx,dy,count=15)=>{
  await aim(x,y)
  await p.mouse.down()
  for(let n=1;n<=count;n++){
   const t=n/count,u=t*t*(3-2*t)
   await point(x+u*dx,y+u*dy,true)
   await frame()
  }
  await p.mouse.up()
  await point(x+dx,y+dy)
 }
 const go=async(h,ms=1300,duration=1433,link=null)=>{
   if(link)await click(link)
   await hide()
   if(!link)await p.evaluate(v=>location.hash=v,h)
   await wait(()=>document.body.hasAttribute('aria-busy'))
   await wait(()=>!document.body.classList.contains('requesting'))
   await p.waitForTimeout(194)
   await play(duration)
   await check()
   if(await p.evaluate(()=>document.body.dataset.page)!==h)throw Error(h)
   await hold(ms)
 }
 const act=async (index,ms=1400,duration=910)=>{
   await click('.choices button:nth-child('+(index+1)+')')
   await play(duration)
   await check()
   await hold(ms)
 }
 const zoom=async(ms=1033)=>{
   await click('#enlarge')
   await play(1883)
   await check()
   await hold(ms)
 }
 const reveal=async(s,ms,duration=950)=>{
   await click(s)
   await play(duration)
   if(process.env.DRY&&s.includes('summary')){
    await p.waitForTimeout(110)
    await play(86)
    await p.waitForTimeout(630)
   }
   await check()
   await hold(ms)
 }
 if(process.env.RETURN){
   await p.goto(base+'hukum-siber/#bab-1-ringkasan')
   await wait(()=>document.getElementById('wait')?.getAnimations().length>0||document.body.dataset.page)
   await play(940)
   await check()
 }else if(!process.env.BOOK){
   await p.goto(base,{waitUntil:'domcontentloaded'})
   await wait(()=>document.getElementById('loader').hidden)
   if(await p.locator('#jump').isVisible())await p.locator('#jump').click()
   await p.waitForTimeout(2040)
   await p.evaluate(()=>freeze())
   await p.waitForTimeout(165)
   await play(760)
   await save('lobby')
   if(process.env.INLAY){
    await p.keyboard.down('w')
    await play(1430)
    await p.keyboard.up('w')
    await play(440)
    await p.keyboard.down('s')
    await play(1430)
    await p.keyboard.up('s')
    await play(1730)
   }
   await p.mouse.move(720,452)
   await play(721)
   await save('chosen')
   await p.mouse.click(720,452)
   await play(2010)
   await save('approach')
   const moved=p.waitForURL('**/hukum-siber/',{waitUntil:'domcontentloaded'})
   await p.evaluate(()=>{tick(42);tick(45);tick(44)})
   await moved
   lobby=frames
   await wait(()=>document.getElementById('wait')?.getAnimations().length>0||document.body.dataset.page)
   for(let i=0;i<Math.round(5340/dt);i++){
    await frame()
    if(i<Math.floor(4180/dt)&&await p.evaluate(()=>['tools','town'].some(id=>{
     const style=getComputedStyle(document.getElementById(id))
     return style.visibility!=='hidden'&&Number(style.opacity)>.001
    })))throw Error('City controls visible before the camera arrives')
   }
   await check()
   if(process.env.INLAY){
    await play(950)
    if(recorder){
     recorder.stdin.end()
     if((await encoded)[0]!==0)throw Error('Video encoding failed')
    }
    console.log('Stand and entrance',frames/fps)
    return
   }
 }else{
   await p.goto(base+'hukum-siber/')
   await wait(()=>document.getElementById('wait')?.getAnimations().length>0||document.body.dataset.page)
   await play(5340)
   await check()
 }
 await p.mouse.move(0,0)
 await p.evaluate(()=>{
  const el=document.createElement('div')
  el.id='demonstration'
  el.setAttribute('aria-hidden','true')
  el.style.cssText='position:fixed;left:0;top:0;width:23px;height:30px;z-index:2000;pointer-events:none;transform-origin:0 0;opacity:0'
  el.innerHTML='<svg viewBox="-2 -2 24 30" width="23" height="30"><path fill="#172627" stroke="#fff9f0" stroke-linejoin="round" stroke-width="1.65" d="M0 0L18 16L10 16L14 24L9 26L5 18L0 23Z"/></svg>'
  document.body.append(el)
 })
 if(process.env.RETURN){
   await click('a.home')
   await hide()
   await wait(()=>document.body.classList.contains('travelling'))
   await play(5550)
   await save('clock')
   const moved=p.waitForURL(base,{waitUntil:'domcontentloaded'})
   await p.evaluate(()=>{for(let i=0;i<7;i++)tick(36)})
   await moved
   await wait(()=>document.getElementById('loader')?.hidden)
   await p.evaluate(()=>{freeze();const dial=document.querySelector('#return-clock img:last-child').getAnimations()[0];dial.pause();dial.currentTime=0;window.dial=dial})
   await p.waitForTimeout(230)
   for(let i=0;i<27;i++){
    await p.evaluate(x=>dial.currentTime=x,dt*i)
    await frame()
   }
   await play(4060)
   await save('home')
   if(!await p.locator('#hud').isVisible()||alerts.length)throw Error('Gallery '+alerts)
   await play(730)
   if(recorder){
    recorder.stdin.end()
    if((await encoded)[0]!==0)throw Error('Video encoding failed')
   }
   console.log('Return',frames/fps)
   return
 }
 await save('cover')
 await click('[data-do=audio]')
 await hide()
 await play(1380)
 await go('#daftar-isi',0,1160,'#platform a[href="#daftar-isi"]')
 await play(950)
 await save('map')
 await go('#bab-1-ringkasan',1890,3980,'[data-stop="1"]')
 await save('start')
 await reveal('.passage:nth-child(2)',1480)
 await save('evidence')
 await zoom(1210)
 await save('receipts')
 await act(0,1500)
 await zoom(805)
 await go('#bab-1-ringkasan-5',1350)
 await save('phone')
 await drag(308,474,-39,0)
 await play(920)
 await check()
 if(await p.getAttribute('body','data-step')!=='1')throw Error('Switch')
 await save('off')
 await hold(850)
 await act(1,1480)
 await save('courier')
 await act(1,1450,1160)
 await save('both')
 if(!process.env.SHORT){
   await go('#bab-2-ringkasan',1200)
   await act(0,990)
   await act(1,1430)
   await go('#bab-2-pembahasan-3',1230)
   await act(0,920)
   await reveal('.answer summary',1300,755)
   await save('case')
   await reveal('.answer .term:last-child',1530)
   await save('link')
   await go('#bab-3-ringkasan-3',1810)
   await drag(383,546,148,0)
   await play(938)
   await check()
   if(await p.getAttribute('body','data-step')!=='2')throw Error('Letter')
   await save('letter')
   await hold(1210)
   await go('#bab-4-ringkasan-4',1250)
   await zoom(855)
   await save('transfer')
   await act(0,1060)
   await act(1,1325)
   await save('globe')
   await zoom(670)
   await go('#bab-5-ringkasan-2',1500)
   await act(0,834)
   await reveal('.passage:nth-child(2)',1580,2280)
   await save('raka')
   await go('#bab-5-ringkasan-4',1150)
   await act(0,740,1630)
   await act(1,1150,1840)
   await save('count')
   await go('#bab-6-ringkasan',1170)
   await act(0,836,1650)
   await act(1,1410,2070)
   await save('buyers')
   await go('#bab-6-ringkasan-2',1320)
   await save('rack')
   await act(0,1160,1350)
   await save('selling')
   await act(1,1130,1350)
   await save('cheapest')
   await go('#bab-7-ringkasan-2',1150)
   await act(0,940)
   await act(1,1260)
   await save('network')
   await go('#bab-8-ringkasan',1190)
   await act(0,1380,1190)
   await save('news')
   await go('#daftar-isi',0,3090,'#tools [data-do=map]')
   await play(1050)
   await go('#bab-8-latihan',0,3960,'.tram')
   await save('tram')
   await hold(1670)
   await act(0,1480)
   await act(0,550)
   await tap(332,469)
   await play(410)
   await hold(660)
   await drag(613,360,0,108)
   await play(970)
   if(!await p.locator('.solution').count())throw Error('Lever')
   await save('graded')
   await hold(2450)
   await go('#bab-8-latihan-4',1460)
   await reveal('.answer summary',1620,785)
   await click('.criterion input')
   await play(480)
   await save('essay')
   await hold(1760)
   await go('#sampul',0,3070)
   await play(2010)
 }
 await check()
 if(process.env.DRY){console.log('Timeline verified',frames/fps);return}
 recorder.stdin.end()
 if((await encoded)[0]!==0)throw Error('Video encoding failed')
 const length=(frames-lobby)*48000/fps
 await p.evaluate(async()=>{
   const buf=await soundtrack.startRendering()
   window.music=buf.getChannelData(0)
 })
 const fd=fs.openSync(target+'.pcm','w')
 fs.writeSync(fd,Buffer.alloc(4*lobby*48000/fps))
 for(let i=0;i<length;i+=480000){
  const data=await p.evaluate(([start,count])=>{
   const b=new Uint8Array(window.music.buffer,start*4,count*4)
   let raw=''
   for(let i=0;i<b.length;i+=32768)raw+=String.fromCharCode(...b.subarray(i,i+32768))
   return btoa(raw)
  },[i,Math.min(480000,length-i)])
  fs.writeSync(fd,Buffer.from(data,'base64'))
 }
 fs.closeSync(fd)
 execFileSync('ffmpeg',['-loglevel','error','-y','-i',target+'-raw.mp4','-f','f32le','-ar','48000','-ac','1','-i',target+'.pcm','-c:v','copy','-c:a','aac','-b:a','160k','-af','volume=10dB,alimiter=level=false:level_out=0.92','-movflags','+faststart',target+'.mp4'])
 console.log('verified timeline',frames,frames/fps,alerts)
 }finally{
   if(recorder&&!recorder.stdin.writableEnded)recorder.stdin.end()
   await b.close()
 }
})()
