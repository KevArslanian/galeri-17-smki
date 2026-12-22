import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const {p,b,errors}=await test('objects',{width:844,height:390,touch:true,reduce:true})
try{
 await p.goto(url+'atrium/?qa')
 await p.waitForFunction(()=>document.querySelector('#loading').hidden&&window.__atrium?.objects?.filter(Boolean).length===9)
 const stats=await p.evaluate(()=>{
  const keys=[/^B21_Cell_r\dc\d$/,/^B32_Folio_\d+$/,/^Z0[1-8]$/]
  return __atrium.objects.map((obj,i)=>{
   let pieces=0,highlighted=0,count=0
   const root=obj.r.model
   obj.assemble(.41)
   root.traverse(x=>{if(x.isPoints&&x.material.uniforms?.birth){pieces++;if(x.visible)highlighted++}
    if(keys.some(re=>re.test(x.name)))count++
   })
   obj.assemble(1);let left=0
   root.traverse(x=>{if(x.isPoints&&x.material.uniforms?.birth&&x.visible)left++})
   return {i,pieces,highlighted,count,left}
  })
 })
 console.log(JSON.stringify(stats))
 assert.deepEqual([stats[2].count,stats[3].count,stats[7].count],[25,93,8])
 assert(stats.every(x=>x.left===0))
 assert(!errors.length)
 console.log('all settled')
}finally{await b.close()}
