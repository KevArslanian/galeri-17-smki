import {timepiece} from './transfer.js'
import {lesson} from './lessons.js'
import {town,description,aboard} from './city.js'
import {stage} from './stage.js'
import {stills} from './stills.js'
import {trial} from './trials.js'
import {el,action,tools,reader,panel,fit,setAudio} from './screen.js'
import {intro,read,save,lookup,keyFor,marks,next,prev,index,url} from './pages.js'
import {enable,effect,actionSound} from './sound.js'
const body=document.body
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function quality(){
 try{const t=localStorage.getItem('galeri-grafis');if(['imersif','lancar'].includes(t))return t}catch{}
 return innerWidth<860?'lancar':'imersif'
}
const state={page:lookup(location.hash),step:0,mode:'read',tier:quality(),compact:false,quiet:true,quietMotion:reduced.matches||read('motion')==='off'}
let queued,space,busy=true,resizeNeeded=false,savedScroll=0,origin,originStep,readingStep=0,started=false
const sound=kind=>{if(!state.quiet)effect(kind)}
function layout(){
 const w=innerWidth,h=innerHeight
 state.compact=w<930||h<673||w/h<1.17||w/h>2.55
 body.classList.toggle('quiet-motion',state.quietMotion)
 const pinned=state.compact&&h>=635&&!!state.page.n&&state.mode==='read'
 body.classList.toggle('pinned',pinned)
 document.documentElement.classList.toggle('with-inset',pinned)
 body.style.setProperty('--stageH',Math.min(462,Math.round(Math.max(215,Math.min(w*.84,h*.421))))+'px')
 document.documentElement.style.setProperty('--inset',body.style.getPropertyValue('--stageH'))
 const flags={map:state.page===index,annotated:!!lesson(state.page)||state.page.k===1,compact:state.compact,focus:state.mode==='focus',zoom:state.mode==='zoom',city:!state.page.n,still:state.still,machine:state.page.k===2}
 for(const [key,v] of Object.entries(flags))body.classList.toggle(key,!!v)
}
function update(progress){
 state.trial=trial(state.page,state.step)
 action(state,progress);fit()
}
function setup(p){
 state.page=p
 marked=null
 readingStep=0
 el('window').classList.remove('at-door')
 body.dataset.chapter=p.n
 if(!p.n||state.mode==='zoom')state.mode='read'
 state.step=Number(read('uji-'+p.no))||0
 if(p.n)save('last',p.url)
 document.title=p.title+' · Galeri XVII'
 layout()
 town(state);reader(state);tools(state);update()
 if(state.step>10&&p.k===0)el('reading').querySelector('details').open=true
 scrollTo(0,0)
}
function lock(){
 busy=true;body.setAttribute('aria-busy','true')
}
function followReading(){
 const area=el('reading')
 const selected=marked?.getAttribute('aria-pressed')==='true'&&!marked.closest('details:not([open])')
 const target=selected?marked:area?.querySelector('details[open] .passage.current')||area?.querySelector('details[open] .term[aria-pressed=true]')||area?.querySelector('.passage.current')
 if(!target||state.mode!=='read')return
 const behavior=state.quietMotion?'instant':'smooth'
 const rect=target.getBoundingClientRect()
 if(body.classList.contains('pinned')){
  const top=el('window').getBoundingClientRect().bottom+el('experiment').querySelector('.choices').offsetHeight+15
  const bottom=el('pager').getBoundingClientRect().top-16
  if(rect.top<top||rect.bottom>bottom)
   scrollBy({top:rect.top-top,behavior})
  return
 }
 const region=area.getBoundingClientRect()
 if(!state.compact&&(rect.top<region.top+2||rect.bottom>region.bottom-5))
  area.scrollBy({top:rect.top-region.top-(region.height-rect.height)*.41,behavior})
}
function done(){
 space?.normal?.()
 busy=false
 if(state.lost&&!state.still)useStills(state.page)
 body.classList.remove('loading','moving')
 body.removeAttribute('aria-busy')
 body.dataset.page=state.page.url
 body.dataset.view=state.mode
 body.dataset.step=state.step
 space?.label?.()
 if(resizeNeeded)resize()
 const pending=queued
 queued=null
 if(lookup(location.hash)!==state.page)change()
 else if(pending?.page===state.page&&pending.mode===state.mode)pending.fn()
}
function useStills(page){
 space?.dispose()
 space=stills(state)
 body.classList.remove('travelling','moving')
 if(state.page!==page||!started)setup(page)
 else{layout();tools(state);update()}
 space.initialize(page)
 el('live').textContent='Buku menggunakan gambar hasil render. Bacaan dan latihan tetap tersedia.'
}
el('world').addEventListener('webglcontextlost',e=>{
 e.preventDefault()
 state.lost=true
 if(!busy&&!state.still)useStills(state.page)
})
async function start(){
 lock()
 const fonts=Promise.allSettled([document.fonts.load('650 19px Index'),document.fonts.load('450 20px Folio'),document.fonts.load('italic 20px Folio')])
 try{
  ;[space]=await Promise.all([stage(state),fonts])
  if(!space)useStills(state.page)
  else{
   setup(state.page)
   await space.initialize(state.page)
  }
 }catch(error){
  console.warn('3D',error.message)
  useStills(state.page)
 }
 started=true
 if(!state.quietMotion&&!state.still&&!document.hidden){
  if(state.page.no<0)await space.receive()
  else await space.opening()
 }
 done()
}
async function act(step,keyboard=false){
 if(busy){
  queued={page:state.page,mode:state.mode,fn:()=>act(step,keyboard)}
  space?.hurry?.()
  return
 }
 if(marked&&+marked.dataset.step!==step){
  marked.removeAttribute('data-selected')
  marked=null
 }
 if(step===state.step){followReading();space.label?.();return}
 lock()
 const buttonIndex=Array.from(el('experiment').querySelectorAll('button')).indexOf(document.activeElement)
 const before=state.step,p=state.page
 if(step>10&&before<10)readingStep=before
 state.step=step
 save('uji-'+p.no,''+step)
 let progress
 if(!state.still&&!state.quietMotion&&!p.k&&before<10&&step<10){
  if(p.n===5&&p.i===1&&(step===2||before===2))
   progress=step===2?'Panitia membuka daftar nama. Perhatikan Raka yang duduk di tengah.':'Panitia menutup daftar nama. Perhatikan kursi di tengah.'
  if(p.n===5&&p.i===3&&step)progress='Perhatikan apa yang dicatat alat setiap kali penumpang melewati pintu.'
  if(p.n===6&&!p.i)progress=step===2?'Perhatikan pintu kios buah dan pembeli yang datang ke pasar.':'Amati jumlah pembeli di depan kedua kios.'
 }
 update(progress)
 followReading()
 sound(actionSound(state.page,state.trial,state.step))
 await space.actuate(sound,progress?()=>{action(state);fit()}:null)
 el('live').textContent=state.trial.note
 if(keyboard&&buttonIndex>=0){
  const list=el('experiment').querySelectorAll('button')
  list[Math.min(list.length-1,buttonIndex)]?.focus({preventScroll:true})
 }
 done()
}
async function change(){
 if(busy)return
 const p=lookup(location.hash)
 el('drawer').close()
 if(p===state.page)return
 lock()
 const kb=document.activeElement.matches(':focus-visible')
 try{
  body.classList.add('requesting')
  try{await space.prepare(p)}finally{body.classList.remove('requesting')}
  await space.turn(p,setup,sound)
 }catch(error){
  console.warn('3D',error.message)
  useStills(p)
 }
 el('live').textContent=document.title
 if(kb&&p.n)el('reader').focus({preventScroll:true})
 done()
}
function resize(){
 if(busy){resizeNeeded=true;return}
 resizeNeeded=false
 layout();fit();space.layout()
}
function refresh(){
 const drawer=el('drawer')
 if(drawer.open)panel(drawer.dataset.kind,state)
 resize();scrollHint()
}
async function mode(key){
 lock()
 await space.beforeFocus(key)
 const exit=state.mode===key
 if(!exit){
  origin=document.activeElement?.dataset.do
  savedScroll=scrollY
  originStep=state.step
 }
 state.mode=exit?'read':key
 layout();tools(state);action(state);fit()
 scrollTo(0,exit?savedScroll:0)
 await space.focus()
 if(exit&&key==='zoom'&&state.step!==originStep)followReading()
 const target=exit?(origin||key):key
 scrollHint()
 done()
 document.querySelector('[data-do="'+target+'"]')?.focus({preventScroll:true})
}
let departing
async function home(link){
 if(busy){space.hurry?.();queued={page:state.page,mode:state.mode,fn:()=>home(link)};return}
 if(state.mode!=='read')await mode(state.mode)
 lock()
 const poster=timepiece('binding-clock','renders/pulang.webp')
 poster.style.opacity=0
 departing=poster
 const preload=document.createElement('link')
 preload.rel='prefetch';preload.href=link.href
 document.head.append(preload)
 try{
  body.classList.add('requesting')
  await space.prepare(intro)
  body.classList.remove('requesting')
  await space.depart(setup,sound,poster)
  const start=Date.now()
  poster.wind(start)
  sessionStorage.setItem('hs:return',String(start))
 }catch(error){console.warn('Return',error.message)}
 location.assign(link.href)
}
window.addEventListener('pagehide',()=>{
 if(departing||state.quietMotion||state.still||document.referrer!==new URL('../',location.href).href)return
 save('back',String(Date.now()))
})
window.addEventListener('pageshow',e=>{
 if(!e.persisted||!departing)return
 departing.remove()
 departing=null
 body.classList.remove('requesting')
 space.restore?.()
 done()
})
let marked
async function reveal(ctrl,kb){
 marked?.removeAttribute('data-selected')
 marked=ctrl
 ctrl.setAttribute('data-selected','')
 if(state.mode==='focus')await mode('focus')
 if(state.compact&&!body.classList.contains('pinned')){
  scrollTo({top:0,behavior:state.quietMotion?'instant':'smooth'})
  if(kb)el(state.mode==='zoom'?'enlarge':'jump').focus({preventScroll:true})
 }
 await act(+ctrl.dataset.step)
}
function handle(id,ctrl,kb){
 if(id==='dismiss'){el('drawer').close();return}
 if(busy){
  if(['act','reveal','focus','zoom','index','pages','map'].includes(id)){
   queued={page:state.page,mode:state.mode,fn:()=>handle(id,ctrl,kb)}
   space?.hurry?.()
  }
  return
 }
 switch(id){
  case 'jump':{
   const reading=scrollY>114
   const behavior=state.quietMotion?'instant':'smooth'
   if(reading)scrollTo({top:0,behavior})
   else if(marked){
    marked.focus({preventScroll:true});marked.scrollIntoView({block:'center',behavior})
    marked=null
   }else{
    el('reader').scrollIntoView({block:'start',behavior})
    el('reader').focus({preventScroll:true})
   }
   break
  }
  case 'closer':case 'farther':space.orbit(0,0,id==='closer'?-.16:.16);break
  case 'reveal':reveal(ctrl,kb);break
  case 'picture':
   el('render').removeAttribute('data-frame')
   space.layout();break
  case 'act':act(Number(ctrl.dataset.step),kb);break
  case 'more':el('reading').scrollBy({top:el('reading').clientHeight*.77,behavior:state.quietMotion?'instant':'smooth'});break
  case 'map':location.hash=index.url;break
  case 'source':case 'pages':case 'index':case 'settings':panel(id,state);break
  case 'focus':case 'zoom':mode(id);break
  case 'audio':
   state.quiet=!state.quiet
   if(!state.quiet)enable().then(()=>sound(state.page.n?'leaf':'tram'))
   setAudio(state)
   if(el('drawer').open)panel('settings',state)
   break
  case 'motion':
   state.quietMotion=!state.quietMotion
   save('motion',state.quietMotion?'off':'on');refresh();break
  case 'high':case 'low':
   state.tier=id==='high'?'imersif':'lancar'
   try{localStorage.setItem('galeri-grafis',state.tier)}catch{}
   refresh();break
  case 'fullscreen':{
   const job=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
   job.then(refresh).catch(()=>{el('live').textContent='Layar penuh tidak tersedia.'})
   break
  }
  case 'retry':grade('');break
  case 'restart':location.reload();break
 }
}
function grade(value){
 const p=state.page
 save(keyFor(p,'pilihan'),value);save(keyFor(p,'sementara'),'')
 const offset=el('reading').scrollTop
 reader(state)
 revise()
 el('reading').scrollTop=offset
 if(!value){el('question').querySelector('input').focus();return}
 sound('seal')
 const result=document.querySelector('.solution')
 result.focus({preventScroll:true})
 const area=el('reading')
 const behavior=state.quietMotion?'instant':'smooth'
 if(area.scrollHeight>area.clientHeight+3)area.scrollTo({top:area.scrollHeight,behavior})
 else if(result.getBoundingClientRect().bottom>innerHeight-62)result.scrollIntoView({block:'start',behavior})
 el('live').textContent=result.innerText
}
function revise(){
 if(state.step&&state.page.k===2&&!busy){act(0);return}
 update()
 space.mark()
}
function steps(){
 if(state.trial.records)return state.trial.recordStep?[11,12]:[1,2]
 return lesson(state.page)?.parts.map(([[s]])=>s)||state.trial.buttons.map(([,s])=>s)
}
function press(code){
 if(code==='zoom'){mode('zoom');return}
 if(code==='switch'){act(1-state.step);return}
 if(code==='letter'){act(state.step===2?1:2);return}
 if(code==='slide'){
  const list=steps()
  const j=Math.round(space.grip(code).start*(list.length-1))
  const active=el('reading').querySelector('.passage.current')
  act(list[!active&&state.step===0?0:(j+1)%list.length]);return
 }
 if(code==='check'){
  const button=el('question').querySelector('button')
  if(button.disabled){
   el('experiment').querySelector('p').textContent=el('live').textContent='Pilih salah satu huruf terlebih dahulu. Anda dapat menekan tombol mesin atau memilih jawaban di bawah soal.'
   fit();return
  }
  if(state.mode==='zoom')mode('zoom').then(()=>button.click())
  else button.click()
 }else if(code.startsWith('choice')){
  document.querySelectorAll('.option input')[+code.slice(-1)].click()
 }else{
  const detail=document.querySelector('.answer')
  if(!detail.open){
   if(state.mode==='zoom'){mode('zoom').then(()=>detail.open=true);return}
   detail.open=true
   return
  }
  document.querySelectorAll('.criterion input')[+code.slice(-1)].click()
 }
}
document.addEventListener('input',e=>{
 const box=e.target,p=state.page
 if(box.id==='caseDraft'||box.id==='draft'){
  const ok=save(keyFor(p,box.id==='draft'?'esai':'catatan'),box.value)
  if(!ok&&el('note'))el('note').textContent='Draf tersedia sampai halaman dimuat ulang.'
 }else if(box.name==='choice'){
  save(keyFor(p,'sementara'),box.value)
  el('question').querySelector('button').disabled=false
  revise();sound('control')
  if(state.mode==='read'&&document.activeElement!==box){
   const rect=box.closest('label').getBoundingClientRect()
   const top=body.classList.contains('pinned')?el('window').getBoundingClientRect().bottom+el('experiment').querySelector('.choices').offsetHeight:el('reading').getBoundingClientRect().top
   if(rect.top<top||rect.bottom>Math.min(el('reading').getBoundingClientRect().bottom,el('pager').getBoundingClientRect().top))
    box.closest('label').scrollIntoView({block:'center',behavior:state.quietMotion?'instant':'smooth'})
  }
 }else if(box.closest('.criterion')){
  save(keyFor(p,'nilai')+'-'+box.value,box.checked?'1':'0')
  const count=marks(p).filter(Boolean).length
  document.querySelector('output').textContent=count+' dari 3'
  revise()
  sound(count===3?'seal':'control')
 }
})
document.addEventListener('submit',e=>{
 if(e.target.id!=='question')return
 e.preventDefault()
 const answer=new FormData(e.target).get('choice')
 if(!answer)return
 if(!busy)grade(answer)
 else if(state.page.k===2){
  const form=e.target
  queued={page:state.page,mode:state.mode,fn:()=>{if(form.isConnected)form.requestSubmit()}}
  space.hurry?.()
 }
})
window.addEventListener('hashchange',change)
document.addEventListener('click',e=>{
 const ctrl=e.target.closest('[data-do]')
 if(ctrl){handle(ctrl.dataset.do,ctrl,!e.detail);return}
 const a=e.target.closest('a')
 if(a?.classList.contains('home')&&location.protocol!=='file:'&&!state.quietMotion&&!state.still&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  if(!departing)home(a)
  return
 }
 if(a?.id==='skip'){e.preventDefault();el('reader').focus();return}
 if(a?.getAttribute('href').startsWith('#')&&!e.metaKey&&!e.ctrlKey){
  e.preventDefault()
  el('drawer').close()
  if(a.hash!==location.hash)location.hash=a.hash
  else if(state.mode==='zoom')mode('zoom')
 }
 if(e.target===el('drawer')&&e.clientX<el('drawer').getBoundingClientRect().x)el('drawer').close()
})
document.addEventListener('keydown',e=>{
 if(el('drawer').open||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!started||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
 if(busy&&body.classList.contains('travelling')&&e.key==='Escape'){space.hurry();return}
 if(e.key==='Escape'&&state.mode!=='read'){handle(state.mode,null,true);return}
 if(busy&&state.mode!=='read')return
 if(state.mode==='zoom'){
  const delta={ArrowLeft:[16,0],ArrowRight:[-16,0],ArrowDown:[0,-16],ArrowUp:[0,16],'+':[0,0,-.1],'=':[0,0,-.1],'-':[0,0,.1]}[e.key]
  if(delta){e.preventDefault();space.orbit(...delta)}
  return
 }
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  if(e.repeat&&busy)return
  location.hash=(e.key==='ArrowRight'?next:prev)(lookup(location.hash)).url
  if(busy)space?.hurry?.()
 }
})
const aperture=el('window')
let drag,span
aperture.addEventListener('touchmove',e=>{
 if(busy||state.still||state.mode!=='zoom'||e.touches.length!==2)return
 const [a,b]=e.touches
 const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
 if(span&&d)space.orbit(0,0,Math.log(span/d))
 drag=null;span=d
},{passive:true})
aperture.addEventListener('touchend',()=>{span=0})
aperture.addEventListener('touchcancel',()=>{span=0})
aperture.addEventListener('pointerdown',e=>{
 if(busy&&body.classList.contains('travelling'))space.hurry()
 if(busy||state.still||e.target!==aperture||!e.isPrimary)return
 space.stopOrbit()
 const kind=space.pick(e.clientX,e.clientY)?.act
 const grip=['letter','switch','slide'].includes(kind)?space.grip(kind):null
 drag={x:e.clientX,y:e.clientY,moved:false,lever:kind==='check',grip}
 aperture.setPointerCapture(e.pointerId)
})
aperture.addEventListener('pointermove',e=>{
 if(busy||state.still||!e.isPrimary||!space)return
 if(!drag){
  const nearest=space.pick(e.clientX,e.clientY)
  aperture.style.cursor=nearest?'pointer':'grab'
  if(!state.page.n)description(nearest?.place||0)
  else aperture.classList.toggle('at-door',nearest?.act==='zoom')
  return
 }
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.moved&&Math.hypot(dx,dy)<5)return
 if(drag.grip){
  drag.moved=true
  drag.amount=drag.grip.move(dx)
  return
 }
 if(drag.lever){
  drag.moved=true;drag.amount=Math.max(0,dy/aperture.clientHeight*4.91)
  space.pull(drag.amount);return
 }
 drag={x:e.clientX,y:e.clientY,moved:true}
 space.orbit(dx,dy,0,true)
})
aperture.addEventListener('pointerup',e=>{
 if(!e.isPrimary)return
 if(drag?.grip&&drag.moved&&!busy){
  const list=drag.grip.kind==='letter'?[1,2]:drag.grip.kind==='switch'?[1,0]:steps()
  const s=list[Math.round(drag.amount*(list.length-1))]
  drag=null
  if(s===state.step)space.mark()
  else act(s)
  return
 }
 if(drag?.lever&&!busy){
  if(!drag.moved||drag.amount>=.53)press('check')
  if(!state.trial.checked)space.mark()
  drag=null;return
 }
 const tap=drag&&!drag.moved
 drag=null
 if(!tap||busy||!space)return
 const hit=space.pick(e.clientX,e.clientY)
 if(hit?.place)location.hash=hit.place===9?aboard():url(hit.place)
 else if(typeof hit?.act==='string')press(hit.act)
 else if(hit?.act!=null)act(hit.act)
})
aperture.addEventListener('pointerleave',()=>{aperture.classList.remove('at-door');if(!state.page.n)description(0)})
aperture.addEventListener('pointercancel',()=>{if((drag?.lever||drag?.grip)&&!busy)space.mark();drag=null})
aperture.addEventListener('wheel',e=>{
 if(state.mode!=='zoom'||state.still||busy||e.ctrlKey)return
 e.preventDefault()
 space.orbit(0,0,e.deltaY*.0009)
},{passive:false})
function scrollHint(){
 const jump=el('jump')
 if(!state.compact||!jump)return
 const reading=scrollY>114
 const label=reading?'Ke bukti':state.page.k===2?'Ke soal':'Ke bacaan'
 if(jump.textContent!==label)jump.textContent=label
}
document.addEventListener('toggle',e=>{
 const detail=e.target
 if(detail.tagName!=='DETAILS'||!detail.isConnected)return
 if(!detail.open&&detail.matches('.theory')&&state.step>10)act(readingStep)
 else space?.label?.()
},true)
document.addEventListener('scroll',e=>{if(e.target.id==='reading')space?.label?.()},{passive:true,capture:true})
window.addEventListener('scroll',()=>{
 scrollHint()
 if(state.compact&&!busy&&!body.classList.contains('pinned'))space?.label?.()
},{passive:true})
let timer
window.addEventListener('resize',()=>{
 clearTimeout(timer)
 timer=setTimeout(resize,85)
})
reduced.addEventListener('change',()=>{state.quietMotion=reduced.matches||read('motion')==='off';if(started)resize()})
if(typeof book!=='undefined')start().catch(error=>{console.error(error);retryBook()})
