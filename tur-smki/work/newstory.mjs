import {test,url,nap} from './phonebase.mjs'
import assert from 'node:assert/strict'
const name=process.argv[2]||'story',engine=process.argv[3]||'chrome'
const {b,p,shot,perf,errors}=await test(name,{width:1280,height:785,engine,mode:'lancar'})
p.setDefaultTimeout(20000)
try{
 await p.goto(url+'atrium/?qa',{timeout:55000})
 await p.waitForFunction(()=>document.querySelector('#loading').hidden,null,{timeout:55000})
 const settled=()=>p.waitForFunction(()=>window.__atrium&&!__atrium.fly)
 const wait=(s)=>p.waitForFunction(s)
 const click=sel=>p.locator(sel).first().click()
 await settled();await shot('free')
 await click('#path [data-go="2"]');await settled();await nap(1500);await shot('s02')
 await p.locator('#reader summary').first().click()
 await click('[data-jump="3"]');await nap(1250)
 const state=async()=>p.evaluate(()=>{const a=__atrium,r=document.querySelector('#reader');return [a.k,a.page,r.scrollTop,r.querySelector('section.on h3')?.innerText,a.shot.beatKey, a.tier,a.cam.position.toArray().every(isFinite)]})
 const before=await state();console.log('jump',before);assert.ok(before[2]>400)
 await click('#map');await settled();await nap(250);await shot('map')
 await click('#map');await settled();await nap(500);const after=await state()
 console.log('restore',after);assert.ok(Math.abs(before[2]-after[2])<3)
 await click('#reader .drill-open');await click('[data-pick]');await shot('drill')
 await click('#shut');await nap(400)
 await click('#reader [data-quiz]');await click('[data-response]');await shot('quiz');await click('#shut')
 await click('#journal');await p.fill('#find','5.1');await click('[data-control]');await nap(330);await shot('annex');await click('#shut')
 await click('#path [data-go="7"]');await settled();await nap(650)
 for(const [width,height] of [[320,568],[844,390],[1024,768],[900,685],[1366,768]]){
  await p.setViewportSize({width,height});await nap(650);await shot('w'+width)
  console.log('width',width,await p.evaluate(()=>{const d=document,els=[...d.querySelectorAll('#hud button,#path button,#reader header button,#reader nav button')];return els.filter(el=>{const r=el.getBoundingClientRect();return r.width&&getComputedStyle(el).visibility==='visible'&&r.y<innerHeight&&(!el.contains(d.elementFromPoint(r.x+r.width/2,r.y+r.height/2))||r.right>innerWidth)}).map(el=>el.id||el.textContent)}))
 }
 await click('#hud [data-grafis=imersif]');await nap(1500);await shot('high');console.log('high',await state());await perf()
 await nap(2250);await perf();await click('#hud [data-grafis=lancar]');await nap(500);console.log('low',await state())
 await p.evaluate(()=>{__atrium.renderer.getContext().getExtension('WEBGL_lose_context')?.loseContext()})
 await p.waitForSelector('body.text-only #reader h2');await nap(300);await shot('lost');console.log('lost context',await state())
 await click('#reader nav [data-lab]');await p.waitForSelector('#pad[open]');await shot('lab')
 console.log('completed',errors)
}catch(e){console.log('FAIL',e.message.slice(0,640));await shot('error');process.exitCode=1}finally{await b.close()}
