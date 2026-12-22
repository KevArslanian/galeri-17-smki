const {chromium,webkit}=require('playwright')
const {W,H,P,M,URL,T,AT}=process.env
;(async()=>{
 const b=process.env.WK?await webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader',...(process.env.NO?['--disable-webgl']:[])]})
 try{
 const p=await b.newPage({viewport:{width:+W||1440,height:+H||900},reducedMotion:M?'no-preference':'reduce',hasTouch:+W<640})
 p.setDefaultTimeout(15200)
 p.on('pageerror',e=>console.log('ERROR',e.message,e.stack?.slice(0,320)))
 p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(-272))})
 p.on('response',r=>{if(r.status()>=400)console.log('HTTP',r.status(),r.url())})
 if(T)await p.addInitScript(v=>localStorage.setItem('galeri-grafis',v),T)
 await p.goto((URL||'http://127.0.0.1:8858/hukum-siber/')+'#'+(AT||'bab-1-ringkasan-5'))
 const wait=()=>p.waitForFunction(()=>document.body.dataset.page&&!document.body.hasAttribute('aria-busy')&&(!location.hash||document.body.dataset.page===location.hash))
 await wait()
 for(const entry of process.argv.slice(2)){
  const cut=entry.lastIndexOf('=');const [cmd,name]=cut<0?[entry]:[entry.slice(0,cut),entry.slice(cut+1)]
  if(cmd.startsWith('#'))await p.evaluate(h=>location.hash=h,cmd)
  if(cmd.startsWith(':'))await p.locator(cmd.slice(1)).first().click()
  if(cmd.startsWith('@'))await p.locator('[data-do="'+cmd.slice(1)+'"]:visible').first().click()
  if(cmd.startsWith('!'))await p.keyboard.press(cmd.slice(1))
  if(cmd.startsWith('~'))await p.waitForTimeout(Number(cmd.slice(1)))
  if(cmd.startsWith('%'))await p.mouse.click(...cmd.slice(1).split(',').map(Number))
  if(cmd.startsWith('+'))await p.locator('.choices button').nth(Number(cmd.slice(1))).click()
  await wait()
  if(name){
   await p.waitForTimeout(75)
   console.log(name,await p.evaluate(()=>[document.body.className,document.body.dataset.page,document.body.dataset.view,document.body.dataset.step,...['reading','experiment'].map(x=>{let e=document.getElementById(x);return e?e.scrollHeight-e.clientHeight:0})].join('/')))
   await p.screenshot({path:'qa/'+(P||'page')+'-'+name+'.jpg',quality:94,fullPage:!!process.env.FULL})
  }
 }
 }finally{await b.close()}
})()
