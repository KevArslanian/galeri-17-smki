import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record} from './papers.js'
const press=[-.621,3.043,7.54,0,2.086,.246,37.945,1.94,1.321]
const feed=[.252,2.174,7.03,.041,2.14,.353,38.574,1.736,1.296]
const machines=[-5.989,2.674,6.889,-6.788,1.927,.136,37.978,1.788,1.359]
const vault=[-6.194,2.521,6.39,-6.78,1.931,.141,39.953,1.774,1.362]
const ad=[5.61,3.119,6.783,6.714,2.207,-.156,38.962,1.984,1.31]
const space=[5.793,2.887,6.467,6.66,2.276,-.226,39.158,1.82,1.329]
const registers=[-12.175,3.246,7.015,-13.36,2.182,.166,38.884,2.347,1.298]
const reports=[-12.596,3.002,6.721,-13.254,2.108,.211,39.483,1.765,1.32]
const routes=[12.016,3.714,6.51,13.117,1.662,.053,37.014,2.08,1.501]
const returnPath=[11.934,3.534,6.493,13.155,1.619,.092,38.838,1.866,1.498]
const visit=[.731,3.274,4.825,0,2.296,11.723,38.768,2.041,1.356]
const reduced=[2.466,2.613,6.151,1.109,2.558,11.656,38.415,2.274]
const activity=[-2.619,2.675,6.194,-1.121,2.558,11.656,38.424,2.147]
const files=[-.396,2.539,7.05,0,2.164,1.049,38.822,1.998,1.298]
const fileA=[-.52,2.617,5.921,-1.12,2.039,1.123,41.104,1.82]
const fileB=[.688,2.491,5.946,1.165,2.041,1.123,41.104,1.82]
export function news(i,s,records){
 if(records)return pair(records,s,[files,fileA,fileB],{extraA:1,extraB:2,newsA:1,newsB:2})
 switch(i){
 case 0:return {...exercise(s,'Berita mana yang muncul pertama?',[
  'Kedua berita terbit pukul 08.00. Redaksi menaruh berita kota di urutan pertama. Coba urutkan menurut jumlah komentar.',
  'Berita kampus dengan 52 komentar naik ke posisi pertama. Berita kota yang memiliki 18 komentar turun. Waktu penerbitan keduanya sama.',
  'Berita kota kembali di atas meskipun komentarnya lebih sedikit. Pilihan ukuran oleh pengelola memengaruhi berita yang paling mudah ditemukan.'
 ],['Jumlah komentar','Urutan redaksi'],[press,feed,feed],{story0:2,story1:1,printerKey0:1,printerKey1:2,sortNews:s===1?2:1}),duration:1048}
 case 1:return exercise(s,'Di mana berkas berita tersimpan?',[
  'Redaksi menyimpan berkas edisi 17. Kirim salinan ke penyedia di luar negeri lalu uji apa yang dapat dibuka ketika layanan penyedia terputus.',
  'Penyedia menyimpan salinan. Berkas asli tetap di redaksi. Siapa yang berwenang membuka salinan itu?',
  'Berkas asli masih dapat dibuka di redaksi. Akses ke penyedia terputus. Putusnya sambungan belum membuktikan salinan di sana terhapus.'
 ],['Kirim salinan','Uji putus koneksi',['Awal',0]],[machines,vault,vault],{vaultA:0,vaultB:s===1?2:1,replica:s===1?2:1})
 case 2:return exercise(s,'Iklan siapa yang dimuat?',[
  'Dua pengiklan menawar ruang yang sama. Pada lelang ini, tawaran tertinggi yang memenuhi harga minimum mendapat ruang iklan.',
  'Harga minimum Rp10.000. Tawaran Toko Rona Rp12.000 diterima. Tawaran Kios Teh Rp9.000 berada di bawah batas penerbit.',
  'Harga minimum naik menjadi Rp15.000. Tidak satu pun tawaran memenuhi batas. Ruang edisi 17 tetap kosong.'
 ],['Batas Rp10.000','Batas Rp15.000'],[ad,space,ad],{bid0:1,bid1:2,adPage:s===1?2:1})
 case 3:return exercise(s,'Berapa selisih laporan bulan Mei?',[
  'Ambil laporan pengiklan dan penerbit. Cocokkan periode dan satuan sebelum menghitung selisih biaya.',
  'Pengiklan membayar Rp100.000 untuk penayangan bulan Mei. Cari jumlah bersih yang diterima penerbit pada bulan yang sama.',
  'Penerbit menerima Rp72.000. Telusuri biaya perantara dan cara menghitung tayangan untuk menjelaskan selisih Rp28.000.'
 ],['Cetak tagihan','Cocokkan laporan'],[registers,reports,reports],{machineA:1,machineB:2,receiptA:1,receiptB:2,difference:2})
 case 4:return exercise(s,'Bagaimana berita sampai ke pembaca?',[
  'Berita Kabar Kota mula-mula sampai melalui beranda platform. Uji akibat hilangnya rekomendasi dan adanya langganan langsung.',
  'Platform menghentikan rekomendasi. Pada contoh ini pembaca tidak lagi menerima berita melalui beranda meskipun penerbit tetap menulis.',
  'Pembaca berlangganan langsung kepada Kabar Kota. Berita tetap sampai ketika rekomendasi platform dihentikan.'
 ],['Hapus rekomendasi','Buka langsung',['Awal',0]],[routes,returnPath,routes],{intermediary:1,cancelA:2,cancelB:2,paper:s===1?2:1,direct:2,access:2})
 default:return exercise(s,'Apa akibat satu kunjungan?',[
  'Seorang pembaca membuka artikel tentang mobil melalui platform. Telusuri apa yang berubah bagi penerbit dan apa yang diketahui tentang pembaca.',
  'Penerbit mendapat satu kunjungan melalui platform. Ketika platform mengubah urutan, penerbit belum tentu dapat menjangkau pembaca itu lagi.',
  'Platform mencatat topik mobil dan memperkirakan minat pembaca. Periksa sumber riwayat dan cara pembaca dapat menolak pemakaian untuk iklan.',
  'Satu klik tercatat di dua tempat. Bukti mana yang menjelaskan kunjungan ke penerbit? Mana yang dipakai untuk iklan?'
 ],['Penerbit','Pembaca',['Keduanya',3]],[visit,reduced,activity,visit],{outcomeA:1,outcomeB:2,click:3})
 }
}
export function newsMaterials(mats){
 const list=[['sortNews',1201,201],['adPage',1170,809],['difference',1423,172,true],['access',1464,189],['readerVisit',613,839,true]]
 for(const k of ['A','B'])list.push(['vaultScreen'+k,868,689,true],['price'+k,784,859],['news'+k,831,1089],['effect'+k,687,824])
 for(const k of [0,1])list.push(['storyCard'+k,1309,385],['sponsor'+k,881,511])
 sheets(mats,list)
}
function front(mats,sort,records){
 paint(mats,'sortNews',({w,h,rect,center})=>{
  rect(0,0,w,h,'#163a39')
  center(records?'Kabar Kota':sort===1?'Urutan komentar':'Pilihan redaksi',99,123,paper,688,w*.832,'Folio')
 })
 for(let j=0;j<2;j++){
  paint(mats,'storyCard'+j,({w,h,rect,text,line,c})=>{
   rect(0,0,w,h,'#fff6df')
   const accent=j?red:green
   rect(29,29,306,325,accent)
   for(let k=0;k<4;k++){
    const top=j?143:204-37*k
    rect(58+k*65,top,46,304-top,'#ffeac3')
    for(let i=0;i<3;i++)rect(70+k*65,top+17+i*29,17,11,accent)
   }
   if(j){
    c.fillStyle='#ffeac3';c.beginPath()
    c.moveTo(49,124);c.lineTo(178,45);c.lineTo(315,124);c.closePath();c.fill()
   }
   text(j?'Berita kampus':'Berita kota',386,111,121,ink,711,876,'left','Folio')
   line(204,accent,371,5)
   text('08.00',387,291,80,slate,605,246)
   text((j?'52':'18')+' komentar',1257,297,83,accent,728,598,'right')
  })
  if(!records)continue
  const [first,second,key,value]=records[j]
  paint(mats,'news'+(j?'B':'A'),({w,h,text,center,line,rect})=>{
   rect(0,0,w,h,'#f4e9d0')
   center('Kabar Kota',124,109,ink,738,w*.887,'Folio')
   line(223,ink,48,9);line(244,ink,48,3)
   text(first,53,344,92,j?red:green,748)
   text(second,53,458,73,slate,562)
   for(let k=0;k<3;k++)for(let n=0;n<6;n++)rect(57+k*244,545+n*23,n===5?134:221,8,'#827c6d')
   line(727,ink,51)
   center(key,808,76,slate,542)
   center(value,951,111,red,715)
  })
 }
}
function auction(mats,stage){
 paint(mats,'adPage',({w,h,text,center,rect,line})=>{
  center('Kabar Kota',111,134,ink,718,w*.871,'Folio')
  line(211,ink,57,9)
  center('Ruang 17  /  '+['Iklan','Minimal Rp10.000','Minimal Rp15.000'][stage],271,75,slate,636)
  rect(59,384,1051,199,'#d4ccb8')
  center(stage===2?'Tanpa pemenang':'Ruang tersedia',482,89,slate,656)
 })
 for(let j=0;j<2;j++){
  paint(mats,'sponsor'+j,({w,h,rect,center,line})=>{
   const accent=j?green:red
   rect(0,0,w,h,accent)
   center(j?'Kios Teh':'Toko Rona',127,135,paper,686,w*.891,'Folio')
   line(235,'#f1d392',68)
   center(j?'Rp9.000':'Rp12.000',369,134,paper)
  })
 }
}
export function setNews(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const step=j=>i===j?s:0
 const sort=step(0)===1,copy=step(1),winner=step(2)===1,sub=step(4),view=step(5)
 const rig={
  extraA:{y:s===1?.346:0,z:s===1?.224:0},extraB:{y:s===2?.346:0,z:s===2?.224:0},
  frontPages:{s:trial.records?1:0},story0:{s:trial.records?0:1,y:sort?-1.318:0},story1:{s:trial.records?0:1,y:sort?1.318:0,swing:sort||room.parts.story1.position.y>1.4?.774:0},
  roller:{rx:sort?Math.PI*2:0},printerKey0:{z:sort?-.064:0,s:trial.records?0:1},printerKey1:{z:sort?0:-.048,s:trial.records?0:1},
  drawerA:{z:copy===2?.299:0},drawerB:{z:copy===1?.274:0},
  replica:{x:copy?2.792:0,y:copy?0:-.249,s:copy?1:0,arc:.614},
  winner:{x:winner?1.142:0,y:winner?1.021:0,z:winner?-.547:0,s:winner?1:0,arc:.21},
  receiptA:{sy:step(3)?1:0,feed:'priceA'},receiptB:{sy:step(3)===2?1:0,feed:'priceB',wait:.139},
  direct:{sx:sub===2?1:0},viaA:{sx:sub?0:1},viaB:{sx:sub?0:1},cancelA:{sy:sub===1?1:0},cancelB:{sy:sub===1?1:0},
  paper:{x:sub===1?0:2.58,arc:sub?.339:1.033,y:sub===1?.006:.035,wait:.186},
  click:{ry:view===1?-.146:view===2?.146:0}
 }
 front(mats,step(0),trial.records)
 auction(mats,step(2))
 for(const [j,key] of ['A','B'].entries()){
  const open=view===3||view===j+1
  rig['outcome'+key]={rx:open?0:-1.486,sy:open?1:0,y:open?0:-.992}
  rig['cord'+key]={sx:open?1:0}
  paint(mats,'vaultScreen'+key,({w,h,rect,center,line})=>{
   rect(0,0,w,h,'#102a31')
   center('Edisi 17',109,104,paper)
   line(211,'#74a9ad')
   center(j?copy?'Salinan':'Kosong':'Asli',337,123,'#ffdf8c')
   center(j?['Belum dikirim','Tersimpan','Terputus'][copy]:'Dapat dibuka',556,95,j&&copy===2?'#ff937f':'#89e7c4')
  })
  paint(mats,'price'+key,({w,h,rect,text,center,code,line})=>{
   center(j?'Penerbit':'Pengiklan',104,97,green,683)
   line(183,ink,48)
   center('Tayangan   /   Mei',283,72,slate,608)
   center(j?'Diterima':'Dibayar',433,92,ink)
   center(j?'Rp72.000':'Rp100.000',582,131,j?green:red,756)
   code(93,723,w-187,71,ink,27+j)
  })
  record(mats,'effect'+key,j?['Pembaca','Topik mobil','Perkiraan','Minat mobil']:['Penerbit','Akses berita','Lewat','Platform'],j?'red':'green')
 }
 paint(mats,'access',({w,h,rect,center})=>{
  rect(0,0,w,h,'#3b281f')
  center(['Melalui platform','Berita tertahan','Langsung ke pembaca'][sub],94,118,'#ffebbf')
 })
 paint(mats,'difference',({w,h,rect,center})=>{
  rect(0,0,w,h,'#102f32')
  center(['Biaya penayangan','Periode Mei','Selisih Rp28.000'][step(3)],85,114,'#ffe6a9')
 })
 paint(mats,'readerVisit',({w,h,rect,center,line})=>{
  rect(0,0,w,h,'#fff4dd')
  center('Kabar Kota',92,82,ink,675,w*.862,'Folio')
  line(171)
  center('Uji jalan',299,93,ink)
  center('mobil',414,104,ink)
  rect(26,542,w-52,232,red)
  center('1 klik',656,126,paper)
 })
 return rig
}
