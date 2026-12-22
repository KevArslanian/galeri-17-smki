from pathlib import Path
import json, re, os
base=Path(os.environ['W'])
def read(name):
    return (base/(name+'.log')).read_text()
def section(title, body):
    return title+'\n'+'-'*len(title)+'\n'+body.strip()+'\n\n'
out='Hasil Uji Galeri XVII dan Atrium SMKI\n14 Desember 2026\n\n'
rows=['Versi     Mode             Durasi (ms)    P95 (ms)    Maksimum (ms)    Jeda >50 ms']
for line in read('compare').splitlines():
    if line.startswith('start'): mode=line.split("'")[1]
    if line.startswith('result'):
        _,i,data=line.split(' ',2)
        d=json.loads(data)
        rows.append(f'{("Sebelum" if i=="0" else "Sesudah"):10}{mode:17}{d["time"]:11}{d["p95"]:12}{d["max"]:16}{d["drops"]:15}')
assert len(rows)==5
out+=section('Waktu dari pemilihan S02 sampai bacaan tampil di Chrome', 'Kami membuka berkas lokal pada ukuran layar 1280 × 760 dan menjalankan setiap kombinasi satu kali.\nKami membandingkan perjalanan ke bab Penilaian Risiko sebelum dan sesudah integrasi panel Blender. Sesudah pengukuran, kami memperbaiki gambar peta di bab Kampus UCD dan posisi tombol Denah.\nDurasi tidak mencakup waktu membuka berkas. P95 menunjukkan batas atas untuk 95 persen selang waktu antarpanggilan requestAnimationFrame.\nPengukuran ini tidak mencatat setiap gambar yang tampil secara fisik di layar.\n\n'+'\n'.join(rows))
out+=section('Ukuran Galeri dan rekaman','Berkas HTML berukuran 62.296.349 bita, bertambah 748.311 bita. Model panel sudah tertanam dalam berkas HTML dan tidak perlu dimuat dari jaringan. Kami memeriksa rekaman 45,24 detik berukuran 1280 × 720 dengan suara stereo. Kami merekam perjalanan ke bab Penilaian Risiko, membuka Denah, kembali ke ruang yang sama, lalu menuju bab Kampus UCD.')
out+=section('Pemeriksaan berkas di Blender 5.2.2 LTS','Kami membuka kembali Panel-Galeri-XVII.blend dan memeriksa sudut kedua belas panel dalam derajat.\n'+'\n'.join(line for line in read('motion/native').splitlines() if line.startswith('Frame ')))
out+=section('Pengujian model Blender setelah ekspor untuk web', 'Setiap baris menunjukkan posisi pemutaran dari 0 sampai 1, kemudian sudut kedua belas panel dalam derajat.\n'+read('motion/model'))
out+=section('Pengujian lintasan kamera dan pintu SMKI dalam mode tiga dimensi', 'Kami memeriksa tampilan setiap pintu pada 32, 68, 86, dan 100 persen dari waktu perpindahan.\n'+read('gates')[read('gates').index('checked S00'):])
out+=section('Pemeriksaan pada layar sentuh simulasi berukuran 360 × 740 dan 740 × 360','Kami mencoba pembatalan saat memasuki S06, tombol Escape saat masuk ke S02, perubahan pengaturan gerak di tengah perjalanan, rotasi layar serta perjalanan pergi dan pulang melalui E01 dan S04. Pengujian belum mencakup ponsel fisik.\n'+'\n'.join(s for s in read('live').splitlines() if s in ('tap cancel','Escape','E01 reverse','S04 reverse','END')))
out+=section('Lebar dan tinggi layar dalam piksel saat membuka Denah','Kami memeriksa sembilan titik tujuan beserta posisi petunjuk, nama ruang, dan tombol. Tanda [] berarti tidak ada masalah yang terdeteksi pada ukuran tersebut.\n'+read('checkmap'))
out+=section('Ketukan pada tombol 04 dan 08 di Galeri','Kolom menunjukkan lebar layar, tinggi layar, nomor meja, dan judul yang terbuka.\n'+read('tapgal'))
out+=section('Ketukan pada tombol 04 dan 08 di Atrium terpisah',read('tapmap'))
for file in ['tapgal','tapmap','checkmap','live','doors','without','webkit','firefox','again']:
    assert read(file).strip().splitlines()[-1].startswith('END'),file
out+=section('Pemeriksaan pintu dengan pengaturan kurangi gerakan','Kode S menandai SMKI dan kode E menandai Etika Profesi. Angka 00 menandai pintu utama.\n'+
'Kolom terakhir mencatat jumlah kesalahan yang dilaporkan peramban.\n\n'+
'Peramban         WebGL    Urutan pintu yang dibuka dan ditutup                                            Kesalahan\n'+
'\n'.join(f'{browser:17}{gl:9}'+f'{", ".join(re.findall(r"^\S+ ([SE]\d\d) ",read(f),re.M)):84}'+read(f).strip().split()[-1] for browser,gl,f in [('Chrome','Aktif','doors'),('Chrome','Nonaktif','without'),('WebKit','Aktif','webkit'),('Firefox','Aktif','firefox')]))
out+=section('Membuka kembali bab yang telah selesai dan menonaktifkan WebGL saat buku Etika terbuka',read('again'))
assert 'completed []' in read('story')
out+=section('Kembali dari Denah, pemeriksaan posisi tombol, mode grafis dan akses tanpa WebGL','Posisi gulir tetap pada 2.156 piksel. Pada uji gabungan dari pemuatan awal, pembukaan materi hingga pergantian ukuran dan mode, selang terpanjang mencapai 466,6 milidetik. Peramban lain juga berjalan saat pengujian ini. Kami belum mengisolasi penyebab jeda tersebut.\n'+read('story'))
data=read('motion/validation')
out+=section('Hasil pengujian logika, materi, soal, dan peragaan',data.split('B1: 1.33 MB')[0].replace('✔ ','').replace('ℹ ',''))
out+=section('Pemeriksaan model dan jalur kamera','\n'.join([line for line in data.splitlines() if 'tris, ' in line or 'all clip checks' in line])+'\n\n'+'\n'.join('OK  '+path for path in re.findall(r'"file": "(galeri/models/gate/[^"]+)"',data))+'\n'+data[data.rindex('OK\n{')+3:])
out+=section('Peringatan saat membuat model','\n'.join(line.split('shutters.py:')[-1] for line in read('motion/export').splitlines() if 'DeprecationWarning:' in line))
out+=section('Peringatan esbuild dari pustaka N8AO',read('motion/build').split('2 warnings')[0].replace('▲ ',''))
(base.parent/'outputs'/'Hasil-Uji.txt').write_text(out)
