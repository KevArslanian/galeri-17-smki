import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record} from './papers.js'
const van=[-3.591,3.941,6.991,-3.125,1.965,.043,37.691,2.04,1.29]
const trail=[-2.648,3.369,6.251,-3.063,2.06,-.099,38.918,1.94,1.321]
const gathering=[-8.323,2.331,7.822,-8.91,1.491,-.085,37.808,2.366,1.381]
const people=[-8.346,2.162,7.051,-8.91,1.524,-.094,38.714,2.04,1.417]
const shelf=[2.357,2.381,6.026,3.129,1.877,.067,38.972,2.42,1.407]
const covers=[2.736,2.022,5.761,3.122,1.88,.071,38.237,1.675,1.385]
const entry=[9.021,4.405,8.357,9.722,1.316,.662,39.842,2.17,1.268]
const count=[9.886,4.201,8.244,9.67,1.336,.621,38.596,1.758,1.276]
const signs=[-3.57,2.473,7.647,-3.13,1.717,1.645,38.153,2.28,1.353]
const signA=[-3.75,1.961,5.266,-4.246,1.631,1.78,41.931,2.24]
const signB=[-2.562,1.899,5.26,-2.044,1.624,1.787,41.916,2.4]
const mastheads=['Mobil','Kopi','Kebun']
export function station(i,s,records){
 if(records)return pair(records,s,[signs,signA,signB],{infoA:1,infoB:2})
 switch(i){
 case 0:return exercise(s,'Kapan pelacakan berhenti?',[
  'Kurir mengantar pesanan 184. Tugasnya berakhir pukul 17.00 di stasiun. Bandingkan lokasi terakhir yang disimpan kedua pengaturan.',
  'Lokasi terakhir yang tersimpan adalah stasiun pada pukul 17.00. Kurir pulang, tetapi aplikasi tidak menyimpan bagian perjalanan itu.',
  'Pukul 17.32 aplikasi mencatat lokasi rumah kurir. Siapa yang perlu melihat lokasinya sepulang kerja?'
 ],['Saat tugas selesai','Lacak terus'],[van,trail,trail],{stop1:1,stop2:2,journey:s===1?2:1,van:s===1?2:1})
 case 1:return exercise(s,'Siapa yang tetap ikut diskusi?',[
  'Lima orang ingin membahas layanan stasiun. Dalam contoh ini, Raka bersedia hadir selama namanya tidak diumumkan.',
  'Kelima peserta hadir tanpa papan nama. Pembaca dapat melihat jumlah peserta tanpa mengetahui identitas mereka.',
  'Raka keluar saat namanya diumumkan. Sekarang tinggal empat peserta. Apa yang membuatnya berubah pikiran?'
 ],['Tanpa nama','Umumkan nama'],[gathering,people,people],{attendance:s===2?1:2,guest2:2,discussion:s===2?1:2})
 case 2:{
  const note=[
   'Pilih majalah dari kios. Anda dapat membaca beberapa judul atau menghapusnya dari riwayat. Amati perkiraan minat pada papan.',
   'Kios bisa menampilkan iklan mobil. Orang yang membaca ulasan kendaraan belum tentu berencana membeli mobil.',
   'Kios memperkirakan Anda menyukai kopi. Bagaimana bila Anda hanya mencari hadiah untuk teman?',
   'Riwayat memuat Mobil dan Kopi. Coba hapus salah satu judul dan periksa perubahan perkiraan minat.',
   'Majalah Kebun masuk ke riwayat baca. Kios dapat menampilkan iklan alat berkebun meskipun Anda hanya membaca satu artikel.',
   'Kios mencatat Mobil dan Kebun untuk memilih iklan. Kedua judul itu belum menjelaskan alasan Anda membacanya.',
   'Kopi dan Kebun muncul di papan. Periksa apa yang terjadi saat Anda menghapus bacaan tentang kopi.',
   'Ketiga majalah masuk ke riwayat. Kios memperkirakan tiga minat dari kunjungan ini. Coba hapus judul yang Anda baca untuk orang lain.'
  ][s]
  const targets=mastheads.map((label,j)=>[(s&1<<j?'Hapus ':'')+label,s^1<<j])
  const hit={}
  targets.forEach(([,dest],j)=>{hit['mag'+j]=dest;hit['mark'+j]=dest})
  return {question:'Iklan apa yang mungkin muncul?',note,buttons:targets,view:s?covers:shelf,hit}
 }
 default:return exercise(s,'Berapa orang di peron?',[
  'Bandingkan dua cara menghitung kelompok penumpang yang sama. Perhatikan data yang disimpan bersama hasil hitung.',
  'Ada tiga orang di setiap jalur. Delapan jalur berarti 24 orang. Catatan ini cukup untuk menilai kepadatan tanpa menyimpan gambar wajah.',
  'Jumlahnya tetap 24 orang. Setiap wajah kini diberi nomor. Apakah rekaman itu membantu menghitung kepadatan?'
 ],['Hitung saja','Rekam wajah'],[entry,count,entry],{peron:s===2?1:2,facial:2,counter:s===2?1:2})
 }
}
export function stationMaterials(mats){
 sheets(mats,[['journey',1450,462,true],['attendance',1440,446,true],['interest',1512,321,true],['counter',1512,535,true],['signA',916,856],['signB',916,856],...mastheads.map((x,j)=>['coverMag'+j,611,720])])
 for(const [j,label] of mastheads.entries()){
  paint(mats,'coverMag'+j,({w,h,c,text,center,rect,line,code})=>{
   const color=[red,green,'#8d4529'][j]
   rect(0,0,w,h,['#e5b669','#f9eed6','#417258'][j])
   const primary=j===2?paper:color
   center(label,118,156,primary,748,w*.91,'Folio')
   line(219,primary,32,7)
   function circle(x,y,r,f){
    c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
   }
   if(j===0){
    rect(48,383,510,121,color,39)
    rect(142,292,284,141,color,71)
    rect(175,309,214,82,ink,28)
    rect(287,311,15,100,color)
    for(const x of [160,437]){circle(x,484,64,ink);circle(x,484,32,paper)}
    rect(487,405,65,23,paper,11)
   }else if(j===1){
    circle(453,395,75,green);circle(453,395,51,paper)
    circle(293,406,163,green);circle(293,406,136,paper);circle(293,406,119,'#61351b')
    for(let k=0;k<3;k++){
     c.fillStyle=paper;c.beginPath();c.ellipse(282+k*9,374+k*35,71-k*14,21,-.2,0,Math.PI*2);c.fill()
    }
   }else{
    rect(301,292,9,272,'#f7d685')
    for(let k=0;k<4;k++)for(const t of [-1,1]){
     c.fillStyle=k%2?'#bfd07e':'#faf1be'
     c.beginPath();c.ellipse(308+t*68,284+k*65,84,27,-.47*t,0,Math.PI*2);c.fill()
    }
   }
   center(['Uji jalan','Biji lokal','Tanam cabai'][j],627,61,primary)
   code(43,672,197,22,primary,j+1)
  })
 }
}
export function setStation(room,mats,page,s,trial,topic){
 const i=trial.records?-1:topic
 const travel=i===0?s:0,publicList=i===1&&s===2,counting=i===3?s:0
 if(!trial.records)trial.countAt=i===1?(publicList?.89:.16):counting?.902:i===0?.72:undefined
 const rig={
  van:{x:travel?3.394:0},dot0:{},dot1:{s:travel?1:0},dot2:{s:travel===2?1:0},
  trace0:{sx:travel?1:0,duration:.523},trace1:{sx:travel===2?1:0,wait:.437},
  guest2:{walk:'raka',open:publicList},
  facial:{ry:counting===2?0:.611,rx:counting===2?0:-.173,duration:.255},
  cap:{rx:counting===2?-2.747:0,duration:.241},
  records:{s:trial.records?1:0},routeTable:{s:trial.records?0:1},
  infoA:{z:s===1?.224:0,y:s===1?.318:0},infoB:{z:s===2?.224:0,y:s===2?.318:0}
 }
 for(const side of ['R','L'])for(const i of [0,1])rig['tire'+side+i]={rz:travel?-3.394/(1.214*.088):0}
 if(trial.records){
  for(const [j,key] of ['A','B'].entries())record(mats,'sign'+key,trial.records[j],j===0?'green':'red')
 }
 for(let j=0;j<5;j++)rig['name'+j]={y:publicList?0:.348,duration:.189,wait:j*.018}
 for(let j=0;j<8;j++){
  const start=.144+j*.096
  rig['lane'+j]={rx:counting?0:1.49,sy:counting?1:0,wait:start,duration:.081}
  for(let i=0;i<3;i++)rig['traceId'+(j+i*8)]={rx:counting===2?0:1.551,sy:counting===2?1:0,wait:start+i*.026,duration:.089}
 }
 for(let j=0;j<3;j++){
  const opened=i===2&&(s&1<<j)
  rig['mag'+j]={z:opened?.387:0,y:opened?.059:0,arc:.112}
  rig['mark'+j]={sx:opened?1:0}
 }
 paint(mats,'journey',({w,h,text,rect,line})=>{
  rect(0,0,w,h,'#162729')
  text('Jam kerja sampai 17.00',69,98,105,paper)
  line(184,'#83ac9f',60)
  text('Terakhir tercatat',69,256,77,'#aad7cd',604)
  text(['16.20    Toko','17.00    Stasiun','17.32    Rumah'][travel],69,372,114,'#ffd77d',670,w-131,'left','monospace')
 })
 paint(mats,'attendance',({w,h,rect,center})=>{
  rect(0,0,w,h,'#1d3432')
  if(trial.records){
   center(trial.legend[0],105,109,paper)
   center(trial.legend[1],296,181,'#f6cb78',686)
   return
  }
  center('Diskusi layanan stasiun',105,109,paper)
  center(publicList?'4 peserta':'5 peserta',296,191,'#f6cb78',686)
 },i===1?trial.countAt:undefined)
 paint(mats,'interest',({w,h,rect,text})=>{
  rect(0,0,w,h,'#142b2d')
  const names=mastheads.filter((v,j)=>i===2&&(s&1<<j))
  text('Perkiraan minat',59,79,79,'#aecec1')
  text(names.length?names.join('  /  '):'Belum ada riwayat',59,212,129,'#ffdf97',674)
 })
 function display(n,at){
  paint(mats,'counter',({w,h,rect,text,line})=>{
   rect(0,0,w,h,'#10292c')
   text('Kepadatan peron',64,107,114,paper)
   line(191,'#96bfb9',62,6)
   text(counting?n+' orang':'Belum dihitung',63,289,112,'#ffda7f')
   text(['Pilih pencatat','Hanya jumlah',n+' rekaman wajah'][counting],63,433,107,counting===2?'#ffb698':'#ace4cc')
  },at)
 }
 if(counting&&mats.queue)for(let j=0;j<8;j++)display(j*3,j?.213+(j-1)*.096:0)
 display(24,counting?trial.countAt:.902)
 return rig
}
