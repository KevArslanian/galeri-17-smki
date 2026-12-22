const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1240,height:786}})
  const alerts=[]
  p.on('pageerror',e=>alerts.push(e.message))
  await p.addInitScript(()=>{
   window.draws=0
   const proto=WebGL2RenderingContext.prototype
   for(const method of ['drawElements','drawElementsInstanced','drawArrays','drawArraysInstanced']){
    const emit=proto[method]
    proto[method]=function(...args){draws++;return emit.apply(this,args)}
   }
  })
  await p.goto((process.env.URL||'http://127.0.0.1:8858/hukum-siber/')+'#daftar-isi')
  await p.waitForFunction(()=>document.body.dataset.page&&!document.body.hasAttribute('aria-busy'))
  const count=()=>p.evaluate(()=>draws)
  const shot=id=>p.screenshot({path:'qa/tram-check-'+id+'.jpg',quality:94})
  await p.waitForTimeout(900)
  await shot('start')
  for(const id of [1,7,3,0]){
   const then=await count()
   if(id)await p.locator('[data-stop="'+id+'"]').hover()
   else await p.mouse.move(9,15)
   await p.waitForTimeout(id?3450:20300)
   await shot(id)
   const before=await count()
   await p.waitForTimeout(500)
   const after=await count()
   const label=await p.locator('#route h1').innerText()
   console.log(id,label,'moving',before-then,'at rest',after-before)
   assert(before>then)
   assert.equal(after,before)
  }
  assert.deepEqual(alerts,[])
 }finally{await b.close()}
})()
