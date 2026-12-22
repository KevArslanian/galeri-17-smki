const {chromium,webkit}=require('playwright')
const fs=require('fs')
const file=process.env.DIRECT?'/atrium/index.html':fs.readFileSync('build/index.html','utf8').match(/window\.smki="([^"]+)"/)[1]
;(async()=>{
 const browser=process.env.WK?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:1980,height:960}})
 const doc=fs.readFileSync('build'+file,'utf8').split('<script>window.book')[0]+'</body></html>'
 await p.setContent('<style>body{margin:0}iframe{border:none}</style><iframe></iframe>')
 const result=await p.evaluate(async content=>{
  const frame=document.querySelector('iframe')
  await new Promise(r=>{frame.onload=r;frame.srcdoc=content})
  const d=frame.contentDocument
  const rect=el=>el.getBoundingClientRect(),el=q=>d.querySelector(q)
  el('#path').innerHTML='<button><b>1</b></button>'.repeat(9)
  el('#loading').hidden=true
  let report={}
  for(const state of ['','study','study reading','mapping','text-only reading']){
   d.body.className=state
   for(const [h,min,max] of [[844,320,1820],[390,568,940]]){
    frame.height=h
    let issue
    for(let w=min;w<=max;w+=4){
     frame.width=w
     const wide=state.includes('reading')&&!state.includes('text-only')&&(w>820||h<=510)
     const bound=wide?w-Math.min(520,w*.42):w
     let reasons=[]
     const items=Array.from(d.querySelectorAll('#gallery,#desk-view button,#badge,#menu button')).filter(e=>rect(e).width>0)
     const prev=rect(items.at(-1))
     if(prev.right>bound-3)reasons.push('right '+items.at(-1).id)
     if(items.some(e=>rect(e).height>52))reasons.push('wrapped')
     const grid=rect(el('#path'))
     if(grid.width>0&&items.some(e=>{const r=rect(e);return r.top<grid.bottom&&r.bottom>grid.top&&r.left<grid.right&&r.right>grid.left}))reasons.push('path')
     const key=state+' '+h+' '+reasons.join(',')
     if(!reasons.length){issue=null;continue}
     if(!issue||issue.key!==key){issue={key,from:w,to:w,edge:Math.round(prev.right-bound)};report[key+' '+w]=issue}
     issue.to=w
    }
   }
  }
  return Object.values(report)
 },doc)
 console.log(file,result)
 if(result.length)process.exitCode=1
 }finally{await browser.close()}
})()
