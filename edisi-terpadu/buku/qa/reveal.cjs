const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const {WK,URL}=process.env
;(async()=>{
 const b=WK?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
  for(const width of [1440,390]){
   const p=await b.newPage({viewport:{width,height:width>600?900:844},hasTouch:width<600})
   const problems=[]
   p.on('pageerror',e=>problems.push(e.message))
   for(const route of ['bab-2-pembahasan-3','bab-5-ringkasan-2','bab-8-latihan-4']){
    await p.goto((URL||'http://127.0.0.1:8858/hukum-siber/')+'#'+route)
    await p.waitForFunction(()=>!document.body.hasAttribute('aria-busy')&&document.body.dataset.page===location.hash)
    const summary=p.locator('summary')
    if(width<600)await summary.tap()
    else await summary.click()
    await p.waitForTimeout(880)
    const box=await p.evaluate(()=>{
     const rect=s=>document.querySelector(s).getBoundingClientRect()
     const region=rect('#reading'),text=rect('details[open] p')
     const top=Math.max(region.y,innerWidth<600?rect('#window').bottom:region.y),bottom=Math.min(region.bottom,rect('#pager').y)
     return [Math.round(Math.min(text.bottom,bottom)-Math.max(text.y,top)),Math.round(text.height),document.getElementById('reading').scrollTop,scrollY]
    })
    console.log(width,route,...box)
    await p.screenshot({path:'qa/'+(WK?'apple':'chrome')+'-'+width+'-'+route+'.jpg',quality:92})
    assert(box[0]>=Math.min(65,box[1]-2),'Not enough of the revealed text is visible')
    if(route.includes('pembahasan')){
     for(const s of ['.discussion .passage:last-child','.answer .term:first-of-type']){
      if(width<600)await p.locator(s).tap()
      else await p.locator(s).click()
      await p.waitForFunction(()=>!document.body.hasAttribute('aria-busy'))
      await p.waitForTimeout(230)
      assert.equal(await p.locator(s).getAttribute('aria-pressed'),'true')
      assert(await p.locator('#leader').isVisible())
      await p.screenshot({path:'qa/'+(WK?'apple':'chrome')+'-'+width+'-'+(s.includes('discussion')?'second':'word')+'.jpg',quality:91})
     }
    }
   }
   assert.deepEqual(problems,[])
   await p.close()
  }
 }finally{await b.close()}
})()
