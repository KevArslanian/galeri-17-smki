const fs=require('node:fs')
const assert=require('node:assert/strict')
const {chromium,webkit}=require('playwright')
const book=JSON.parse(fs.readFileSync('src/book.js','utf8').slice(13))
const url=process.env.URL||'http://127.0.0.1:8858/hukum-siber/'
const width=+process.env.W||1366,height=+process.env.H||768,tag=process.env.P||'full'
const out='qa/'+tag
fs.mkdirSync(out,{recursive:true})
const keys=['BDA','CAD','DAC','BCA','CBA','DAB','ACD','BCA']
const cases=[]
for(let n=1;n<=8;n++){
 const c=book[n-1]
 for(const [k,section] of ['ringkasan','pembahasan','latihan'].entries()){
  const unit=[c.topics,c.cases,c.mcqs.concat(c.essays)][k]
  for(const [i,item] of unit.entries())cases.push({n,k,i,item,tag:n+'-'+k+'-'+(i+1),url:'#bab-'+n+'-'+section+(i?'-'+(i+1):'')})
 }
}
;(async()=>{
 const b=process.env.WK?await webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader',...(process.env.NO?['--disable-webgl']:[])]})
 const alerts=[]
 let results=[]
 try{
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<600})
 p.on('pageerror',e=>alerts.push(e.stack?.slice(0,330)||e.message))
 p.on('console',e=>{if(e.type()==='error'||e.type()==='warning')alerts.push(e.text().slice(-320))})
 p.on('response',r=>{if(r.status()>=400)alerts.push(r.status()+' '+r.url())})
 const at=async(u)=>{
  await p.evaluate(h=>location.hash=h,u)
  await p.waitForFunction(u=>document.body.dataset.page===u&&!document.body.hasAttribute('aria-busy')&&document.body.dataset.view==='read',u)
 }
 const shot=async name=>{
   if(!process.env.PLAIN)await p.screenshot({path:out+'/'+name+'.jpg',quality:81})
 }
 await p.addInitScript(t=>{try{localStorage.setItem('galeri-grafis',t)}catch{}},process.env.T||'lancar')
 p.setDefaultTimeout(16000)
 await p.goto(url+'#daftar-isi')
 await at('#daftar-isi')
 await shot('idx')
 for(const data of cases){
   const {n,k,i,tag,item,url:u}=data
   await at(u)
   const measure=await p.evaluate(()=>{
     const $=q=>document.querySelector(q),t=$('#reading'),r=t.getBoundingClientRect()
     const off=Array.from(document.querySelectorAll('#reader h1,#experiment,#experiment p,#tools,#pager,#reader .tabs,#reader>footer,.choices,.ask,#reading,.option')).filter(el=>el.clientWidth>1&&el.scrollWidth-el.clientWidth>=3).map(el=>el.className||el.id||el.tagName)
     const state=document.body.className
     return {state,badWidth:off,remaining:t.scrollHeight-t.clientHeight,font:Math.round(r.width/t.offsetWidth*parseFloat(getComputedStyle(t).fontSize)*10)/10,
       top:r.y,bottom:r.bottom,more:!$('[data-do=more]').hidden,text:t.textContent,mark:$('.term')?.textContent}
   })
   if(process.env.NO)assert(measure.state.includes('still'),tag+' requires static mode')
   if(!process.env.NO)assert(!measure.state.includes('still'),tag+' fallback '+alerts.join(' '))
   assert(measure.text.includes(item[0].replaceAll('*','')),tag+' missing text')
   if(k!==2)for(const part of item)assert(measure.text.includes(part.replaceAll('*','')),tag+' incomplete')
   if(!k){
     assert(measure.mark,tag+' emphasis missing')
     if(process.env.TERMS){
       await p.locator('.theory summary').click()
       await p.locator('.theory[open]').waitFor()
       assert.equal(await p.locator('.term').count(),2,tag+' expected two key terms')
       for(let j=0;j<2;j++){
         const el=p.locator('button.term').nth(j)
         const step=await el.getAttribute('data-step')
         await el.click()
         await p.waitForFunction(s=>document.body.dataset.step===s&&!document.body.hasAttribute('aria-busy'),step)
         assert.equal(await el.getAttribute('aria-pressed'),'true')
         if(await p.locator('body.pinned').count())assert.equal(await p.locator('#window').evaluate(o=>o.getBoundingClientRect().y<95),true)
       }
     }
   }
   if(process.env.NO)await p.waitForFunction(()=>{const image=document.getElementById('render');return image.complete&&image.naturalWidth>0})
   if(measure.badWidth.length)alerts.push(tag+' wide: '+measure.badWidth.join(' '))
   if(measure.remaining>5&&!measure.more&&width>938)alerts.push(tag+' hidden: '+measure.remaining)
   delete measure.text
   results.push([tag,measure])
   if(k===0||!i||i===3||process.env.EVERY)await shot(tag)
   if(k===1){
     if(!i)await p.fill('#caseDraft','Catatan bab '+n+' <b>tetap teks</b>.')
     await p.locator('summary').click()
     await p.waitForSelector('details[open]')
     assert((await p.locator('details').innerText()).includes(item[2].replaceAll('*','')),tag+' wrong case')
     if(process.env.MORE){
       const reasons=p.locator('.discussion .passage')
       assert.equal(await reasons.count(),2,tag+' expected two connected reasons')
       for(let j=0;j<2;j++){
         const reason=reasons.nth(j)
         await reason.click()
         await p.waitForFunction(s=>document.body.dataset.step===s&&!document.body.hasAttribute('aria-busy'),String(j+1))
         assert.equal(await reason.getAttribute('aria-pressed'),'true')
         assert((await reason.innerText()).length>95)
       }
       const links=p.locator('details[open] .term')
       assert.equal(await links.count(),2,tag+' expected two proof links')
       for(let j=0;j<2;j++){
         const term=links.nth(j)
         const step=await term.getAttribute('data-step')
         await term.click()
         await p.waitForFunction(s=>document.body.dataset.step===s&&!document.body.hasAttribute('aria-busy'),step)
         assert.equal(await term.getAttribute('aria-pressed'),'true')
       }
       for(let j=0;j<2;j++){
         await p.locator('.choices button').nth(j).click()
         await p.waitForFunction(s=>document.body.dataset.step===s&&!document.body.hasAttribute('aria-busy'),String(j+1))
       }
     }
     if(!i)await shot(tag+'a')
   }
   if(k===2&&i<3){
     const correct=keys[n-1][i]
     assert.equal(correct,item[5])
     assert.equal(await p.locator('label.option').count(),4)
     if(process.env.MORE){
       await p.locator('.choices button').first().click()
       await p.waitForFunction(()=>document.body.dataset.step==='1'&&!document.body.hasAttribute('aria-busy'))
       await p.locator('.choices button').first().click()
       await p.waitForFunction(()=>document.body.dataset.step==='0'&&!document.body.hasAttribute('aria-busy'))
     }
     const choose=async id=>{
       await p.locator('label.option').nth(id).click()
       await p.locator('#question button').click()
       await p.waitForSelector('.solution')
       await p.waitForFunction(()=>!document.body.hasAttribute('aria-busy'))
       assert((await p.locator('.solution').innerText()).includes(item[6].replaceAll('*','')),tag+' reasoning')
     }
     if(!i){
       await p.locator('label.option').nth(1).click()
       await at(u+'-2')
       await at(u)
       assert.equal(await p.locator('input:checked').inputValue(),'B')
       assert.equal(await p.locator('.primary').isEnabled(),true)
     }
     for(let offset=1;offset<=(process.env.ALL?3:1);offset++){
       await choose(('ABCD'.indexOf(correct)+offset)%4)
       assert.equal(await p.locator('.wrong').count(),1,'mistake feedback')
       assert((await p.locator('.solution p').first().innerText()).length>12,'short or missing correction')
       assert.equal(await p.locator('.solution p').count(),1)
       if(i===0&&offset===1)await shot(tag+'w')
       await p.locator('[data-do=retry]').click()
     }
     await choose('ABCD'.indexOf(correct))
     assert.equal(await p.locator('.wrong').count(),0,'success')
     if(i===2)await shot(tag+'ok')
   }
   if(k===2&&i>2){
     await p.fill('#draft','Latihan '+tag+' <b>teks</b> & kutipan')
     await p.locator('summary').click()
     assert((await p.locator('details').innerText()).includes(item[1].replaceAll('*','')),tag+' sample')
     for(let j=0;j<3;j++)await p.locator('.criterion input').nth(j).check()
     assert.equal(await p.locator('output').textContent(),'3 dari 3')
     if(i===3)await shot(tag+'a')
   }
   if(i===0)console.log(tag,Date.now(),alerts.length)
 }
 await p.reload()
 await at(cases.at(-1).url)
 assert.equal(await p.locator('#draft').inputValue(),'Latihan 8-2-5 <b>teks</b> & kutipan')
 assert.equal(await p.locator('.criterion input:checked').count(),3)
 for(let i=0;i<8;i++){
   await at('#bab-'+(i+1)+'-pembahasan')
   assert.equal(await p.inputValue('#caseDraft'),'Catatan bab '+(i+1)+' <b>tetap teks</b>.')
   await at('#bab-'+(i+1)+'-latihan')
   assert((await p.locator('.score').textContent()).includes('3 benar'))
 }
 console.log('Pages',results.length,'Scroll',results.filter(x=>x[1].remaining>3).map(x=>x[0]),'smallest type',Math.min(...results.map(x=>x[1].font)),alerts.slice(0,6))
 }finally{
   fs.writeFileSync(out+'/report.json',JSON.stringify({results,alerts},null,1))
   console.log('alerts',alerts.length,alerts.slice(0,3))
   await b.close()
 }
})()
