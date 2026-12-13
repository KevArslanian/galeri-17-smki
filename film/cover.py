from PIL import Image,ImageFont,ImageDraw,ImageFilter,ImageChops
from pathlib import Path
import numpy as np,subprocess as sp,sys
im=Image.new('RGB',(1280,720),'#e9e8e0')
d=ImageDraw.Draw(im)
def font(sz,w=500):
 f=ImageFont.truetype(str(Path.home()/'Library/Fonts/Inter-VariableFont_opsz,wght.ttf'),sz)
 f.set_variation_by_axes([32,w])
 return f
def txt(x,y,t,s,w=550,gap=-.36,fill='#181815'):
 f=font(s,w)
 for c in t:
  d.text((x,y),c,font=f,fill=fill,anchor='ls');x+=f.getlength(c)+gap
for j in range(3):
 x=54+10*j;d.polygon([(x,52),(x+9,31),(x+16,31),(x+7,52)],fill='#171715')
txt(94,52,'SMKI',28,780,-1);txt(200,48,'ANATOMI KEPERCAYAAN',12,530,1.3)
txt(1090,48,'EDISI    /    02',14,560,.5)
txt(55,109,'Sistem Manajemen',19,620);txt(55,129,'Keamanan Informasi',19,620)
txt(1152,109,'Kelas A',19,620);txt(1131,129,'2026 — 27',19,620)
s=Image.new('L',(1900,580));dd=ImageDraw.Draw(s);f=font(500,840);x=0
for c in 'SMKI':
 dd.text((x,450),c,font=f,anchor='ls',fill=255);x+=f.getlength(c)+1
s=s.crop(s.getbbox()).resize((1176,326),Image.Resampling.LANCZOS)
im.paste('#151514',(52,162,1228,488),s)
txt(54,614,'Siapa yang',46,670,-2);txt(54,661,'masih punya akses?',46,670,-2)
txt(984,648,'SIMULASI   /   P–17',16,620,1.5)
d.line((984,665,1224,665),fill='#181818',width=2)
stem='qa/cache/Jacket'
Path(stem+'.rgb').write_bytes(im.tobytes())
def compose(raw):
 model=Image.frombytes('RGB',(1280,720),raw)
 alpha=model.getchannel('R').point([0]+[255]*255)
 background=im.copy()
 for x,y,blur,opacity in [(22,44,29,83),(8,13,9,49)]:
  mask=alpha.filter(ImageFilter.GaussianBlur(blur)).point(lambda x:x*opacity/255)
  mask=mask.resize((1280,720+y));background.paste("#221604",(x,0,x+1280,720+y),mask)
 background.paste(model,(0,0),alpha)
 return background
if 'movie' not in sys.argv:
 cover=compose(sp.check_output(['qa/engine',stem,'65']))
 cover.save('../outputs/Sampul_SMKI.png')
else:
 proc=sp.Popen(['qa/engine',stem],stdout=sp.PIPE)
 ff=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','25','-i','-','-vf','fade=out:st=3.4:d=0.2','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-preset','fast',stem+'.mp4'],stdin=sp.PIPE)
 for t in range(90):
  ff.stdin.write(compose(proc.stdout.read(1280*720*3)).tobytes())
 ff.stdin.close();assert ff.wait()==0 and proc.wait()==0
