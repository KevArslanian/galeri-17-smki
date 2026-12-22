import {inquiries} from './evidence.js'
import {lesson} from './lessons.js'
import {icon,key,rich,number} from './symbols.js'
import {intro,lookup,read,places,url,tabs,pages,next,prev} from './pages.js'
import {passage,bindAnswer} from './practice.js'
import {links,refs} from './refs.js'

export const el=id=>document.getElementById(id)
export const link=(href,name,attr='')=>'<a href="'+href+'" '+attr+'>'+name+'</a>'
export const button=(id,name,attr='')=>'<button type="button" data-do="'+id+'" '+attr+'>'+name+'</button>'
const jumps=(p)=>'<nav class="tabs" aria-label="Bagian bab">'+tabs.map((t,k)=>link(url(p.n,k),t,k===p.k?'aria-current="page"':'')).join('')+'</nav>'
export function setAudio({quiet}){
 const button=el('tools').querySelector('[data-do=audio]')
 button.title=quiet?'Nyalakan suara':'Matikan suara'
 button.setAttribute('aria-label',button.title)
 button.innerHTML=icon(quiet?'mute':'sound')
}
export function tools(state){
 const {page:p,mode}=state
 const isTown=!p.n
 const home=link(location.protocol==='file:'?'https://galeri-17-smki.vercel.app/':'../',icon('back')+'Galeri XVII','class="home"')
 el('skip').hidden=isTown
 el('riders').innerHTML=isTown?'':book.map((chapter,i)=>{
  const label='Bab '+(i+1)+'. '+chapter.title
  return link(url(i+1),i+1,'title="'+label+'" aria-label="'+label+'" style="--slot:'+i+'" '+(p.n===i+1?'aria-current="location"':''))
 }).join('')
 const close=mode==='zoom'
 const title=link(intro.url,'Hukum Siber','class="book-title"')
 const lens=close&&!state.still?'<nav id="lens" aria-label="Jarak kamera">'+key('farther','Jauhkan kamera','farther',true)+key('closer','Dekatkan kamera','closer',true)+'</nav>':''
 el('tools').innerHTML='<div>'+home+title+'</div>'+lens+'<nav aria-label="Alat baca">'+
  (close?key('zoom','Kembali ke buku','book'):(isTown?'':key('map','Kota','map'))+
   key('index','Daftar isi','list')+(isTown?'':key('focus',mode==='focus'?'Buka peragaan':'Fokus baca',mode==='focus'?'book':'text')))+
  button('audio','')+key('settings','Pengaturan','options',true)+'</nav>'
 setAudio(state)
 const more=close?'Kembali ke buku':p.k===2?'Masuk ke trem':'Masuk ke '+places[p.n]
 el('enlarge').innerHTML=icon(close?'close':'expand')+(close?'':'<span>'+more+'</span>')
 el('enlarge').setAttribute('aria-label',more)
 const label='Bab '+p.n+' · '+p.position+' dari '+p.total
 el('pager').innerHTML=isTown?'':link(prev(p).url,icon('back'),'aria-label="Halaman sebelumnya"')+
   button('pages',icon('list')+label,'aria-label="Pilih halaman. '+label+'"')+
   link(next(p).url,icon('forward'),'aria-label="Halaman berikutnya"')+button('jump',p.k===2?'Ke soal':'Ke bacaan','id="jump"')
}
function markControl(){
 const row=el('experiment').querySelector('.choices')
 const indicator=row?.querySelector('.runner')
 if(!indicator)return
 if(document.body.classList.contains('pinned'))document.documentElement.style.setProperty('--controls',row.offsetHeight+'px')
 const target=row.querySelector('[aria-pressed=true]')
 indicator.hidden=!target
 if(target){
  indicator.style.width=target.offsetWidth+'px'
  indicator.style.transform='translateX('+target.offsetLeft+'px)'
  indicator.style.top=target.offsetTop+target.offsetHeight-3+'px'
 }
}
export function action(state,progress){
 const {page:p,trial,step}=state
 if(!p.n)return
 const unit=lesson(p),active=unit?unit.parts.findIndex(([states])=>states.includes(step)):step-1
 for(const [j,entry] of Array.from(el('reading').querySelectorAll('.passage')).entries()){
  const selected=p.k===1||trial.recordStep?+entry.dataset.step===step:j===active
  entry.classList.toggle('current',selected)
  entry.setAttribute('aria-pressed',selected)
 }
 for(const term of el('reader').querySelectorAll('.term'))term.setAttribute('aria-pressed',String(step===+term.dataset.step))
 const {buttons}=trial
 const section=el('experiment')
 if(!section.firstChild)section.innerHTML='<div class="caption"></div><div class="choices"></div><p></p>'
 const title=section.querySelector('.caption'),rail=section.querySelector('.choices'),effect=section.querySelector('p')
 const evidence=trial.records?.[(trial.recordStep||step)-1]
 const question=evidence?evidence[0]+' · '+evidence[3]:p.k===1?inquiries[p.n-1][p.i][0]:unit?.subject||trial.question
 const note=progress||(state.still&&p.k===2&&!step&&!trial.checked?
  (trial.essay?'Tulis esai, lalu buka contoh jawaban dan periksa ketiga kriterianya.':'Pilih satu jawaban di bawah soal, lalu tekan “Periksa jawaban”.'):
  p.k===1&&state.mode!=='zoom'?inquiries[p.n-1][p.i][1]:trial.note)
 const key=JSON.stringify(buttons)
 const changed=rail.dataset.key!==key
 if(changed){
  rail.dataset.key=key
  rail.innerHTML=buttons.map(([label,to])=>button('act',label,'data-step="'+to+'"')).join('')+'<i class="runner" aria-hidden="true"></i>'
 }
 const selected=step===0&&p.n===1&&p.k===0&&p.i===1?1:step
 for(const c of rail.querySelectorAll('button')){
  const on=!trial.primary&&+c.dataset.step===selected
  c.setAttribute('aria-pressed',String(on))
 }
 const fresh=section.dataset.page!==p.url
 section.dataset.page=p.url
 if(title.textContent!==question){
  title.textContent=question
  if(!fresh&&!state.quietMotion)title.animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'none'}],{duration:302,easing:'ease-out'})
 }
 if(effect.dataset.note!==note){
  effect.dataset.note=note
  effect.innerHTML=rich(note)
  if(!fresh&&!state.quietMotion){
   effect.animate([{opacity:.12,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out',delay:progress?0:90,fill:'backwards'})
   if(changed)rail.animate([{opacity:.26,transform:'translateX(11px)'},{opacity:1,transform:'none'}],{duration:285,easing:'ease-out'})
  }
 }
}
export function reader(state){
 const {page:p}=state
 if(!p.n)return
 const after=next(p)
 const label=!after.n?'Daftar isi':p.n!==after.n?'Buka bab '+after.n:after.k!==p.k?tabs[after.k]:
  p.k===0?'Topik berikutnya':p.k===1?'Kasus berikutnya':after.i===3?'Mulai esai':'Soal berikutnya'
 el('reader').innerHTML='<header><span>Bab '+p.n+'</span><b>'+p.chapter.title+'</b><small>'+number(p.no)+'</small></header>'+jumps(p)+
  '<section id="reading" tabindex="0" aria-label="Bacaan">'+passage(p)+'</section>'+
  '<footer>'+key('source','Sumber','source')+button('more','Baca lanjut'+icon('down'),'hidden')+link(after.url,label+icon('forward'))+'</footer>'
 const area=el('reading')
 const more=el('reader').querySelector('[data-do=more]')
 area.onscroll=()=>{
  const remaining=area.scrollHeight-area.clientHeight-area.scrollTop
  more.hidden=remaining<5
  area.classList.toggle('scrolled',area.scrollTop>4)
  area.classList.toggle('below',remaining>14)
 }
 bindAnswer(p)
}
export function fit(){
 const area=el('reading'),activity=el('experiment')
 if(!area||document.body.classList.contains('city'))return
 const reading=document.body.matches('.compact,.zoom,.focus')
 const open=area.querySelector('details[open]')
 const size=innerWidth+'x'+innerHeight
 if(reading){
  area.style.removeProperty('font-size')
  delete area.dataset.fitted
 }else if(!open&&area.dataset.fitted!==size){
  area.dataset.fitted=size
  area.style.removeProperty('font-size')
  const px=parseFloat(getComputedStyle(area).fontSize)
  for(let f=px-.35;f>=17.1&&area.scrollHeight-area.clientHeight>3;f-=.35)area.style.fontSize=f+'px'
 }
 activity.classList.remove('tight')
 if(!document.body.classList.contains('pinned')&&activity.scrollHeight-activity.clientHeight>2)activity.classList.add('tight')
 markControl()
 area.onscroll()
}
function settings(state){
 const toggle=(which,text,on)=>button(which,text,'aria-pressed="'+on+'"')
 return (state.still?'<p>Bacaan memakai gambar hasil render. Pilihan peragaan, latihan dan pembahasan tetap tersedia.</p>'+button('restart','Muat ulang tampilan 3D','class="item"'):
  '<h3>Kualitas gambar</h3><div class="toggle">'+toggle('high','Super imersif',state.tier==='imersif')+toggle('low','Lancar',state.tier==='lancar')+'</div>'+
  '<p>'+(state.tier==='imersif'?'Mode ini memperhalus detail cahaya, bayangan, dan fokus kamera.':'Mode ini meringankan beban tampilan 3D.')+'</p>')+
  '<h3>Kenyamanan membaca</h3>'+toggle('motion','Kurangi gerakan',state.quietMotion)+toggle('audio','Suara',!state.quiet)+
  (document.fullscreenEnabled?button('fullscreen',document.fullscreenElement?'Keluar dari layar penuh':'Layar penuh','class="item"'):'')+
  '<h3>Navigasi</h3><p>Gunakan tombol panah kiri dan kanan untuk beralih halaman. Tekan Esc untuk kembali dari tampilan dekat.</p>'+
  (state.still?'<p>Gunakan tombol di bawah gambar untuk memeriksa bukti.</p>':'<p>Pilih benda yang ingin diperiksa atau gunakan pilihan di bawah adegan. Geser gambar 3D untuk mengubah sudut pandang. Saat adegan diperbesar, gunakan tombol panah untuk melihat sekeliling serta tombol tambah dan kurang untuk mendekat atau menjauh.</p>')+
  '<p>Catatan, jawaban, dan halaman terakhir tersimpan selama tab ini terbuka.</p>'+link(intro.url,'Kembali ke kota','class="item"')
}
export function panel(kind,state){
 const p=state.page,d=el('drawer')
 let title='',html=''
 if(kind==='settings'){
  title='Pengaturan'
  html=settings(state)
 }else if(kind==='source'){
  title='Sumber Bab '+p.n
  html='<p>'+rich(p.chapter.source)+'</p>'+links[p.n-1].map(k=>link(refs[k][1],refs[k][0]+icon('external'),'class="item" target="_blank" rel="noopener noreferrer"')).join('')+
   '<p>Contoh jawaban menggunakan sudut pandang mahasiswa Sistem Informasi. Benda dan catatan dalam peragaan merupakan ilustrasi untuk belajar.</p>'
 }else if(kind==='index'){
  title='Daftar isi'
  const last=lookup(read('last'))
  html='<div class="chapters">'+book.map((entry,j)=>{
   const n=j+1
   return '<section>'+link(url(n),'<b>'+number(n)+'</b><span>'+entry.title+'</span>','class="chapter" '+(p.n===n?'aria-current="page"':''))+
    '<nav>'+link(url(n,1),'Pembahasan')+link(url(n,2),'Pilihan ganda')+link(url(n,2,3),'Esai')+'</nav></section>'
  }).join('')+'</div>'+(last.n&&!p.n?link(last.url,'Lanjutkan Bab '+last.n+icon('forward'),'class="item"'):'')
 }else{
  title='Bab '+p.n+'. '+p.chapter.title
  html=tabs.map((t,k)=>'<h3>'+t+'</h3>'+pages.filter(q=>q.n===p.n&&q.k===k).map(q=>link(q.url,'<small>'+number(q.position)+'</small><span>'+rich(q.title)+'</span>','class="item" '+(p===q?'aria-current="page"':''))).join('')).join('')
 }
 const saved=d.open&&document.activeElement?.dataset.do
 el('drawerTitle').textContent=title
 el('inside').innerHTML=html
 d.querySelector('button').innerHTML=icon('close')
 d.dataset.kind=kind
 if(!d.open){d.showModal();el('inside').scrollTop=0}
 if(saved)d.querySelector('[data-do="'+saved+'"]')?.focus({preventScroll:true})
 if(kind==='pages')d.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
}
