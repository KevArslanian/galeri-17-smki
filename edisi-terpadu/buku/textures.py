"""Procedural relief for the book, architecture and city skyline."""
from pathlib import Path
import json, base64, io, random
from math import pi
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import map_coordinates

out=Path('generated')
rng=np.random.default_rng(6793)
random.seed(12)
maps={}
def encode(key,im,q=87,fmt='JPEG'):
    buf=io.BytesIO()
    im.save(buf,fmt,quality=q,optimize=True)
    maps[key]='data:image/'+fmt.lower()+';base64,'+base64.b64encode(buf.getvalue()).decode()
def layer(h,w):
    a=rng.standard_normal((h,w)).astype('f')
    return np.asarray(Image.fromarray(a).resize((size,size),Image.Resampling.BICUBIC))
def image(a):
    return Image.fromarray(np.uint8(np.clip(a,0,255)))
def surface(key,height,color,scale=1):
    y,x=np.gradient(height*scale)
    inv=1/np.sqrt(1+x*x+y*y)
    a=np.dstack((128-127*x*inv,128+127*y*inv,color))
    encode(key,image(a),89)
size=1024
y,x=np.indices((size,size),dtype='f')
warp=layer(9,4)*5+layer(24,11)*2.4+layer(3,7)*11+layer(250,46)*.35
rings=(y+warp*.7+15*np.sin(.004*x+11))/22
long=layer(40,3)*9+layer(4,3)*10+layer(310,9)*8+layer(790,17)*9
pits=np.maximum(0,layer(922,76)-1.2)
grain=map_coordinates(long-pits*43,[y+warp,x],mode='wrap')
streaks=np.sin(rings*3)*9+np.sin(rings*6)*4+np.sin(rings*18)*2
wood=grain+streaks+layer(1024,380)*4
surface('walnut',wood,199+wood,.0035)
size=512
y,x=np.indices((size,size),dtype='f')
dots=layer(512,512)
fibres=layer(254,80)+layer(95,320)+layer(133,172)
papier=dots*1.5+fibres+layer(28,22)*.55
surface('fibre',papier,227+papier*3.8,.024)
weave=np.sin(pi*x/2)*np.cos(pi*y/2)+.18*dots+.18*layer(29,16)
surface('weave',weave,197+weave*35,.17)
leather=abs(layer(155,154))+.23*dots+.17*layer(20,27)
surface('hide',leather,200+leather*18,.23)
surface('grain',dots+layer(112,2),222+dots*5+layer(19,30)*4,.013)
edge=layer(510,6)*11+layer(496,1)*16+layer(11,1)*7+layer(20,9)*4
encode('edge',image(215+edge),92)
def city():
    im=Image.new('RGB',(1500,1150))
    d=ImageDraw.Draw(im)
    for y in range(1150):
        v=y/1149
        d.line((0,y,1500,y),fill=tuple(int(a+b*v) for a,b in [(16,111),(42,120),(69,119)]))
    for i in range(640):
        x=random.randint(0,1500);y=random.randint(0,720)
        r=random.choice([0,0,1])
        d.ellipse((x-r,y-r,x+r+1,y+r+1),fill=(93,129,162))
    for j in range(4):
        x=-26
        while x<1500:
            w=random.randint(38,124)
            top=random.randint(372+132*j,794+100*j)
            col=(33-6*j,66-10*j,92-13*j)
            d.rectangle((x,top,x+w,1150),fill=col)
            d.rectangle((x+6,top-15,x+w-13,top),fill=col)
            for k in range(x+8,x+w-9,12):
                for l in range(top+10,1150,18):
                    if random.random()<.52:d.rectangle((k,l,k+6,l+7),fill=random.choice([(213,155,95),(114,121,114),(64,95,121),(63,83,103)]))
            x+=w+random.randint(1,15)
    encode('city',im,85)
city()
Path('generated/textures.js').write_text('export const textures='+json.dumps(maps,separators=(',',':')))
print([(k,len(v)//1024) for k,v in maps.items()])
