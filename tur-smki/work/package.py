from pathlib import Path
import json, re
base=Path(__file__).resolve().parent
def read(name):
    return (base/(name+'.log')).read_text()
def section(title, body):
    return title+'\n'+'-'*len(title)+'\n'+body.strip()+'\n\n'
out='Hasil Uji Galeri XVII dan Atrium SMKI\n14 Desember 2026\n\n'
rows=['Versi     Mode             Durasi (ms)    P95 (ms)    Maksimum (ms)    Jeda >50 ms']
for f in ['bench','lastbench','hi1','try']:
    for line in read(f).splitlines():
        if line.startswith('start'): mode=line.split("'")[1]
        if line.startswith('result'):
            _,i,data=line.split(' ',2)
            d=json.loads(data)
            rows.append(f'{("Lama" if i=="0" else ("Akhir" if f=="try" else "Baru")):10}{mode:17}{d["time"]:11}{d["p95"]:12}{d["max"]:16}{d["drops"]:15}')
out+=section('Waktu dari pemilihan S02 sampai bacaan tampil di Chrome', 'Berkas lokal, ukuran layar 1280 × 760. Durasi tidak mencakup waktu membuka berkas.\nLama = salinan awal. Baru = pengukuran selama perbaikan. Akhir = berkas yang disertakan.\nP95 menunjukkan batas atas untuk 95 persen selang waktu antarpanggilan requestAnimationFrame.\nPengukuran ini tidak mencatat setiap gambar yang tampil secara fisik di layar.\n\n'+'\n'.join(rows))
out+=section('Pemeriksaan tambahan Super imersif di Chrome', 'Selama 13,4 detik setelah memilih pintu S02, kami mengukur waktu antargambar. Dua jeda yang tercatat masing-masing sekitar 50 milidetik.\n'+read('profile'))
out+=section('Pemeriksaan pintu dengan pengaturan kurangi gerakan','Kode S menandai SMKI dan kode E menandai Etika Profesi. Angka 00 menandai pintu utama.\n'+
'Kolom terakhir mencatat jumlah kesalahan yang dilaporkan peramban.\n\n'+
'Peramban         WebGL    Urutan pintu yang dibuka dan ditutup                                            Kesalahan\n'+
'\n'.join(f'{browser:17}{gl:9}'+f'{", ".join(re.findall(r"^\S+ ([SE]\d\d) ",read(f),re.M)):84}'+read(f).strip().split()[-1] for browser,gl,f in [('Chrome','Aktif','doors'),('Chrome','Nonaktif','without'),('WebKit','Aktif','webkit'),('Firefox','Aktif','firefox')]))
out+=section('Membuka kembali bab yang telah selesai dan menonaktifkan WebGL saat buku Etika terbuka',read('again'))
out+=section('Kembali dari Denah, pemeriksaan posisi tombol, mode grafis dan akses tanpa WebGL',read('story'))
data=read('validation')
out+=section('Hasil pengujian logika, materi, soal, dan peragaan',data.split('B1: 1.33 MB')[0])
out+=section('Pemeriksaan model dan jalur kamera','\n'.join([line for line in data.splitlines() if 'tris, ' in line or 'all clip checks' in line])+'\n\n'+'\n'.join('OK  '+path for path in re.findall(r'"file": "(galeri/models/gate/[^"]+)"',data))+'\n'+data[data.rindex('OK\n{')+3:])
out+=section('Peringatan esbuild dari pustaka N8AO',read('build').split('2 warnings')[0])
(base.parent/'outputs'/'Hasil-Uji.txt').write_text(out)
