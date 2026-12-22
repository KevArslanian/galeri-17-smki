from PIL import Image,ImageOps
import sys,glob,os
from pathlib import Path
os.chdir(Path(__file__).parent)
g=sys.argv[1]
paths=sorted(glob.glob(g+'-S??-*.jpg'))
a=Image.new('RGB',(1280,8*190))
for i,p in enumerate(paths):
 im=Image.open(p)
 a.paste(ImageOps.contain(im,(318,188)),(i%4*320,i//4*190))
a.save(g+'-gates.jpg',quality=92)
