const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {URL,WK,MOBILE,FROM,TO,P}=process.env
const base=URL||'http://127.0.0.1:8858/'
;(async()=>{
 const browser=WK?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:MOBILE?{width:390,height:844}:{width:1366,height:832},hasTouch:!!MOBILE})
  p.setDefaultTimeout(53000)
  const alerts=[]
  p.on('pageerror',e=>alerts.push(e.message))
  p.on('console',e=>{if(e.type()==='error'||/GL_INVALID|^3D |^Return /.test(e.text()))alerts.push(e.text().slice(0,200))})
  const shot=name=>p.screenshot({path:'qa/'+(P||'return')+'-'+name+'.jpg',quality:90})
  const book=()=>p.waitForFunction(()=>document.body.dataset.page&&!document.body.hasAttribute('aria-busy'))
  const gallery=async()=>{
   await p.waitForURL(base,{waitUntil:'domcontentloaded'})
   await p.waitForFunction(()=>document.querySelector('#loader')?.hidden)
   await p.waitForFunction(()=>!document.querySelector('#return-clock')&&!document.querySelector('#hud').hidden)
   assert(!await p.locator('#index').isVisible())
   assert.deepEqual(alerts,[])
  }
  for(let n=+(FROM||1);n<=+(TO||8);n++){
   const section=n===7?'latihan':n===8?'latihan-4':n%2?'ringkasan':'pembahasan'
   const path=base+'hukum-siber/#bab-'+n+'-'+section
   await p.goto(path,{waitUntil:'domcontentloaded'})
   await book()
   assert.equal(await p.locator('body').getAttribute('data-chapter'),String(n))
   if(n===2||n===3&&!MOBILE){
    await p.locator(n===2?'#tools [data-do=focus]':'#enlarge').click()
    await book()
    assert.equal(await p.locator('body').getAttribute('data-view'),n===2?'focus':'zoom')
   }
   await p.locator('a.home').click()
   await p.waitForSelector('body.travelling',{state:'attached'})
   if(n===4)await p.keyboard.press('Escape')
   await p.waitForURL(base,{waitUntil:'domcontentloaded'})
   await p.waitForSelector('#return-clock')
   if(n===4||n===5){
    await p.waitForFunction(()=>document.querySelector('#loader').hidden)
    await p.waitForTimeout(550)
    if(n===4)await p.locator('#jump').click()
    else await p.keyboard.press('Escape')
   }
   await gallery()
   await shot('hall'+n)
   console.log(n,section,'OK')
  }
  if(process.env.BACK){
   await p.waitForTimeout(750)
   await p.keyboard.press('3')
   await p.waitForURL(base+'hukum-siber/',{waitUntil:'domcontentloaded'})
   await book()
   await shot('city')
   await p.goBack({waitUntil:'domcontentloaded'})
   await gallery()
   await shot('back')
   console.log('Back OK')
  }
  if(process.env.COURSE){
   await p.keyboard.press(process.env.COURSE)
   await p.waitForSelector('iframe.arrived',{state:'visible'})
   await p.waitForTimeout(1100)
   await shot('course')
   assert.deepEqual(alerts,[])
   console.log('Course',process.env.COURSE,'OK')
  }
 }finally{await browser.close()}
})()
