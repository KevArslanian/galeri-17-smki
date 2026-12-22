import * as T from 'three'
import {canvasMap,update} from './workshop.js'
export function stock(mats,key,w,h,lit=false){
 const map=canvasMap(w,h)
 const face=lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.83,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.155})
 face.userData.decal=true
 mats[key]=face
}
export const ink='#192627',green='#145448',red='#a12a17',paper='#fffcf2',slate='#475758',mustard='#e8b246'
export function paint(mats,key,fn,time){
 const mat=mats[key]
 if(!mat)return
 if(mats.queue&&!key.startsWith('ink')){
  const at=time??(key==='journey'?.72:key==='phone'?.229:key==='bill'?.309:key==='fee'||key.startsWith('amount')?.626:key.startsWith('ticket')?.108:.391)
  mats.queue.push([at,()=>paint(mats,key,fn)])
  return
 }
 update(mat.map,(c,w,h)=>{
  function rect(x,y,w,h,color,r=0){
   c.fillStyle=color
   c.beginPath()
   if(r)c.roundRect(x,y,w,h,r)
   else c.rect(x,y,w,h)
   c.fill()
  }
  function text(s,x,y,size,color=ink,weight=620,width=w-x*2,align='left',family='Index'){
   c.textAlign=align
   c.textBaseline='middle'
   c.font=weight+' '+size+'px '+family
   c.fillStyle=color
   c.fillText(s,x,y,width)
  }
  function center(s,y,size,color=ink,weight=670,width=w*.87,family='Index'){
   text(s,w/2,y,size,color,weight,width,'center',family)
  }
  function line(y,color=slate,inset=36,dh=3){rect(inset,y,w-2*inset,dh,color)}
  function code(x,y,w,h,color=ink,seed=51){
   let i=0
   while(i<w){
    seed=(seed*2651+23)%32681
    const b=3+(seed%11)
    rect(x+i,y,b,h,color)
    i+=b+4+seed%8
   }
  }
  rect(0,0,w,h,paper)
  fn({c,w,h,rect,text,center,code,line})
 })
}
export function register(mats){
 stock(mats,'ticketA',760,1110)
 stock(mats,'ticketB',760,1110)
 stock(mats,'phone',800,1620,true)
}
function receipt(mats,key,[heading,first,second,ref,foot,color=ink]){
 paint(mats,key,({w,h,rect,text,center,code,line,c})=>{
  rect(0,0,w,h,'#f8f4e7')
  center('RONA   /   184',87,56,ink,690,w-114,'monospace')
  line(150)
  center(heading,248,103,ink,750)
  c.setLineDash([13,12]);c.strokeStyle=ink;c.lineWidth=5
  for(const y of [332,759]){
   c.beginPath();c.moveTo(44,y);c.lineTo(w-44,y);c.stroke()
  }
  center(first,439,76,ink,515)
  center(second,599,122,color,755)
  center(ref,702,54,slate,555)
  code(95,813,w-190,104,ink,first.length*61)
  center(foot,986,59,ink,605)
 })
}
export function order(mats,i,state){
 const privacy=i===4
 const shared=state===0||state===2
 const done=state>=2
 const regular=[
  [['Penawaran','Harga awal','Rp85.000','Saat konfirmasi','14.07   /   184'],['Tagihan','Total bayar','Rp95.000','Sesudah konfirmasi','14.08   /   184',red]],
  [['Foto layar','Pesanan 184','Rp85.000','Waktu tidak terlihat','Salinan layar'],['Catatan toko','Harga disetujui','Rp85.000','Pukul 14.07','Pesanan 184',green]],
  [['Kontrak','Barang','Kopi','1 bungkus','Rp85.000'],['Pengiriman','Penerima','No. 12','Jalan Sawo','Yogyakarta']],
  [['Penagihan','Proses otomatis','Rp95.000','Pesanan 184','14.08'],['Keberatan','Harga awal','Rp85.000','Selisih Rp10.000','Ditinjau',red]],
  [['Kurir','Alamat kirim','Jl. Sawo 12','Yogyakarta','Terkirim',green],shared?['Mitra iklan','Riwayat belanja','Kopi','Pesanan 184','Terkirim',red]:['Mitra iklan','Riwayat belanja','Tidak dikirim','Tanpa salinan','Izin nonaktif',green]]
 ][i]
 receipt(mats,'ticketA',regular[0])
 receipt(mats,'ticketB',regular[1])
 paint(mats,'phone',({w,h,rect,text,center,line,c})=>{
  rect(0,0,w,h,'#f9f6ed')
  rect(0,0,800,276,green)
  if(i!==1)text('14.07',44,52,44,paper,640)
  center('Toko Rona',172,109,paper,670,690,'Folio')
  for(let j=0;j<4;j++)rect(581+22*j,66-8*(j+1),14,10+8*j,paper)
  rect(692,36,62,29,paper,5);rect(698,41,51,19,green,3);rect(701,43,36,15,paper)
  text('Pesanan 184',48,370,94,ink,720)
  line(453,'#b4ada0')
  rect(51,521,157,206,'#d57a3f',13)
  rect(56,549,147,18,'#713518')
  rect(51,581,157,97,paper)
  text('KOPI',131,631,46,ink,850,143,'center')
  text('Kopi',256,568,84,ink,654,476)
  text('Rp85.000',256,675,87,ink,714,470)
  line(799,'#b4ada0')
  if(i===1){
   rect(0,0,800,98,ink)
   center('Foto layar',53,51,paper)
   text('Waktu',46,943,67,slate)
   text('Tidak terlihat',46,1076,81,red)
   rect(0,1244,w,h-1244,ink)
   center('Pesanan 184',1405,78,paper)
   return
  }
  if(privacy){
   text('Kirim riwayat',46,910,76,ink,627)
   text('ke mitra iklan',46,1002,76,ink,627)
   rect(564,918,192,105,shared?green:'#767b77',58)
   text(shared?'Aktif':'Nonaktif',46,1128,76,shared?green:red,760)
  }else{
   text(i===3?'Status tagihan':'Pengiriman',46,921,76)
   text(i===3?'Rp95.000':'Jl. Sawo 12',46,1061,93,i===3?red:green,740)
  }
  rect(47,1271,706,191,done?'#233631':red,16)
  center(privacy?(done?'Terkirim':'Kirim pesanan'):['Lihat tagihan','Catatan toko','Rincian','Pengaduan'][i],1365,87,paper,655,624)
  rect(272,1568,256,16,ink,8)
 })
}
export function shopFile(mats,p,records,step){
 for(const [j,[name,title,field,value]] of records.entries()){
  paint(mats,'ticket'+(j?'B':'A'),({w,h,rect,center,line,code})=>{
   center((p.k===0?'Bacaan':'Kasus')+' 1.'+(p.i+1),84,60,ink,637)
   line(143);center(name,246,102,green,756)
   center(title,377,74,ink,534)
   line(470)
   center(field,566,73,ink,530)
   center(value,714,109,red,698)
   code(110,839,w-220,93,ink,name.length*21)
   center('Ilustrasi',1013,51,ink,545)
  })
 }
 paint(mats,'phone',({w,rect,center,line,text})=>{
  rect(0,0,w,441,green)
  center('Periksa bukti',164,96,paper,672,718,'Folio')
  center((p.k===0?'Bacaan':'Kasus')+' 1.'+(p.i+1),302,69,paper)
  records.forEach(([label,topic],j)=>{
   const top=560+460*j
   if(step===j+1)rect(0,top-96,800,407,'#efdcbb')
   text('0'+(j+1),44,top,61,red)
   text(label,44,top+111,94)
   text(topic,44,top+226,71,slate)
   line(top+317)
  })
  center('Ilustrasi untuk latihan',1493,59,slate,550)
 })
}
