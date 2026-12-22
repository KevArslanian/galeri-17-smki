import {ink,green,red,paper,slate,paint} from './print.js'
import {sheets,exercise,pair,record} from './papers.js'
const stalls=[-3.998,3.159,9.034,-3.767,1.375,.902,37.41,2.389,1.346]
const buyers=[-3.303,3.62,8.896,-3.79,1.347,.856,38.447,2.395,1.344]
const shelves=[2.392,2.423,6.803,3.085,1.899,.196,39.162,2.68,1.232]
const ranking=[2.68,2.152,6.193,3.115,1.93,.196,39.167,1.94,1.255]
const stores=[-8.611,2.99,6.633,-9.343,1.717,.076,38.349,2.284,1.437]
const moving=[-8.796,2.221,6.014,-9.326,1.955,.105,39.864,1.982,1.359]
const cash=[8.44,3.582,6.24,9.411,2.619,-.079,38.09,1.971,1.473]
const bill=[8.69,3.095,6.081,9.474,2.624,.001,38.962,1.686,1.476]
const recordsView=[8.482,3.472,6.837,9.272,2.65,.989,36.879,2.712,1.387]
const billA=[7.81,3.113,4.927,8.161,2.653,.666,41.798,1.955]
const billB=[9.725,3.057,5.124,10.485,2.646,1.107,40.848,1.942]
const money=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')
export function market(i,s,records){
 if(records)return pair(records,s,[recordsView,billA,billB],{billA:1,billB:2,stallA:1,stallB:2})
 switch(i){
 case 0:return exercise(s,'Mengapa penjual baru tertarik?',[
  'Kopi Rona masih menjadi satu-satunya penjual. Tambah jumlah pembeli lalu buka kios kedua. Amati pilihan yang tersedia bagi pembeli.',
  'Ada lebih banyak pembeli di pasar, tetapi mereka masih hanya bisa membeli kopi. Keramaian memberi penjual buah alasan untuk membuka kios.',
  'Buah Segar ikut berjualan. Pembeli kini bisa membeli kopi dan buah di pasar yang sama. Tambahan pilihan dapat menarik pembeli lain.'
 ],['Tambah pembeli','Buka kios kedua',['Awal',0]],[stalls,buyers,stalls],{buyer0:1,buyer1:2,curtain:2,shops:s===0?1:2})
 case 1:return {...exercise(s,'Produk mana yang muncul pertama?',[
  'Kopi berada di urutan kedua. Bandingkan angka penjualan dan harga pada tiap rak. Pilih cara menyusun etalase.',
  'Kopi terjual 32 bungkus dan naik ke posisi pertama. Urutan ini memberi kopi lebih banyak kesempatan untuk dilihat pembeli berikutnya.',
  'Kakao seharga Rp12.000 menempati posisi pertama. Semua barang dan harga tetap sama. Yang berubah hanya aturan pengurutan.'
 ],['Paling laris','Termurah',['Awal',0]],[shelves,ranking,ranking],{goods0:0,goods1:1,goods2:2,ranking:s===1?2:1}),duration:1193}
 case 2:return exercise(s,'Apa yang tertinggal saat pindah?',[
  'Kopi Rona memiliki 185 ulasan di Pasar Lama. Pindahkan produknya lalu lihat apakah pembeli di Pasar Baru dapat memeriksa ulasan tersebut.',
  'Produk sudah pindah, tetapi 185 ulasan tertinggal di Pasar Lama. Pembeli baru belum bisa melihat riwayat itu. Penjual perlu waktu membangun reputasi.',
  'Dalam uji ini pemindahan ulasan diizinkan dan asal ulasannya dapat diperiksa. Pembeli di Pasar Baru bisa membaca salinan dari 185 ulasan sebelumnya.'
 ],['Pindahkan produk','Salin ulasan',['Awal',0]],[stores,moving,stores],{sellerA:0,sellerB:1,sellerPack:s?0:1,slipsA:2,slipsB:1})
 default:return exercise(s,'Berapa yang diterima penjual?',[
  'Nilai transaksi Rp100.000. Bandingkan dua tarif komisi pada mesin kasir. Penjual hanya membayar komisi.',
  'Dengan komisi 8%, platform menerima Rp8.000. Penjual menerima Rp92.000. Periksa biaya lain sebelum menilai apakah penjual diuntungkan.',
  'Komisi 15% mengurangi penerimaan penjual menjadi Rp85.000. Selisih Rp7.000 dari tarif 8% belum menjelaskan dampaknya terhadap harga jual.'
 ],['Komisi 8%','Komisi 15%',['Tanpa komisi',0]],[cash,bill,bill],{rate0:0,rate1:1,rate2:2,invoice:s===1?2:1,coins0:1,coins1:2})
 }
}
export function marketMaterials(mats){
 sheets(mats,[['tag0',913,304],['tag1',913,304],['tag2',913,304],['ranking',1366,161],['reviewsA',914,237],['reviewsB',914,237],['fee',942,685],['amount0',581,356],['amount1',581,356],['stallA',783,922],['stallB',783,922]])
}
export function setMarket(room,mats,p,s,trial,topic){
 const i=trial.records?-1:topic
 const j=k=>i===k?s:0
 const rate=[0,8,15][j(3)]
 const rig={
  curtain:{shutter:j(0)===2?1:0},
  sellerPack:{x:j(2)?2.749:0,arc:.248},
  slipsB:{s:j(2)===2?1:0,x:j(2)===2?0:-2.773,arc:.216},listingA:{s:j(2)?0:1},listingB:{s:j(2)?1:0},
  coins0:{sy:(100-rate)/100},coins1:{sy:rate/100},
  caseCards:{s:trial.records?1:0},billA:{z:s===1?.202:0,y:s===1?.361:0},billB:{z:s===2?.278:0,y:s===2?.361:0},invoice:{sy:trial.records?0:1}
 }
 for(let k=0;k<4;k++){
  const open=k<(j(0)===2?4:j(0)?3:1)
  const both=j(0)===2&&!room.parts.buyer1.userData.open||!j(0)&&room.parts.buyer3.userData.open
  const delay=both?[0,0,.18,.37]:[0,0,.284,.115]
  const length=both?[1,.424,.36,.63]:[1,.821,.711,.885]
  rig['buyer'+k]={walk:'line'+k,open,wait:open?delay[k]:1-delay[k]-length[k],duration:length[k]}
 }
 const order=[[0,1,2],[1,0,2],[1,2,0]][j(1)]
 const front=j(1)||((room.parts.goods2.position.y-room.parts.goods2.userData.rest.y)>1?2:1)
 const goods=[['Teh',18,18000],['Kopi',32,85000],['Kakao',9,12000]]
 for(const [k,[title,sales,price]] of goods.entries()){
  const y=(k-order[k])*1.015
  const active=order[k]===0&&j(1)!==0
  const object=room.parts['goods'+k]
  rig['goods'+k]={y,swing:Math.abs(object.position.y-object.userData.rest.y-y)<.003?0:k===front?1.146:k===0?0:-1.189}
  rig['rate'+k]={z:k===j(3)?-.063:0}
  paint(mats,'tag'+k,({w,h,text,rect,line})=>{
   rect(0,0,w,h,active?'#ffe0a0':'#fcefce')
   text(title,49,89,114,active?red:ink,745,320,'left','Folio')
   text(money(price),w-42,92,90,ink,644,462,'right')
   line(166,'#9f885e',45,3)
   text(sales+' terjual',49,231,85,green,592)
  })
 }
 paint(mats,'ranking',({rect,center,w,h})=>{
  rect(0,0,w,h,'#16463f')
  center(['Etalase Pasar Pagi','Paling laris','Harga terendah'][j(1)],84,93,paper,714,w*.877,'Folio')
 })
 for(const [k,key] of ['A','B'].entries()){
  if(trial.records)record(mats,'stall'+key,trial.records[k],k?'file':'green')
  paint(mats,'reviews'+key,({rect,center,w,h})=>{
   rect(0,0,w,h,'#faebc7')
   center(k&&j(2)!==2?'0 ulasan':'185 ulasan',119,139,k&&j(2)!==2?red:green)
  })
  paint(mats,'amount'+k,({rect,center,w,h})=>{
   center(k?'Platform':'Penjual',92,85,slate,630)
   center(money((k?rate:100-rate)*1000),224,107,k?red:green,756)
  })
 }
 paint(mats,'fee',({w,h,text,line,center})=>{
  center('Pasar Pagi',81,93,green,687,w*.87,'Folio')
  line(153,ink,52)
  for(const [k,[label,value]] of [['Harga',100000],['Komisi '+rate+'%',rate*1000],['Diterima',100000-rate*1000]].entries()){
   const y=258+k*142
   text(label,55,y,77,ink,602,351)
   text(money(value),w-61,y,83,k===1?red:green,719,491,'right')
  }
  line(622,ink,52)
 })
 return rig
}
