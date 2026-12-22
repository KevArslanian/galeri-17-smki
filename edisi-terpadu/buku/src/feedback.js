// Wrong options need feedback about the decision a student actually made.
const reasons=[
 [
  ['Harga katalog dapat berubah sesudah pembeli membayar.','','Tanpa tanggal, tangkapan layar promosi belum dapat dikaitkan dengan pesanan ini.','Saldo rekening tidak menunjukkan harga yang tampil ketika pembeli mengonfirmasi pesanan.'],
  ['Efek jaringan membahas perubahan manfaat layanan seiring jumlah penggunanya.','Biaya berpindah berkaitan dengan kesulitan pengguna memilih layanan lain.','Soal ini tidak menyebut adanya permintaan izin kepada pengguna.',''],
  ['','Nomor pesanan memudahkan penelusuran transaksi. Keaslian tanda tangan perlu diuji tersendiri.','Jam penandatanganan tidak menjelaskan siapa yang menempelkan gambar itu.','Gambar yang jelas sekalipun dapat disalin ke dokumen lain.']
 ],
 [
  ['Suara tiruan dapat terdengar serupa pada panggilan berikutnya.','Pemutaran ulang hanya mengulangi rekaman yang sedang diragukan.','','Nomor yang tampak di layar belum tentu milik pemberi instruksi yang berwenang.'],
  ['','Dalam soal, hak korban sudah diakui. Masalah muncul saat korban mencari bukti.','Korban sedang berusaha mendapatkan bukti dari penyedia, tidak sedang berganti layanan.','Banyaknya pembeli tidak menjelaskan kesulitan memperoleh bukti dari luar negeri.'],
  ['Rata-rata nasional dapat menyembunyikan perbedaan hasil antarwilayah.','Jumlah pengajuan belum menunjukkan pemohon mana yang ditolak.','Mengubah nama kolom masih menyisakan pengaruh wilayah dalam perhitungan.','']
 ],
 [
  ['Profil politik tidak dibutuhkan kurir untuk mengantarkan barang.','Penyerahan daftar pelanggan ke sponsor memiliki tujuan tersendiri.','Promosi pihak lain perlu dinilai terpisah dari pesanan pembeli.',''],
  ['','Penyedia menyimpan data sesuai instruksi kampus.','Mahasiswa adalah orang yang diterangkan oleh catatan nilai tersebut.','Mengganti perangkat tidak memberi teknisi kewenangan menentukan tujuan pemrosesan.'],
  ['Risiko di sini timbul ketika kelompoknya cukup kecil untuk mengenali anggotanya.','Penghapusan nama tidak mengubah pihak yang menentukan tujuan pemrosesan.','','Lokasi penyimpanan tidak menghilangkan kaitan data dengan orang tertentu.']
 ],
 [
  ['Korban belum tahu data yang terungkap atau langkah yang perlu diambil.','','Pengumuman nama korban kepada umum berisiko mengungkap data tambahan.','Riwayat pimpinan tidak membantu korban menilai risiko dari insiden tersebut.'],
  ['Dalam urutan yang dibahas, jaminan mengikat perlu diperiksa lebih dahulu.','Salinan lokal tidak menjelaskan tingkat pelindungan pada penerima di luar negeri.','','Lama kontrak tidak menunjukkan kewajiban penerima dalam melindungi data.'],
  ['','Peristiwa dalam soal terjadi sebelum UU PDP tahun 2022.','Keterangan media tetap perlu dicocokkan dengan bukti kejadian.','Dokumen hukum tidak mencatat siapa yang mengakses sistem saat insiden.']
 ],
 [
  ['Mahasiswa itu mengubah keputusannya karena merasa diawasi.','Harga tidak disebut sebagai alasan mahasiswa meninggalkan diskusi.','','Perubahan perilaku dapat terjadi meski data belum pernah dikirim ke pihak lain.'],
  ['Penghitungan jumlah penumpang tidak membutuhkan rekaman wajah setiap orang.','','Riwayat perjalanan menyimpan lebih banyak informasi daripada yang diperlukan untuk menghitung kepadatan.','Akun media sosial tidak diperlukan untuk mengetahui jumlah orang di peron.'],
  ['','Kamera saja belum memperlihatkan bagaimana perilaku diprediksi untuk kepentingan komersial.','Catatan stok menerangkan persediaan barang, belum menunjukkan pengolahan perilaku individu.','Pembelian alat penyimpanan belum menunjukkan tujuan penggunaan data.']
 ],
 [
  ['Manfaat bertambah bagi kelompok yang sama, yaitu sesama pengguna aplikasi pesan.','Contoh ini membahas reputasi yang hilang saat berpindah layanan.','Kebiasaan pengguna menjelaskan pilihan pribadi, tanpa perubahan pada kelompok lain.',''],
  ['','Penjual baru perlu mengumpulkan kembali ulasan sehingga posisi awal mereka dapat berbeda.','Soal menyebut ulasan tidak berpindah, sehingga rekam jejak lama belum terlihat di tempat baru.','Pembeli yang belum mengenal toko juga dapat mempertimbangkan ulasan saat memilih.'],
  ['Anggaran sehari belum menunjukkan harga di bawah biaya ataupun peluang menutup kerugian.','','Peringkat aplikasi menunjukkan popularitas pada saat tertentu.','Ulasan tentang diskon belum memberi informasi mengenai biaya dan kondisi setelah promosi.']
 ],
 [
  ['','Perhatikan dua kelompok yang terlibat. Lebih banyak pembeli membuat tempat itu menarik bagi penjual.','Portabilitas membahas kemampuan membawa data ke layanan lain.','Soal membahas pilihan sumber oleh pembaca sendiri.'],
  ['Jumlah komentar tidak menunjukkan siapa yang menentukan rekomendasi atau atas dasar apa.','Pesan yang dilihat banyak orang tetap dapat menyembunyikan kepentingan penulis.','','Urutan berdasarkan popularitas tidak mengungkap alasan penulis mendukung sesuatu.'],
  ['Meneruskan surat yang belum diperiksa memperbesar kemungkinan mahasiswa salah jadwal.','Suara terbanyak dalam grup belum membuktikan adanya keputusan kampus.','Penghapusan semua diskusi juga menutup kesempatan menyampaikan keterangan resmi.','']
 ],
 [
  ['Pemasang iklan berada di sisi permintaan ruang.','','Pemeriksa tayangan bertugas mengukur penayangan yang terjadi.','Agen pengiklan mewakili pihak yang hendak membeli ruang.'],
  ['Persoalan di sini adalah pembagian akses terhadap data penayangan.','Data rinci masih disimpan platform, meskipun penerbit hanya mendapat ringkasan.','','Tanda tangan berkaitan dengan dokumen dan persetujuan penandatangan.'],
  ['','Perhitungan laba memerlukan data pendapatan dan biaya.','Berkunjung langsung tidak menjamin pembaca bersedia membayar.','Kunjungan langsung dapat terjadi ketika pembaca mengetik alamat situs sendiri.']
 ]
]
export const correction=(n,i,chosen)=>reasons[n-1][i]['ABCD'.indexOf(chosen)]
