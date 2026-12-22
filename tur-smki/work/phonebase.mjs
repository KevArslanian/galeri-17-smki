import {chromium,webkit,firefox} from 'playwright'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
export const url='http://127.0.0.1:5195/'
export const nap=(n)=>new Promise(r=>setTimeout(r,n))
export async function test(name,opts={}){
 let {width=1280,height=760,noGL=false,reduce=false,engine='chrome',touch=false,mode='lancar'}=opts
 const b=engine==='chrome'?await chromium.launch({channel:'chrome',args:['--enable-gpu','--no-first-run']}):await ({webkit,firefox})[engine].launch()
 const p=await b.newPage({viewport:{width,height},reducedMotion:reduce?'reduce':'no-preference',deviceScaleFactor:touch?3:1,hasTouch:touch,isMobile:touch&&engine!=='firefox'})
 const errors=[]
 p.on('pageerror',err=>{if(errors.length<6)console.log('Error',err.stack?.slice(0,400));errors.push(err.message)})
 p.on('console',m=>{if(m.type()==='error'&&errors.length<6){console.log('Console',m.text().slice(0,270));errors.push(m.text())}})
 await p.addInitScript(({noGL,mode})=>{
 if(mode)try{localStorage.setItem('galeri-grafis',mode)}catch{}
 if(noGL){const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(a,...v){if(a.includes('webgl'))return null;return orig.call(this,a,...v)}}
 window.fps=[];let last;requestAnimationFrame(function run(t){if(last)fps.push(Math.round((t-last)*10)/10);last=t;requestAnimationFrame(run)})
 },{noGL,mode})
 const shot=async id=>{await p.screenshot({path:name+'-'+id+'.jpg',quality:85})}
 const info=async()=>console.log(name,await p.evaluate(()=>[document.body.innerText.slice(0,220),document.querySelector('iframe.arrived')?.contentDocument.body.innerText.slice(0,300),Math.round(performance.now()),fps.length,document.querySelector('#loader')?.hidden]))
 const perf=async()=>console.log(name,await p.evaluate(()=>{const q=fps.splice(0).sort((a,b)=>a-b);return {n:q.length,p50:q[q.length>>1],p95:q[Math.floor(q.length*.95)],worst:q.at(-1),over50:q.filter(x=>x>50).length}}))
 return {p,b,errors,shot,info,perf}
}
