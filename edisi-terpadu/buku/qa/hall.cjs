const {chromium}=require('playwright')
const {H,W,URL,P,T,NO,M}=process.env
const width=+W||1380,height=+H||870
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader',...(NO?['--disable-webgl']:[])]})
 try{
 const p=await b.newPage({viewport:{width,height},hasTouch:width<640,reducedMotion:M==='0'?'reduce':'no-preference'})
 p.on('pageerror',e=>console.log('error',e.message,e.stack?.slice(0,276)))
 p.on('console',e=>{if(e.type()==='error'||e.type()==='warning')console.log(e.type(),e.text().slice(0,173))})
 p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().slice(0,130))})
 p.setDefaultTimeout(33000)
 if(T)await p.addInitScript(v=>localStorage.setItem('galeri-grafis',v),T)
 const shot=async name=>p.screenshot({path:'qa/'+(P||'hall')+'-'+name+'.jpg',quality:93,timeout:5000}).catch(()=>{})
 await p.goto(URL||'http://127.0.0.1:8858/',{waitUntil:'domcontentloaded',timeout:70000})
 await p.waitForFunction(()=>document.getElementById('loader').hidden||document.getElementById('index').open)
 if(await p.locator('#jump').isVisible())await p.locator('#jump').click()
 await p.waitForTimeout(1520)
 await shot('start')
 console.log('lobby',p.url(),await p.evaluate(()=>[document.querySelector('#hud')?.innerText?.slice(0,171),document.querySelector('#loader')?.innerText?.slice(0,120)]))
 for(const instruction of process.argv.slice(2)){
  const [cmd,name]=instruction.split('::')
  if(cmd.startsWith(':'))await p.locator(cmd.slice(1)).first().click()
  if(cmd.startsWith('!'))await p.keyboard.press(cmd.slice(1))
  if(cmd.startsWith('~'))await p.waitForTimeout(+cmd.slice(1))
  if(cmd.startsWith('%'))await p.mouse.click(...cmd.slice(1).split(',').map(Number))
  if(cmd.startsWith('>'))await p.mouse.move(...cmd.slice(1).split(',').map(Number))
  if(cmd==='back')await p.goBack({waitUntil:'domcontentloaded'})
  if(cmd==='done')await p.waitForFunction(()=>document.body.dataset.page)
  if(cmd==='gallery')await p.waitForFunction(()=>document.getElementById('loader')?.hidden)
  if(cmd==='approach'){
   for(let j=0;j<14&&!p.url().includes('/hukum-siber');j++){
    await p.waitForTimeout(121)
    await shot('fly'+j)
   }
  }
  if(name)await shot(name)
  console.log(cmd,p.url(),p.frames().length)
 }
 }finally{await b.close()}
})()
