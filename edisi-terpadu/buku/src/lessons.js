import {rich} from './symbols.js'
import {annotate} from './notes.js'

const lessons={
 '1.1':{
  title:'Apakah pembeli menyetujui kenaikan Rp10.000?',
  subject:'Dua struk Toko Rona',
  signs:[['Pesanan 184','Dua harga'],['Pukul 14.07','Rp85.000'],['Pukul 14.08','Rp95.000']],
  lead:'Seorang pembeli memesan satu bungkus kopi di Toko Rona. Saat hendak membayar, ia melihat harga yang berbeda. Kami memeriksa dua struk bernomor 184.',
  parts:[
   [[1,0],'Penawaran','Pada pukul 14.07 pembeli menyetujui Rp85.000. Kami perlu menyimpan isi penawaran yang berlaku saat itu beserta catatan waktunya. Harga di katalog dapat berubah. Pasal 5 UU ITE mengakui informasi dan dokumen elektronik serta hasil cetaknya sebagai alat bukti dengan syarat tertentu.','14.07 pembeli menyetujui Rp85.000'],
   [[2],'Tagihan','Semenit kemudian, tagihan naik menjadi Rp95.000. Struk kedua membuktikan jumlah yang diminta toko. Di mana tercatat persetujuan pembeli atas selisihnya?','tagihan naik menjadi Rp95.000']
  ],
  comparison:[
   [[11],'Naskah UU ITE','Untuk memeriksa kedua struk, kami membaca Pasal 5 UU ITE tentang informasi dan dokumen elektronik serta hasil cetaknya. Kami mencocokkan naskah awal dengan perubahan tahun 2016 dan 2024.','2016 dan 2024'],
   [[12],'Tanggal perbuatan','Untuk ketentuan pidana tertentu, Pasal II mengatur batas waktu berlakunya. Periksa tanggal perbuatan terhadap tanggal 2 Januari 2026.','2 Januari 2026']
  ]
 },
 '1.2':{
  title:'Harga mana yang disetujui pembeli?',
  subject:'Pesanan 184',
  signs:[['Pukul 14.02','Harga di layar'],['Pukul 14.02','Harga di layar'],['Pukul 14.07','Pembeli setuju'],['Dua dokumen','Tanda tangan'],['Pukul 14.08','Tagihan terbit']],
  lead:'Foto layar pembeli menunjukkan harga kopi Rp85.000. Kami mencari pesanan 184 di catatan toko untuk mengetahui kapan pembeli menyetujui harga itu.',
  parts:[
   [[1,0],'Harga di layar','Jam pada foto terpotong. Menurut catatan toko, pukul 14.02 pembeli baru melihat penawaran.','Jam pada foto terpotong'],
   [[2],'Persetujuan','Baris pukul 14.07 memuat tindakan “Setuju” dan harga Rp85.000. Keduanya tercatat pada pesanan yang sama.','“Setuju” dan harga Rp85.000'],
   [[4],'Tagihan','Pukul 14.08 toko menagih Rp95.000. Belum ada catatan bahwa pembeli menyetujui kenaikan Rp10.000.','Pukul 14.08'],
   [[3],'Tanda tangan','Gambar tanda tangan terlihat sama pada kedua dokumen. Menurut Pasal 11 UU ITE, kami perlu memeriksa siapa yang menandatangani, berkas yang ia setujui, dan perubahan setelahnya.','Gambar tanda tangan']
  ]
 },
 '1.3':{
  title:'Mengapa alamat di paket perlu diperiksa?',
  subject:'Paket kopi nomor 184',
  signs:[['Toko Rona','Paket 184'],['Isi pesanan','Satu bungkus'],['Alamat kirim','Jalan Sawo 12']],
  lead:'Kurir menerima paket kopi beserta salinan pesanan. Isi kontrak dan alamat pembeli berada pada paket yang sama, tetapi masing-masing menimbulkan pertanyaan hukum yang berbeda.',
  parts:[
   [[1,0],'Isi kontrak','Lembar pesanan memuat satu bungkus kopi seharga Rp85.000. UU ITE membantu kami menguji bukti kesepakatan. Kesesuaian barang dengan iklan juga menyangkut hak konsumen.','satu bungkus kopi'],
   [[2],'Alamat tujuan','Balik labelnya. Kurir membutuhkan alamat Jalan Sawo 12 untuk mengantar kopi. Menurut UU PDP, penggunaan alamat itu untuk promosi perlu dinilai lagi tujuan dan dasar pemrosesannya.','Jalan Sawo 12']
  ],
  comparison:[
   [[11],'Hak jawab','Misalkan surat kabar memuat harga kopi yang keliru dan pembeli dirugikan. Pembeli dapat menyampaikan tanggapan atas pemberitaan itu.','tanggapan'],
   [[12],'Koreksi','Redaksi memeriksa struk pesanan 184 dan memperbaiki harga menjadi Rp85.000. Catat tindakan redaksi secara terpisah dari tanggapan pembeli.','Rp85.000']
  ]
 },
 '1.4':{
  title:'Apa yang harus dilakukan kasir saat pembeli keberatan?',
  subject:'Aduan nomor 184',
  signs:[['Rp95.000','Belum dibayar'],['Rp95.000','Ditagih'],['Aduan 184','Ditunda'],['Bukti awal','Rp85.000'],['Jumlah tagihan','Rp95.000']],
  lead:'Kasir dapat langsung menagih Rp95.000 atau menunda tagihan untuk memeriksa keberatan. Pilihan pada mesin menentukan kesempatan pembeli untuk membantah.',
  parts:[
   [[1],'Tagih langsung','Laci terbuka dan transaksi diproses cepat. Menurut Gustav Radbruch, manfaat berupa kecepatan perlu dinilai bersama kepastian harga dan keadilan bagi pembeli.','Laci terbuka'],
   [[2],'Terima keberatan','Kasir menunda tagihan. Menurut Philipus M. Hadjon, konfirmasi harga memberi perlindungan sebelum sengketa terjadi. Pengaduan memberi pembeli jalan untuk mengoreksinya setelah itu.','Kasir menunda tagihan'],
   [[3,4],'Lampirkan bukti','Struk penawaran menunjukkan persetujuan atas Rp85.000. Tagihan hanya menunjukkan tuntutan toko. Untuk menilai tanggung jawab, kami menelusuri siapa yang berwenang mengubah harga.','persetujuan atas Rp85.000']
  ]
 },
 '1.5':{
  title:'Mengapa mitra iklan tahu pembeli memesan kopi?',
  subject:'Izin promosi',
  signs:[['Sebelum dikirim','Izin aktif'],['Sebelum dikirim','Izin nonaktif'],['Riwayat belanja','Terkirim'],['Riwayat belanja','Tidak dikirim']],
  lead:'Saat pembeli membuka formulir pesanan 184, toko sudah mengaktifkan izin promosi. Coba kirim pesanan sekali dengan pengaturan awal dan sekali setelah izin dimatikan.',
  parts:[
   [[0,1],'Pilihan awal','Tombol pada ponsel mengatur pengiriman riwayat belanja. Joel Reidenberg menyebut pengaturan melalui rancangan sistem ini *Lex Informatica*.','pengiriman riwayat belanja'],
   [[2],'Izin aktif','Kurir menerima alamat dan mitra iklan menerima catatan pembelian kopi. Posisi awal tombol belum menunjukkan bahwa pembeli memilih promosi secara sadar.','catatan pembelian kopi'],
   [[3],'Izin nonaktif','Kurir masih dapat mengantar paket. Struk mitra iklan menyatakan data tidak dikirim. Contoh ini menunjukkan cara kerja gagasan Lawrence Lessig, *code is law*.','data tidak dikirim']
  ],
  comparison:[
   [[11],'Penyimpanan rekaman','Pada pesanan kopi, kami menelusuri penerima data. Pertanyaan yang sama berlaku pada rekaman percakapan. Berkas pertama hanya tersimpan di perangkat perekam.','perangkat perekam'],
   [[12],'Pengiriman salinan','Orang lain meneruskan salinan ke grup pesan. Kami mencatat nama pengirim serta anggota grup yang dapat membuka salinan itu.','grup pesan']
  ]
 },
 '2.1':{
  title:'Siapa yang meminta petugas mentransfer uang?',
  subject:'Panggilan ke Radio Kota',
  signs:[['Panggilan masuk','Pesan suara'],['Rekaman','Mohon transfer'],['Nomor resmi','Disangkal']],
  lead:'Petugas menerima pesan suara yang terdengar seperti suara pimpinan. Sebelum uang dikirim, ia perlu memastikan siapa yang sebenarnya memberi perintah.',
  parts:[
   [[1],'Putar rekaman','Pada pita suara tercatat pesan “Mohon transfer”. Memutar ulang pesan hanya mengulang sumber yang sama. Orang lain dapat memakai suara sintetis untuk meniru pembicara.','“Mohon transfer”'],
   [[2],'Hubungi nomor resmi','Pimpinan menjawab, “Saya tidak meminta.” Petugas menunda transfer dan menyimpan kedua catatan. Kami memisahkan tindakan pembuat suara, pengirim, dan pemberi persetujuan pembayaran.','“Saya tidak meminta.”']
  ]
 },
 '2.2':{
  title:'Mengapa laporan 34 masih tertunda?',
  subject:'Berkas pengaduan',
  signs:[['Laporan 34','Belum selesai'],['Hak korban','Pengaduan'],['Salinan bukti','Tertunda'],['09.15 dan 09.21','Diterima']],
  lead:'Penyedia di luar negeri menyimpan rekaman yang dilaporkan korban. Dua berkas di arsip radio membantu kami mencari penyebab keterlambatan.',
  parts:[
   [[1,0],'Hak mengadu','Berkas pertama menunjukkan bahwa korban memiliki hak untuk mengadu. Kami masih perlu memeriksa siapa yang harus menyediakan rekaman ketika beberapa perusahaan terlibat.','hak untuk mengadu'],
   [[2],'Permintaan salinan','Penyedia belum menyerahkan berkas yang diminta. Meski hak dan pihak yang dituju sudah jelas, petugas belum dapat memeriksa rekaman. Ini masalah pelaksanaan.','belum menyerahkan berkas'],
   [[3],'Bukti penerimaan','Petugas meneruskan laporan pukul 09.15. Tanda terima pukul 09.21 membuktikan laporan sudah sampai. Untuk memastikan penyerahan bukti, kami mencari catatan pengiriman salinan.','Tanda terima pukul 09.21']
  ]
 },
 '2.3':{
  title:'Apakah wilayah tempat tinggal memengaruhi keputusan kredit?',
  subject:'Dua permohonan kredit',
  signs:[['Gaji dan cicilan','Sama'],['Uji wilayah','B ditolak'],['Tanpa wilayah','A dan B diterima'],['Berkas B','Ditinjau']],
  lead:'Kedua pemohon menerima gaji Rp6.000.000 dan membayar cicilan Rp1.000.000. Dalam ilustrasi ini, satu-satunya perbedaan pada data masukan ialah kode wilayah tempat tinggal.',
  parts:[
   [[1],'Pakai wilayah','Sistem menerima A dari wilayah 01 dan menolak B dari wilayah 02. Kami mencatat versi model agar uji berikutnya memakai cara penilaian yang sama.','menolak B'],
   [[2],'Abaikan wilayah','Kedua pengajuan diterima. Kode wilayah memengaruhi contoh ini. Untuk menilai pola diskriminasi, kami perlu membandingkan lebih banyak keputusan serta kesalahan pada tiap kelompok.','Kedua pengajuan diterima'],
   [[3],'Tinjau berkas B','Pasal 10 UU PDP mengatur hak untuk mengajukan keberatan atas keputusan yang sepenuhnya otomatis dengan akibat hukum atau dampak signifikan. Petugas perlu dapat memperbaiki keputusan yang keliru.','mengajukan keberatan']
  ]
 },
 '2.4':{
  title:'Apakah rekaman masih dapat didengar?',
  subject:'Saluran A dan B',
  signs:[['Dua salinan','Mengudara'],['Saluran B','Masih aktif'],['Kedua siaran','Dihentikan']],
  lead:'Korban menyebut dua saluran yang menyiarkan rekaman tanpa izin. Kami menggunakan penunjuk suara pada kedua layar untuk memeriksa hasil penanganan laporannya.',
  parts:[
   [[0],'Laporan awal','Kedua layar menunjukkan gelombang suara. Petugas mencatat alamat masing-masing siaran dan waktu laporan, lalu membatasi akses ke bukti agar korban tidak perlu menyebarkan ulang rekaman.','gelombang suara'],
   [[1],'Siaran A berhenti','Gelombang di layar A mendatar, tetapi salinan kedua masih diputar di B. Menutup laporan saat ini membuat korban tetap menghadapi masalah yang sama.','layar A mendatar'],
   [[2],'Salinan kedua','Setelah kedua siaran berhenti, petugas memberi tahu korban dan menyediakan cara melaporkan unggahan ulang. Lama peredaran sesudah laporan membantu kami menilai pemulihan.','kedua siaran berhenti']
  ]
 },
 '3.1':{
  title:'Apakah nama yang ditutup masih bisa diketahui?',
  subject:'Daftar kelas Sistem Informasi',
  signs:[['Tiga kartu','Satu kelas'],['Nama ditutup','Tiga kartu'],['2024 dan 7 Mei','Kartu B'],['Nama dibuka','Nina']],
  lead:'Kami diminta membuat laporan jumlah mahasiswa per angkatan. Ada tiga kartu pada meja arsip. Sebelum menyerahkan salinannya, kami memeriksa apakah teman sekelas masih dapat mengenali pemilik kartu.',
  parts:[
   [[1],'Tutup nama','Dua mahasiswa berasal dari angkatan 2024. Dua mahasiswa juga berulang tahun pada 7 Mei. Tiap keterangan itu masih cocok dengan lebih dari satu orang.','angkatan 2024'],
   [[2],'Cocokkan keduanya','Kartu B satu-satunya yang memenuhi kedua syarat. UU PDP mencakup informasi yang membuat orang dapat dikenali melalui gabungan data.','Kartu B'],
   [[3],'Buka nama','Kartu B adalah milik Nina. Untuk laporan jumlah mahasiswa, kami cukup menyajikan total setiap angkatan. Tanggal lahir dan kartu per orang tidak perlu ikut dibagikan.','Nina']
  ]
 },
 '3.2':{
  title:'Mengapa nomor untuk ujian dipakai beriklan?',
  subject:'Instruksi kepada penyedia',
  signs:[['Keperluan awal','Jadwal ujian'],['Atas instruksi','Disimpan'],['Tujuan baru','Iklan']],
  lead:'Mahasiswa memberikan nomor telepon agar kampus dapat mengirim jadwal ujian. Sebuah perusahaan membantu menyimpan daftar itu. Siapa yang menentukan apa yang boleh dilakukan terhadap nomor tersebut?',
  parts:[
   [[1,0],'Simpan nomor','Mahasiswa merupakan subjek data. Kampus menentukan tujuan dan cara pemrosesan sehingga berperan sebagai pengendali. Penyedia bertindak sebagai prosesor selama mengikuti instruksi kampus.','subjek data'],
   [[2],'Gunakan untuk iklan','Tujuan pada berkas penyedia berubah. Ketika perusahaan menetapkan tujuan pemasaran sendiri, kami menilai kembali peran serta tanggung jawabnya untuk pemrosesan tersebut. Dalam teori Helen Nissenbaum, tujuan dan penerima informasi perlu sesuai dengan konteks saat data diberikan.','berkas penyedia berubah']
  ]
 },
 '3.3':{
  title:'Bolehkah alamat pengiriman masuk ke daftar promosi?',
  subject:'Surat ke Jalan Sawo 12',
  signs:[['Pesanan 184','Satu alamat'],['Jalan Sawo 12','Antar kopi'],['Jalan Sawo 12','Kirim iklan']],
  lead:'Alamat dari label paket kopi muncul lagi dalam berkas promosi. Geser surat ke baki kurir atau ke baki pemasaran untuk memeriksa alasan setiap pihak menggunakan alamat itu.',
  parts:[
   [[1],'Pengiriman','Toko berjanji mengantar kopi ke Jalan Sawo 12. Pemenuhan perjanjian dapat menjadi dasar pemrosesan alamat menurut Pasal 20 UU PDP. Kurir cukup menerima rincian yang dibutuhkan untuk mengantar paket.','Jalan Sawo 12'],
   [[2],'Promosi','Alamatnya sama, tetapi tujuannya berubah. Kami perlu menilai dasar pemrosesan untuk iklan secara terpisah. Bila toko menggunakan persetujuan, pembeli perlu mengetahui tujuan promosi dan cara menarik persetujuan itu.','tujuannya berubah']
  ]
 },
 '3.4':{
  title:'Apa yang perlu dihapus ketika Nina menolak promosi?',
  subject:'Permintaan dari SI 02',
  signs:[['Nomor SI 02','Dua berkas'],['Hapus keduanya','Nilai ikut hilang'],['Daftar promosi','SI 02 dicoret']],
  lead:'Nina, pemilik nomor SI 02, menarik persetujuan untuk menerima promosi. Dalam contoh ini, kampus masih memiliki kewajiban menyimpan riwayat akademiknya.',
  parts:[
   [[1],'Hapus kedua berkas','Arsip nilai ikut hilang. Permintaan Nina menyangkut promosi, sedangkan kampus menyimpan catatan akademik atas dasar lain. Kami perlu membaca tujuan dan kewajiban penyimpanan setiap berkas.','Arsip nilai ikut hilang'],
   [[2],'Hentikan promosi','Nomor SI 02 dicoret dari daftar penerima. Nilai Nina tetap tersimpan. Untuk pemrosesan yang berdasarkan persetujuan itu, Pasal 40 UU PDP memberi batas paling lambat 3 × 24 jam sejak pengendali menerima permintaan penarikan.','Nomor SI 02 dicoret']
  ]
 },
 '3.5':{
  title:'Perlukah perpustakaan memindai wajah pengunjung?',
  subject:'Pintu perpustakaan',
  signs:[['Pintu masuk','Belum ada data'],['Pemindai','Pola wajah'],['Baca kartu','Satu kunjungan'],['Kartu 017','Selesai 16.00'],['Pukul 18.10','Diizinkan'],['Pukul 18.10','Ditolak']],
  lead:'Perpustakaan membutuhkan jumlah kunjungan harian. Kami menguji apa yang dicatat pintu masuk dan kapan hak petugas untuk membuka pintu seharusnya berakhir.',
  parts:[
   [[1],'Pemindai wajah','Pola wajah untuk identifikasi termasuk data biometrik. Pemrosesan berisiko tinggi ini memerlukan penilaian dampak.','Pola wajah'],
   [[2],'Pembaca kartu','Penghitung bertambah satu tanpa merekam wajah. Kami masih perlu memastikan nomor kartu tidak disimpan bersama waktu kedatangan tanpa keperluan yang jelas.','bertambah satu'],
   [[3,4,5],'Kartu petugas','Tugas pemegang kartu 017 berakhir pukul 16.00. Periksa riwayat pukul 18.10, lalu batasi akses dan uji kembali kartu yang sama.','kartu 017']
  ],
  comparison:[
   [[11],'Kegiatan kampus','Untuk menilai kewajiban menunjuk petugas pelindungan data, periksa skala dan keteraturan pemantauan berdasarkan Pasal 53 UU PDP dan putusan Mahkamah Konstitusi.','skala dan keteraturan'],
   [[12],'Saran petugas','Petugas dapat mengusulkan penghitung kunjungan agar perpustakaan tetap memperoleh angka yang diperlukan tanpa menyimpan pola wajah.','penghitung kunjungan']
  ]
 },
 '4.1':{
  title:'Aturan apa yang berlaku saat data tersebar?',
  subject:'Tahun dan tempat kejadian',
  signs:[['Indonesia','UU PDP 2022'],['Indonesia 2020','Tokopedia'],['Indonesia 2021','Dugaan BPJS'],['Uni Eropa 2023','Transfer Meta'],['Prancis 2019','Google'],['Indonesia 2022','UU PDP']],
  lead:'Waktu dan tempat kejadian menentukan aturan yang perlu kami periksa. Pilih satu tahun pada alat pencatat, lalu periksa negara dan jenis peristiwa pada layar.',
  parts:[
   [[4],'Prancis, 2019','Dalam perkara Google, otoritas Prancis memeriksa keterbukaan informasi dan persetujuan terkait iklan yang disesuaikan dengan pengguna.','Google'],
   [[1],'Indonesia, 2020','Laporan mengenai Tokopedia muncul sebelum UU PDP terbit. Kami mencari ketentuan yang berlaku pada waktu itu.','Tokopedia'],
   [[2],'Indonesia, 2021','Dugaan kebocoran data BPJS Kesehatan juga perlu diuji dengan bukti dan aturan yang berlaku ketika peristiwa terjadi.','BPJS Kesehatan'],
   [[5,0],'Indonesia, 2022','UU PDP dapat dipakai untuk membandingkan cara menangani kejadian serupa sekarang.','UU PDP'],
   [[3],'Uni Eropa, 2023','Perkara Meta membahas transfer data ke Amerika Serikat. Wilayah yang terlibat menentukan kewenangan pengawas.','Meta']
  ]
 },
 '4.2':{
  title:'Apakah alamat pembeli sudah terkirim?',
  subject:'Riwayat berkas pesanan',
  signs:[['Riwayat sistem','Dua catatan'],['Pukul 09.12','Direktori dibuka'],['Pukul 09.18','Berkas dikirim']],
  lead:'Pembeli menerima pesan yang menyebut alamat pengiriman kopinya. Kami menelusuri dua tindakan pada sistem toko untuk memeriksa kemungkinan asal data tersebut.',
  parts:[
   [[1],'Akses pukul 09.12','Laci A menunjukkan seseorang membuka direktori pesanan. Catatan itu belum menjelaskan apakah ia membaca isinya, menyalin berkas, atau mengirimkannya ke pihak lain.','membuka direktori'],
   [[2],'Pengiriman pukul 09.18','Laci B mencatat satu berkas bernama pesanan.pdf dikirim ke akun mitra. Kami memeriksa kewenangan penerima, membatasi akses yang bermasalah dan menyimpan kedua catatan. Untuk menghubungkan peristiwa ini dengan pesan kepada pembeli, kami perlu mencocokkan isinya.','pesanan.pdf']
  ]
 },
 '4.3':{
  title:'Apa yang perlu diketahui pembeli dari surat toko?',
  subject:'Surat pemberitahuan 14',
  signs:[['Toko Rona','Surat awal'],['Surat awal','Data apa?'],['Surat revisi','Alamat pembeli'],['Tindak lanjut','Aduan 014']],
  lead:'Petugas memastikan toko salah mengirim alamat. Menurut Pasal 46 UU PDP, pengendali wajib menyampaikan pemberitahuan tertulis kepada subjek data dan lembaga paling lambat 3 × 24 jam.',
  parts:[
   [[1,0],'Surat awal','Keterangan “masalah data” membuat pembeli harus menebak data apa yang terungkap dan kapan hal itu terjadi.','“masalah data”'],
   [[2],'Cetak revisi','Surat kedua menyebut alamat yang salah kirim pada 3 Mei pukul 09.18, penutupan akses, dan konfirmasi penghapusan. Pembeli dapat memeriksa kejadian serta langkah penanganan dan pemulihan.','3 Mei pukul 09.18'],
   [[3],'Tindak lanjut','Nomor aduan 014 membantu pembeli menanyakan penanganan melalui kontak resmi. Bukti waktu pengiriman surat tetap diperlukan untuk memeriksa kepatuhan terhadap tenggat.','Nomor aduan 014']
  ]
 },
 '4.4':{
  title:'Kapan salinan boleh dikirim ke negara lain?',
  subject:'Salinan berkas pembeli',
  signs:[['Negara penerima','Periksa dahulu'],['Belum memadai','Ditahan'],['Jaminan mengikat','Diterima']],
  lead:'Toko ingin memakai penyedia penyimpanan di luar Indonesia. Berdasarkan Pasal 56 UU PDP, kami mengikuti urutan pemeriksaan sebelum memindahkan data pembeli.',
  parts:[
   [[0],'Negara penerima','Pengendali lebih dahulu memastikan tingkat pelindungan di negara penerima setara atau lebih tinggi. Dalam contoh ini, syarat pertama belum terpenuhi.','tingkat pelindungan'],
   [[1],'Tanpa jaminan','Pelindungan yang memadai dan mengikat juga belum tersedia. Salinan tertahan di tempat asal. Pada keadaan ini, pengendali perlu memperoleh persetujuan subjek data untuk transfer tersebut.','belum tersedia'],
   [[2],'Dengan jaminan','Pada uji kedua, petugas dapat memastikan adanya pelindungan memadai yang mengikat. Salinan sampai ke penerima. Berkas asli tetap ada di toko sehingga kami juga perlu mencatat pihak yang dapat mengakses tiap salinan.','dapat memastikan']
  ]
 },
 '5.1':{
  title:'Sampai di mana toko mengikuti perjalanan kurir?',
  subject:'Rute pesanan 184',
  signs:[['Pukul 16.20','Toko Rona'],['Pukul 17.00','Stasiun'],['Pukul 17.32','Rumah']],
  lead:'Kurir meninggalkan Toko Rona pukul 16.20. Ia menyelesaikan tugas di stasiun pukul 17.00, lalu pulang. Jalur mobilnya sama dalam dua percobaan ini. Perhatikan sampai di mana garis pelacakan terbentuk.',
  parts:[
   [[1],'Selesai di stasiun','Aplikasi berhenti menyimpan lokasi ketika paket diterima. Kendaraan tetap bergerak sampai ke rumah. Catatan terakhir menunjukkan stasiun pukul 17.00.','berhenti menyimpan lokasi'],
   [[2],'Lacak terus','Lokasi rumah muncul pukul 17.32. Bila perjalanan seperti ini dikumpulkan setiap hari, toko dapat memperkirakan kebiasaan kurir di luar jam kerja. Menurut Agus Sudibyo, kemampuan platform menghubungkan banyak kegiatan menimbulkan ketimpangan informasi dengan pengguna.','pukul 17.32']
  ]
 },
 '5.2':{
  title:'Mengapa satu kursi kosong setelah nama diumumkan?',
  subject:'Diskusi layanan stasiun',
  signs:[['Calon peserta','Lima orang'],['Tanpa nama','Lima hadir'],['Nama terbuka','Empat hadir']],
  lead:'Raka ingin menyampaikan keluhan tentang layanan stasiun. Ia bersedia hadir selama identitasnya tidak diumumkan. Bandingkan dua cara panitia mencatat peserta.',
  parts:[
   [[1,0],'Tanpa nama','Kelima kursi terisi. Panitia mengetahui jumlah peserta tanpa perlu menampilkan identitas mereka.','Kelima kursi terisi'],
   [[2],'Nama diumumkan','Raka meninggalkan diskusi karena khawatir pendapatnya diketahui orang lain. Michel Foucault menjelaskan bagaimana kemungkinan diawasi memengaruhi perilaku. Dalam contoh ini, rasa takut membatasi kebebasan berbicara, yang dikenal sebagai *chilling effect*.','Raka meninggalkan diskusi']
  ],
  comparison:[
   [[11],'Penolakan perjalanan','Raka memilih keluar karena khawatir namanya diketahui. Bandingkan dengan pengemudi yang menolak perjalanan saat jalan ditutup. Aplikasi langsung mengurangi skornya lima poin.','lima poin'],
   [[12],'Pembagian pesanan','Sepuluh menit kemudian, nama pengemudi tidak masuk daftar penerima pesanan. Dalam contoh ini, perubahan skor membatasi kesempatan bekerja. Ini contoh kendali melalui sistem dalam pemikiran Gilles Deleuze.','tidak masuk daftar']
  ]
 },
 '5.3':{
  title:'Apa yang dapat disimpulkan kios dari pilihan majalah?',
  subject:'Kios di peron',
  signs:[['Belum membaca','Pilih judul'],['Satu judul','Mobil'],['Satu judul','Kopi'],['Dua judul','Mobil dan Kopi'],['Satu judul','Kebun'],['Dua judul','Mobil dan Kebun'],['Dua judul','Kopi dan Kebun'],['Riwayat baca','Tiga judul']],
  lead:'Di kios stasiun, setiap majalah yang dibuka menambah riwayat baca. Pilih beberapa judul, lalu hapus satu pilihan. Papan kios memperlihatkan minat yang diperkirakan dari catatan yang tersisa.',
  parts:[
   [[1,4],'Satu judul','Membaca ulasan mobil atau cara menanam cabai menunjukkan topik yang dibuka. Kios belum mengetahui alasan pembaca memilihnya.','topik yang dibuka'],
   [[2],'Hadiah untuk teman','Pembaca membuka majalah Kopi untuk mencari hadiah. Sistem menganggap kopi sebagai minat pribadi pembaca. Pengiklan dapat membayar agar iklannya muncul kepada kelompok ini.','mencari hadiah'],
   [[3,5,6,7],'Gabungan riwayat','Kios mengolah pilihan bacaan untuk memperkirakan perilaku berikutnya. Menurut Shoshana Zuboff, penggunaan catatan kegiatan di luar kebutuhan layanan untuk memperoleh keuntungan ini merupakan ciri *surveillance capitalism*.','memperkirakan perilaku']
  ]
 },
 '5.4':{
  title:'Perlukah stasiun menyimpan 24 rekaman wajah?',
  subject:'Penghitung penumpang',
  signs:[['Peron','Belum dihitung'],['24 penumpang','Hanya jumlah'],['24 penumpang','Wajah tersimpan']],
  lead:'Kepala stasiun perlu memutuskan kapan peron mulai padat. Kami mencoba dua alat pada kelompok penumpang yang sama untuk menilai apakah data tambahan membantu keputusan itu.',
  parts:[
   [[1],'Hitung penumpang','Alat pertama mencatat 24 orang. Dari catatan tersebut petugas dapat membandingkan jumlah penumpang dengan kapasitas peron.','24 orang'],
   [[2],'Simpan wajah','Alat kedua juga menghitung 24 orang, tetapi menambahkan 24 rekaman wajah. Untuk tujuan ini, rekaman tersebut tidak memperbaiki hasil hitung dan menambah risiko penyalahgunaan. Uji proporsionalitas membandingkan manfaat tambahan dengan dampak terhadap privasi dan pilihan yang lebih terbatas.','24 rekaman wajah']
  ]
 },
 '6.1':{
  title:'Mengapa penjual buah mengikuti pembeli kopi?',
  subject:'Dua kios di Pasar Pagi',
  signs:[['Kopi Rona','Satu kios'],['Calon pembeli','Tiga orang'],['Buah Segar','Kios dibuka']],
  lead:'Kopi Rona menjadi satu-satunya penjual di pasar. Pedagang buah di sebelahnya masih menutup kios. Ia ingin tahu apakah cukup banyak orang akan berbelanja di sana.',
  parts:[
   [[0],'Pasar sepi','Hanya satu orang mendatangi kios. Seorang pesaing baru harus menarik pembeli sekaligus meyakinkan pedagang bahwa mereka akan mendapat pelanggan.','satu orang'],
   [[1],'Pembeli bertambah','Kini tiga pembeli datang. Kios buah menjadi lebih menarik untuk dibuka meskipun orang-orang itu semula datang untuk mencari kopi.','tiga pembeli'],
   [[2],'Kios kedua buka','Pilihan produk bertambah dan pembeli lain datang. Di pasar ini, efek jaringan terjadi secara tidak langsung karena manfaat bagi pembeli bertambah lewat keputusan penjual. Sebagai pembanding, aplikasi pesan memberi manfaat langsung ketika lebih banyak teman memakainya.','Pilihan produk bertambah']
  ]
 },
 '6.2':{
  title:'Mengapa kopi naik dari rak kedua ke rak pertama?',
  subject:'Etalase Pasar Pagi',
  signs:[['Susunan awal','Teh di atas'],['Paling laris','Kopi'],['Harga terendah','Kakao']],
  lead:'Di etalase awal, teh menempati urutan pertama, disusul kopi dan kakao. Kami mencoba dua aturan pengurutan tanpa mengubah harga maupun jumlah barang terjual.',
  parts:[
   [[1],'Jumlah terjual','Kopi terjual 32 bungkus, lebih banyak daripada teh dan kakao. Ketika penjualan menjadi dasar pengurutan, kopi pindah ke rak paling atas dan lebih mudah terlihat oleh pembeli berikutnya.','32 bungkus'],
   [[2],'Harga terendah','Kakao seharga Rp12.000 mengambil posisi pertama. Perubahan urutan ini menunjukkan pengaruh aturan platform terhadap kesempatan penjual menarik perhatian.','Rp12.000']
  ],
  comparison:[
   [[11],'Toko lama','Di pasar pertama, pembeli dapat memeriksa 185 ulasan Kopi Rona. Menurut Patrick Barwise, riwayat transaksi ikut memperkuat posisi platform.','185 ulasan'],
   [[12],'Toko baru','Kopi yang sama mulai dijual di pasar kedua tanpa ulasan. Pedagang perlu waktu untuk memperoleh kepercayaan pembeli lagi. Waktu itu termasuk biaya pindah.','tanpa ulasan']
  ]
 },
 '6.3':{
  title:'Apa yang terjadi pada 185 ulasan saat toko pindah?',
  subject:'Kopi Rona di dua pasar',
  signs:[['Pasar Lama','185 ulasan'],['Pasar Baru','0 ulasan'],['Salinan teruji','185 ulasan']],
  lead:'Kopi Rona ingin berjualan di Pasar Baru. Pendaftaran tidak dikenai biaya. Kami memeriksa apakah reputasi yang sudah dibangun di Pasar Lama juga dapat digunakan di tempat baru.',
  parts:[
   [[0],'Sebelum pindah','Di Pasar Lama, pembeli dapat membaca 185 ulasan. Pasar Baru belum memiliki catatan tentang toko yang sama.','185 ulasan'],
   [[1],'Pindahkan produk','Kopi sudah ada di Pasar Baru, tetapi jumlah ulasannya tetap nol. Waktu yang diperlukan pedagang untuk kembali dipercaya pembeli merupakan salah satu biaya pindah.','tetap nol'],
   [[2],'Salin ulasan','Dalam uji ini, pemindahan diizinkan dan asal setiap ulasan dapat diperiksa. Pembeli di kedua pasar kini dapat melihat riwayat yang sama. Kemampuan memakai beberapa layanan sekaligus dapat mengurangi ketergantungan pada satu platform.','pemindahan diizinkan']
  ]
 },
 '6.4':{
  title:'Siapa yang menerima selisih Rp7.000?',
  subject:'Penjualan Rp100.000',
  signs:[['Tanpa komisi','Rp100.000'],['Komisi 8%','Rp92.000'],['Komisi 15%','Rp85.000']],
  lead:'Kami memasukkan satu transaksi sebesar Rp100.000 ke mesin kasir dan mempertahankan harga jual yang sama. Dalam perhitungan ini, satu-satunya potongan adalah komisi platform.',
  parts:[
   [[1],'Komisi 8%','Platform menerima Rp8.000. Tumpukan koin milik penjual mewakili Rp92.000 yang tersisa.','Rp92.000'],
   [[2],'Komisi 15%','Platform menerima Rp15.000. Penerimaan penjual berkurang menjadi Rp85.000, turun Rp7.000 dari percobaan pertama.','Rp85.000'],
   [[0],'Tanpa komisi','Kembalikan tarif ke nol untuk memeriksa nilai awal. Kenaikan komisi saja belum cukup untuk menyimpulkan pelanggaran persaingan. Kami perlu memeriksa pilihan tempat berjualan, hambatan pindah, serta perubahan harga dan layanan.','tarif ke nol']
  ]
 },
 '7.1':{
  title:'Apakah jam diskusi bergantung pada siapa pengirimnya?',
  subject:'Pengumuman 21',
  signs:[['Grup kelas','Diskusi kelas'],['Tanggapan','Tidak percaya'],['Surat kampus','Pukul 13.00']],
  lead:'Seorang anggota grup mengabarkan bahwa diskusi dimulai pukul 13.00. Temannya menolak informasi itu karena pengirim mendukung calon lain. Kami memeriksa dasar penolakan tersebut.',
  parts:[
   [[1,0],'Baca tanggapan','Anggota grup menilai jam diskusi berdasarkan keberpihakan pengirim. Dalam pembahasan fanatisme, keyakinan bahwa kelompok sendiri selalu benar dapat membuat seseorang merasa diserang ketika orang lain mengoreksinya.','keberpihakan pengirim'],
   [[2],'Buka pengumuman','Surat kampus juga menyebut pukul 13.00. Kami dapat menguji jam kegiatan tanpa menyepakati pilihan politik pengirim. Masalah meluas ketika anggota lain ikut menyerang pembawa kabar dan pengurus menggunakan kemarahan itu untuk mempertahankan dukungan.','pukul 13.00']
  ]
 },
 '7.2':{
  title:'Lima kiriman itu berasal dari berapa sumber?',
  subject:'Papan kabar ujian',
  signs:[['Lima kiriman','Belum diperiksa'],...[1,2,3,4,5].map(j=>['Kiriman '+j,'Tulisan 17']),['Lima kiriman','Satu sumber']],
  lead:'Lima akun mengabarkan bahwa ujian dibatalkan. Sebelum meneruskan kabar itu, kami mencari tahu apakah setiap akun mendapat keterangan sendiri dari kampus.',
  parts:[
   [[0],'Kabar berulang','Membaca klaim yang sama berkali-kali dapat membuatnya terasa meyakinkan. Bias konfirmasi membuat kami lebih mudah menerima kabar yang sesuai harapan.','klaim yang sama'],
   [[1,2,3,4,5],'Telusuri kiriman','Pilih satu lembar, lalu ikuti benangnya. Nomor di bagian bawah menunjukkan sumber yang dikutip. Lakukan hal yang sama pada kiriman lain.','ikuti benangnya'],
   [[6],'Lacak semua','Kelima benang berakhir pada tulisan 17. Belum ada surat kampus yang mendukung isinya. Rekomendasi yang terus menyajikan pandangan serupa dapat memperkuat *echo chamber*, yaitu keadaan ketika pembaca jarang menjumpai keterangan berbeda.','tulisan 17']
  ]
 },
 '7.3':{
  title:'Ujian dibatalkan atau dipindahkan?',
  subject:'Surat 17 untuk kelas B',
  signs:[['Ujian kelas B','Ruang 102'],['Pesan grup','Semua batal?'],['18 Desember','Pindah ruang'],['Ujian kelas B','Ruang 204']],
  lead:'Grup kelas menerima pesan yang menyatakan semua ujian batal. Sebagian mahasiswa ingin langsung memercayainya. Kami membandingkan kalimat yang diteruskan dengan isi surat yang diterbitkan kampus.',
  parts:[
   [[1,0],'Pesan grup','Pesan itu tidak memuat tanggal dan kelas. Dalam politik pascakebenaran, perasaan dan kesetiaan kepada pengirim dapat lebih menentukan penerimaan pesan daripada bukti yang tersedia.','tanggal dan kelas'],
   [[2],'Surat kampus','Surat 17 menyebut ujian kelas B pada 18 Desember. Kampus memindahkannya dari ruang 102 ke ruang 204. Surat tersebut tidak menyebut pembatalan.','18 Desember'],
   [[3],'Jadwal yang dikoreksi','Kelas B tetap mengikuti ujian di ruang 204. Kami perlu membagikan koreksi dan surat asli ke grup yang sama. Kesalahan isi pesan saja belum membuktikan bahwa pengirim mengetahui fakta lalu sengaja berbohong.','ruang 204']
  ]
 },
 '7.4':{
  title:'Apakah 17 laporan cukup untuk menghapus kritik?',
  subject:'Keberatan 017',
  signs:[['17 laporan','Dihapus'],['Penyaring','Kata “kacau”'],['Keberatan 017','Ditinjau'],['Tanpa keberatan','Tetap dihapus'],['Tinjauan petugas','Dipulihkan']],
  lead:'Seorang warga menulis, “Jadwal pelayanan ini kacau.” Setelah 17 laporan masuk, sistem menghapus komentarnya. Kami mencoba proses peninjauan yang tersedia bagi penulis.',
  parts:[
   [[1],'Alasan awal','Penyaring menandai kata “kacau” sebagai penghinaan. Kalimat lengkap menunjukkan bahwa penulis menilai jadwal pelayanan.','“kacau”'],
   [[3],'Terima keputusan','Komentar tetap tidak terlihat. Banyaknya laporan memberi petunjuk adanya keluhan, tetapi petugas tetap perlu memeriksa apa yang sebenarnya ditulis.','tetap tidak terlihat'],
   [[2],'Ajukan keberatan','Penulis melampirkan kalimat utuh pada aduan 017. Petugas dapat menilai kembali sasaran kritik.','aduan 017'],
   [[4],'Baca hasil','Petugas memulihkan komentar dan menjelaskan alasannya. Prosedur ini menunjukkan fungsi hukum dalam penyelesaian konflik yang dibahas melalui gagasan Habermas dan Rawls.','memulihkan komentar']
  ]
 },
 '7.5':{
  title:'Siapa yang masih mengira layanan tutup?',
  subject:'Ralat jadwal layanan',
  signs:[['Penerima ralat','0 dari 3'],['Penerima ralat','1 dari 3'],['Penerima ralat','3 dari 3']],
  lead:'Grup kelas, alumni, dan pengurus sudah menerima kabar bahwa layanan tutup hari ini. Petugas kemudian memastikan loket buka lagi pukul 13.00.',
  parts:[
   [[0],'Periksa fakta','Ketiga kotak memuat kabar lama. Jam buka dapat diperiksa pada catatan petugas. Habermas menempatkan kebenaran faktual sebagai salah satu syarat komunikasi yang dapat dipercaya.','kabar lama'],
   [[1],'Ralat di grup kelas','Alumni dan pengurus masih mungkin menunda kunjungan. Dari segi moralitas publik, penyebar perlu mempertimbangkan akibat kesalahan bagi penerima lain.','Alumni dan pengurus'],
   [[2],'Ralat di semua grup','Ketiga kotak kini memuat jam yang benar. Menjelaskan kesalahan secara terbuka berkaitan dengan ketulusan. Informasi yang sudah dikoreksi juga membantu warga menentukan kapan harus datang, sesuai pembahasan kesejahteraan dalam bacaan.','jam yang benar']
  ]
 },
 '8.1':{
  title:'Mengapa berita kampus mendadak muncul paling atas?',
  subject:'Beranda Kabar Kota',
  signs:[['Pukul 08.00','Pilihan redaksi'],['52 komentar','Berita kampus'],['18 komentar','Berita kota']],
  lead:'Dua berita terbit pukul 08.00. Redaksi menempatkan berita kota di urutan pertama. Kami mencoba mengurutkan keduanya menggunakan jumlah komentar yang tercatat pada setiap lembar.',
  parts:[
   [[1],'Urutan komentar','Berita kampus memperoleh 52 komentar, sedangkan berita kota memperoleh 18. Lembar berita kampus naik ke urutan pertama. Jumlah tanggapan tidak menunjukkan bahwa isi berita lebih akurat.','52 komentar'],
   [[2],'Pilihan redaksi','Saat redaksi menentukan urutan, berita kota kembali di atas. Agus Sudibyo mengajak pembaca menilai tanggung jawab platform dengan memeriksa keputusan yang memengaruhi jangkauan sebuah berita, termasuk cara mengurutkan kiriman.','berita kota kembali di atas']
  ]
 },
 '8.2':{
  title:'Siapa yang masih bisa membuka edisi 17?',
  subject:'Arsip redaksi',
  signs:[['Edisi 17','Berkas asli'],['Penyedia luar','Salinan ada'],['Akses penyedia','Terputus']],
  lead:'Redaksi menyimpan edisi 17 pada peladennya dan mempertimbangkan jasa penyimpanan di negara lain. Kami menguji apakah redaksi tetap dapat bekerja saat sambungan ke penyedia terputus.',
  parts:[
   [[0],'Berkas asli','Layar kiri menunjukkan berkas yang dapat dibuka di redaksi. Layar kanan masih kosong.','dibuka di redaksi'],
   [[1],'Kirim salinan','Kedua pihak kini memegang berkas. Kami memeriksa siapa yang menguasai akses, di mana salinan disimpan, dan ketentuan penyelesaian sengketa dalam kontrak.','Kedua pihak'],
   [[2],'Putus sambungan','Redaksi masih dapat membuka edisi 17. Tulisan “Terputus” pada peladen luar belum membuktikan berkas di sana terhapus. Kedaulatan digital juga bergantung pada kemampuan mengambil kembali data dan berpindah penyedia.','edisi 17']
  ]
 },
 '8.3':{
  title:'Mengapa ruang iklan bisa kosong meski ada penawar?',
  subject:'Lelang ruang iklan 17',
  signs:[['Ruang iklan 17','Dua penawar'],['Batas Rp10.000','Toko Rona'],['Batas Rp15.000','Tidak terisi']],
  lead:'Toko Rona menawar Rp12.000 dan Kios Teh menawar Rp9.000. Pada lelang contoh ini, penawaran tertinggi yang memenuhi batas minimum penerbit mendapat ruang iklan.',
  parts:[
   [[0],'Dua perantara','Layanan pembeli membantu pengiklan mengajukan tawaran. Layanan penjual membantu Kabar Kota menawarkan ruang dan menetapkan harga minimum.','mengajukan tawaran'],
   [[1],'Batas Rp10.000','Hanya tawaran Toko Rona yang memenuhi syarat. Iklannya mengisi ruang 17. Penerbit perlu mengetahui harga yang dimenangkan dan biaya perantara untuk memeriksa penerimaan bersihnya.','Toko Rona'],
   [[2],'Batas Rp15.000','Kedua tawaran masih sama. Keduanya berada di bawah batas baru sehingga ruang tidak terisi. Catatan hasil lelang perlu menyertakan aturan yang dipakai untuk menentukan pemenang.','di bawah batas baru']
  ]
 },
 '8.4':{
  title:'Mengapa selisih laporan bulan Mei mencapai Rp28.000?',
  subject:'Biaya tayangan iklan',
  signs:[['Bulan Mei','Dua laporan'],['Pengiklan','Rp100.000'],['Penerbit','Rp72.000']],
  lead:'Pengiklan dan penerbit menerima laporan dari sistem yang sama. Dalam sistem tertutup atau *walled garden*, keduanya mungkin hanya mendapat angka gabungan. Kami mencocokkan periode dan satuan terlebih dahulu.',
  parts:[
   [[1],'Cetak tagihan','Pengiklan membayar Rp100.000 untuk penayangan bulan Mei. Dari angka ini saja, kami belum tahu berapa iklan yang terlihat oleh pengunjung atau menghasilkan pembelian.','Rp100.000'],
   [[2],'Periksa penerimaan','Pada bulan yang sama, penerbit menerima Rp72.000. Selisih Rp28.000 dapat mencakup biaya perantara atau perbedaan pengukuran. Kami meminta rincian potongan dan cara kedua pihak menghitung tayangan sebelum menyimpulkan adanya kecurangan.','Rp72.000']
  ]
 },
 '8.5':{
  title:'Apa yang terjadi ketika platform berhenti merekomendasikan berita?',
  subject:'Jalur distribusi Kabar Kota',
  signs:[['Beranda','Berita sampai'],['Rekomendasi hilang','Berita tertahan'],['Langganan','Berita sampai']],
  lead:'Kabar Kota menerbitkan artikel yang sama pada tiga keadaan. Kami mengikuti lembar koran dari penerbit di sebelah kiri sampai ke pembaca di sebelah kanan.',
  parts:[
   [[0],'Melalui platform','Pembaca menemukan berita di beranda. Penerbit memperoleh kunjungan, sedangkan platform mendapat bahan untuk ditampilkan.','di beranda'],
   [[1],'Rekomendasi dihentikan','Koran tertahan di penerbit. Redaksi masih menulis, tetapi tidak dapat menjangkau pembaca ini melalui beranda. Pengelola platform dapat mengubah jangkauan tanpa mengubah mutu artikel.','Koran tertahan'],
   [[2],'Langganan langsung','Koran sampai melalui jalur yang disepakati penerbit dengan pembaca. Redaksi perlu menilai kemampuan pembaca membayar langganan dan kebutuhan menjaga akses publik terhadap berita penting.','jalur yang disepakati']
  ]
 },
 '8.6':{
  title:'Apa arti satu klik bagi penerbit dan pembaca?',
  subject:'Kunjungan ke artikel mobil',
  signs:[['Kabar Kota','Satu klik'],['Penerbit','Satu kunjungan'],['Pembaca','Minat mobil?'],['Dua akibat','Satu peristiwa']],
  lead:'Seseorang membuka artikel uji jalan mobil melalui beranda platform. Catatan kunjungan itu dapat dipakai untuk membahas dua persoalan dalam buku *Jagat Digital*.',
  parts:[
   [[1],'Penerbit','Kabar Kota mendapat kunjungan melalui platform. Perubahan urutan berita dapat membuatnya kehilangan akses ke pembaca. Ini persoalan kekuatan pasar yang juga kami bahas di Bab 6.','kunjungan melalui platform'],
   [[2],'Pembaca','Platform menambahkan topik mobil ke riwayat akun. Satu klik tidak menjelaskan niat membeli. Pengumpulan riwayat untuk memperkirakan minat berkaitan dengan pengawasan pada Bab 5.','topik mobil'],
   [[3],'Kedua catatan','Untuk menilai persaingan, kami meminta data asal kunjungan dan pilihan distribusi. Untuk menilai pengawasan, kami memeriksa isi profil, tujuan penggunaannya dan cara pembaca menolak atau memperbaikinya.','asal kunjungan']
  ]
 }
}
export function lesson(p){
 return p.k===0?lessons[p.n+'.'+(p.i+1)]:null
}
export function paragraph(j,step,caption,text,phrase){
 const body=phrase?rich(text).replace(phrase,()=>'<mark>'+phrase+'</mark>'):rich(text)
 return '<button type="button" class="passage" data-do="reveal" data-step="'+step+'" aria-controls="experiment"><span class="number">'+(j+1)+'</span><span><strong>'+rich(caption)+'.</strong> '+body+'</span></button>'
}
export function printLesson(unit,p){
 const render=([[s],caption,text,phrase],j)=>paragraph(j,s,caption,text,phrase)
 const extra=unit.comparison?'<h2>Contoh pembanding</h2><div class="passages">'+unit.comparison.map(render).join('')+'</div>':''
 return '<h1>'+unit.title+'</h1><p class="lead">'+rich(unit.lead)+'</p><div class="passages">'+unit.parts.map(render).join('')+'</div><details class="answer theory"><summary>Catatan kuliah</summary><h2>'+rich(p.item[0])+'</h2>'+
 p.item.slice(1).map((text,j)=>'<p data-line="'+j+'">'+annotate(p,text,j)+'</p>').join('')+extra+'</details>'
}
