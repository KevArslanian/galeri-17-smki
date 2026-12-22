import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record,stamp} from './papers.js'
const group=[-.496,3.009,5.912,.012,1.114,.039,37.82,2.327,1.38]
const covered=[.448,2.704,5.444,0,1.117,.112,36,1.833,1.453]
const filtered=[-.13,2.645,4.78,.006,1.318,.194,39.794,2.82,1.336]
const table=[-1.632,3.387,4.739,-4.321,.958,-.111,39.466,2.06,1.407]
const folders=[-1.896,2.648,4.43,-4.467,1.244,-.161,37.99,1.48,1.38]
const campusA=[-3.028,2.364,2.676,-5.367,1.427,.309,41.62,2.37]
const campusB=[-2.377,2.192,2.252,-3.534,1.469,-.642,44.241,2.67]
const gate=[1.569,3.423,4.172,4.426,1.632,-.627,39.237,2.54,1.312]
const scan=[3.157,2.833,3.799,4.912,1.776,-.786,37.445,1.95,1.342]
const pass=[1.733,2.839,4.058,4.177,1.65,-.662,39.321,2.168,1.348]
const sheetsHit={cardL:1,cardR:2,letter:2}
export function campus(i,s,records){
 if(records)return pair(records,s,[folders,campusA,campusB],sheetsHit)
 switch(i){
 case 0:return exercise(s,'Siapa yang lahir pada 7 Mei?',[
  'Tiga kartu mewakili satu kelas Sistem Informasi. Tutup nama, lalu cocokkan angkatan 2024 dan tanggal lahir 7 Mei.',
  'Nama sudah tertutup. Siapa di antara mahasiswa angkatan 2024 yang berulang tahun pada 7 Mei?',
  'Hanya kartu B yang memenuhi dua syarat itu. Teman sekelas yang tahu tanggal lahirnya masih dapat mengenali mahasiswa tersebut.',
  'Nama, angkatan, dan tanggal lahir terlihat lagi. Ulangi pemeriksaan dengan menutup nama.'
 ],[['Tutup nama',1],['Cocokkan data',2],['Buka nama',3]],[group,covered,filtered,group],{student0:1,student1:2,student2:1,count:s===2?3:2,cover0:3,cover1:3,cover2:3})
 case 1:return exercise(s,'Siapa yang menentukan tujuan?',[
  'Kampus memakai nomor mahasiswa untuk jadwal ujian. Telusuri peran penyedia saat menyimpan nomor dan saat menggunakannya untuk iklan.',
  'Kampus menetapkan tujuan. Penyedia menyimpan data atas instruksi kampus. Periksa batas tugas penyedia dalam perjanjian.',
  'Penyedia menentukan sendiri tujuan iklan. Nilai kembali perannya untuk kegiatan itu dan periksa dasar penggunaan nomor mahasiswa.'
 ],['Simpan data','Kirim iklan'],[table,folders,folders],sheetsHit)
 case 2:return exercise(s,'Untuk apa alamat dipakai?',[
  'Alamat pada pesanan 184 juga muncul dalam daftar calon penerima iklan. Pindahkan surat ke bagian yang akan memakainya.',
  'Kurir perlu alamat untuk memenuhi perjanjian pengiriman barang. Periksa apakah data yang diserahkan sebatas yang ia perlukan.',
  'Promosi memiliki tujuan lain. Perjanjian pengiriman saja belum menjelaskan dasar pengiriman iklan ke alamat yang sama.'
 ],['Pengiriman','Promosi'],[table,table,table],sheetsHit)
 case 3:return exercise(s,'Apa yang perlu dihentikan?',[
  'Seorang mahasiswa menarik persetujuan promosi. Dalam contoh ini kampus masih wajib menyimpan riwayat akademik.',
  'Penghapusan kedua berkas akan menghilangkan riwayat yang masih wajib disimpan. Pisahkan tujuan penyimpanan terlebih dahulu.',
  'Kampus menghentikan promosi yang menggunakan persetujuan itu. Riwayat akademik tetap disimpan. Kampus mencatat waktu pemenuhan permintaan.'
 ],['Hapus keduanya','Hentikan promosi'],[folders,folders,folders],sheetsHit)
 default:
 if(s>=3)return exercise(s,'Kapan akses petugas berakhir?',[
  '','','','Petugas selesai bertugas pada 12 Mei pukul 16.00. Bandingkan waktu itu dengan catatan pembacaan kartu setelahnya.',
  'Kartu masih bisa dipakai pukul 18.10, dua jam sepuluh menit setelah tugas selesai. Periksa siapa yang memberi perpanjangan dan untuk apa.',
  'Dalam uji ulang, kartu ditolak pukul 18.10. Hak akses berakhir bersamaan dengan penugasan. Catatan lama tetap ada untuk pemeriksaan.'
 ],[['Riwayat',4],['Batasi akses',5],['Kembali',0]],[gate,gate,gate,gate,pass,gate],{scanner:4,badge:4,arm:5,entrance:5})
 return exercise(s,'Bagaimana mencatat kunjungan?',[
  'Perpustakaan ingin menghitung kunjungan. Bandingkan data yang dikumpulkan pemindai wajah dan pembaca kartu.',
  'Pemindai mengolah data biometrik. Nilai dampaknya dan periksa apakah tujuan penghitungan kunjungan membutuhkan pengenalan wajah.',
  'Pembaca kartu pada contoh ini hanya menambah hitungan. Periksa apakah sistem menyimpan nomor kartu bersama waktu kunjungan.'
 ],['Pindai wajah','Pakai kartu',['Akses petugas',3]],[gate,scan,pass],{scanner:1,badge:2,arm:s===1?2:1,entrance:1})
 }
}
export function campusMaterials(mats){
 sheets(mats,[...Array.from({length:3},(_,i)=>['person'+i,652,944]),['count',1248,208],['fileL',812,908],['fileR',812,908],['entrance',908,854,true]])
}
function identity(mats,j){
 paint(mats,'person'+j,({w,h,rect,center,line,text})=>{
  rect(0,0,w,h,'#fff3d7')
  rect(0,0,w,111,green)
  center('Sistem Informasi',57,66,paper)
  center(['Ardi','Nina','Eli'][j],240,106,ink,719)
  line(365,slate)
  center('Angkatan',447,68,slate,548)
  center(['2024','2024','2023'][j],558,106,green,732)
  center('Tanggal lahir',703,71,slate,548)
  center(['3 April','7 Mei','7 Mei'][j],826,99,red,731)
 })
}
export function setCampus(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const filter=i===0&&s===2
 const hide=i===0&&(s===1||s===2)
 const rig={}
 for(let j=0;j<3;j++){
  identity(mats,j)
  rig['student'+j]={y:filter?j===1?.373:-.202:0,z:filter&&j===1?.412:0}
  rig['cover'+j]={sy:hide?1:0,y:hide?0:.193}
 }
 paint(mats,'count',({w,h,rect,center})=>{
  rect(0,0,w,h,green)
  center(filter?'1 kecocokan    /    B':'Angkatan 2024    /    7 Mei',107,106,paper)
 })
 const cards=trial.records||(i===1?[
  ['Kampus','Instruksi','Nomor mahasiswa','Jadwal ujian'],['Penyedia','Salinan nomor','Pemakaian',s===2?'Iklan':'Simpan']
 ]:i===2?[
  ['Kurir','Pesanan 184','Jalan Sawo 12','Antar barang'],['Iklan','Pesanan 184','Jalan Sawo 12','Promosi']
 ]:[
  ['Akademik','Nina  /  SI 02','Arsip nilai',s===1?'Dihapus':'Disimpan'],['Promosi','Daftar penerima','SI 01   ·   SI 03',s===2?'SI 02':s===1?'Dihapus':'+ SI 02']
 ])
 for(const [j,key] of ['L','R'].entries()){
  const shift=(i===-1||i===1||i===2)&&s===j+1
  record(mats,'file'+key,cards[j],i===-1?'file':j===1?'red':'green')
  rig['card'+key]={y:i===3&&s===1?-.134:shift?.326:0,z:shift?.244:0,arc:.051}
  rig['strike'+key]={sx:i===3&&(s===1||j&&s===2)?1:0}
 }
 rig.letter={x:s===2?2.121:i===2&&s===0?1.068:0,s:i===2?1:0,y:.187,z:-.108,arc:.291}
 rig.scanner={sy:i===4&&s===2?.166:1}
 rig.arm={rz:i===4&&[1,2,4].includes(s)?1.21:0,wait:.348}
 rig.badge=i===4&&s===2?{x:-.991,y:.737,z:-.752,rx:.749,arc:.442}:{}
 paint(mats,'entrance',tools=>{
  const {c,w,h,rect,center}=tools
  rect(0,0,w,h,'#123536')
  if(i===4&&s>=3){
   center('Kartu 017   /   12 Mei',96,75,paper)
   center('Akhir tugas   16.00',235,84,'#ffdb94')
   center('Akses   18.10',378,96,paper)
   center(s===4?'Diizinkan':s===5?'Ditolak':'Periksa',520,105,s===4?'#ff9378':'#baeed8')
   center(s===5?'Uji ulang':'Riwayat kartu',791,65,paper)
   return
  }
  center('Perpustakaan',102,103,paper)
  const face=i===4&&s===1
  if(face){
   c.lineWidth=14;c.strokeStyle='#a2dfbf'
   c.beginPath();c.ellipse(454,356,125,159,0,0,Math.PI*2);c.stroke()
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    c.beginPath();c.fillStyle='#ffcf72'
    c.arc(385+k*69,313+59*j,9,0,Math.PI*2);c.fill()
   }
  }else center(i===4&&s===2?'01':'00',i===4&&s?383:307,217,'#d3f7b4',655,w*.8,'monospace')
  center(face?'Pola wajah':i===4&&s===2?'Kunjungan':'Pintu masuk',i===4&&s?621:488,109,'#ffdca2')
  center(face?'Biometrik':i===4&&s===2?'Tanpa rekaman wajah':'Arsip kampus',790,62,paper)
 })
 return rig
}
