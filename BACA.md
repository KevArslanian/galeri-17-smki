# SMKI A · Anatomi Kepercayaan

Buka Buku_SMKI_V2.html di Chrome desktop. Semua model dan tekstur tertanam. Pilih Periksa kartu untuk melepaskan kartu, mengangkat laminasi, dan memisahkan lapisan chip. Pilih Lihat arsip untuk membuka tujuh bab atau Mode baca untuk melewati kanvas. Jangan gunakan pratinjau berkas yang memblokir JavaScript.

## Isi

Tujuh bab memuat 31 kegiatan, 80 soal mandiri, 93 kontrol Annex A, dan delapan paket simulasi UCD dengan 32 dokumen. Indeks sumber mencatat 21 berkas. Berkas asli situs kuliah tidak didistribusikan di sini. Tautan ke situs kuliah memerlukan akses kelas. Contoh P–17 dibuat untuk pembuka, terpisah dari materi UCD, UDN, dan FintechPintar. Progres disimpan lokal bila tersedia. Ekspor JSON di Catatan untuk memindahkannya.

## Kode dan lisensi

- vendor/WebGL-Scroll-Sync memuat berkas kode asli demo dari https://github.com/lusionltd/WebGL-Scroll-Sync oleh Lusion Ltd, MIT 2025. Lihat LICENSE dan ORIGIN.json untuk asal dan SHA setiap berkas. Media, logo dan font demo Lusion tidak disertakan. Ini bukan repositori situs utama lusion.co.
- js/lusion.js mengadaptasi logika ukuran kanvas, posisi gulir, penyaringan elemen terlihat, intensitas gerak dan dua shader demo. js/edition.js menghubungkan kanvas dengan tujuh poster SMKI. Kode tambahan menghentikan render saat diam dan membuang sumber daya saat pengguna berpindah halaman.
- js/identity.js menambah tali anyaman, pengikat, tekstur cetak dan perubahan material di atas kartu Blender H. Tampilan pembuka akhir disusun di Three.js. H.blend memuat kartu versi dasar dengan dudukan. Model matriks, folio, jam, sampel dan slot dokumen juga memperoleh lapisan objek di js/rig.js.
- Three.js r187, lisensi MIT di LICENSE-Three.txt. Periksa SMKI_V2.plan.json untuk brief awal. Gunakan produksi.json untuk 30 klip yang benar-benar diekspor. Beberapa gerak kecil di brief disederhanakan di situs, misalnya penanda klausul dan respons kertas kerja berupa elemen HTML, delapan gedung menggunakan mekanisme buka atap yang sama, dan klip tuas menyatukan empat tombol. Jumlah klip tidak mencakup setiap interaksi antarmuka.

## Sumber dan pengujian

Aset siap pakai ada dalam models. Simpan folder studio/tex bersamaan dengan berkas .blend. Pilih scene B1 sampai B7 di bagian atas Blender. Model pembuka dan penutup berada di H.blend dan F.blend. Sumber ekspor kartu dan klipnya dibuat di sesi Claude Code. Skrip Blender bab, program rendering CPU, compositing dan integrasi web dibuat di sesi Codex.

Dari folder proyek, gunakan npm install lalu npm run build untuk membuat ulang edisi mandiri di ../outputs. Jalankan node qa/serve.mjs dan buka http://127.0.0.1:5192 untuk versi pengembangan. Jalankan node --test qa/logic.test.mjs untuk menguji materi serta struktur klip. qa/test.txt mencatat hasil uji. Chrome diuji melalui server lokal termasuk edisi tertanam. Kinerja tiap perangkat dapat berbeda.

## Ekspor dan render ulang

Semua GLB sudah disertakan. Untuk membuat ulang model, gunakan Blender 5.2 dengan perintah berikut.

~~~sh
blender -b --factory-startup --python-exit-code 1 -P film/rooms.py
blender -b --factory-startup --python-exit-code 1 -P studio/build.py -- H
blender -b --factory-startup --python-exit-code 1 -P studio/build.py -- F
blender -b --factory-startup --python-exit-code 1 -P studio/build.py -- B4
blender -b --factory-startup --python-exit-code 1 -P studio/build.py -- B7
~~~

Peringatan: film/rooms.py menimpa seluruh models/B*.glb dengan versi kasar, termasuk B4 dan B7 yang kini dibuat oleh studio/build.py. Bila film/rooms.py dijalankan, bangun ulang H, F, B4, dan B7 setelahnya.

## Materi penjelasan dan lapisan gambar

Teks penjelasan setiap meja ada di data/lesson/0.json sampai 8.json. Jalankan node qa/lesson-check.mjs untuk memeriksa bentuk berkas, sumber halaman, angka, dan pengulangan frasa. Pustaka pihak ketiga yang dipasang tanpa npm berada di vendor (maath, postprocessing, n8ao), masing-masing dengan LICENSE dan ORIGIN.json. Efek gambar (occlusion, bloom, kedalaman bidang) ada di world/post.js dan berjalan dalam tiga tingkat yang dapat diganti dari panel petunjuk.

Video menggunakan renderer CPU khusus dari geometri GLB, kamera Three.js, rasterisasi C++ dan FFmpeg. Video merupakan montase model, bukan rekaman layar. Naskah render disiapkan untuk macOS dengan Arial dan Menlo sistem, berkas Inter-VariableFont_opsz,wght.ttf di ~/Library/Fonts, Python dengan Pillow dan NumPy, Node.js, FFmpeg serta kompiler C++17. Cetakan dan tekstur sudah tersedia.

~~~sh
mkdir -p qa/cache ../outputs
clang++ -std=c++17 -O3 film/engine.cpp -o qa/engine
node film/frames.mjs H B1 B2 B3 B4 B5 B6 B7 F
python3 film/render.py still all
python3 film/render.py all
COVER=yes node film/frames.mjs H
python3 film/cover.py
python3 film/cover.py movie
python3 film/render.py finish
~~~

## Bidikan per paragraf

Setiap paragraf penjelasan dapat menggerakkan kamera dan benda di mejanya. Rancangannya ada di design/beats/<meja>.json: satu baris per paragraf, berisi kamera (`cam`, nama empty CAM_<ITEM>_sNN di model beserta pasangan `_t`), klip yang diputar (`play`), dan parameter (`set`). Jalankan node qa/beats-check.mjs untuk memeriksa jumlah paragraf, nama kamera, klip, dan parameter terhadap model, lalu menyalin hasilnya ke data/beats, yang dimuat oleh world/build.py. Prompt rinci untuk setiap benda ada di design/prompts, dan aturan bersama untuk pembuatnya ada di design/BRIEF-ROOMS.md. Meja yang jauh dari kamera digambar sebagai salinan gabungan agar ringan; salinan itu dibuat otomatis saat halaman dimuat.
