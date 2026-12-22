import os,json,re
from pathlib import Path
w=Path(os.environ['W'])
out=w.parent/'outputs'
def log(f):
    return (w/(f+'.log')).read_text().strip()

def add(title,body):
    entries.append(title+'\n'+'-'*len(title)+'\n'+body)

entries=['Galeri XVII dan Atrium SMKI\n14 Desember 2026']
rows=[]
for line in log('benchassembly').splitlines():
    if line.startswith('start'): mode=line.split("'")[1]
    if line.startswith('result'):
        d=json.loads(line.split(' ',2)[2])
        assert d['frames']>0 and d['heading'].startswith('Penilaian Risiko')
        rows.append(f"{mode:20}{d['time']:9}{d['duration']:12}{d['frames']:12}{d['p95motion']:12}{d['maxmotion']:13}{d['max']:14}")
assert len(rows)==2
add('Perjalanan dari Pintu 02 hingga Bacaan Tampil',
 'Kami menguji berkas HTML lokal di Chrome pada layar 1280 × 760. Kami membuka bab Penilaian Risiko sekali untuk setiap mode. Waktu mulai dihitung saat memilih pintu dan tidak mencakup pemuatan awal berkas.\n'
 'Kolom Perakitan mencakup waktu selama tombol Lewati animasi terlihat. Jumlah sampel, P95, dan maksimum berlaku untuk tahap ini. P95 adalah batas atas 95 persen selang waktu antarpanggilan requestAnimationFrame. Maks. tur mencakup seluruh perjalanan ke bab 02. Seluruh waktu dalam milidetik.\n\n'
 'Mode                    Total   Perakitan      Sampel         P95     Maksimum     Maks. tur\n'+'\n'.join(rows)+'\n\n'
 'Dalam uji sebelumnya, perjalanan penuh memerlukan 8.895 milidetik dalam mode Lancar dan 8.900 milidetik dalam mode Super imersif. Kini, proses perakitan tampil lebih lama dan dapat dilewati. Hasil pengukuran berlaku pada komputer uji. Kami belum menguji perangkat iPhone atau Android fisik.')
add('Model Perakitan Atrium','Kami memeriksa bahwa model tertanam satu kali dalam masing-masing berkas HTML, serta membuka ulang berkas asli di Blender. Setiap baris mencatat sudut 12 pasang bilah dalam derajat.\n'+'\n'.join(l for l in log('forge/native').splitlines() if l.startswith(('Frame','Validated')))+'\n'+log('forge/iris')+'\n\nGaleri berukuran 62.417.808 bita, bertambah 121.459 bita. Atrium terpisah berukuran 32.154.526 bita, bertambah 119.531 bita.')
add('Uji Perpindahan dan Pembatalan','Kami mencoba rotasi layar, melewati animasi di Atrium dan Galeri, membatalkan perakitan, kembali ke koridor, dan mengaktifkan pengurangan gerak di tengah perjalanan.\n'+log('solo')+'\n'+log('feature')+'\n'+'\n'.join(l for l in log('live').splitlines() if l in ('tap cancel','Escape','E01 reverse','S04 reverse','END')))
for f in ['solo','feature','live','doors','without','webkit','firefox']:
    assert log(f).endswith('END') or log(f).splitlines()[-1].startswith('END') and log(f).endswith(' 0'), f
r=[]
for name,state,f in [('Chrome','Aktif','doors'),('Chrome','Nonaktif','without'),('WebKit','Aktif','webkit'),('Firefox','Aktif','firefox')]:
    order=re.findall(r'^\S+ ([SE]\d\d) ',log(f),re.M)
    assert len(set(order))==(16 if name=='Chrome' else 5),f
    r.append(f'{name:15}{state:12}'+', '.join(order))
add('Pintu yang Diuji dengan Pengurangan Gerak','Setiap pintu pada daftar berikut dibuka dan ditutup tanpa kesalahan yang dilaporkan oleh peramban.\nPeramban       WebGL       Urutan pintu\n'+'\n'.join(r))
assert 'completed []' in log('story')
add('Denah dan Materi di Atrium Terpisah','Posisi gulir sebelum dan setelah membuka Denah tetap di 2.156 piksel. Pengujian ini mencakup pemuatan awal, pergantian ukuran layar, mode grafis, dan simulasi kehilangan grafis 3D. Peramban lain juga berjalan selama uji gabungan ini.\n'+log('story'))
v=log('forge/validation')
assert 'All checks complete' in v and 'fail 0' in v
add('Materi, Kuis, Model, dan Jalur Kamera',v.split('B1: 1.33 MB')[0].replace('✔ ','').replace('ℹ ','')+'\n'.join(l for l in v.splitlines() if 'tris, ' in l or 'all clip checks' in l)+'\n'+'\n'.join('OK  '+p for p in re.findall(r'"file": "(galeri/models/gate/[^"]+)"',v))+'\n'+v[v.rindex('OK\n{')+3:])
add('Peringatan esbuild dari Pustaka N8AO',log('forge/build').split('2 warnings')[0].replace('▲ ','').strip())
(out/'Hasil-Uji.txt').write_text('\n\n'.join(entries)+'\n')
