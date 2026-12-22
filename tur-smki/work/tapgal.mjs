import {test,url,nap} from './base.mjs'
import assert from 'node:assert/strict'
const {b,p,shot,errors}=await test('mobilegal',{touch:true,width:568,height:320,reduce:true})
try{
 p.setDefaultTimeout(10500)
 await p.goto(url+'galeri/',{timeout:65000})
 await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:55000})
 await p.locator('#pair button').first().tap()
 const f=p.frameLocator('iframe.arrived')
 for(const [width,height] of [[568,320],[740,360],[844,390],[320,568]]){
  await p.setViewportSize({width,height});await nap(270)
  for(const id of [4,8]){
   await f.locator('#map').tap()
   await f.locator('#pins [data-go="4"]:not(.off)').waitFor()
   await nap(300)
   if(id===4)await shot(width)
   await f.locator('#pins [data-go="'+id+'"]').tap()
   await f.locator('#path [data-go="'+id+'"].on').waitFor({state:'attached'})
   await nap(120)
   console.log(width,height,id,await f.locator('#reader h2').textContent())
  }
 }
 assert.equal(errors.length,0)
 console.log('END',errors.length)
}finally{await b.close()}
