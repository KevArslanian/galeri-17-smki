const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const {P='local',URL='http://127.0.0.1:8858/',M}=process.env
const file=process.env.DIRECT?'atrium/':fs.readFileSync('build/index.html','utf8').match(/window\.smki="([^"]+)"/)[1].slice(1)
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:1140,height:404},reducedMotion:M?'no-preference':'reduce'})
 const warnings=[]
 p.on('pageerror',e=>warnings.push(e.message))
 p.on('console',m=>{if(m.type()==='error')warnings.push(m.text().slice(0,101))})
 await p.addInitScript(()=>localStorage.setItem('galeri-grafis','lancar'))
 await p.goto(URL+file+'?qa',{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>window.__atrium?.objects.filter(Boolean).length===9,null,{timeout:50000})
 await p.waitForTimeout(900)
 assert.equal(await p.evaluate(()=>{let sign;__atrium.scene.traverse(o=>{if(o.position.z===-11.35)sign=o});return sign?.children.length}),2)
 for(const [name,x,z] of [['center',0,-5],['left',-.55,-6.5],['right',1.02,-6.8]]){
 const data=await p.evaluate(([x,z])=>{
   const {cam,renderer,scene}=__atrium,c=cam.clone()
   c.fov=26;c.position.set(x,4.79,z);c.lookAt(0,6.25,-11.58);c.updateProjectionMatrix()
   renderer.render(scene,c)
   return renderer.domElement.toDataURL('image/jpeg',.95).split(',')[1]
  },[x,z])
 fs.writeFileSync('qa/nav/'+P+'-'+name+'.jpg',Buffer.from(data,'base64'))
 }
 await p.setViewportSize({width:1100,height:740})
 const shot=name=>p.screenshot({path:'qa/nav/'+P+'-'+name+'.jpg',quality:92})
 const out=p.locator('[data-zoom="-1"]')
 const pos=()=>p.evaluate(()=>__atrium.cam.position.toArray())
 for(const i of M?[2]:[0,1,2,3,4,5,6,7,8]){
  await p.locator('#path button').nth(i).click()
  await p.waitForFunction(()=>!__atrium.fly&&__atrium.page==='inspect')
  await p.waitForTimeout(M?1750:720)
  assert(!await p.locator('#gallery').isVisible())
  assert(await out.isVisible())
  await shot('s'+i)
  const a=await pos()
  const r=await p.evaluate(()=>document.getElementById('reader').scrollTop)
  if(M){
   const stats=await p.evaluate(()=>new Promise(resolve=>{
    const c=__atrium.cam.position,start=c.clone(),t0=performance.now(),list=[],samples=[]
    document.querySelector('[data-zoom="-1"]').click()
    function frame(){
     const t=performance.now()-t0
     list.push(t);samples.push(c.distanceTo(start))
     if(t<960)requestAnimationFrame(frame)
     else resolve({first:Math.round(list[samples.findIndex(x=>x>1e-4)]),dt:list.slice(1).map((x,i)=>Math.round(x-list[i])),offset:samples.map(x=>+x.toFixed(4))})
    }
    requestAnimationFrame(frame)
   }))
   console.log(JSON.stringify(stats))
  }else await out.click()
  await p.waitForTimeout(375)
  const b=await pos()
  await shot('z'+i)
  const distance=Math.hypot(...b.map((x,j)=>x-a[j]))
  assert(distance>.005,'did not move '+i+' '+distance)
  assert.equal(await p.evaluate(()=>__atrium.k),i)
  assert.equal(await p.evaluate(()=>document.getElementById('reader').scrollTop),r)
  await p.keyboard.press('=')
  await p.waitForTimeout(M?1050:375)
  const c=await pos(),drift=Math.hypot(...c.map((x,j)=>x-a[j]))
  console.log('view',i,'distance',distance.toFixed(3),'restored',drift.toFixed(3))
  assert(drift<.04)
 }
 console.log('alerts',warnings)
 assert.deepEqual(warnings,[])
 }finally{await b.close()}
})()
