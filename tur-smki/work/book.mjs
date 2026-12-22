import {test,url,nap} from './base.mjs'
const phone=process.argv[2]==='mobile',engine=phone?'chrome':process.argv[2]||'webkit'
const {p,b,errors,shot}=await test(phone?'etika':'book'+engine,{engine,width:phone?360:1280,height:740,touch:phone,reduce:!phone})
try{
 await p.goto(url+'galeri/',{timeout:50000})
 await p.waitForFunction(()=>document.querySelector('#loader').hidden)
 await p.click('#directory');await p.locator('#grid button').nth(1).click()
 await p.waitForFunction(()=>document.querySelector('iframe.arrived'))
 const f=p.frames().find(f=>f.parentFrame()&&f.url().includes('srcdoc')&&f!==p.mainFrame()&&f.evaluate)
 const doc=p.frames().at(-1)
 console.log('frames',p.frames().map(f=>f.url().slice(0,75)))
 await nap(phone?4600:500)
 for(const [i,style] of (phone?['']:['','#book3d{z-index:2;transform:translateZ(0)}','body.on-book #sheet{transform-style:flat}','body.on-book #sheet{position:absolute;top:0;left:0}','body.on-book #sheet{opacity:.999!important}','body.on-book #sheet{will-change:transform}','#book3d{isolation:isolate;overflow:visible}']).entries()){
  console.log(i,await doc.evaluate(css=>{
    let s=document.getElementById('temp');if(!s){s=document.createElement('style');s.id='temp';document.head.append(s)}s.textContent=css
    return [document.body.className,...['#sheet','#sheet h1','#book3d','.pager'].map(sel=>{const el=document.querySelector(sel);if(!el)return null;const {x,y,width,height}=el.getBoundingClientRect(),st=getComputedStyle(el);return [sel,...[x,y,width,height].map(Math.round),st.opacity,st.visibility,st.zIndex,document.elementFromPoint(x+width/2,y+height/2)?.tagName]})]
  },style))
  await nap(250);await shot('book'+i)
 }
}finally{await b.close()}
