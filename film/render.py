from PIL import Image,ImageDraw,ImageFont
import numpy as np,sys,json,subprocess as sp,wave
from pathlib import Path
scenes=[
('H','Berkas P-17','Siapa yang\nmasih punya\nakses?', 'Pegawai sudah keluar. Kapan aksesnya benar-benar dicabut?','SIMULASI PEMBUKA   /   P–17'),
('B1','Rekam akademik','Satu data,\ntiga risiko.', 'Siapa yang boleh membaca? Apakah isinya benar? Bisakah data diakses saat dibutuhkan?','01    KERAHASIAAN  /  INTEGRITAS  /  KETERSEDIAAN'),
('B2','Matriks risiko','Dampak\nberlipat.', 'Kemungkinan tetap 4. Saat dampak naik dari 50 ke 100, skor berpindah dari sedang ke tinggi.','02    KEMUNGKINAN  ×  DAMPAK'),
('B3','Annex A','93 kontrol.\nSatu pilihan.', 'Tentukan apakah kontrol diperlukan. Catat alasannya sebelum menilai penerapannya.','03    FINTECHPINTAR   /   SOA'),
('B4','Rencana audit','Sehari\ndi UDN.', 'Apa yang akan diperiksa? Tetapkan tujuan, batas pemeriksaan, dan kriteria sebelum audit.','04    08.00 — 15.30   /   UDN'),
('B5','Rekonsiliasi','Mana\nbuktinya?', 'Bandingkan data SDM, permintaan akses, dan catatan sistem. Kolom kosong perlu dikonfirmasi.','05    UCD   /   PENGENDALIAN AKSES'),
('B6','Temuan audit','Tiga dari\nsepuluh.', 'Tiga akun sampel melewati tenggat. Apakah bukti ini cukup untuk menyimpulkan kondisi seluruh akun?','06    SAMPEL   /   BATAS SIMPULAN'),
('B7','Simulasi audit','Delapan\nlokasi.', 'Pilih kelompok. Telusuri empat dokumen, uji keterangan narasumber, lalu catat dasar temuan.','07    UCD   /   32 DOKUMEN'),
('F','Berkas P-17','Terlambat\nempat jam.', 'Log menunjukkan 28 jam sejak pegawai keluar. Batas kasus ini 24 jam. Persetujuan saja belum membuktikan waktu pencabutan.','PENUTUP   /   P–17')]
Y,X=np.mgrid[:720,:1280]
g=np.exp(-((X-910)/320)**2-((Y-324)/325)**2)
rng=np.random.default_rng(177)
bg=np.clip(np.stack([16+47*g,17+45*g,16+42*g],axis=-1)+rng.normal(0,1.35,(720,1280,1)),0,255).astype('uint8')
C='#f4f2e9';O='#ff5635';M='#b7b7af'
def font(s,b=0):return ImageFont.truetype('/System/Library/Fonts/'+['Supplemental/Arial.ttf','Supplemental/Arial Bold.ttf','Menlo.ttc'][b],s)
def label(x,y,t,size,b=0,col=C,spacing=0):
 f=font(size,b)
 for letter in t:
  d.text((x,y),letter,fill=col,font=f,anchor='ls');x+=f.getlength(letter)+spacing
def render(k):
 global d
 i,key,title,desc,foot=scenes[k]
 stem='qa/cache/'+i
 info=json.load(open(stem+'.json'));total=info['total'];gap=info['gap']
 im=Image.fromarray(bg);d=ImageDraw.Draw(im)
 for j in range(3):
  x=54+10*j;d.polygon([(x,66),(x+9,43),(x+16,43),(x+7,66)],fill=O)
 label(95,66,'SMKI',29,1,C,-2)
 label(204,62,'ANATOMI KEPERCAYAAN',13,2,M,1)
 label(433,62,'VOL. 02',13,2,M)
 label(56,163,'0'+str(k)+'   —   '+key.upper(),15,2,O,1)
 lines=title.splitlines()
 s=min(102,int(490/max((font(100,1).getlength(l)/100-.061*len(l)) for l in lines)))
 for j,line in enumerate(lines):label(51,267+j*s*.94,line,s,1,C,-s*.061)
 y=267+(len(lines)-1)*s*.94+66;line=''
 for w in desc.split():
  if font(22).getlength(line+' '+w)>466:label(57,y,line,22,0,M,-.18);y+=30;line=''
  line=(line+' '+w).strip()
 label(57,y,line,22,0,M,-.18)
 label(56,656,foot,14,2,C,.2)
 for j in range(60):d.line((55+8*j,685,55+8*j,674 if j%5==0 else 681),fill='#767872')
 Path(stem+'.rgb').write_bytes(im.tobytes())
 print('Rendering',i,total,flush=True)
 frame=min(total-1,20+int(gap*.85)) if i!="F" else 11
 if 'still' in sys.argv:
  raw=sp.check_output(['qa/engine',stem,str(frame)])
  poster=Image.frombytes('RGB',(1280,720),raw)
  poster.save(stem+'.jpg',quality=94);poster.crop((548,0,1268,720)).save('posters/'+i+'.jpg',quality=94)
  return
 proc=sp.Popen(['qa/engine',stem],stdout=sp.PIPE)
 ff=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','25','-i','-','-vf',f'drawbox=x=0:y=718:w=iw:h=2:c=0x343531:t=fill,fade=in:d=0.16,fade=out:st={(total-5)/25}:d=0.2','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-preset','fast',stem+'.mp4'],stdin=sp.PIPE)
 for t in range(total):
  b=proc.stdout.read(1280*720*3)
  assert len(b)==1280*720*3
  im=Image.frombytes('RGB',(1280,720),b);d=ImageDraw.Draw(im)
  x=55+int(472*(t+1)/total)
  d.rectangle((x,671,x+2,688),fill=O)
  ff.stdin.write(im.tobytes())
 ff.stdin.close();assert ff.wait()==0 and proc.wait()==0
def finish():
 files=(["qa/cache/Jacket"] if Path("qa/cache/Jacket.mp4").exists() else [])+["qa/cache/"+s[0] for s in scenes]
 Path('qa/cache/list.txt').write_text(''.join('file '+Path(f).name+'.mp4\n' for f in files))
 sr=44100;waves=[]
 for j,f in enumerate(files):
  a=json.load(open(f+'.json'));dur=a['total']/25
  t=np.arange(round(dur*sr))/sr;w=np.zeros_like(t)
  for n in [0,7,12,16,23]:
   freq=55*2**((n+[0,0,0,5,2,0,5,2,-2,0][j])/12)
   w+=.034*np.sin(2*np.pi*t*freq+.35*np.sin(t*1.64))*np.minimum(1,t*2)*np.minimum(1,(dur-t)*2)
  for k in range(len(a['seq'])):
   x=np.maximum(0,t-(20+(k+.61)*a['gap'])/25)
   w+=.12*np.sin(2*np.pi*(124+760*np.exp(-x*46))*x)*np.exp(-x*25)+.09*rng.normal(size=t.shape)*np.exp(-x*108)*(x>0)
  waves.append(w)
 with wave.open('qa/cache/audio.wav','wb') as out:
  out.setparams((1,2,sr,0,'NONE','NONE'));out.writeframes((np.concatenate(waves)*32767).astype('<i2').tobytes())
 sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','qa/cache/list.txt','-i','qa/cache/audio.wav','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','../outputs/Anatomi_SMKI.mp4'],check=True)
if 'finish' in sys.argv:finish()
else:
 for k,s in enumerate(scenes):
  if s[0] in sys.argv or 'all' in sys.argv:render(k)
