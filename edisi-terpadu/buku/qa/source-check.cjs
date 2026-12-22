const {chromium}=require('playwright')
const fs=require('fs')
const source=fs.readFileSync('src/refs.js','utf8')
const urls=[...source.matchAll(/(\w+):\[.*?,'(https:[^']+)'\]/g)].map(([,key,url])=>[key,url])
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const context=await b.newContext({acceptDownloads:false})
  const check=async()=>{
   while(urls.length){
    const [key,url]=urls.shift(),p=await context.newPage()
    let status,content
    p.on('response',r=>{
     if(r.request().resourceType()==='document'&&r.url().startsWith('https:')){
      status=r.status()
      content=r.headers()['content-type']
     }
    })
    try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:20000})}catch(e){if(!status)status=e.message.split('\n')[0].slice(0,60)}
    console.log(key,status,content,await p.title().catch(()=>''))
    await p.close()
   }
  }
  await Promise.all(Array.from({length:4},check))
 }finally{await b.close()}
})()
