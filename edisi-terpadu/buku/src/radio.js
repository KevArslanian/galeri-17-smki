import {ink,green,red,slate,paper,mustard,paint} from './print.js'
import {sheets,exercise,pair,record} from './papers.js'
const studio=[-.814,3.16,6.934,-.331,1.336,-.24,37.833,2.7,1.253]
const tape=[.421,2.829,3.95,0,1.531,-.356,39.56,2.62,1.322]
const voice=[-2.976,3.432,4.231,-.779,1.206,-.262,39.664,2.2,1.342]
const archive=[-2.011,2.779,3.413,-4.353,1.243,-.981,38.993,2.03,1.331]
const fileA=[-3.179,1.791,2.179,-4.958,1.363,-.181,42.78,1.82]
const fileB=[-2.219,2.096,1.414,-3.348,1.34,-1.315,39.81,2.1]
const monitors=[1.329,2.912,4.293,4.024,1.327,-.722,34.612,2.226,1.488]
const compare=[1.083,2.008,4.008,3.886,1.376,-.467,35.18,1.503,1.518]
const singleA=[1.94,2.005,2.892,2.819,1.483,-.672,39.412,2.23]
const singleB=[2.773,2.077,3.524,4.634,1.556,.388,37.12,2.36]
const channels={displayA:1,displayB:2,broadcastA:1,broadcastB:2}
export function radio(i,s,records){
 if(records)return pair(records,s,[monitors,singleA,singleB],channels)
 switch(i){
 case 0:return exercise(s,'Siapa yang memberi perintah?',[
  'Rekaman berisi permintaan transfer dari orang yang suaranya mirip pimpinan. Pilih cara memeriksa perintah itu.',
  'Orang yang menghubungi petugas mengulangi permintaannya. Suara yang sama belum membuktikan bahwa pimpinan memberi perintah.',
  'Petugas menghubungi nomor resmi yang tersimpan. Pimpinan membantah permintaan itu. Petugas menahan transfer dan menyimpan catatan panggilan.'
 ],['Putar rekaman','Hubungi nomor resmi'],[studio,tape,voice],{spoolL:1,spoolR:1,tape:1,deck:1,boom:2,fader0:1,fader9:2})
 case 1:return exercise(s,'Mengapa laporan belum diproses?',[
  'Hak korban telah diatur. Buka arsip aturan dan periksa apakah petugas dapat mengambil bukti dari penyedia di luar negeri.',
  'Aturan memberi korban hak untuk mengadu. Berkas rekaman masih berada pada penyedia di negara lain.',
  'Permintaan salinan belum dijawab. Kesulitan ada pada pelaksanaan karena petugas belum memperoleh bukti untuk memeriksa aduan.',
  'Aduan dikirim pukul 09.15 dan diterima pukul 09.21. Adakah bukti bahwa petugas sudah menyerahkan salinannya?'
 ],['Baca aturan','Minta salinan',['Alur aduan',3]],[archive,fileA,fileB,archive],{barA:1,barB:2,tapeFileA:1,tapeFileB:2,archiveA:1,archiveB:2})
 case 2:return exercise(s,'Apakah wilayah memengaruhi hasil?',[
  'Dua pemohon memiliki penghasilan dan cicilan yang sama. Uji satu model kredit dengan dan tanpa kode wilayah.',
  'Model menerima A dan menolak B. Dalam ilustrasi ini hanya kode wilayah yang berbeda. Periksa apakah pola ini juga muncul pada pemohon lain.',
  'Keduanya diterima setelah kode wilayah dihapus. Apakah alamat perlu masuk dalam penilaian kredit?',
  'Petugas membuka kembali berkas B dan memeriksa alasan penolakan. Ia perlu menguji catatan yang dipakai dan berwenang memperbaiki hasil yang keliru.'
 ],['Pakai wilayah','Tanpa wilayah',['Tinjau B',3]],[monitors,compare,compare,singleB],channels)
 default:return exercise(s,'Apakah rekamannya masih beredar?',[
  'Korban melaporkan dua salinan rekaman yang disiarkan tanpa izin. Periksa akibat menghentikan satu siaran atau menelusuri keduanya.',
  'Siaran A berhenti. Salinan di saluran B masih dapat didengar. Korban perlu mengetahui status kedua salinan yang dilaporkan.',
  'Petugas menghentikan kedua siaran, menyimpan bukti dengan akses terbatas, lalu memberi tahu korban tentang hasilnya.'
 ],['Hentikan A','Telusuri salinan'],[monitors,monitors,compare],channels)
 }
}
export function radioMaterials(mats){
 sheets(mats,[['deck',1088,321,true],['broadcastA',904,736,true],['broadcastB',904,736,true],['archiveA',800,776],['archiveB',800,776]])
}
export function setRadio(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const motion=i===0?1:i===1?0:.5
 const rig={
  microphone:{x:i===1?.998:0,z:i===1?.656:0},spoolL:{rz:-s*3.677*motion},spoolR:{rz:-s*5.152*motion},boom:{ry:s===2?-.39:.204},
  tapeFileA:{y:i===1&&s===1?.131:0},tapeFileB:{y:i===1&&s===2?.141:0},
  barA:{y:i===1&&s%2?-.87:0},barB:{y:i===1&&s>=2?-.876:0}
 }
 for(let k=0;k<10;k++){
  const active=i===0?(s===1?k<5:s===2?k>=5:k%2):i===3?s>(k<5?0:1):k%3===0
  rig['fader'+k]={y:active?.59+.062*Math.cos(k):.099*(k%3)}
 }
 paint(mats,'deck',({w,h,text,c,rect,center})=>{
  const j=i===0?s:0
  rect(0,0,w,h,'#122328')
  const col=j===1?'#ffc376':'#8ff1c2'
  if(trial.records){
   text(trial.legend[0],51,66,81,col,637)
   text(trial.legend[1],51,226,104,paper,681)
   return
  }
  text(['Pesan suara','Rekaman','Nomor resmi'][j],51,66,81,col,637)
  text(['“Mohon transfer”','“Mohon transfer”','“Saya tidak meminta”'][j],51,226,104,paper,681)
  for(let k=0;k<29;k++){
   const a=9+Math.abs(Math.sin(k*2.088+4*j)*Math.cos(.39*k))*43
   rect(678+k*12,64-a,7,2*a,col)
  }
 })
 record(mats,'archiveA',i===1&&s===3?['Petugas','Laporan 34','Diteruskan','09.15']:['Hak korban','Berkas peraturan','Pengaduan','Diatur'],'file')
 record(mats,'archiveB',i===1&&s===3?['Penyedia','Laporan 34','Diterima','09.21']:['Salinan','Penyedia asing','Permintaan',i===1&&s===2?'Tertunda':'Belum ada'],'file')
 for(const [j,a] of ['A','B'].entries()){
  rig['flag'+a]={sy:i===3&&s<=j?1:0}
  rig['display'+a]={z:trial.records&&s===j+1?.311:0,ry:trial.records&&s&&s!==j+1?(j?.31:-.31):0}
  const key='broadcast'+a
  if(trial.records){record(mats,key,trial.records[j],'dark');continue}
  paint(mats,key,({w,h,c,rect,text,center,line})=>{
   const shade='#9ddfcf',black='#102a30'
   rect(0,0,w,h,black)
   for(let y=0;y<h;y+=8)rect(0,y,w,1,'#54878258')
   if(i===3){
    const on=s<=j
    const col=on?'#ff9876':shade
    center('Saluran '+a,112,107,paper)
    for(let k=0;k<48;k++){
     const v=on?12+Math.abs(Math.sin(1.063*k)*Math.cos(.217*k+5))*115:3
     rect(69+k*16,323-v,11,v*2,col)
    }
    center(on?'Mengudara':'Dihentikan',541,124,col)
    center(j?'Salinan 02':'Salinan 01',655,68,paper,553)
   }else{
    const status=s===0?'Belum diuji':s===1&&j?'Ditolak':s===3&&j?'Ditinjau':'Diterima'
    text('Pemohon '+a,56,96,109,paper,702)
    line(172,shade,54,5)
    for(const [k,[field,value]] of [['Gaji','Rp6 juta'],['Cicilan','Rp1 juta'],['Wilayah',s===2?'Diabaikan':j?'02':'01']].entries()){
     const y=258+k*111
     text(field,56,y,77,shade,535,389)
     text(value,848,y,82,paper,632,432,'right')
    }
    center(status,627,119,status==='Ditolak'?'#ff926c':'#f8cb7c')
   }
  })
 }
 return rig
}
