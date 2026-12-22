# Galeri XVII · SMKI dan Etika Profesi

Repositori ini memuat kode sumber situs belajar tiga dimensi untuk mata kuliah Sistem Manajemen Keamanan Informasi (SMKI) dan Etika Profesi Teknologi Informasi. Versi yang sedang berjalan dapat dibuka di https://galeri-17-smki.vercel.app, sedangkan Atrium SMKI tanpa koridor galeri tersedia di https://galeri-17-smki.vercel.app/atrium/.

## Galeri Lengkap dengan Hukum Siber

Untuk membuka kembali ketiga ruang, ikuti [petunjuk edisi terpadu](edisi-terpadu/README.md). Dari folder utama repositori, jalankan perintah berikut.

```sh
cd edisi-terpadu/buku
npm ci
npm run gallery
python3 -m http.server 8858 --bind 127.0.0.1 --directory build
```

Buka [Galeri XVII](http://127.0.0.1:8858/) di peramban. Folder `build` memuat versi yang dapat diterbitkan. Simpan kode sumber, alat uji, dan bahan Blender di luar folder penerbitan.

## Isi Repositori

- `world/` berisi Atrium SMKI, yaitu aula 3D dengan sembilan meja, bacaan per paragraf, latihan, dan efek suara.
- `galeri/` berisi koridor galeri, gerbang setiap bab, buku Etika Profesi, serta skrip Blender di `galeri/blender/`.
- `data/` berisi bacaan dan soal latihan, sedangkan `design/sources/` berisi kutipan bahan kuliah yang menjadi sumbernya.
- `models/`, `galeri/models/`, dan `studio/` berisi model glTF, berkas Blender, serta skrip pembuatnya.
- `world/index.html` dan `galeri/index.html` adalah halaman jadi yang dapat langsung dibuka di Chrome desktop.

## Membangun Ulang

Kami membangun kedua halaman dengan esbuild yang sudah terpasang di komputer, karena proyek ini tidak memakai `npm install`.

```bash
ESBUILD=/path/ke/esbuild python3 world/build.py
ESBUILD=/path/ke/esbuild python3 galeri/web/build.py
```

Untuk versi pengembangan, jalankan `node qa/serve.mjs` lalu buka http://127.0.0.1:5192/galeri/index.html. Catatan proyek yang lebih lengkap tersedia di `BACA.md` dan `galeri/README.md`. Skrip `film/rooms.py` tidak boleh dijalankan karena skrip tersebut menimpa model ruang dengan versi lama yang kasar.
