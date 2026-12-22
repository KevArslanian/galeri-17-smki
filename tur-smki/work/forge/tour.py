from pathlib import Path
import os
w=Path(os.environ['W'])
s=(w/'show.mjs').read_text()
s=s[:s.index("await p.locator('#grid button')")]+"""const click=async id=>await p.evaluate(selector=>document.querySelector('iframe.arrived').contentDocument.querySelector(selector).click(),id)
const events=[]
for(const id of [0,2,3,7]){
 if(id){
  await p.locator('#directory').click()
  await nap(670)
  await p.locator('#grid button').nth(2*(id-1)).click()
 }else await p.locator('#extra').click()
 await p.waitForSelector('#jump:visible',{timeout:26000})
 const a=(Date.now()-start)/1000
 await p.waitForFunction(id=>!!document.querySelector('iframe.arrived')&&(!id||document.querySelector('iframe.arrived').contentDocument.querySelector('body.reading #reader h2')),id,{timeout:15000})
 const b=(Date.now()-start)/1000
 events.push([id,a,b])
 console.log('Scene',id,a,b)
 await nap(id===7?2700:1320)
 if(id!==7){
  await click('#gallery')
  await p.waitForFunction(()=>!document.querySelector('#hud').hidden&&!document.querySelector('iframe.arrived'))
  await nap(350)
  await p.locator('#pair button').first().click()
  await p.waitForFunction(()=>!document.querySelector('#hud').hidden)
  await nap(370)
 }
}
writeFileSync('forge/times.json',JSON.stringify(events))
"""+s[s.index('const audio='):]
(w/'reel.mjs').write_text(s)
