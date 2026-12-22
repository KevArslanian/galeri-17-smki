import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record,stamp} from './papers.js'
const phone=[-5.639,3.143,6.559,-6.705,1.883,.204,39.896,2.052,1.37]
const group=[-6.824,2.157,4.639,-7.887,1.887,.051,41.294,1.912]
const comparison=[-5.717,2.92,6.069,-6.811,1.97,.064,40.383,1.751,1.38]
const corridor=[-11.774,2.914,7.782,-12.786,1.964,.087,38.436,1.634,1.424]
const bulletin=[-12.043,2.604,5.179,-12.663,1.49,1.358,42.127,1.883]
const exam=[-11.863,2.556,7.09,-12.671,2.061,.366,39.086,1.728,1.354]
const newRoom=[-11.126,2.508,7.488,-12.723,2.101,.215,38.62,1.663,1.425]
const graph=[-.16,2.774,7.99,0,2.178,-.157,36.471,1.996,1.409]
const viewAll=[.122,2.523,7.142,0,2.181,-.17,36.712,1.46,1.413]
const chair=[5.828,3.188,6.633,6.547,2.039,-.17,39.48,2.34,1.338]
const decision=[5.812,2.952,5.112,6.662,2.525,-.553,37.643,1.926,1.354]
const appeal=[6.034,2.549,5.91,6.588,2.309,-.172,39.29,1.526,1.353]
const boxes=[11.748,2.869,6.763,12.834,1.909,-.294,38.514,2.146,1.41]
const letters=[11.672,2.259,6.447,12.863,1.899,-.204,38.938,1.98,1.359]
const fileA=[-1.166,2.668,4.817,-1.398,2.235,.073,43.113,1.636]
const fileB=[1.315,2.642,4.906,1.401,2.234,.018,42.57,1.769]
const media={mobile:1,group:1,sheet:2,blind:2,statement:2}
export function hallroom(i,s,records){
 if(records)return pair(records,s,[graph,fileA,fileB],{noticeA:1,noticeB:2,caseA:1,caseB:2})
 switch(i){
 case 0:return exercise(s,'Mengapa kabar itu ditolak?',[
  'Seorang anggota grup tidak memercayai pengirim jadwal. Baca alasannya, lalu periksa pengumuman kampus.',
  'Ia menolak karena pengirim mendukung calon lain. Periksa jam kegiatan pada surat kampus untuk menguji isi pesannya.',
  'Jadwal di grup cocok dengan pengumuman resmi. Pilihan calon pengirim tidak menentukan kebenaran jam kegiatan.'
 ],['Baca pesan','Buka surat'],[phone,group,comparison],media)
 case 1:{
  const hit={rootPost:6}
  for(let k=1;k<6;k++)hit['pin'+(k-1)]=k
  const note=[
   'Lima kiriman menyebut ujian batal. Pilih kiriman pada papan atau telusuri satu per satu untuk menemukan sumber awal.',
   'Kiriman 1 mengutip tulisan 17. Ikuti garis pada papan, lalu cari rujukan kiriman kedua.',
   'Kiriman 2 merujuk ke tulisan 17. Periksa apakah penulis lain memiliki keterangan sendiri dari kampus.',
   'Sumber kiriman 3 adalah tulisan 17. Nomor pengirim berbeda belum menunjukkan adanya bukti tambahan.',
   'Garis dari kiriman 4 berakhir pada tulisan 17. Cari apakah ada tautan lain yang menuju surat resmi.',
   'Kiriman 5 menyebut tulisan 17. Pilih “Lacak semua” untuk membandingkan rujukannya dengan empat kiriman lain.',
   'Kelima kiriman mengutip tulisan 17. Cari pengumuman dari kampus sebelum percaya bahwa ujian dibatalkan.'
  ][s]
  return {question:'Berapa sumber untuk lima kiriman?',note,buttons:[['Kiriman '+(s>0&&s<5?s+1:1),s>0&&s<5?s+1:1],['Lacak semua',6],['Awal',0]],view:s?viewAll:graph,hit}
 }
 case 2:return exercise(s,'Benarkah semua ujian dibatalkan?',[
  'Pesan yang diteruskan ke kelas tidak mencantumkan tanggal. Cocokkan isi pesan dengan surat kampus.',
  'Pesan mengklaim semua ujian batal. Periksa penerbit, kelas, tanggal, dan ruangan yang tercantum di surat.',
  'Surat 17 untuk kelas B tanggal 18 Desember menyatakan ujian pindah dari ruang 102 ke 204. Surat itu tidak membatalkan ujian.',
  'Rincian kelas dan waktu pada dokumen membatasi siapa yang terdampak. Sampaikan perbaikan kepada grup yang menerima pesan tadi.'
 ],['Pesan grup','Buka surat',['Ke ruang 204',3]],[corridor,bulletin,exam,newRoom],{call:1,group:1,examCover:2,official:2,roomTag:3,examDoor:3})
 case 3:{
  const steps=[
   ['Mengapa komentar ini dihapus?','Seorang warga mengkritik jadwal pelayanan. Baca alasan keputusan sebelum menilai tindakan pengelola.',[['Buka alasan',1]]],
   ['Apakah alasannya sesuai?', 'Penyaring menandai kata “kacau” sebagai penghinaan. Kalimat itu menilai jadwal, tanpa menyebut seseorang. Pilih tindakan penulis.',[['Ajukan keberatan',2],['Terima keputusan',3]]],
   ['Aduan 017 diterima','Penulis melampirkan komentar utuh. Petugas memeriksa sasaran kritik dan dapat mengubah keputusan awal.',[['Lihat hasil',4],['Buka alasan',1]]],
   ['Komentar tetap dihapus','Penulis tidak meminta peninjauan. Banyaknya pelapor saja belum cukup untuk menentukan apakah kritik itu melanggar aturan.',[['Ajukan keberatan',2],['Ulangi',0]]],
   ['Komentar ditampilkan lagi','Petugas menilai bahwa komentar mengkritik jadwal. Penulis menerima hasil beserta alasan dan riwayat peninjauan.',[['Ulangi',0],['Keputusan awal',1]]]
  ][s]
  return {question:steps[0],note:steps[1],buttons:steps[2],view:[chair,decision,appeal,decision,decision][s],hit:{button0:1,button1:s===0?1:s===2?4:2,appeal:4,decision:steps[2][0][1]}}
 }
 default:return exercise(s,'Siapa yang menerima ralat?',[
  'Tiga grup mendapat kabar bahwa layanan tutup hari ini. Layanan ternyata buka kembali pukul 13.00. Pilih penerima ralat.',
  'Hanya grup kelas yang menerima jam baru. Alumni dan pengurus masih melihat kabar lama dan mungkin menunda keperluan mereka.',
  'Ketiga grup menerima jam baru. Periksa jangkauan ralat pada grup asal, terutama ketika informasi awal sudah diteruskan.'
 ],['Grup kelas','Semua penerima',['Awal',0]],[boxes,letters,letters],{box0:1,box1:2,box2:2,correction:2})
 }
}
export function hallroomMaterials(mats){
 sheets(mats,[['group',720,1466,true],['official',884,1054],['origin',1057,478],['caseA',824,1028],['caseB',824,1028],['decision',1304,747,true],['correction',1548,278,true],...Array.from({length:5},(_,j)=>['post'+j,434,583])])
}
function message(mats,exam){
 paint(mats,'group',({w,h,rect,text,center})=>{
  rect(0,0,w,h,'#eee5d6')
  rect(0,0,w,267,green)
  text('Grup kelas',49,136,106,paper,689)
  text('Pesan diteruskan',45,357,66,slate,538)
  rect(32,440,642,363,paper,24)
  for(const [k,t] of (exam?['Semua ujian','dibatalkan.']:['Diskusi mulai','pukul 13.00.']).entries())text(t,73,536+k*126,93,ink,660,557)
  rect(95,893,591,443,'#b8dbc4',24)
  const lines=exam?['Ada surat','kampusnya?']:['Dia pendukung','calon lain. Saya','tidak percaya.']
  for(const [j,line] of lines.entries())text(line,136,982+j*126,81,ink,617,506)
  rect(w*.354,1416,w*.292,17,ink,8)
 })
 paint(mats,'official',tools=>{
  const {w,h,rect,text,center,line}=tools
  center('Arsip Kampus',95,83,green,713,w*.83,'Folio')
  center(exam?'Surat 17':'Pengumuman 21',194,61,slate,655)
  line(258,green,49,6)
  const lines=exam?['Ujian kelas B','18 Desember','Pindah dari ruang 102','ke ruang 204.']:['Diskusi kelas','Mulai pukul 13.00','Aula kampus']
  lines.forEach((t,j)=>text(t,67,376+j*143,j===0?109:87,j===0?red:ink,667,w-134))
  stamp(tools,w-136,932,86,'XVII')
 })
}
function threads(mats,s){
 paint(mats,'origin',({w,h,rect,text,center})=>{
  rect(0,0,w,h,s?'#fce0a9':'#f4efe2')
  center(s?'Tulisan 17':'Sumber awal',107,109,s?red:slate,686)
  center(s?'“Ujian batal”':'Belum diperiksa',267,111,ink,693,w*.863,'Folio')
  center(s?'Tanpa surat kampus':'Telusuri kiriman',393,69,slate,571)
 })
 for(let j=0;j<5;j++){
  const active=s===j+1||s===6
  paint(mats,'post'+j,({w,h,rect,center,line})=>{
   rect(0,0,w,h,active?'#fff3cf':'#f6f0dc')
   center('0'+(j+1),101,95,active?red:green,737)
   line(166,slate,37)
   center('Ujian',242,88,ink)
   center('batal',337,88,ink)
   rect(0,413,w,171,active?red:green)
   center(active?'No. 17':'Sumber?',492,87,paper,659)
  })
 }
}
function ruling(mats,s){
 paint(mats,'decision',({w,h,rect,text,line})=>{
  rect(0,0,w,h,'#f7f0e0')
  rect(0,0,w,141,s===4?green:'#822f25')
  text(['Komentar dihapus','Alasan penghapusan','Keberatan 017','Keputusan diterima','Komentar dipulihkan'][s],65,71,82,paper,705)
  text('“Jadwal pelayanan ini kacau.”',67,246,79,ink,621,w-134,'left','Folio')
  line(335,'#bba681',63,4)
  const lines=[
   ['17 laporan masuk.','Komentar tidak ditampilkan.'],
   ['Kata “kacau” ditandai sebagai','penghinaan terhadap seseorang.'],
   ['Saya mengkritik jadwal,','tanpa menyebut petugas.'],
   ['Tidak ada permintaan','untuk meninjau keputusan.'],
   ['Kritik ditujukan pada jadwal.','Tidak ada penghinaan pribadi.']
  ][s]
  text(lines[0],65,447,78,ink,556)
  text(lines[1],65,554,78,ink,556)
  text(['Lihat keputusan','Penyaring otomatis','Diperiksa petugas','Tetap dihapus','Hasil peninjauan'][s],66,672,68,s===4?green:red,695)
 })
}
export function setHallroom(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const board=i===1?s:0
 const rig={
  rootPost:{s:i===-1?0:1},stampBoard:{s:i===-1?1:0},
  noticeA:{z:s===1?.274:0,y:s===1?.322:0},noticeB:{z:s===2?.274:0,y:s===2?.322:0},
  blind:{sy:i===0||i===2?s<2?1:0:1},
  dateFlag:{s:0},
  examCover:{sy:i===2&&s>=2?0:1},
  examPhone:{x:i===2&&(s===2||!s)?1.36:i===2&&s===3?2.852:0,s:i===2&&s===3?0:1},
  examDoor:{ry:i===2&&s===3?-1.549:0,wait:.23},roomTag:{sx:i===2&&s>=2?1:0},
  sheet:{rx:i===2&&s===3?.148:0,z:s===3?.171:0},
  button0:{z:i===3&&s===1?-.059:0},button1:{z:i===3&&s===2?-.062:0},
  appeal:{sy:i===3&&s===2?1:0}
 }
 message(mats,i===2)
 threads(mats,board)
 ruling(mats,i===3?s:0)
 for(let j=0;j<5;j++){
  const selected=board===j+1||board===6
  rig['pin'+j]={s:i===-1?0:1,z:selected?.019:0}
  rig['link'+j]={s:selected?1:0,wait:board===6?.102*j:0}
 }
 for(let j=0;j<3;j++)rig['reply'+j]={sy:i===4&&s>(j?1:0)?1:0,wait:.144*j}
 paint(mats,'correction',({w,h,rect,center})=>{
  rect(0,0,w,h,'#142f34')
  if(trial.records){center(trial.legend[1],142,151,paper);return}
  center('Penerima ralat    '+[0,1,3][i===4?s:0]+' dari 3',142,151,paper)
 })
 if(trial.records)for(const [j,key] of ['A','B'].entries())record(mats,'case'+key,trial.records[j],j?'file':'red')
 return rig
}
