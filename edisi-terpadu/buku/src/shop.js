import * as T from 'three'
import {order,shopFile,ink,green,red,slate,paper,paint} from './print.js'
import {sheets,stamp,exercise,pair} from './papers.js'
export const views={
 shop:[-.56,3.12,6.42,-.121,1.236,.063,38.4,3.14,1.225],
 screen:[-.437,2.032,3.39,-1.403,1.24,.09,42,2.8],
 receipts:[.061,2.697,3.72,.677,1.571,.016,39,2.06,1.245],
 l:[-.544,2.49,3.525,.256,1.56,.067,37.76,2.08],
 r:[.924,2.29,3.713,1.081,1.563,.162,37,2.08],
 parcel:[-1.355,2.734,4.104,-3.291,1.079,-.019,39.04,1.7],
 contract:[-2.239,1.556,3.034,-3.493,.856,.327,39.43,1.89],
 label:[-2.512,3.091,3.423,-3.473,2.018,.339,38.22,1.883],
 dispute:[1.896,3.195,4.44,4.08,1.299,-.275,39.845,2.16],
 pay:[2.188,3.81,4.394,3.918,1.1,.333,42.26,2.58],
 review:[2.638,2.037,3.943,4.066,1.326,-.279,39.974,1.9],
 compare:[.117,2.618,5.694,-.248,1.376,.404,37.43,2.389],
 journal:[-.122,2.108,4.077,.51,1.408,.591,37.746,2.14],
 signatures:[-.167,2.245,4.522,0,1.27,.791,38.8,2.31,1.58]
}
function choice(question,notes,labels,shots,hit,s,printed=[0,0]){
 return {...exercise(s,question,notes,labels,shots.map(k=>views[k]),hit),printed}
}
export function shop(i,s,records){
 if(records)return {...pair(records,s,[views.shop,views.l,views.r],{rollL:1,rollR:2,phone:s===1?2:1}),printed:[1,1]}
 if(i===4){
  const share=s%2===0,done=s>=2
  const label=share?'Matikan izin':'Aktifkan izin'
  if(!done)return {primary:true,question:'Siapa yang akan menerima data?',note:share?
   'Toko mengaktifkan izin promosi sejak awal. Biarkan pengaturan itu atau matikan izinnya sebelum mengirim pesanan.':
   'Izin promosi dimatikan. Kirim pesanan untuk memeriksa data yang diterima kurir dan mitra iklan.',
   buttons:[[label,1-s],['Kirim pesanan',2+s]],view:s?views.screen:views.shop,printed:[0,0],hit:{phone:1-s}}
  return {primary:true,question:share?'Dua penerima memperoleh data':'Hanya kurir yang menerima data',note:share?
   'Kurir mendapat alamat. Mitra iklan juga menerima riwayat belanja karena izin awal tetap aktif. Coba kirim lagi setelah mematikannya.':
   'Kurir tetap mendapat alamat. Mitra iklan tidak menerima riwayat belanja. Pesanan tetap bisa diantar.',
   buttons:[['Pesan lagi',s-2],[share?'Kirim tanpa izin promosi':'Kirim dengan izin promosi',share?3:2]],view:views.receipts,printed:[1,1],hit:{phone:s-2}}
 }
 if(i===0)return choice('Berapa harga saat konfirmasi?',[
  'Pilih struk atau paragraf bernomor untuk mencocokkan harga dengan waktu persetujuan.',
  'Penawaran pukul 14.07 mencatat Rp85.000. Tagihan semenit kemudian lebih tinggi Rp10.000.',
  'Tagihan Rp95.000 terbit setelah konfirmasi. Cocokkan nomor pesanan dengan penawaran yang tampil pada pukul 14.07.'
 ],['Penawaran','Tagihan'],['shop','l','r'],{rollL:1,rollR:2,phone:2},s,[1,1])
 if(i===1)return choice('Apa yang dapat dibuktikan?',[
  'Pada layar pembeli, hanya harga dan nomor pesanan yang terbaca. Temukan catatan waktu di toko.',
  'Jam di bagian atas terpotong. Angka pada layar ini belum membuktikan bahwa pembeli sudah menyetujui harga.',
  'Pesanan 184 memuat angka yang sama pada saat penawaran dilihat dan saat pembeli menyetujuinya.',
  'Bandingkan nominal pada kedua dokumen. Apakah salinan tanda tangan membuktikan persetujuan untuk keduanya?',
  'Toko menagih Rp10.000 lebih banyak. Apakah ada catatan persetujuan kedua setelah pukul 14.07?'
 ],[['14.02',1],['14.07',2],['14.08',4],['Tanda tangan',3]],['compare','screen','journal','signatures','journal'],{phone:1,ledger:s===2?4:2,verification:2,duplicate:4},s)
 if(i===2)return choice('Apa yang tercantum pada paket?',[
  'Buka lembar pesanan dan balik label pada kardus. Kedua sisi menjelaskan penggunaan informasi yang berbeda.',
  'Catatan kontrak memuat barang dan harga yang disetujui. Periksa waktu konfirmasi dan kesamaan dokumennya.',
  'Kurir memerlukan alamat untuk mengantar pesanan. Telusuri siapa yang menerima salinan alamat itu dan untuk keperluan apa.'
 ],['Isi kontrak','Balik label'],['parcel','contract','label'],{address:s===2?1:2},s)
 if(s>=2)return choice('Lampirkan bukti keberatan.',[
  '','','Tagihan ditunda. Bukti mana yang menunjukkan harga yang disetujui pembeli? Lampirkan satu catatan kepada petugas.',
  'Penawaran mencatat konfirmasi Rp85.000 pukul 14.07. Petugas dapat menelusuri kenaikan Rp10.000 pada tagihan berikutnya.',
  'Tagihan menunjukkan nilai yang dipersoalkan. Petugas masih memerlukan catatan harga saat pembeli menyetujui pesanan.'
 ],[['Penawaran',3],['Tagihan',4],['Ulangi',0]],['','','review','l','r'],{rollL:3,rollR:4,hold:3,pay0:1,pay1:2},s,[s>2,s>2])
 return choice('Bagaimana toko menangani keberatan?',[
  'Harga saat konfirmasi berbeda dari total tagihan. Gunakan tombol pada mesin kasir untuk menentukan langkah toko.',
  'Kasir langsung memproses tagihan Rp95.000. Pembeli belum mendapat kesempatan mengoreksi selisih harga.',
  'Penagihan tertunda selama petugas memeriksa selisih Rp10.000. Petugas dapat mencocokkan nomor pesanan dan waktu konfirmasi.'
 ],['Tagih langsung','Terima keberatan'],['dispute','pay','review'],{pay0:1,pay1:2,till:1,hold:2},s)
}
export function setShop(set,mats,page,s,trial,topic){
 const i=trial.records?-1:topic
 if(trial.records)shopFile(mats,page,trial.records,s)
 else order(mats,i===3&&s>2?0:i,s)
 const selected=trial.records||i===0
 const pressed=j=>({z:i===3&&(s===j||s>2&&j===2)?-.059:0})
 const rig={
  privacyKnob:{x:s%2?0:.112,s:i===4?1:0,duration:.511},
  strip:{y:s===2?-.325:s===4?-.65:0},
  ledger:{s:i===1?1:0,z:i===1&&s===2?.173:0},
  verification:{s:i===1&&s===3?1:0,y:.064,z:.353},
  duplicate:{s:i===1&&s===3?1:0,y:.064,z:.353},
  address:{rx:i===2&&s===2?3.322:0},
  pay0:pressed(1),pay1:pressed(2),
  till:{z:i===3&&s===1?1.241:0,wait:.159},
  hold:{sy:i===3&&s>=2?1:0,wait:.201}
 }
 for(const [j,k] of ['rollL','rollR'].entries()){
  rig[k]={sy:trial.printed[j]?selected&&s&&s!==j+1?.745:1:0,feed:j?'ticketB':'ticketA',wait:trial.printed[j]&&i===4?.117+j*.131:0}
 }
 paint(mats,'parcelA',tools=>{
  const {w,h,text,line}=tools
  if(trial.records){
   text('Arsip toko',58,93,102,green,726)
   line(171,green,55,6)
   text((page.k?'Kasus':'Bacaan')+' 1.'+(page.i+1),58,274,79,ink,570)
   for(const [j,rec] of trial.records.entries())text((j+1)+'. '+rec[0],58,405+j*114,86,ink,681,w-110)
   return
  }
  text('Pesanan 184',58,93,102,green,726)
  line(171,green,55,6)
  text('Kopi    /    1 bungkus',58,274,81,ink,570)
  text('Rp85.000',58,417,135,ink,765)
  text('Konfirmasi pukul 14.07',58,569,65,slate,612,w*.63)
  stamp(tools,w*.824,h*.793,99,'RONA')
 })
 paint(mats,'parcelB',({w,h,text,line,code,rect})=>{
  rect(0,0,w,154,green)
  if(trial.records){
   text('Arsip  /  1.'+(page.i+1),48,76,83,paper,704)
   text(trial.legend[0],48,262,108,ink,718)
   text(trial.legend[1],48,394,98,ink,564)
   code(59,506,w-118,94)
   return
  }
  text('Kirim  /  184',48,76,83,paper,704)
  text('Jalan Sawo 12',48,262,115,ink,718)
  text('Yogyakarta',48,394,96,ink,535)
  code(59,506,w-118,94)
 })
 paint(mats,'bill',({w,h,rect,center,line})=>{
  const j=i===3?Math.min(2,s):0
  rect(0,0,w,h,'#142e32')
  if(trial.records){
   center(trial.legend[0],86,82,'#bde9e3')
   center(trial.legend[1],249,159,'#ffdd93',686,w*.93)
   line(366,'#51867b',54,5)
   center(s?'Bukti '+s:'Dua catatan',462,92,paper,689)
   return
  }
  center('Tagihan 184',86,82,'#bde9e3')
  center('Rp95.000',249,169,'#ffdd93',680,w*.931,'monospace')
  line(366,'#51867b',54,5)
  center(['Belum dibayar','Ditagih','Ditunda'][j],462,95,j===1?'#ff9672':paper,687)
 })
 if(i===1){
  paint(mats,'journal',({w,h,rect,text,line})=>{
   rect(0,0,w,h,'#fdf4df')
   text('Catatan Toko Rona',65,108,95,green,674,w-130,'left','Folio')
   text('Nomor pesanan    184',65,216,68)
   line(277,green,66,5)
   for(let j=0;j<3;j++){
    const y=362+155*j
    text(['14.02','14.07','14.08'][j],72,y,65,ink,604,172)
    text(['Lihat','Setuju','Tagih'][j],298,y,67,ink,604,250)
    text(j===2?'Rp95.000':'Rp85.000',w-81,y,79,j===2?red:ink,688,407,'right')
    line(y+73,'#afa58d',68)
   }
   text('Kopi    /    1 bungkus',65,h-57,51,slate,551)
  })
  for(const [n,kind] of ['seal','copySeal'].entries())paint(mats,kind,({w,h,rect,c,center,line})=>{
   center(n?'Tagihan 184':'Konfirmasi 184',124,73,ink,679)
   line(184)
   center(n?'Rp95.000':'Rp85.000',292,109,n?red:green,698)
   c.beginPath();c.lineWidth=11;c.strokeStyle='#235d8b'
   c.moveTo(126,547);c.bezierCurveTo(319,279,413,749,192,526);c.bezierCurveTo(560,278,218,641,615,454)
   c.stroke()
   center('Gambar tanda tangan',708,56,slate)
  })
 }
 return rig
}
export function shopMaterials(mats){
 mats.highlight=new T.MeshBasicMaterial({color:0xffb219,transparent:true,opacity:.28,depthWrite:false,toneMapped:false})
 sheets(mats,[['parcelA',936,681],['parcelB',936,681],['bill',1088,551,true],['journal',1104,840],['seal',800,828],['copySeal',800,828]])
}
