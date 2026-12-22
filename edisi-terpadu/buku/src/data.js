import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record,stamp} from './papers.js'
import earth from '../vendor/ne_110m_land.geojson'

const center=[-.478,3.547,6.173,0,1.49,-.636,39.825,2.28,1.385]
const year=[.114,2.464,5.719,0,1.569,-.887,38.847,1.68,1.445]
const drive=[.069,3.844,5.644,0,1.337,-.317,39.724,1.75,1.451]
const log=[.048,2.833,5.042,0,1.528,-.622,41.58,1.511,1.434]
const comparison=[-.553,2.959,5.755,0,1.939,-.536,37,2.72,1.439]
const left=[-1.622,2.421,2.919,-1.106,2.177,-.487,38.912,1.796]
const right=[1.494,2.43,3.017,1.108,2.163,-.488,38.578,1.908]
const notices=[-1.498,3.282,4.241,-4.533,1.414,-.361,39.994,2.17,1.316]
const first=[-3.301,2.821,3.343,-5.141,1.87,.057,38.948,2.57]
const revision=[-1.813,2.464,2.796,-3.791,1.812,-.68,38.47,2.35]
const planet=[1.229,3.628,5.362,4.294,1.511,.199,39.17,2.06,1.31]
const origin=[.451,2.784,4.829,4.314,1.458,.212,38.671,2.024,1.297]
const destination=[1.677,2.746,5.552,4.394,1.49,.124,39.324,2.345,1.326]
export function data(i,s,records){
 if(records)return pair(records,s,[comparison,left,right],{serverA:1,serverB:2,systemA:1,systemB:2,bayA:1,bayB:2})
 switch(i){
 case 0:return exercise(s,'Aturan mana yang sudah berlaku?',[
  'Pilih tahun laporan, lalu bandingkan dengan tahun terbit UU PDP. Peristiwa pada garis waktu terjadi di wilayah yang berbeda.',
  'Kasus Tokopedia terjadi pada 2020. UU PDP baru terbit pada 2022. Periksa ketentuan yang berlaku pada 2020.',
  'Dugaan kebocoran BPJS Kesehatan pada 2021 juga mendahului UU PDP. Periksa bukti pembukaan data sebelum menyimpulkan kesalahan.',
  'Keputusan mengenai transfer data Meta pada 2023 mengikuti aturan Uni Eropa. Kesamaan tahun atau jenis data belum menentukan aturan yang berlaku.',
  'Peristiwa Google pada 2019 dibahas dalam konteks Prancis. Periksa tempat, waktu, dan kewenangan pengawas sebelum memakai contoh ini.',
  'UU PDP terbit pada 2022. Letakkan peristiwa Indonesia di kedua sisi tahun itu untuk menentukan aturan yang perlu diperiksa.'
 ],[['2019',4],['2020',1],['2021',2],['2022',5],['2023',3]],[center,year,year,year,year,year],{year0:4,year1:1,year2:2,year3:5,year4:3})
 case 1:return exercise(s,'Apakah berkasnya ikut terkirim?',[
  'Pilih salah satu laci pencatat. Bedakan tindakan membuka direktori dari tindakan mengirim salinan berkas.',
  'Catatan pukul 09.12 hanya menunjukkan direktori dibuka. Belum ada keterangan tentang berkas yang dikirim atau penerimanya.',
  'Pada pukul 09.18 sistem mencatat pengiriman satu berkas pesanan ke akun mitra. Periksa apakah penerima berwenang dan simpan kedua catatan.'
 ],['Buka direktori','Periksa pengiriman'],[drive,log,log],{bayA:1,bayB:2,driveA:1,driveB:2})
 case 2:return exercise(s,'Apa yang kurang dari surat ini?',[
  'Baca surat awal. Tentukan data yang terungkap, waktu dan cara kejadian, serta langkah penanganan dan pemulihan. Bandingkan dengan revisinya.',
  'Pernyataan bahwa ada masalah belum memberi tahu korban data yang terungkap, bagaimana dan kapan kejadian berlangsung, atau apa yang sudah dilakukan.',
  'Revisi menyebut alamat, waktu, salah kirim, penghentian akses, dan konfirmasi penghapusan. Periksa pula penerima surat serta tenggat 3 × 24 jam.',
  'Bandingkan isi kedua surat. Nomor aduan memberi korban cara untuk meminta keterangan lebih lanjut.'
 ],['Surat awal','Cetak revisi',['Bandingkan',3]],[notices,first,revision,notices],{letterA:1,selectA:1,letterB:2,selectB:2})
 default:return exercise(s,'Apakah salinan boleh dipindahkan?',[
  'Dalam ilustrasi ini, negara penerima belum memberi pelindungan setara. Periksa syarat berikutnya sebelum mengirim salinan.',
  'Salinan masih di negara asal. Petugas perlu memeriksa persetujuan subjek data sebelum meneruskan transfer.',
  'Dalam uji kedua, petugas telah memastikan pelindungan yang memadai dan mengikat. Salinan tiba di penerima. Berkas asli masih berada di tempat asal.'
 ],['Tanpa jaminan','Jaminan terpenuhi'],[planet,origin,destination],{countryA:1,countryB:2,world:1,copy:s===2?1:2})
 }
}
export function dataMaterials(mats){
 sheets(mats,[['historyScreen',1320,668,true],['driveA',644,217,true],['driveB',644,217,true],['noticeA',828,1096],['noticeB',828,1096],['earth',1536,768],['regionA',588,236,true],['regionB',588,236,true],['route',798,271],['systemA',914,834,true],['systemB',914,834,true]])
 paint(mats,'earth',({c,w,h,rect})=>{
  rect(0,0,w,h,'#10495a')
  c.fillStyle='#d0b06a';c.lineWidth=1.4;c.strokeStyle='#ffe2a6'
  for(const {geometry} of earth.features){
   for(const shape of geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates){
    c.beginPath()
    for(const loop of shape)for(const [j,[lon,lat]] of loop.entries()){
     c[j?'lineTo':'moveTo']((lon+180)/360*w,(90-lat)/180*h)
    }
    c.fill('evenodd');c.stroke()
   }
  }
  for(let k=0;k<24;k++){
   rect(k*w/24,0,1.2,h,'#e4f6ff92')
   rect(0,k*h/12,w,1.2,'#e4f6ff92')
  }
 })
}
function timeline(mats,i,s){
 paint(mats,'historyScreen',({w,h,text,center,line,rect})=>{
  rect(0,0,w,h,'#0d232e')
  const mint='#bdeadd',light='#ffcd6e'
  if(i===0){
   const headline=['Kapan dan di mana?','Tokopedia','Dugaan kebocoran BPJS','Transfer data Meta','Google','UU PDP'][s]
   const sub=['Kasus dan aturan','Indonesia   /   2020','Indonesia   /   2021','Uni Eropa   /   2023','Prancis   /   2019','Indonesia   /   2022'][s]
   text(headline,62,119,122,paper,689)
   text(sub,62,281,98,mint,557)
   line(398,'#648089',62,4)
   center('UU PDP    /    2022',524,102,light)
   return
  }
  text('Riwayat berkas',63,104,119,paper)
  line(209,mint,61,7)
  for(let j=0;j<2;j++){
   const active=s===j+1
   const reveal=s===2||active
   const y=j*170+328
   if(active)rect(41,y-76,w-82,153,'#20505d')
   text(['09.12','09.18'][j],72,y,85,active?light:mint,691,192)
   text(reveal?['Buka direktori','Kirim berkas'][j]:'Catatan '+(j+1),321,y,82,paper,560,570)
   text(reveal?['Pesanan','Mitra'][j]:'…',w-70,y,77,light,602,327,'right')
  }
  text(s===2?'1 berkas    /    pesanan.pdf':'Arsip pesanan',66,611,60,mint)
 })
}
function noticesText(mats,j){
 paint(mats,j?'noticeB':'noticeA',tools=>{
  const {w,h,text,rect,center,line}=tools
  rect(0,0,w,h,'#fdf6e9')
  const c=j?green:red
  center('Surat 14   /   '+(j?'Revisi':'Awal'),121,88,c,733)
  line(205,c,77,6)
  const lines=j?['3 Mei, 09.18','Alamat Anda','terkirim ke mitra','yang keliru. Akses','ditutup. Mitra','mengonfirmasi','penghapusan.']:['Kami mengalami','masalah data.','Kami sedang','memeriksanya.']
  for(const [k,t] of lines.entries())text(t,68,268+k*97,92,ink,625,w-145)
  stamp(tools,w-174,964,83,'RONA',c)
  text(j?'Aduan 014':'Toko Rona',74,987,73,c,709,432)
 })
}
export function setData(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const index=[1,1,2,4,0,3][s]||0
 const rig={
  timeline:{s:i===0?1:0},dateFrame:{x:(index-1)*.887,s:s?1:0},
  bays:{s:i===1?1:0},history:{s:i>=0?1:0},
  world:{ry:i===3&&s===2?-1.02:0},
  copy:{x:s===2?2.978:0,arc:1.344,s:i===3?1:0,wait:.08}
 }
 if(i===0||i===1)timeline(mats,i,s)
 for(const [j,k] of ['A','B'].entries()){
  const selected=s===j+1
  rig['year'+[1,2,4,0,3][j]]={z:i===0&&selected?.048:0}
  rig['bay'+k]={z:i===1&&selected?.677:0}
  rig['server'+k]={s:i===-1?1:0,z:i===-1&&selected?.14:0}
  rig['letter'+k]={sy:!j||i===2&&s>=2?1:0,feed:'notice'+k}
  rig['select'+k]={z:i===2&&selected?-.073:0}
  if(trial.records)record(mats,'system'+k,trial.records[j],'dark')
  noticesText(mats,j)
  paint(mats,'drive'+k,({rect,center,w,h})=>{
   rect(0,0,w,h,selected?'#164d54':'#162933')
   center(j?'B    /    09.18':'A    /    09.12',109,85,selected?'#ffdd8c':paper)
  })
  paint(mats,'region'+k,({w,h,rect,center})=>{
   rect(0,0,w,h,'#0e2c36')
   center(j?'Penerima':'Asal',60,86,paper)
   center(!j?'Berkas asli':s===2?'1 salinan':'Kosong',166,76,'#ffd78c')
  })
 }
 paint(mats,'route',({w,h,rect,center})=>{
  rect(0,0,w,h,'#fce0aa')
  center(['Antarnegara','Ditahan','Diterima'][i===3?s:0],137,132,s===1?red:green,725)
 })
 return rig
}
