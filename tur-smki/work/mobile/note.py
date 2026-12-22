from pathlib import Path
import json,re,os
w=Path(os.environ['W'])
root=w/'mobile'
text="""Uji Galeri XVII pada Layar Ponsel
14 Desember 2026
https://galeri-17-smki.vercel.app/

Kami menggunakan Playwright di Mac untuk menyimulasikan ukuran layar, kepadatan piksel, dan sentuhan pada Pixel 7 di Chrome serta iPhone 15 Pro di WebKit. Kami belum menguji perangkat fisik, suhu perangkat, atau jaringan seluler. Setiap angka berasal dari satu kali perjalanan pada mode Lancar.

Pengukuran Situs Vercel

Kami mengukur versi publik sebelum penyesuaian terakhir pada posisi tombol P–17. Penyesuaian tersebut hanya mengubah tampilan tombol. Kami menghitung data awal dari ukuran isi respons halaman dan sumber daya sebelum pintu dipilih. Pemuatan ruang hanya dihitung saat pertama kali dibuka.

"""
for engine,device in [('chrome','Pixel 7'),('webkit','iPhone 15 Pro')]:
 log=(root/f'prod-{engine}.log').read_text()
 assert 'END 0 []' in log
 size=re.search(r'(\d{7}),\s+true',log)[1]
 text+=device+'\nData awal Galeri '+f'{int(size):,}'.replace(',','.')+' bita\n'
 for name,block in re.findall(r'^prod\w+ (\d) (\{.+\})',log,re.M):
  case=json.loads(block)
  if 'wait' in case:text+=f"Persiapan ruang SMKI {case['wait'][1]} milidetik\n"
  text+='Atrium P–17\n' if name=='0' else 'Bab 02, Penilaian Risiko\n'
  for k,stage in [('corridor','Koridor'),('preparing','Pintu dan lintasan kartu'),('forming','Perakitan')]:
   n,total,p95,maxi,drops=case[k]
   text+=f"  {stage:<26} {n:>3} sampel   P95 {p95:>5} ms   Maksimum {maxi:>5} ms\n".replace('.',',')
 text+='\n'
text+='''P95 berarti 95 persen selang waktu antara permintaan gambar berikutnya berada di bawah atau sama dengan nilai tersebut. Angka ini berasal dari pencatatan requestAnimationFrame. Kemampuan layar ponsel fisik untuk menampilkan setiap gambar dapat berbeda.

Pemeriksaan Fungsi

Kami membandingkan berkas Galeri dan Atrium di alamat publik dengan hasil pembuatan lokal. Keduanya sama. Kami mengetuk tombol P–17 hingga kasus pertama terbuka dan memeriksa meja Etika Profesi pada versi publik terakhir. Tombol memiliki tinggi 44 piksel CSS dan menyisakan 14 piksel di bagian bawah pada simulasi layar tegak dan mendatar, termasuk ukuran 320 × 568 dan 844 × 390 piksel.

Pada pengujian lokal, kami membuka 16 pintu melalui Chrome dengan pengurangan gerak aktif. Kami juga menguji mode baca tanpa WebGL, pembatalan saat menyiapkan ruang, pemulihan setelah kegagalan unduh, tombol Lewati animasi, rotasi layar, serta perjalanan kembali ke Galeri dari SMKI dan Etika Profesi. Sebelas pengujian logika lulus. Kami memeriksa 1.008 jalur kamera dan 60 berkas pendukung yang dirujuk situs.
'''
cta=(w/'cta.log').read_text()
assert 'Pixel 7 OK' in cta and 'iPhone 15 Pro OK' in cta and 'FAIL' not in cta
assert all((root/f).read_bytes()==(w/'site'/page).read_bytes() for f,page in [('live.html','index.html'),('live-atrium.html','atrium/index.html')])
(w.parent/'outputs/Uji-Ponsel.txt').write_text(text)
