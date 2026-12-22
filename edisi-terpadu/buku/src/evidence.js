const files=[
 [
  ['Kontrak','Pesanan 184','Isi pesanan','Kopi','Catatan kesepakatan membantu memeriksa barang, harga dan waktu transaksi.',
   'Label kirim','Pesanan 184','Alamat','Jl. Sawo 12','Periksa siapa yang menggunakan alamat, untuk tujuan apa, dan sampai kapan.'],
  ['Pernyataan','Teks asli','Sasaran','Kebijakan','Baca kalimat sebelum dan sesudah bagian yang dipersoalkan. Bedakan kritik kebijakan dari tuduhan pribadi.',
   'Laporan','Pengaduan','Pelapor','Pejabat','Cocokkan pihak yang mengadu, bentuk tuduhan dan waktu peristiwa dengan aturan yang berlaku.'],
  ['Akses toko','Catatan akun','Pengguna','10 juta','Angka dalam soal menunjukkan cakupan laporan. Periksa pembatasan akses dan siapa yang dapat mengambil salinan.',
   'Tindak lanjut','Notifikasi','Isi pesan','Perlu dicek','Cari bukti kapan toko memberi tahu pengguna, data mana yang terdampak, dan langkah pemulihannya.'],
  ['Unggahan','Tautan asli','Status','Tersedia','Tulisan masih dapat dibuka lewat tautan langsung. Itu belum menjelaskan apakah pembaca dapat menemukannya.',
   'Hasil pencarian','Jangkauan','Distribusi','Berkurang','Bandingkan urutan penayangan dan dasar perubahan. Cari apakah penulis bisa meminta peninjauan.'],
  ['Berkas video','Versi awal','Sumber','Belum jelas','Periksa rekaman asal dan riwayat penyuntingan sebelum menyimpulkan siapa pembuatnya.',
   'Pengantar','Unggahan','Keterangan','Perlu dicek','Cara pengunggah memperkenalkan video membantu membedakan pengakuan sebagai rekaman asli dari penandaan sebagai reka ulang.']
 ],
 [
  ['Pembuatan','Gambar tiruan','Izin subjek','Tidak ada','Tentukan siapa yang membuat gambar dan apakah orang yang digambarkan pernah mengizinkannya.',
   'Penyebaran','Laporan korban','Tautan','Dibatasi','Simpan bukti secara terbatas. Periksa tindakan penyebar dan tanggapan platform tanpa mengedarkan kembali materi.'],
  ['Akses aplikasi','Data profil','Tujuan awal','Kuis','Periksa keterangan saat data dikumpulkan dan siapa yang diizinkan mengaksesnya.',
   'Penargetan','Kampanye','Tujuan baru','Iklan politik','Telusuri pihak yang menyusun profil pemilih serta cara profil menentukan penerima pesan.'],
  ['Panggilan','Perintah','Transfer','Rp8 miliar','Kemiripan suara belum menjelaskan kewenangan pemberi instruksi. Temukan catatan konfirmasi lewat nomor resmi.',
   'Persetujuan','Pencairan','Pemeriksa','Perlu dicek','Periksa siapa yang menyetujui pencairan, nilai yang disetujui dan prosedur yang berlaku saat itu.'],
  ['Data terjual','Identitas','Rincian','Transaksi','Catat jenis data yang terungkap beserta waktu kejadian. Jangan menambah kategori data tanpa bukti.',
   'Aduan','Penipuan','Waktu','Sesudahnya','Cocokkan rincian yang diketahui penipu dengan laporan. Urutan waktu saja belum membuktikan sumber data.'],
  ['Permohonan','Skor','Faktor','Wilayah','Bandingkan dua pengajuan dengan penghasilan dan cicilan yang sama. Ubah hanya wilayah tempat tinggal.',
   'Keberatan','Peninjauan','Wewenang','Perlu dicek','Periksa apakah petugas dapat memperbaiki data dan mengubah keputusan atau hanya membacakan hasil.'],
  ['Aturan','Ketentuan','Hak pengguna','Ada','Periksa tindakan dan pelaku yang sudah dicakup aturan sebelum menyatakan ada kekosongan hukum.',
   'Penanganan','Proses aduan','Status','Tertunda','Cari tahap yang tertunda. Akses bukti dan pembagian tugas dapat menghambat penyelesaian walaupun hak sudah diatur.']
 ],
 [
  ['Formulir awal','Satu pilihan','Layanan','Wajib','Periksa apakah seseorang dapat memakai layanan utama tanpa menerima penawaran dari sponsor.',
   'Formulir uji','Terpisah','Promosi','Opsional','Pada rancangan pembanding, warga dapat menolak promosi dan tetap menyelesaikan pendaftaran.'],
  ['Kontrak jasa','Ruang kerja','Tujuan','Penyimpanan','Cari pihak yang menentukan tujuan penyimpanan dan batas instruksi kepada penyedia.',
   'Catatan akses','Pelaksanaan','Izin baca','Perlu dicek','Bandingkan hak akses aktual dengan kontrak. Telusuri siapa yang memberi dan mengawasi izin itu.'],
  ['Unggahan','Profil sosial','Akses','Publik','Catat konteks unggahan ketika pemilik foto membagikannya.',
   'Penggunaan ulang','Pelatihan','Tujuan','Model AI','Periksa dasar penggunaan untuk pelatihan dan cara pemilik foto mengajukan permintaan atas datanya.'],
  ['Pelaksana','Badan publik','Tugas','Program','Tentukan siapa yang memilih data dan memutuskan penggunaannya untuk program tersebut.',
   'Pengawas','Aduan warga','Hubungan','Perlu dicek','Periksa apakah pemeriksa aduan dapat menilai dan mengoreksi keputusan pelaksana secara mandiri.'],
  ['Profil akun','Rekomendasi','Minat','Perkiraan','Cari data yang digunakan untuk menyimpulkan minat. Bedakan informasi yang diisi sendiri dan perkiraan aplikasi.',
   'Hak pengguna','Permintaan','Koreksi','Perlu diuji','Uji jalur koreksi dengan contoh riwayat yang keliru. Periksa apakah hasil rekomendasi berubah setelah diperbaiki.']
 ],
 [
  ['Laporan 2021','BPJS Kesehatan','Identitas','Dilaporkan','Catat jenis informasi yang disebut dalam laporan dan siapa pengelolanya.',
   'Jenis data','Catatan medis','Status','Belum pasti','Informasi identitas dan rekam medis memerlukan bukti masing-masing. Hindari menyamakan keduanya.'],
  ['Kejadian 2020','Tokopedia','Akses','Pihak luar','Periksa tindakan pihak luar berdasarkan bukti yang tersedia dan aturan pada waktu kejadian.',
   'Pengelolaan','Toko daring','Pelindungan','Perlu diuji','Telusuri pengaturan akses dan respons pengelola. Pisahkan pembahasan risiko dengan penilaian hukum pada tahun kejadian.'],
  ['Layanan','Prancis 2019','Akun','Pendaftaran','Tentukan tujuan yang dipahami seseorang saat mendaftar.',
   'Iklan','Personalisasi','Pilihan awal','Perlu dicek','Periksa keterangan yang tersedia sebelum pengguna menentukan apakah riwayatnya boleh dipakai untuk menyesuaikan iklan.'],
  ['Aplikasi','Kuis','Data','Profil','Cari pembatasan akses yang ditetapkan platform ketika aplikasi memperoleh data pengguna.',
   'Kampanye','Tujuan baru','Pemakaian','Iklan politik','Periksa pihak yang meneruskan data, pihak yang membuat profil politik dan penerima hasilnya.'],
  ['Pengirim','Meta 2023','Asal','Uni Eropa','Identifikasi pengirim serta alasan pemindahan data dalam perkara di Irlandia.',
   'Penerima','Lokasi tujuan','Negara','Amerika Serikat','Bandingkan pelindungan di tujuan dan cara warga meminta pemulihan. Bedakan perkara asing ini dari aturan Indonesia.'],
  ['Warga','Pelindungan','Kepentingan','Pemulihan','Pilih satu kasus dan cari informasi yang dibutuhkan warga untuk memulihkan kerugian.',
   'Pengelola','Transfer','Kepentingan','Operasional','Bandingkan kebutuhan operasional pengelola dengan hak warga dan kemampuan lembaga untuk mengawasi pemrosesan.']
 ],
 [
  ['Aktivitas','Riwayat baca','Isi','Berita','Periksa tujuan awal pencatatan dan penjelasan yang diterima pembaca.',
   'Iklan','Pemilihan','Sasaran','Pemilih','Cari pihak yang mengubah riwayat baca menjadi kelompok sasaran iklan politik.'],
  ['Pemantauan','Lokasi','Ruang','Publik','Tentukan tujuan yang dapat diukur, misalnya menghitung kepadatan di satu pintu.',
   'Identifikasi','Wajah','Sasaran','Peserta','Bandingkan jumlah orang yang terpantau dengan kebutuhan mengenali individu. Uji pilihan yang mengumpulkan lebih sedikit data.'],
  ['Riwayat kerja','Pengemudi','Skor','Menurun','Cari tahu mengapa pengemudi menolak setiap pesanan. Penutupan jalan dapat menjelaskan perubahan yang terlihat pada skor.',
   'Keputusan','Akun','Status','Ditutup','Periksa apakah pengemudi bisa melihat alasan, melampirkan bukti, dan meminta pemulihan akun.'],
  ['Kebocoran','Data korban','Kejadian','Awal','Pisahkan peristiwa pengungkapan data dari penggunaan setelahnya.',
   'Kontak','Pemantauan','Frekuensi','Berulang','Buat urutan waktu dan cocokkan perubahan informasi yang diketahui penghubung pada setiap kesempatan.'],
  ['Data awal','Rekaman kamera','Sumber lain','Media sosial','Periksa kecocokan identitas pada rekaman kamera, akun media sosial, dan data penduduk. Mengapa ketiganya perlu digabung?',
   'Prediksi','Daftar risiko','Hasil','Dugaan','Periksa kesalahan penetapan, dampaknya pada warga, dan cara mereka membantah hasil.'],
  ['Fungsi','Layanan','Tujuan','Operasional','Pilih fungsi tertentu dan tentukan data minimum yang dibutuhkan agar fungsi itu berlangsung.',
   'Pembanding','Pilihan lain','Cara','Agregasi','Periksa apakah hitungan gabungan dapat memenuhi tujuan tanpa menyimpan riwayat masing-masing orang.']
 ],
 [
  ['Pembeli','Manfaat','Pilihan','Bertambah','Periksa manfaat tambahan bagi pembeli ketika lebih banyak penjual bergabung.',
   'Pedagang','Hambatan','Ulasan','Tertinggal','Periksa kemungkinan pedagang memakai beberapa layanan dan membawa reputasinya ke penyedia lain.'],
  ['Sebelum dibeli','Rencana','Produk','Rintisan','Cari kemungkinan produk bersaing secara mandiri berdasarkan rencana dan perkembangan yang tercatat.',
   'Setelah dibeli','Keputusan','Produk','Dihentikan','Bandingkan alasan penghentian dengan kemungkinan penggabungan fungsi atau kesulitan bisnis yang lain.'],
  ['Masa promosi','Harga','Dibanding biaya','Perlu diuji','Bandingkan tarif dengan biaya dan lama subsidi. Diskon saja tidak menjawab pertanyaan dalam kasus.',
   'Tarif baru','Pesaing keluar','Tarif','Naik','Periksa apakah kenaikan memungkinkan pengelola menutup kerugian dan apakah pesaing baru masih bisa masuk.'],
  ['Pengelola','Riwayat beli','Akses','Eksklusif','Identifikasi bagian data yang memberi keunggulan dan kemungkinan memperolehnya lewat cara lain.',
   'Akses pesaing','Pembanding','Bentuk','Agregat','Uji apakah data gabungan cukup untuk kebutuhan tersebut tanpa mengungkap identitas pembeli.'],
  ['Saluran utama','Informasi','Penyedia','Satu platform','Tentukan layanan publik yang bergantung pada keputusan penyedia.',
   'Jalur lain','Akses warga','Situs resmi','Perlu diuji','Periksa apakah warga tetap dapat menemukan informasi sejak perubahan aturan distribusi.'],
  ['Pasar','Sebaran','Penyedia','Dominan','Teliti pengaruh penyedia terhadap persyaratan bagi penerbit dan pedagang.',
   'Informasi','Urutan','Sumber tampil','Perlu dicek','Bandingkan berita yang masih dapat ditemukan melalui pencarian langsung dan melalui rekomendasi.']
 ],
 [
  ['Pesan kelas','Kiriman','Kabar','Ujian batal','Catat pengirim pertama yang bisa ditelusuri, tanggal dan sumber yang disebut.',
   'Surat kampus','Dokumen','Keterangan','Kelas B','Periksa ruang lingkup surat. Perpindahan satu kelas belum mendukung klaim pembatalan seluruh ujian.'],
  ['Pilihan pribadi','Riwayat','Pilihan','Diikuti','Lihat akun yang sengaja diikuti dan jenis berita yang dipilih pembaca.',
   'Saran aplikasi','Beranda','Urutan','Otomatis','Bandingkan pilihan pembaca dengan urutan yang ditentukan aplikasi sebelum menilai pengaruh keduanya.'],
  ['Laporan','Jumlah','Pelapor','Banyak','Telusuri alasan pelaporan yang dapat dibuktikan. Banyaknya laporan mengacu pada unggahan yang sama.',
   'Isi unggahan','Pemeriksaan','Objek','Kritik','Cocokkan isi lengkap dengan aturan yang disebutkan dan periksa kesempatan penulis untuk mengajukan keberatan.'],
  ['Angka','Pernyataan','Angka asli','Tersedia','Periksa satuan dan nilai pembanding yang diperlukan untuk mengartikan angka.',
   'Konteks','Keterangan','Periode','Tidak tampil','Cari periode dan pemberi dana iklan. Nilai dampak penghilangan keterangan tersebut pada kesimpulan pembaca.']
 ],
 [
  ['Kunjungan','Portal berita','Pembaca','Naik','Samakan periode laporan dan pisahkan kunjungan langsung dari kunjungan melalui platform.',
   'Penerimaan','Iklan','Pendapatan','Turun','Periksa tayangan berbayar, tarif dan potongan perantara sebelum menilai kinerja redaksi.'],
  ['Pelaku lelang','Peserta','Pembeli','Penjual','Periksa pihak yang mewakili pembeli dan penjual serta biaya yang dikenakan masing-masing.',
   'Pengukuran','Pemeriksa','Penyedia','Sama','Cari catatan pembanding yang dapat diuji tanpa mengandalkan laporan operator lelang saja.'],
  ['Platform','Urutan','Rujukan','Turun','Bandingkan jumlah rujukan sebelum dan sesudah perubahan urutan berita.',
   'Kanal penerbit','Akses','Langsung','Situs berita','Periksa jumlah kunjungan langsung dan halaman yang masih bisa dibuka pembaca tanpa berlangganan.'],
  ['Penyimpanan','Salinan','Lokasi','Dalam negeri','Pastikan ada salinan yang lengkap dan masih dapat digunakan.',
   'Kendali','Layanan','Penyedia','Tunggal','Uji apakah pengelola dapat membuka dan memindahkan salinan tanpa bantuan penyedia lama.']
 ]
]
export function file(p){
 const a=files[p.n-1][p.i]
 return [a.slice(0,5),a.slice(5)]
}

// Each pair poses a narrower question the two exhibits can help answer.
export const inquiries=[
 [
  ['Untuk apa alamat dicatat?','Pisahkan isi kesepakatan pembelian dari keterangan yang diperlukan kurir. Aturan mana yang perlu Anda baca untuk masing-masing tujuan?','Alamat paket'],
  ['Siapa yang menjadi sasaran kritik?','Cocokkan isi pernyataan dengan pihak yang melapor. Catat bagian pernyataan yang masih perlu dibaca secara utuh.','Sasaran kritik'],
  ['Kapan pengguna diberi tahu?','Telusuri apa yang diketahui toko tentang akses ke akun dan informasi yang kemudian disampaikan kepada pengguna.','Waktu laporan'],
  ['Masih bisakah tulisan ditemukan?','Coba bedakan pengalaman pembaca yang memiliki tautan dengan orang yang memakai kolom pencarian.','Jangkauan'],
  ['Bagaimana video diperkenalkan?','Telusuri asal rekaman dan cara pengunggah menjelaskannya kepada penonton. Tentukan bukti apa yang belum tersedia.','Asal video']
 ],[
  ['Siapa yang menyebarkan gambar?','Pisahkan tindakan pembuat gambar dari tindakan orang yang menyebarkannya. Catat permintaan korban yang harus didahulukan.','Izin gambar'],
  ['Kapan tujuan pemakaian berubah?','Bandingkan keperluan aplikasi pada saat pendaftaran dengan tujuan pengelola kampanye.','Profil pemilih'],
  ['Siapa yang menyetujui pencairan?','Ikuti permintaan transfer hingga uang keluar. Pada tahap mana petugas dapat menghubungi komisaris melalui nomor resmi?','Transfer dana'],
  ['Apa yang diketahui penipu?','Cari kesamaan antara data yang dijual dan keterangan yang disebutkan penipu ketika menghubungi korban.','Data transaksi'],
  ['Dapatkah keputusan dikoreksi?','Telusuri pengaruh wilayah tempat tinggal terhadap skor dan kewenangan petugas saat menerima keberatan.','Skor kredit'],
  ['Mengapa aduan masih tertunda?','Temukan hak yang sudah diatur. Bandingkan dengan tahap penanganan yang belum dapat dijalankan petugas.','Nasib aduan']
 ],[
  ['Bolehkah promosi ditolak?','Cari cara mendaftar tanpa menyetujui promosi pada masing-masing formulir. Apa akibat dari perbedaan pilihan itu?','Izin promosi'],
  ['Siapa boleh membuka berkas?','Bandingkan pekerjaan yang diminta dalam kontrak dengan akses yang diberikan kepada penyedia penyimpanan.','Batas akses'],
  ['Untuk apa pemilik mengunggah foto?','Telusuri perubahan dari menampilkan foto profil ke penggunaan foto dalam pelatihan model.','Tujuan foto'],
  ['Siapa yang memeriksa aduan?','Cari hubungan antara badan yang menjalankan program dan pihak yang menilai pengaduan warga tentang program itu.','Peran negara'],
  ['Bagaimana memperbaiki perkiraan?','Profil akun dipakai untuk menentukan rekomendasi. Periksa cara pemilik akun mengetahui dan membetulkan isinya.','Koreksi profil']
 ],[
  ['Data apa yang sudah terkonfirmasi?','Pisahkan laporan tentang identitas peserta dari dugaan tentang isi rekam medis. Tandai bagian yang memerlukan bukti tambahan.','Data peserta'],
  ['Apa yang harus dijaga pengelola?','Cocokkan tahun kejadian dengan aturan yang berlaku saat itu. Bedakan tindakan pihak luar dari tugas pengelola.','Akun pembeli'],
  ['Pilihan apa yang dilihat pendaftar?','Ikuti pendaftaran akun hingga pengaturan iklan. Cari tempat layanan menjelaskan tujuan personalisasi kepada pengguna.','Pilihan iklan'],
  ['Ke mana data profil diteruskan?','Catat pihak yang memperoleh akses pertama kali, lalu telusuri siapa yang menentukan pemakaian profil untuk iklan politik.','Data kuis'],
  ['Negara mana yang menerima salinan?','Cocokkan negara asal dan tujuan. Tentukan dokumen yang diperlukan untuk menilai pelindungan di tempat penerima.','Transfer data'],
  ['Kepentingan siapa yang dilindungi?','Pilih satu dari lima kasus tadi. Tunjukkan akibatnya bagi warga dan bagi penyelenggara yang mengirim data.','Hak warga']
 ],[
  ['Mengapa pemilih melihat iklan ini?','Hubungkan berita yang dibaca dengan pemilihan penerima iklan. Apa yang dijelaskan kepada pembaca saat riwayatnya dicatat?','Iklan politik'],
  ['Perlukah peserta dikenali?','Bedakan pemantauan keramaian dari pencocokan wajah. Jelaskan informasi apa yang diperlukan untuk masing-masing tujuan.','Wajah peserta'],
  ['Apa penyebab skor turun?','Cari kejadian yang memengaruhi skor pengemudi sebelum menilai keputusan penutupan akun.','Akun ditutup'],
  ['Kapan pemantauan dimulai?','Urutkan kejadian pertama dan kontak berikutnya. Cari tanda bahwa pihak lain terus mengikuti kegiatan korban.','Pola belanja'],
  ['Apa yang sudah terbukti?','Bedakan kegiatan yang terekam dari kesimpulan yang ditarik sistem tentang seseorang.','Skor risiko'],
  ['Data apa yang cukup?','Pilih satu tujuan layanan. Bandingkan informasi yang dibutuhkan saat memakai data per orang dan saat memakai jumlah keseluruhan.','Batas catatan']
 ],[
  ['Dapatkah pedagang pindah?','Bandingkan keuntungan yang dirasakan pembeli dengan biaya yang ditanggung penjual ketika berpindah toko.','Ulasan toko'],
  ['Apa rencana sebelum pembelian?','Temukan bukti tentang kesiapan produk rintisan dan alasan penghentiannya setelah akuisisi.','Akuisisi'],
  ['Kapan tarif mulai naik?','Susun urutan promosi, keluarnya pesaing, dan perubahan tarif. Tentukan informasi biaya yang masih harus dicari.','Harga promo'],
  ['Siapa yang dapat membaca riwayat?','Nilai perbedaan manfaat catatan belanja per orang dan ringkasan penjualan bagi pesaing.','Data pembeli'],
  ['Dapatkah warga mengakses langsung?','Coba telusuri cara warga menerima pengumuman resmi saat penyedia utama membatasi jangkauannya.','Akses berita'],
  ['Sumber mana yang terlihat?','Hubungkan jumlah penyedia dengan cara mereka menentukan urutan informasi. Cari bukti tentang pilihan yang tersisa bagi warga.','Akses pasar']
 ],[
  ['Kelas mana yang dimaksud?','Bandingkan cakupan pesan yang beredar dengan kelas yang tercantum pada surat kampus.','Kabar ujian'],
  ['Siapa memilih isi beranda?','Pisahkan akun yang diikuti sendiri dari kiriman yang disarankan aplikasi. Apa yang dapat diubah oleh pembaca?','Isi beranda'],
  ['Apa yang sebenarnya dilaporkan?','Bandingkan jumlah aduan dengan isi kritik. Tentukan apa yang harus dibaca petugas sebelum mengambil keputusan.','Aduan massal'],
  ['Periode mana yang dibandingkan?','Periksa angka pada unggahan, lalu cari rentang waktu dan pihak yang membiayai iklan tersebut.','Periode iklan']
 ],[
  ['Apa yang menghasilkan pendapatan?','Bandingkan catatan kunjungan dengan penerimaan iklan. Informasi apa lagi yang diperlukan untuk menghubungkan keduanya?','Biaya iklan'],
  ['Siapa yang mengukur hasil lelang?','Catat pihak yang membantu pembeli dan penjual. Periksa siapa yang dapat menguji hasil pengukuran secara mandiri.','Hasil lelang'],
  ['Dari mana pembaca datang?','Telusuri dua cara mencapai artikel yang sama. Apa yang masih bisa dilakukan penerbit ketika rekomendasi berkurang?','Asal pembaca'],
  ['Siapa yang dapat membuka salinan?','Cocokkan lokasi penyimpanan dengan kemampuan pengelola memindahkan dan membuka berkas tanpa bantuan penyedia semula.','Akses arsip']
 ]
]
