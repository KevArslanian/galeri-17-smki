from PIL import Image, ImageFont, ImageDraw
from pathlib import Path
import math as m, numpy as np
path=Path('data');rng=np.random.default_rng(17)
def font(sz,w=500):
 f=ImageFont.truetype(str(Path.home()/'Library/Fonts/Inter-VariableFont_opsz,wght.ttf'),sz)
 f.set_variation_by_axes([32,w])
 return f
def drawtxt(x,y,text,size,weight=540,color='#171616',gap=0):
 f=font(size,weight)
 for c in text:d.text((x,y),c,font=f,anchor='ls',fill=color);x+=f.getlength(c)+gap
def grain(im,amp):
 a=np.float32(im);h,w=a.shape[:2]
 return Image.fromarray(np.clip(a+rng.normal(0,amp,(h,w,1)),0,255).astype('uint8'))
rust='#ff4918';char='#141414'
im=Image.new('RGB',(2140,1350),'#ede9db');d=ImageDraw.Draw(im)
for i in range(93):
 a=i*.0171
 d.line([(int(1550+((577+2*i)*m.cos(t*.008+a)+117*m.cos(t*.08+a*8))),int(621+(384+1.7*i)*m.sin(t*.008+a)+70*m.cos(t*.055+6*a))) for t in range(790)],fill='#c4bdac',width=2)
d.rectangle((0,926,2140,1350),fill=rust)
for j in range(4):
 x=97+j*29;d.polygon([(x,140),(x+27,69),(x+47,69),(x+20,140)],fill=char)
drawtxt(245,139,'SMKI',95,750,gap=-5)
drawtxt(1650,125,'AKSES   /   STAF',51,610,gap=2)
drawtxt(590,790,'P–17',705,730,gap=-26)
drawtxt(166,582,'PEGAWAI',46,640,gap=3)
drawtxt(166,648,'0017 — 2025',45,540)
for j in range(65):
 x=165+j*6;d.line((x,715,x,836),fill=char,width=int(rng.integers(1,7)))
drawtxt(432,1070,'Biro Administrasi',94,620,gap=-3)
drawtxt(433,1176,'Staf Arsip',85,480,gap=-3)
drawtxt(436,1284,'SIMULASI FIKTIF     /     UAJY',40,570,gap=2)
drawtxt(1670,1054,'BERLAKU S/D',38,610,gap=2)
drawtxt(1660,1170,'31.12.27',109,670,gap=-4)
grain(im,4.1).save(path/'p17.jpg',quality=95,subsampling=0)
im=Image.new('RGB',(2048,320),'#ff4810');d=ImageDraw.Draw(im)
for x in [25,1030]:
 drawtxt(x,232,'SMKI',208,830,gap=-10)
 drawtxt(x+578,142,'AKSES',63,780,gap=4)
 drawtxt(x+580,218,'P–17   /   A',58,660,gap=1)
for y in [12,303]:
 d.line((0,y,2048,y),fill='#b23412',width=7)
 for x in range(0,2048,31):d.line((x,y,17+x,y),fill='#ff996a',width=4)
y,x=np.mgrid[:320,:2048];w=.86+.075*np.sin(x*1.65+y*.84)+.095*np.cos(x*1.65-y*.84)
im=Image.fromarray((np.float32(im)*w[:,:,None]).clip(0,255).astype('uint8')).transpose(Image.Transpose.ROTATE_90)
grain(im,6).save(path/'strap.jpg',quality=95)

