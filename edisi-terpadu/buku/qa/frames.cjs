const {chromium}=require('playwright')
const {W,H,P,M,URL,T,AT}=process.env
;(async()=>{
 const b=process.env.WK?await require('playwright').webkit.launch():await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:+W||1152,height:+H||738},hasTouch:+W<640})
 p.setDefaultTimeout(15000)
 p.on('pageerror',e=>console.log('ERROR',e.message,e.stack?.slice(0,260)))
 p.on('console',e=>{if(e.type()==='error'||/GL_INVALID|3D /.test(e.text()))console.log(e.text().slice(-272))})
 p.on('response',r=>{if(r.status()>=400)console.log('HTTP',r.status(),r.url())})
 await p.addInitScript(v=>{
   localStorage.setItem('galeri-grafis',v||'imersif')
   let t=0,j=0
   const frames=new Map()
   window.requestAnimationFrame=cb=>{frames.set(++j,cb);return j}
   window.cancelAnimationFrame=id=>frames.delete(id)
   window.tick=dt=>{do{const step=Math.min(dt,40);t+=step;dt-=step;const jobs=[...frames.values()];frames.clear();for(const cb of jobs)cb(t)}while(dt>0)}
   performance.now=()=>t
 },T)
 await p.goto((URL||'http://127.0.0.1:8858/hukum-siber/')+'#'+(AT||'daftar-isi'))
 const wait=fn=>p.waitForFunction(fn,null,{polling:17})
 if(process.env.FIRST){await wait(()=>document.getElementById('wait').getAnimations().length>0||document.getElementById('wait').hidden);await p.waitForTimeout(215)}
 else await wait(()=>{if(!document.body.dataset.page)tick(35);return !!document.body.dataset.page})
 for(const entry of process.argv.slice(2)){
  const [cmd,interval,name,before='0']=entry.split('/')
  if(cmd.startsWith('#'))await p.evaluate(h=>location.hash=h,cmd)
  if(cmd.startsWith('@'))await p.evaluate(k=>document.querySelector('[data-do="'+k+'"]').click(),cmd.slice(1))
  if(cmd.startsWith('+'))await p.evaluate(j=>document.querySelectorAll('.choices button')[j].click(),+cmd.slice(1))
  if(cmd!=='-')await wait(()=>document.body.matches('.moving,.travelling,[aria-busy]'))
  if(cmd.startsWith('#'))await wait(()=>!document.body.classList.contains('requesting'))
  await p.waitForTimeout(185)
  if(+before)await p.evaluate(dt=>tick(dt),+before)
  let i=0
  for(const step of interval.split(',')){
   const [dt,times=1]=step.split('*').map(Number)
   for(let j=0;j<times;j++){
    await p.evaluate(x=>tick(x),dt)
    await p.screenshot({path:'qa/'+(P||'frame')+'-'+name+(++i)+'.jpg',quality:92})
   }
  }
  console.log(name,await p.evaluate(()=>[document.body.dataset.page,document.body.className,!!document.body.getAttribute('aria-busy')]))
 }
 }finally{await b.close()}
})()
