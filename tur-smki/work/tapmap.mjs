import {test,url,nap} from './base.mjs'
import assert from 'node:assert/strict'
const {b,p,shot,errors}=await test('touchmap',{touch:true,width:568,height:320,reduce:true})
try{
 p.setDefaultTimeout(8500)
 await p.goto(url+'world/?qa',{timeout:65000})
 await p.waitForFunction(()=>document.querySelector('#loading').hidden,null,{timeout:55000})
 for(const [width,height] of [[568,320],[740,360],[844,390]]){
  await p.setViewportSize({width,height});await nap(280)
  for(const id of [4,8]){
   await p.locator('#map').tap()
   await p.waitForFunction(()=>__atrium.page==='map'&&!__atrium.fly)
   await nap(100)
   await p.locator('#pins [data-go="'+id+'"]').tap()
   await p.waitForFunction(id=>__atrium.page==='inspect'&&__atrium.k===id&&!__atrium.fly,id)
   await nap(90)
   console.log(width,height,id,await p.evaluate(()=>document.querySelector('#reader h2')?.textContent))
  }
 }
 assert.equal(errors.length,0)
 console.log('END',errors.length)
}finally{await b.close()}
