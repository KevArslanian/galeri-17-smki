# Galeri XVII

Buka Galeri_17_Semilir.html di Chrome desktop dengan akselerasi grafis aktif. Seluruh model, pembaca, dan dua buku ada di dalam HTML. Tautan menuju dokumen asli di luar buku memerlukan koneksi dan mungkin memerlukan akun kampus. Video Galeri_17_Tur.mp4 memperlihatkan gerak kamera versi WebGL selama 23 detik, 24 fps, tanpa audio. Hasil Cycles tersimpan dalam galeri/Selasar.png, galeri/Detail.png dan galeri/Etika.png.

## Semilir

Pilih 14 ruang → E07. Rumput dan bangku muncul lebih dulu, lalu pohon musim gugur dan dedaunan memenuhi pandangan. Kamera bergerak ke buku di bangku. Pada halaman buku terlihat ruang belajar Etika Profesi. Begitu mendekat, kamera masuk ke dalam halaman dan bergerak ke meja bab 7. Tekan Kembali ke galeri untuk melalui taman ke arah sebaliknya. Dari dalam kamar, pilih 14 ruang → S02 untuk melihat variasi dedaunan hijau menuju SMKI.

Taman memakai geometri Three.js dalam galeri/web/taman.js. Kamera mengikuti jalur Catmull–Rom. Warna, ukuran, letak dan arah daun bervariasi dengan nilai awal tetap. Shader galeri/web/portal.js menggabungkan gambar kamar, taman dan dunia tujuan menggunakan batas organik, proyeksi empat sudut buku serta blur gerak sembilan sampel. Galeri mulai menyiapkan materi ketika pintu dipilih. Jika render belum siap, kamera melambat di taman sambil daun tetap bergerak. Dengan pengaturan kurangi gerakan, transisi dilewati. Jika WebGL tidak tersedia, gunakan indeks untuk membuka pembaca. Setelah 15 detik aplikasi mencoba membuka pembaca yang tersedia meskipun dunia 3D gagal disiapkan.

Atur durasi masuk melalui flightDuration di galeri/web/arcade.js. Nilai awal 4,52 detik berlaku pada segmen taman. Durasi keseluruhan bergantung pada jarak pintu dan kemampuan GPU. Efek taman berjalan di browser. Berkas Blender menyimpan arsitektur galeri, animasi pintu, kamera dan aset SMKI.

Semilir_E07.mp4 adalah pratinjau 10 detik, 1280 × 720, 30 fps tanpa audio atau lapisan antarmuka HTML. Jalur masuk dari koridor dipersingkat untuk video. Untuk merender ulang setelah npm run build, jalankan python3 galeri/web/portalfilm.py dan buka /galeri/portalfilm.html di Chrome melalui server lokal. Klik Render video dan tunggu hingga selesai. Dari folder unduhan, jalankan perintah berikut.

```sh
ffmpeg -framerate 30 -i Semilir_Final.h264 -c:v libx264 -crf 15 -pix_fmt yuv420p -movflags +faststart Semilir_E07.mp4
```

## Memasuki ruang

Gerakkan kamera dengan menyeret layar. Gunakan WASD, tombol panah, atau gulir untuk menyusuri koridor. Klik langsung pintu atau tekan M untuk memilih dari 14 ruang. Di ponsel, gunakan indeks atau sentuh bagian tengah lorong untuk bergerak maju. Tur atau T mengunjungi ruang secara otomatis tanpa memasuki pembaca. H menyembunyikan kontrol. Esc membatalkan tur atau mengantar keluar dari ruang.

| Pintu hijau | SMKI | Pintu merah | Etika Profesi TI |
|---|---|---|---|
| S01 | Rekam akademik | E01 | Pengantar Etika Profesi |
| S02 | Penilaian risiko | E02 | Etika Pengguna dan Pekerja IT |
| S03 | Annex A dan SoA | E03 | Etika Organisasi IT |
| S04 | Rencana audit | E04 | Kekayaan Intelektual |
| S05 | Verifikasi bukti | E05 | Etika Keamanan Siber |
| S06 | Laporan temuan | E06 | Kuliah umum tentang etika organisasi IT di lapangan |
| S07 | Kampus UCD | E07 | Etika Pengembangan Perangkat Lunak |

Setelah melewati pintu, kamera mendekati objek dan membuka bab buku. Tekan Kembali ke galeri untuk melihat interior lagi. Seret untuk mengamati ruang, lalu pilih Koridor atau buka indeks untuk pindah. Kartu P–17 dan seluruh atrium SMKI dapat diakses dari indeks. Progres disimpan di browser sepanjang penyimpanan lokal tersedia. File yang dibuka langsung dan yang dijalankan lewat server dapat memiliki riwayat berbeda.

## Blender

Buka galeri/Galeri_17.blend di Blender 5.2.2 LTS. Gunakan Numpad 0 untuk melihat melalui kamera dan Space untuk memutar timeline 1–264 pada 24 fps. Kamera 01 menuju E02 dan kamera 02 membingkai pintu E01. Setiap daun pintu punya keyframe pergeseran sendiri. Untuk render animasi yang hanya membuka E02, nonaktifkan kurva posisi untuk pintu lain pada salinan scene. Material kayu, metal dan batu menggunakan shader prosedural. Huruf memakai DIN Alternate Bold dan Georgia dari macOS. Jika dibuka pada perangkat tanpa font tersebut, ganti font pada koleksi Lettering. Aset SMKI yang dapat diedit ada di studio/H.blend, B1.blend sampai B7.blend dan F.blend. Folder studio/tex menyertai file ini.

## Sumber dan pengembangan

Galeri dan Blender membaca geometri dari galeri/ruang.json. Untuk mengubah arsitektur, edit galeri/arsitek.py lalu jalankan python3 galeri/arsitek.py. Blender memakai galeri/galeri_blender.py. Skrip membuat scene baru dan menjaga berkas Galeri_17.blend yang sudah ada. Gunakan salinan folder dengan nama keluaran yang berbeda jika ingin menyimpan perubahan. Bahan dan pencahayaan versi web disederhanakan untuk grafis real-time. Jalur kamera Blender dan video web disusun berbeda.

Dari direktori hasil ekstraksi dengan Node.js, npm dan Python 3, jalankan perintah berikut.

```sh
npm install
npm test
npm run build
python3 -m http.server 8123 --bind 127.0.0.1
```

Buka http://127.0.0.1:8123/galeri/ untuk menguji hasil build. Salinan HTML baru juga disalin ke direktori outputs di sebelah folder proyek. galeri/web/arcade.js mengendalikan kamera, pintu dan perpindahan buku. galeri/etika.htm adalah salinan buku utama Etika Profesi. Saat build, bab tujuan dipilih sesuai pintu dan Three.js dimasukkan ke pembaca agar diorama bisa diputar tanpa CDN. galeri/web/atrium.js mengelola ruang SMKI. Data pelajaran dan animasi rinci ada di data/lesson dan data/beats. SMKI_V2.plan.json adalah referensi katalog lama yang digunakan oleh build.

Untuk merender ulang video, jalankan python3 galeri/web/film.py lalu buka /galeri/rekam.html melalui server di atas pada Chrome dengan dukungan WebCodecs AVC. Pilih Render video. Setelah 552 frame selesai, ubah hasil unduhan ke MP4 dengan perintah berikut dari folder unduhan.

```sh
ffmpeg -framerate 24 -i Galeri17_walk.h264 -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart Galeri_17_Tur.mp4
```

Tidak ada proses publikasi dalam paket ini.
