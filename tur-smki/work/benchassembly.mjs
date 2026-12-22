import {test,url,nap} from './base.mjs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const paths=[pathToFileURL(resolve('motion/base.html')).href,pathToFileURL(resolve('../outputs/Galeri_XVII_Serambi.html')).href]
for(const mode of ['lancar','imersif'])for(const i of [1]){
const {p,b,errors}=await test('bench',{width:1280,height:760,mode})
try{
 await p.goto(paths[i],{timeout:65000})
 await p.waitForFunction(()=>document.querySelector('#loader').hidden,null,{timeout:65000})
 await nap(1300)
 console.log('start',i,await p.evaluate(()=>[document.querySelector('#loader').hidden,document.querySelector('[aria-pressed=true]')?.textContent]))
 await p.evaluate(()=>{document.querySelector('#directory').click();})
 await nap(700)
 await p.evaluate(()=>{window.t0=performance.now();fps.length=0;
 let prev=t0;window.jumps=[];window.moving=[];requestAnimationFrame(function sample(t){if(!document.querySelector("#jump").hidden)moving.push(Math.round((t-prev)*10)/10);if(t-prev>40)jumps.push([Math.round(t-t0),Math.round(t-prev),document.querySelector('iframe')?.className]);prev=t;requestAnimationFrame(sample)});document.querySelectorAll('#grid button')[2].click()})
 await p.waitForFunction(()=>document.querySelector('iframe.arrived')?.contentDocument.querySelector('body.reading #reader h2'),null,{timeout:35000})
 console.log('result',i,await p.evaluate(()=>{const m=moving.sort((a,b)=>a-b);const q=fps.sort((a,b)=>a-b);return JSON.stringify({frames:m.length,duration:Math.round(m.reduce((s,x)=>s+x,0)),p95motion:m[Math.floor(m.length*.95)],maxmotion:m.at(-1),time:Math.round(performance.now()-t0),jumps,n:q.length,p95:q[Math.floor(q.length*.95)],max:q.at(-1),drops:q.filter(x=>x>50).length,heading:document.querySelector('iframe.arrived').contentDocument.querySelector('#reader h2').textContent})}))
 if(i)await p.screenshot({path:'win.jpg'})
}catch(e){console.log('error',i,e.message.slice(0,220))}finally{await b.close()}
}
