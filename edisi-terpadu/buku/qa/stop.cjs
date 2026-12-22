const {chromium}=require('playwright')
const fs=require('fs')
const {execFileSync}=require('child_process')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const compact of [false,true]){
  const [width,height,view]=compact?[620,942,51]:[1350,786,36]
  const page=await b.newPage({viewport:{width,height}})
  page.on('pageerror',console.log)
  await page.goto('http://127.0.0.1:8858/hukum-siber/')
  await page.waitForSelector('body[data-ready]',{state:'attached',timeout:20000})
  const buffer=await page.evaluate(fov=>{
   sets[0].parts.tram.position.x=-.734
   shot([0,.684,4.071,0,.457,2.919,fov])
   return renderer.domElement.toDataURL().split(',')[1]
  },view)
  if(!compact){
   const dial=await page.evaluate(()=>{
    light.resize(1536,1536,true)
    camera.aspect=1
    diorama.unfold(0)
    const view=coverView()
    view[6]=Math.atan(5.31/11.024)*360/Math.PI
    shot(view)
    return renderer.domElement.toDataURL().split(',')[1]
   })
   fs.writeFileSync('qa/dial.png',Buffer.from(dial,'base64'))
   execFileSync('cwebp',['-quiet','-q','96','qa/dial.png','-o','renders/pulang.webp'])
  }
  const file='trem'+(compact?'-tegak':'')
  fs.writeFileSync('qa/'+file+'.png',Buffer.from(buffer,'base64'))
  execFileSync('cwebp',['-quiet','-q','94','qa/'+file+'.png','-o','renders/'+file+'.webp'])
  await page.close()
 }
 }finally{await b.close()}
})()
