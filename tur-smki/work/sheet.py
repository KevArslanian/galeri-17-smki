from PIL import Image,ImageOps
import glob,sys,os
from pathlib import Path
os.chdir(Path(__file__).parent)
files=sorted(glob.glob(sys.argv[1]+'*.jpg'))
a=Image.new('RGB',(1060,340*((len(files)+1)//2)))
for i,p in enumerate(files):
 a.paste(ImageOps.contain(Image.open(p),(528,338)),(i%2*530,i//2*340))
a.save(sys.argv[1]+'-sheet.jpg',quality=88)
