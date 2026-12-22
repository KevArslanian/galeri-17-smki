const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {WK,P,M,URL}=process.env
const base=URL||'http://127.0.0.1:8858/hukum-siber/'
;(async()=>{
 const b=await (WK?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{
  const p=await b.newPage({viewport:{width:1280,height:800},reducedMotion:M?'no-preference':'reduce',hasTouch:true})
  const errors=[]
  p.on('console',m=>{if(/GL_INVALID|3D |Error|INVALID_/.test(m.text()))errors.push(m.text().slice(0,300))})
  p.on('pageerror',e=>errors.push(e.stack?.slice(0,250)))
  p.setDefaultTimeout(10500)
  const shot=async id=>p.screenshot({path:'qa/'+(P||'handson')+'-'+id+'.jpg',quality:92})
  const wait=()=>p.waitForFunction(()=>document.body.dataset.page===location.hash&&!document.body.hasAttribute('aria-busy'))
  const go=async s=>{await p.evaluate(v=>location.hash='#bab-'+v,s);await wait()}
  const step=async s=>{await wait();assert.equal(await p.getAttribute('body','data-step'),String(s))}
  const drag=async (x,y,dx,dy,s,id)=>{
   await p.mouse.move(x,y)
   await p.mouse.down();await p.mouse.move(x+dx*.66,y+dy*.66,{steps:6});await shot(id+'-moving')
   await p.mouse.move(x+dx,y+dy,{steps:5});await p.mouse.up()
   await wait();await shot(id);await step(s)
   console.log('OK',id,s)
  }
  const press=async(x,y,s,id)=>{await p.touchscreen.tap(x,y);await wait();await shot(id);await step(s);console.log('OK',id,s)}
  try{
   await p.goto(base+'#bab-3-ringkasan-3')
   await step(0)
   await drag(340,486,133,0,2,'letter-right')
   await drag(432,482,-215,0,1,'letter-left')
   await go('1-ringkasan-5')
   await drag(274,421,-36,0,1,'switch-off')
   await drag(264,421,39,0,0,'switch-on')
   await press(220,475,2,'order')
   await go('1-ringkasan-2')
   await drag(347,202,158,0,4,'rail')
   await press(407,406,2,'journal')
   await go('1-latihan')
   await press(298,417,0,'select')
   assert.equal(await p.locator('input:checked').inputValue(),'B')
   await drag(544,321,0,99,0,'lever')
   await p.locator('.solution').waitFor()
   await shot('end')
   assert.equal(errors.length,0)
  }finally{console.log('end state',await p.evaluate(()=>[document.body.dataset.page,document.body.dataset.view,document.body.dataset.step]),errors.slice(0,4))}
 }finally{await b.close()}
})()
