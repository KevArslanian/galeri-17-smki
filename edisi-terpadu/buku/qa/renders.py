from pathlib import Path
from PIL import Image, ImageOps, ImageStat
import hashlib, json
root=Path('renders')
manifest=json.loads(Path('qa/rendered.json').read_text())
anchors=json.loads(Path('src/stillspots.json').read_text())
output=Path('qa/sheets')
output.mkdir(exist_ok=True)
expected=set(manifest)|{'ruang-'+key for key in manifest}|{'denah','sampul','sampul-tegak','trem','trem-tegak','pulang','denah-tegak','meja'}
issues=[]
names={p.stem for p in root.glob('*.webp')}
assert expected==names,(expected-names,names-expected)
n=0
touched=[]
for name in expected:
    data=(root/(name+'.webp')).read_bytes()
    assert (Path('build/hukum-siber/renders')/(name+'.webp')).read_bytes()==data
    if name in manifest:
        page,step,variant=manifest[name]
        assert str(page)+'-'+str(step) in anchors,name
    n+=len(data)
for group,prefix in [('reading',''),('room','ruang-')]:
    files=list(manifest.keys())
    rows,cols=8,10
    for i in range(0,len(files),rows*cols):
        dest=Image.new('RGB',(cols*150,rows*120),(245,239,222))
        section=files[i:i+rows*cols]
        for j,key in enumerate(section):
            name=prefix+key
            file=root/(name+'.webp')
            with Image.open(file) as im:
                im.load()
                if not prefix:
                    assert im.mode=='RGBA'
                    alpha=im.getchannel(3)
                    x,y,r,b=alpha.point(lambda a: 255 if a>200 else 0).getbbox()
                    if min(x,y,im.width-r,im.height-b)<3:issues.append([key,'edge',(x,y,r,b)])
                    anchor=anchors['-'.join(key.split('-')[:2])]
                    sx,sy=round(anchor[0]*im.width),round(anchor[1]*im.height)
                    if not alpha.crop((sx-20,sy-20,sx+20,sy+20)).getextrema()[1]:
                        touched.append(key)
                tile=ImageOps.contain(im,(148,118))
                if ImageStat.Stat(tile).stddev[1]<11:issues.append([name,'blank'])
                dest.paste(tile,(150*(j%cols),120*(j//cols)),None if prefix else tile.getchannel(3))
        dest.save(output/(group+str(i//(rows*cols))+'.jpg'),quality=88)
for name in expected-set(manifest)-{'ruang-'+key for key in manifest}:
    with Image.open(root/(name+'.webp')) as im:im.load()
print('verified',len(expected),'total bytes',n,'spots',len(anchors),'edge or low contrast',len(issues),'detached markers',len(touched))
print(issues[:18],touched[:12])
