import {discussion} from './discussion.js'
import {file} from './evidence.js'
import {lesson,printLesson,paragraph} from './lessons.js'
import {icon,rich} from './symbols.js'
import {url,progress,score,choice,marks,keyFor,draft,read} from './pages.js'
import {annotate,caseProof} from './notes.js'
import {correction} from './feedback.js'
const answer=(label,text,extra='')=>'<details class="answer"><summary>'+icon('book')+label+icon('down')+'</summary><p>'+text+'</p>'+extra+'</details>'
export function passage(p){
 const [title,q,a]=p.item
 const unit=lesson(p)
 if(unit)return printLesson(unit,p)
 if(p.k===0)return '<h1>'+title+'</h1>'+p.item.slice(1).map((text,j)=>'<p data-line="'+j+'">'+annotate(p,text,j)+'</p>').join('')
 if(p.k===1)return '<div class="row">'+(p.n<=6?'Kasus dari bahan kuliah':'Kasus latihan')+' '+(p.i+1)+' dari '+p.length+'</div><h1>'+rich(title)+'</h1>'+
  '<p class="question">'+rich(q)+'</p><div class="passages evidence">'+file(p).map((rec,j)=>paragraph(j,j+1,rec[0],rec[4],rec[4].split(/\. (?=[A-Z])/)[0])).join('')+'</div><label for="caseDraft" class="field">Alasan Anda</label>'+
  '<textarea id="caseDraft" rows="2" placeholder="Bukti apa yang perlu Anda periksa?"></textarea>'+
  answer('Contoh jawaban dan pembahasan',caseProof(p,a),'<div class="passages discussion">'+discussion[p.n-1][p.i].map(([label,reason],j)=>paragraph(j,j+1,label,reason)).join('')+'</div>')
 if(p.i<3)return quiz(p)
 const checked=marks(p)
 const criteria=a.split(';').map((t,j)=>'<label class="criterion"><input type="checkbox" value="'+j+'" '+(checked[j]?'checked':'')+'><span>'+rich(t)+'</span></label>').join('')
 return '<div class="row"><span class="ticket-anchor">Esai '+(p.i-2)+' dari 2</span><a href="'+url(p.n,2)+'">Ke pilihan ganda</a></div>'+
  '<label for="draft" class="question">'+rich(title)+'</label>'+
  '<textarea id="draft" rows="5" placeholder="Tulis jawaban Anda di sini" aria-describedby="note"></textarea>'+
  '<div id="note">Draf tersimpan selama tab ini terbuka.</div>'+
  answer('Bandingkan dengan contoh',rich(q),'<h2>Periksa jawaban Anda</h2>'+criteria+
   '<small>Penilaian mandiri · <output>'+checked.filter(Boolean).length+' dari 3</output> kriteria</small>')
}
function quiz(p){
 const {n,i,item}=p
 const selected=choice(p),given=selected||read(keyFor(p,'sementara'))
 const correct=item[5]
 const feedback=selected===correct?'Benar. Jawaban '+correct+'.':'Jawaban yang tepat adalah '+correct+'.'
 return '<div class="row"><span class="ticket-anchor">Pilihan ganda '+(i+1)+' dari 3</span><a href="'+url(n,2,3)+'">Ke esai</a></div>'+
  '<form id="question"><fieldset><legend>'+rich(item[0])+'</legend>'+
  [...'ABCD'].map((letter,j)=>{
   const style=selected?letter===correct?' right':letter===selected?' wrong':'':''
   return '<label class="option'+style+'"><input type="radio" name="choice" value="'+letter+'" '+(given===letter?'checked ':'')+(selected?'disabled':'')+'><span>'+letter+'</span><span>'+rich(item[j+1])+'</span></label>'
  }).join('')+'</fieldset>'+
  (selected?'<section class="solution" tabindex="-1"><div class="row"><strong>'+feedback+'</strong><button type="button" data-do="retry">Coba lagi</button></div>'+
   '<p>'+rich((selected===correct?'':correction(n,i,selected)+' ')+item[6])+'</p></section>':
   '<button type="submit" class="primary" '+(given?'':'disabled')+'>Periksa jawaban</button>')+
  '<small class="score">'+score(p)+' benar dari '+progress(p)+' soal yang diperiksa di bab ini.</small></form>'
}
export function bindAnswer(p){
 const area=document.getElementById('reading')
 const draftBox=area.querySelector('textarea')
 if(draftBox)draftBox.value=draft(p)
 const detail=area.querySelector('details')
 if(!detail)return
 detail.ontransitionend=e=>{if(e.target===detail)area.onscroll()}
 detail.ontoggle=()=>{
  const motion=!document.body.classList.contains('quiet-motion')
  if(detail.open){
   if(motion&&!CSS.supports('selector(details::details-content)'))for(const child of Array.from(detail.children).slice(1))child.animate([{opacity:.16,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],{duration:272,easing:'ease-out'})
   const behavior=motion?'smooth':'instant'
   const reveal=()=>{
    if(!detail.open||!area.isConnected)return
    if(area.scrollHeight-area.clientHeight>4)area.scrollBy({top:detail.getBoundingClientRect().top-area.getBoundingClientRect().top-6,behavior})
    else if(detail.getBoundingClientRect().bottom>innerHeight-76)detail.scrollIntoView({block:'start',behavior})
    area.onscroll()
   }
   // Native details can report the collapsed height until the first frame of the transition.
   if(motion)requestAnimationFrame(()=>requestAnimationFrame(reveal))
   else reveal()
  }
  area.onscroll()
 }
}
