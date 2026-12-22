import {drawConnector} from './popups.js'
import anchors from './stillspots.json'
import {frameName} from './frames.js'
import {el} from './screen.js'
import {index} from './pages.js'

// Pin positions are measured against the two rendered maps.
const wide=[[.22107,.50854],[.2192,.19435],[.36283,.23446],[.63615,.18374],[.49073,.27446],[.59978,.5726],[.77439,.49739],[.77045,.26495]]
const tall=[[.17088,.5203],[.1455,.37098],[.31892,.37464],[.65391,.35251],[.47961,.40152],[.61345,.53933],[.81334,.5036],[.81497,.38825]]
function align(portrait){
 const frame=el('window').getBoundingClientRect()
 const ratio=portrait?620/942:1350/786
 const width=Math.min(frame.width,frame.height*ratio)
 const height=width/ratio
 for(const [i,pin] of Array.from(el('stops').children).entries()){
  const [x,y]=(portrait?tall:wide)[i]
  pin.style.left=frame.x+(frame.width-width)/2+x*width+'px'
  pin.style.top=frame.y+(frame.height-height)/2+y*height+'px'
 }
}
export function stills(state){
 state.still=true
 const slide=el('render'),message=el('missing')
 const port=el('window')
 port.setAttribute('aria-label','Ilustrasi')
 port.style.removeProperty('cursor')
 const trace=el('leader')
 let token=0,frameKey
 function label(){
  const mark=anchors[state.page.no+'-'+state.step]
  if(!mark||state.mode!=='read'||slide.hidden||frameKey!==slide.dataset.frame){trace.hidden=true;return}
  const r=slide.getBoundingClientRect()
  const ratio=slide.naturalWidth/slide.naturalHeight
  const w=Math.min(r.width,r.height*ratio),h=w/ratio
  drawConnector(trace,new DOMRect(r.x+(r.width-w)/2,r.y+(r.height-h)/2,w,h),...mark)
 }
 async function show(){
  const p=state.page
  const name=(state.mode==='zoom'?'ruang-':'')+frameName(p,state.step)
  if(p===index)align(name.endsWith('tegak'))
  if(slide.dataset.frame===name){label();return}
  trace.hidden=true
  const key=++token
  slide.dataset.frame=name
  const next=new Image()
  next.src='renders/'+name+'.webp'
  try{
   await next.decode()
  }catch{
   if(token===key){slide.hidden=true;message.hidden=false}
   return
  }
  if(token!==key)return
  const motion=!state.quietMotion&&!document.hidden
  for(const effect of slide.getAnimations())effect.cancel()
  // Keep a single print in view. Superimposed labels are unreadable on transparent paper.
  if(!slide.hidden&&motion){
   const exit=slide.animate({opacity:[1,0]},{duration:88,easing:'ease-in',fill:'forwards'})
   await exit.finished.catch(()=>{})
   exit.cancel()
   if(token!==key)return
  }
  slide.alt=p.n?state.trial.question:p===index?'Denah delapan lokasi':'Kota di atas buku Hukum Siber'
  slide.src=next.src
  slide.hidden=false
  message.hidden=true
  frameKey=name
  slide.onload=label
  if(motion)slide.animate({opacity:[0,1]},{duration:163,easing:'ease-out'})
  label()
 }
 const noop=()=>{}
 return {label,layout:show,initialize:show,focus:show,actuate:show,mark:show,prepare:noop,orbit:noop,pick:noop,dispose:noop,
  beforeFocus:noop,turn(p,setup,sound){
   setup(p);sound('leaf')
   if(p.n&&!state.quietMotion)el('reader').animate([{opacity:.2,translate:'0 8px'},{opacity:1,translate:'none'}],{duration:234,easing:'ease-out'})
   return show()
  }}
}
