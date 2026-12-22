const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {P='result',URL='http://127.0.0.1:8858/',W,H,M,WK,NO}=process.env
;(async()=>{
 const browser=WK?await webkit.launch():await chromium.launch({channel:'chrome',args:NO?['--disable-webgl']:[]})
 try{
 const width=+W||1366,height=+H||820
 const p=await browser.newPage({viewport:{width,height},hasTouch:width<700,reducedMotion:M?'no-preference':'reduce'})
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,130))})
 p.setDefaultTimeout(46000)
 await p.addInitScript(()=>localStorage.setItem('galeri-grafis','lancar'))
 const shot=async(name,ms=450)=>{await p.waitForTimeout(ms);await p.screenshot({path:'qa/nav/'+P+'-'+name+'.jpg',quality:94})}
 await p.goto(URL,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.getElementById('loader').hidden)
 if(await p.locator('#jump').isVisible())await p.locator('#jump').click()
 await p.waitForTimeout(1350)
 await p.keyboard.press('1')
 await p.waitForFunction(()=>[...document.querySelectorAll('iframe')].some(f=>f.contentDocument?.getElementById('exit-room')&&!f.inert))
 let f
 for(const frame of p.frames())if(await frame.locator('#exit-room').count())f=frame
 const click=selector=>width<700?f.locator(selector).first().tap():f.locator(selector).first().click()
 const visible=selector=>f.locator(selector).first().isVisible()
 const loaded=async()=>{await f.waitForFunction(()=>document.body.classList.contains('reading'))}
 console.log('hall loaded',await p.evaluate(()=>window.smki),await f.evaluate(()=>document.body.className))
 await shot('hall',M?1600:500)
 await click('#path button:nth-child(3)')
 await loaded()
 await shot('read',M?1650:700)
 assert(!await visible('#gallery')||NO)
 if(!NO){
  const out='[data-zoom="-1"]',inside='[data-zoom="1"]'
  await click(out)
  await shot('smaller',M?850:400)
  await click(out);await shot('min',M?800:420)
  assert.equal(await f.locator(out).getAttribute('aria-disabled'),'true')
  await click(inside);await click(inside)
  await shot('restored',M?750:380)
  assert(await visible('#reader')&&!await visible('#gallery'))
  await p.keyboard.press('Escape');await shot('inspect',M?1350:540)
  assert(!await visible('#gallery')&&await visible('#desk-view'))
  await click('#map');await shot('map',M?2100:500)
  assert(!await visible('#gallery')&&!await visible('#desk-view'))
  await click('#goal button');await f.waitForFunction(()=>document.body.classList.contains('study'));await p.waitForTimeout(M?1850:400)
  await click('[data-back]')
  await shot('walk',M?1270:440)
 }
 await click('#gallery')
 await shot('ask')
 assert.equal(await f.evaluate(()=>document.activeElement.textContent),'Tetap di SMKI')
 await p.keyboard.press('Escape');await p.waitForTimeout(360)
 assert(!await visible('#exit-room'))
 assert.equal(await f.evaluate(()=>document.activeElement.id),'gallery')
 await click('#gallery')
 await click('#exit-room [autofocus]')
 await p.waitForTimeout(320)
 assert(!await visible('#exit-room'))
 await click('#gallery')
 await click('button[data-gallery]')
 await p.waitForFunction(()=>![...document.querySelectorAll('iframe')].some(f=>f.contentDocument?.getElementById('exit-room')&&!f.inert)&&!document.getElementById('hud').hidden)
 await shot('back',830)
 assert.deepEqual(errors,[])
 console.log('PASSED',P)
 }catch(e){for(let page of browser.contexts()[0].pages())await page.screenshot({path:'qa/nav/'+P+'-fail.jpg'});throw e}finally{await browser.close()}
})()
