const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {URL,WK,MOBILE,P}=process.env
const chapters=JSON.parse(require('fs').readFileSync('src/book.js','utf8').slice(13))
;(async()=>{
 const b=WK?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:MOBILE?{width:390,height:844}:{width:1440,height:900},hasTouch:true})
  const warnings=[]
  p.on('pageerror',e=>warnings.push(e.message))
  p.on('console',e=>{if(e.type()==='error'||/GL_INVALID|^3D /.test(e.text()))warnings.push(e.text().slice(0,180))})
  const shot=async n=>p.screenshot({path:'qa/'+(P||'door')+'-'+n+'.jpg',quality:90})
  const wait=async path=>{
   await p.waitForFunction(h=>h===location.hash&&document.body.dataset.page===h&&!document.body.hasAttribute('aria-busy'),path,{timeout:22000})
   const state=await p.locator('body').getAttribute('class')
   assert(!/still|travelling|entering|loading/.test(state),path+' '+state)
   assert.deepEqual(warnings,[])
  }
  await p.goto((URL||'http://127.0.0.1:8858/hukum-siber/')+'#daftar-isi')
  await wait('#daftar-isi')
  for(const [j,chapter] of chapters.entries()){
   const n=j+1,link=p.locator('[data-stop="'+n+'"]')
   await p.waitForTimeout(320)
   if(MOBILE)await link.tap()
   else await link.click()
   await p.waitForSelector('.travelling',{state:'attached'})
   await wait('#bab-'+n+'-ringkasan')
   assert.equal(await p.locator('#reader header b').textContent(),chapter.title)
   assert(await p.locator('#reader h1').isVisible())
   await shot('chapter'+n)
   await p.locator('#tools [data-do=map]').click()
   await wait('#daftar-isi')
   assert.equal(await p.locator('#stops a').count(),8)
   console.log(n,chapter.title)
  }
  if(!MOBILE){
   await p.locator('.tram').click()
   await wait('#bab-8-latihan')
   await shot('coach')
   await p.locator('#tools [data-do=map]').click()
   await wait('#daftar-isi')
  }
  await p.locator('[data-stop="5"]').tap()
  await p.waitForSelector('.travelling',{state:'attached'})
  await p.keyboard.press('ArrowRight')
  await wait('#bab-5-ringkasan-2')
  await shot('fast')
  await p.goBack()
  await wait('#bab-5-ringkasan')
  await p.goBack()
  await wait('#daftar-isi')
  await p.waitForTimeout(480)
  await shot('back')
  console.log('OK',warnings)
 }finally{await b.close()}
})()
