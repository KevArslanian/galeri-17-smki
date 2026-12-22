import {rich} from './symbols.js'

// Each phrase occurs once in its paragraph. The number selects the matching state of that exhibit.
export const linksByTopic=[
 [
  ['catatan waktu',1,'2 Januari 2026',12],
  ['waktu transaksi',2,'Gambar tanda tangan',3],
  ['alamat pembeli',2,'hak jawab',11],
  ['keadilan',1,'pengaduan',2],
  ['rancangan sistem',1,'mengedarkan rekaman',12]
 ],[
  ['suara sintetis',1,'dipercaya asli',2],
  ['beberapa perusahaan',3,'mengakses bukti',2],
  ['Kode wilayah',1,'Peninjauan manusia',3],
  ['menghentikan peredaran',1,'salinannya',2]
 ],[
  ['kombinasi data',2,'Menghapus nama',1],
  ['instruksi kampus',1,'pemasang iklan',2],
  ['pemenuhan perjanjian',1,'Mengirim iklan',2],
  ['kewajiban penyimpanan',1,'menghentikan pengiriman',2],
  ['penggunaan biometrik',1,'petugas pelindungan data',12]
 ],[
  ['Tokopedia tahun 2020',1,'transfer Meta',3],
  ['waktu akses',1,'akses tanpa hak',2],
  ['pemberitahuan tertulis',1,'kontak pengaduan',2],
  ['pelindungan memadai',1,'pengiriman data',2]
 ],[
  ['Lokasi terakhir',1,'banyak kegiatan',2],
  ['membatalkan kehadiran',2,'skor pengemudi',11],
  ['perkiraan perilaku',1,'penggabungan catatan',3],
  ['dampaknya',2,'penghitung orang',1]
 ],[
  ['bertambahnya pembeli',1,'pembeli dan pedagang',2],
  ['biaya pindah',11,'banyak transaksi',1],
  ['beberapa aplikasi',1,'membawa data',2],
  ['perubahan ongkos',2,'riwayat komisi',1]
 ],[
  ['pihak lain musuh',1,'pengumuman resmi',2],
  ['pengulangan',1,'sumber pertama',6],
  ['penerimaan pesan',1,'dokumen',2],
  ['prosedur penyelesaian',1,'jalur keberatan',2],
  ['Fakta',1,'kesalahan dapat diperbaiki',2]
 ],[
  ['mengurutkan pesan',2,'banyak komentar',1],
  ['peladen di negara lain',1,'layanan dapat dipindahkan',2],
  ['Iklan tampilan',1,'menawarkan ruang',2],
  ['angka gabungan',1,'penerimaan bersih',2],
  ['mengubah urutan berita',1,'kunjungan langsung',2],
  ['riwayat klik',3,'profil individu',2]
 ]
]
const caseTerms=[
 [['membuktikan pesanan','alamat pengiriman'],['kritik atas kebijakan','Laporan'],['daftar hak akses','pemberitahuan'],['unggahan masih tersedia','perubahan jangkauan'],['sumber rekaman','cara video dikenalkan']],
 [['penciptaan gambar','salinan diunggah kembali'],['aplikasi memperoleh data','pemrofilan politik'],['bukti panggilan','persetujuan transfer'],['jenis data yang terungkap','rincian pesan penipuan'],['kesalahan menurut wilayah','hak keberatan'],['hak yang diakui','fitur pengaduan']],
 [['layanan pokok','pilihan terpisah'],['instruksi kampus','mengatur akses'],['Keterbukaan unggahan','Pelatihan model'],['fungsi operasional','pemeriksaan independen'],['memperkirakan minat','menu koreksi']],
 [['Nama peserta','rekam medis'],['pihak luar','pengamanan'],['informasi pemrosesan','pilihan iklan'],['cakupan izin','tujuan politik'],['setelah transfer','lokasi penerima'],['hak warga','data berpindah negara']],
 [['membaca berita','arsip iklan'],['pemantauan kepadatan','identifikasi wajah'],['kebijakan skor','Penutupan akun'],['Kebocoran','pola belanja'],['penggabungan','Prediksi statistik'],['transaksi ganda','jumlah orang yang lewat']],
 [['lebih banyak pilihan','membawa reputasi'],['rencana pengembangan','alasan penutupan'],['hubungan harga dengan biaya','Kenaikan sesudah promo'],['Riwayat yang luas','statistik gabungan'],['keterlihatan berita','situs resmi instansi'],['akses pembeli','akses informasi']],
 [['asal unggahan','kanal resmi'],['akun yang sengaja diikuti','urutan yang ditampilkan'],['jumlah laporan','membedakan kritik dengan ancaman'],['angkanya','periode yang diklaim']],
 [['kunjungan ke situs penerbit','potongan perantara'],['pembeli dan penjual','pemeriksaan independen'],['rujukan media sosial','pembaca langsung'],['Lokasi salinan','memindahkan layanan']]
]
function term(phrase,step){
 const label='Lihat peragaan untuk '+phrase
 return '<button type="button" class="term" data-do="reveal" data-step="'+step+'" aria-controls="experiment" title="'+label+'" aria-label="'+label+'">'+phrase+'</button>'
}
export function annotate(p,text,line){
 const fields=linksByTopic[p.n-1][p.i]
 const phrase=fields[line*2],step=fields[line*2+1]
 return rich(text).replace(phrase,()=>term(phrase,step))
}
export function caseProof(p,text){
 const [first,second]=caseTerms[p.n-1][p.i]
 return rich(text).replace(first,()=>term(first,1)).replace(second,()=>term(second,2))
}
export const examples={
 '1.1':[
  ['UU ITE','UU 11/2008','Perubahan','2016 dan 2024','Untuk membaca ketentuan yang berlaku pada tanggal tertentu, cocokkan naskah awal dengan kedua perubahannya.'],
  ['KUHP','2 Januari 2026','Periksa','Pasal II','Sejumlah ketentuan pidana UU ITE memiliki batas waktu. Periksa tanggal perbuatan dan ketentuan peralihan sebelum memilih pasal.']
 ],
 '1.3':[
  ['Hak jawab','Surat pembaca','Bagian berita','Harga keliru','Pembeli mengirimkan tanggapan atas harga yang diberitakan. Cocokkan dengan bukti transaksi sebelum menanggapi.'],
  ['Koreksi','Catatan redaksi','Harga semula','Rp85.000','Redaksi memeriksa dokumen penawaran dan memperbaiki angka yang salah. Bedakan tindakan redaksi dari tanggapan pembaca.']
 ],
 '1.5':[
  ['Merekam','Contoh percakapan','Penyimpanan','Di perangkat','Dalam ilustrasi ini seseorang menyimpan bukti untuk dirinya. Periksa siapa yang merekam dan dalam keadaan apa.'],
  ['Meneruskan','Salinan rekaman','Penerima','Grup pesan','Orang lain meneruskan berkas ke grup. Periksa bukti pengiriman dan siapa yang melakukannya. Ilustrasi ini terpisah dari perkara di bacaan.']
 ],
 '3.5':[
  ['Kegiatan inti','Catatan kampus','Contoh','Pemantauan','Periksa kegiatan yang sebenarnya, termasuk skala pemantauan serta keteraturannya. Baca syarat pada Pasal 53 bersama putusan MK.'],
  ['Petugas','Pengawasan','Tugas','Memberi saran','Petugas menilai perlunya pemindai wajah. Ia dapat menyarankan penghitung biasa dan mengawasi pelaksanaannya.']
 ],
 '5.2':[
  ['Pukul 08.00','Skor pengemudi','Sesudah menolak','Turun 5 poin','Pengemudi menolak perjalanan karena jalan ditutup. Sistem mengurangi skor tanpa mencatat alasan penolakan.'],
  ['Pukul 08.10','Daftar penerima','Pesanan baru','Tidak masuk','Penurunan skor pengemudi langsung membatasi peluang menerima pesanan. Bandingkan dengan peserta yang memilih keluar dari diskusi.']
 ],
 '6.2':[
  ['Toko lama','Kopi Rona','Ulasan','185','Kopi Rona memiliki 185 ulasan. Biaya yang perlu dipertimbangkan mencakup waktu untuk membangun kembali reputasi di toko baru.'],
  ['Toko baru','Kopi Rona','Ulasan','0','Membuka toko baru tidak dipungut biaya, tetapi riwayat ulasan masih tertinggal di toko lama. Pada topik berikutnya, coba pindahkan produknya.']
 ]
}
