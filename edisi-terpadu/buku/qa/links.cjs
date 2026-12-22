const {chromium}=require('playwright')
const chapters=JSON.parse(require('node:fs').readFileSync('src/book.js','utf8').slice(13))
const {W,H,URL,NO}=process.env
const width=+W||1366,height=+H||768
const base=URL||'http://127.0.0.1:8858/hukum-siber/'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:NO?['--disable-webgl']:[]})
 const errors=[]
 let checked=0
 try{
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<700})
  p.on('pageerror',e=>errors.push(e.message))
  const wait=()=>p.waitForFunction(()=>document.body.dataset.page===location.hash&&!document.body.hasAttribute('aria-busy'))
  await p.goto(base+'#bab-1-ringkasan')
  await wait()
  for(const [j,c] of chapters.entries()){
   for(const [part,pages] of [['ringkasan',c.topics],['pembahasan',c.cases]]){
    for(const [i] of pages.entries()){
     const url='#bab-'+(j+1)+'-'+part+(i?'-'+(i+1):'')
     await p.evaluate(hash=>location.hash=hash,url)
     await wait()
     const list=await p.evaluate(()=>Array.from(document.querySelectorAll('#reading>.passages .passage'),el=>+el.dataset.step))
     for(const step of list){
      await p.evaluate(s=>(document.querySelector('.choices button[data-step="'+s+'"]')||document.querySelector('.passage[data-step="'+s+'"]')).click(),step)
      await wait()
      const problems=await p.evaluate(s=>{
       const q=x=>document.querySelector(x)
       const compact=document.body.classList.contains('pinned')
       const row=q('.choices'),area=q('#reading').getBoundingClientRect()
       const a=q('#reading>.passages .passage.current')
       if(!a||Number(document.body.dataset.step)!==s)return ['state',s,document.body.dataset.step]
       const mark=a.querySelector('mark')
       if(!mark)return ['missing quote']
       const lo=compact?row.getBoundingClientRect().bottom:area.top
       const hi=compact?q('#pager').getBoundingClientRect().top:area.bottom
       const rect=mark.getBoundingClientRect()
       const errors=[]
       if(rect.bottom<lo||rect.top>hi||rect.top<lo-4)errors.push(['clipped mark',rect.top,lo,hi])
       if(document.documentElement.scrollWidth>innerWidth+1||row.scrollWidth>row.clientWidth+1)errors.push(['width',row.scrollWidth,innerWidth])
       if(!compact&&q('#experiment').scrollHeight>q('#experiment').clientHeight+4)errors.push(['caption',q('#experiment').scrollHeight-q('#experiment').clientHeight])
       if(q('#leader').hidden)errors.push(['pointer'])
       if(compact&&q('#leader span').textContent!==a.querySelector('.number').textContent)errors.push(['disconnected'])
       return errors
      },step)
      checked++
      if(problems.length)errors.push([url,step,problems])
     }
    }
   }
   console.log(j+1,checked,errors.length)
  }
 }finally{await b.close()}
 console.log(JSON.stringify(errors))
 if(errors.length)process.exitCode=1
})()
