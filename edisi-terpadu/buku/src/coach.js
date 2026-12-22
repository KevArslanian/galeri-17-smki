import {tickets,stubs} from './hints.js'
import {places,choice,keyFor,read,marks} from './pages.js'
import {sheets} from './papers.js'
import {ink,green,red,slate,paper,paint} from './print.js'

const seat=[-.497,2.732,6.738,.152,1.443,.211,36.64,2.83,1.277]
const close=[.088,2.424,4.875,.019,1.798,.072,30.389,2.638,1.35]
const selected=p=>choice(p)||read(keyFor(p,'sementara'))
export function coach(p,s){
 const [subject,,tip]=tickets[p.n-1][p.i]
 const answer=selected(p),checked=choice(p)
 const essay=p.i>2,count=marks(p).filter(Boolean).length
 const note=essay?count===3?'Semua kriteria sudah ditandai. Anda masih bisa menyunting jawaban dan mengubah penilaian.':count?'Anda menandai '+count+' dari tiga kriteria. Baca kembali bagian yang masih perlu dilengkapi.':
  'Tulis jawaban di buku. Setelah membuka contoh, tandai bagian yang sudah Anda bahas dengan tiga tombol pada mesin atau daftar di bawah contoh.':
  checked?(checked===p.item[5]?'Pilihan '+answer+' tepat. Cocokkan alasan Anda dengan pembahasan di bawah soal.':'Anda memilih '+answer+'. Tiket memuat jawaban '+p.item[5]+'. Periksa alasan kedua pilihan di bawah soal.'):
  answer?'Anda memilih '+answer+'. Tarik tuas merah atau pilih “Periksa jawaban” di bawah soal. Anda masih bisa mengubah pilihan.':
  'Pilih jawaban di bawah soal atau tekan hurufnya pada mesin tiket. Tuas merah memeriksa jawaban Anda.'
 const hit={passcard:s?0:1}
 if(essay){
  for(let j=0;j<3;j++)hit['criterion'+j]='criterion'+j
 }else{
  if(!checked)for(let j=0;j<4;j++)hit['choice'+j]='choice'+j
  if(!checked)hit.checkLever='check'
 }
 return {question:s?'Periksa kedua catatan':subject,note:s?tip:note,view:s?close:seat,hit,
  buttons:[[s?'Kembali ke mesin':'Lihat petunjuk',s?0:1]],duration:682,essay,answer,checked}
}
export function coachMaterials(mats){
 sheets(mats,[['ticketFront',1296,714],['ticketHint',1296,714]])
}
function printResponse({w,c,center},heading,body,color){
 center(heading,209,68,color,719)
 const words=body.replaceAll('*','').split(' ')
 let lines
 for(let size=95;size>=56;size-=3){
  c.font='640 '+size+'px Index'
  lines=['']
  for(const word of words){
   const j=lines.length-1
   const next=(lines[j]+' '+word).trim()
   if(c.measureText(next).width>w-120)lines.push(word)
   else lines[j]=next
  }
  if(lines.length*size<241){
   lines.forEach((line,i)=>center(line,380+(i-(lines.length-1)/2)*size*1.04,size,ink,640,w-120))
   return
  }
 }
}
function printHint({w,h,rect,text,line,center,c},stub){
 rect(0,0,w,h,'#fff0cf')
 center('Ilustrasi',89,74,green,710)
 line(165,'#947451',75,4)
 for(let i=0;i<2;i++){
  const y=247+228*i
  text(stub[2*i],w*.5,y,72,slate,605,w-164,'center')
  text(stub[2*i+1],w*.5,y+101,103,i?red:ink,687,w-157,'center','Folio')
 }
 c.setLineDash([20,12]);c.strokeStyle='#947451';c.lineWidth=3
 c.beginPath();c.moveTo(81,411);c.lineTo(w-81,411);c.stroke()
}
export function setCoach(room,mats,p,s,trial){
 const {essay,answer,checked}=trial
 const [title,caption]=tickets[p.n-1][p.i]
 const items=marks(p)
 const accepted=checked===p.item[5]
 const selectedCount=items.filter(Boolean).length
 const status=essay?selectedCount+' / 3':checked?(accepted?'Benar':'Tinjau'):answer?'Pilihan '+answer:'A  B  C  D'
 const color=essay||!checked||accepted?green:red
 const rig={
  choiceSet:{s:essay?0:1},criterionSet:{s:essay?1:0},passcard:{rx:s?-Math.PI:0},
  checkLever:{rx:checked?.994:0,s:essay?0:1}
 }
 for(const [key,total] of [['choice',4],['criterion',3]]){
  for(let j=0;j<total;j++){
   const on=key==='choice'?answer==='ABCD'[j]:items[j]
   rig[key+j]={z:on?-.147:0}
   rig[key+'On'+j]={s:on?1:0}
  }
 }
 paint(mats,'ticketFront',tools=>{
  const {w,h,rect,text,code,center,c}=tools
  rect(0,0,w,h,'#fbedcd')
  rect(0,0,w,143,green)
  text(places[p.n],79,74,78,paper,665,822)
  text('Bab '+p.n,w-76,74,76,paper,670,266,'right')
  if(essay&&selectedCount){
   const next=items.indexOf(false)
   if(next<0)printResponse(tools,'Tiga kriteria sudah ditandai',title,green)
   else printResponse(tools,'Periksa kriteria '+(next+1),p.item[2].split(';')[next],ink)
  }else if(answer){
   const letter=checked?p.item[5]:answer
   const heading=checked?(accepted?'Jawaban '+letter+' tepat':'Anda memilih '+answer+'   /   Jawaban tepat '+letter):'Pilihan '+letter
   printResponse(tools,heading,p.item[1+'ABCD'.indexOf(letter)],color)
  }else{
   center(title,269,117,ink,690,1176,'Folio')
   center(caption,409,80,slate,585,1180)
  }
  c.setLineDash([19,10]);c.strokeStyle='#98754f';c.lineWidth=4
  c.beginPath();c.moveTo(0,515);c.lineTo(w,515);c.stroke()
  text((essay?'Esai ':'Soal ')+(essay?p.i-2:p.i+1),71,610,75,ink,691,372)
  code(408,568,299,94,ink,p.no)
  rect(769,545,464,129,color,8)
  text(status,1001,610,81,paper,727,410,'center')
 },checked?.56:.26)
 paint(mats,'ticketHint',tools=>printHint(tools,stubs[p.n-1][p.i]))
 return rig
}
