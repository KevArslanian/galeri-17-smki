# Hukum Siber di Galeri XVII

## Cara Membuka Buku

Pilih buku di tengah [koridor Galeri XVII](https://galeri-17-smki.vercel.app/) atau buka [Hukum Siber](https://galeri-17-smki.vercel.app/hukum-siber/) secara langsung. Untuk belajar tanpa internet, ekstrak seluruh isi paket luring dan buka `hukum-siber/index.html` di peramban. Tautan menuju galeri dan situs lembaga tetap memerlukan internet.

Delapan pesawat kertas berangkat dari jam Stasiun Kota. Setiap pesawat menuju bangunan yang memuat satu bab. Untuk kembali ke koridor, pilih “Galeri XVII” di kiri atas. Kota akan terlipat bersama halaman buku. Saat sampul terbuka lagi, buku sudah berada di meja galeri.

Tekan Esc untuk mempercepat perjalanan di dalam buku. Untuk langsung kembali setelah jam pada sampul terlihat, pilih “Lewati animasi” saat tombol itu muncul di galeri. Dari denah kota, pilih bangunan yang ingin dikunjungi. Untuk melihat urutan materi, buka “Daftar isi”. Buku ini memuat 37 topik dalam delapan bab. Tiap bab berisi ringkasan, pembahasan kasus, tiga soal pilihan ganda dan dua esai. Bab 1 hingga 6 mencakup 34 kasus dari bahan kuliah. Delapan kasus tambahan di Bab 7 dan 8 kami susun sebagai latihan berdasarkan kedua buku. Daftar bacaan dapat dilihat melalui tombol “Sumber” di tiap bab.

### Memeriksa Bukti

Pilih paragraf bernomor untuk melihat bagian adegan yang dibahas. Misalnya, pada [pesanan 184](https://galeri-17-smki.vercel.app/hukum-siber/#bab-1-ringkasan-5), pilih “Matikan izin”, lalu “Kirim pesanan”. Bandingkan tulisan pada struk kurir dan mitra iklan. Pilih “Kirim dengan izin promosi” dan amati data yang berubah. Untuk memeriksa struk dari dekat, perbesar adegan.

Buka “Catatan kuliah” untuk membaca dasar pembahasan. Frasa yang bergaris bawah dapat dipilih untuk menandai bukti yang berkaitan. Pada ponsel, tombol “Ke bacaan” dan “Ke bukti” membantu Anda berpindah antara teks dan peragaan. Gunakan “Fokus baca” untuk membaca teks saja.

### Menjawab Soal

Di bagian “Pembahasan”, tulis alasan Anda sebelum membuka contoh jawaban. Penjelasan menggunakan sudut pandang mahasiswa Sistem Informasi. Perhatikan siapa yang mengambil keputusan, data yang dipakai, bukti yang tersedia, serta akibatnya bagi pihak yang terlibat.

Untuk soal pilihan ganda, pilih huruf pada mesin tiket atau pilih jawaban di bawah soal. Tarik tuas merah ke bawah atau tekan “Periksa jawaban”. Sesudah membaca penjelasan, Anda dapat mencoba kembali. Pada soal esai, bandingkan draf dengan contoh jawaban dan periksa sendiri tiga kriteria yang diberikan. Salin jawaban yang ingin Anda simpan sebelum menutup tab. Buku menyimpan catatan, pilihan, draf dan halaman terakhir hanya selama tab itu terbuka.

### Mengatur Tampilan

Gunakan panah kiri dan kanan untuk membalik halaman. Saat melihat adegan dari dekat, geser gambar atau gunakan tombol panah untuk menggerakkan kamera. Tekan tombol tambah dan kurang untuk mengubah jarak, lalu Esc untuk kembali ke buku. Buka “Pengaturan” untuk mengaktifkan suara, mengurangi gerakan, atau memilih kualitas gambar. Ketika peramban tidak dapat menampilkan 3D, buku memakai gambar cadangan. Pilihan di bawah gambar tetap dapat digunakan untuk membandingkan bukti.

## Isi Paket Sumber

Folder `buku` memuat kode dan bahan Hukum Siber. Folder `galeri`, `world`, `css`, `js`, `vendor` dan `site` memuat bahan untuk membangun kembali koridor, kedua jalur masuk ke Atrium SMKI dan akses ke Etika Profesi. Percakapan pribadi, berkas kuliah asli dan data akun penerbitan tidak disertakan.

- Di `buku/src`, materi dan soal terdapat dalam `book.js`. Berkas `lessons.js` dan `notes.js` menghubungkan bacaan dengan peragaan. Bukti kasus, penjelasan dan tanggapan untuk setiap pilihan jawaban terdapat di `evidence.js`, `discussion.js` dan `feedback.js`. Tautan rujukan ada di `refs.js`.
- Skrip di `buku/blender` membentuk model dan menghitung gerak bagian yang berengsel. Folder `buku/generated` menyimpan model dan tekstur hasil ekspor. Pencahayaan, tulisan, pergerakan kamera dan tanggapan adegan terhadap pembaca dijalankan dari `buku/src`.
- Folder `buku/renders` memuat 661 tampilan halaman, 661 tampilan jarak dekat, enam gambar trem, sampul dan denah untuk dua orientasi layar, satu gambar jam pada sampul dan satu gambar meja. Peramban mengambil gambar cadangan sesuai kebutuhan.
- Berkas di `buku/qa` digunakan untuk pengujian lokal. Berkas tersebut tidak ikut diterbitkan.

## Menyiapkan Situs

Kami menguji situs menggunakan Node.js 24, Google Chrome dan Blender 5.2.2 pada macOS. Model dan tekstur sudah disertakan sehingga Anda dapat membangun situs tanpa membuka Blender. Jalankan perintah berikut dari folder utama paket sumber.

```sh
cd buku
npm ci
npm run gallery
python3 -m http.server 8858 --bind 127.0.0.1 --directory build
```

Buka [galeri lokal](http://127.0.0.1:8858/) atau [buku lokal](http://127.0.0.1:8858/hukum-siber/). Untuk membangun bagian buku saja, jalankan `npm run build`. Saat menerbitkan situs, gunakan isi folder `build` saja.

## Mengubah Model dan Gambar

Jalankan perintah berikut dari folder `buku`. Skrip `run` memakai Blender di folder Applications pada macOS. Pada sistem lain, atur variabel lingkungan `BLENDER` ke lokasi program. Anda dapat memilih nama adegan yang perlu diekspor ulang. Tambahkan `--blend` pada akhir perintah pertama untuk menyimpan hasil pemodelan dalam format Blender.

```sh
./run welcome carriage city binding hall shop radio campus data station market hallroom news coach
npm run gallery
```

Untuk membuat ulang tekstur, jalankan `python3 textures.py` dengan NumPy, SciPy dan Pillow sebelum membangun situs. Untuk memperbarui gambar cadangan, biarkan server lokal berjalan pada porta 8858, lalu jalankan perintah berikut dari terminal kedua di folder `buku`. Pemeriksaan gambar menggunakan Pillow.

```sh
AGAIN=1 node qa/export.cjs
ROOM=1 AGAIN=1 node qa/export.cjs
node qa/table.cjs
PROBE=1 node compile.cjs
node qa/stop.cjs
npm run gallery
python3 qa/renders.py
```

## Pengujian

Gunakan Google Chrome dan biarkan server lokal tetap berjalan. Perintah berikut memeriksa isi, pilihan jawaban, hubungan antara paragraf dan bukti, tata letak, gerakan, pemulihan tampilan serta waktu antarbingkai. Hasil pengukuran bergantung pada perangkat dan beban komputer selama pengujian.

```sh
node qa/nav/check.cjs
node qa/nav/camera.cjs
DIRECT=1 node qa/nav/camera.cjs
node qa/nav/sizes.cjs
node qa/words.cjs
ALL=1 TERMS=1 MORE=1 T=imersif node qa/survey.cjs
ALL=1 TERMS=1 MORE=1 NO=1 W=390 H=844 P=ponsel node qa/survey.cjs
node qa/layouts.cjs
node qa/reveal.cjs
M=1 node qa/hands.cjs
node qa/inputs.cjs
node qa/stress.cjs
node qa/doors.cjs
MOVE=1 node qa/arrival.cjs
BACK=1 node qa/return.cjs
node qa/tram.cjs
node qa/timing.cjs
```

Gunakan `node qa/source-check.cjs` untuk memeriksa tautan publik saat terhubung ke internet. Untuk merekam tur dengan FFmpeg dan Google Chrome, jalankan `node qa/film.cjs`. Rekaman tersimpan di `qa/journey.mp4`. Untuk memeriksa meja saat Anda maju dan mundur, lalu masuk ke trem, jalankan `P=masuk INLAY=1 node qa/film.cjs`. Rekaman ini tersimpan di `qa/masuk-raw.mp4`. Jalankan `P=pulang RETURN=1 node qa/film.cjs` untuk merekam perjalanan dari Bab 1 ke galeri dalam berkas `qa/pulang-raw.mp4`.

## Rujukan Visual dan Lisensi

Bentuk daratan pada globe menggunakan [Natural Earth, Land 1:110m](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Lisensi Three.js, fflate dan jenis huruf terdapat di `buku/src/fonts`. Lisensi N8AO dan postprocessing terdapat di `buku/vendor`.
