from pathlib import Path as P
import io,json,struct,base64,hashlib,gzip
from PIL import Image
def compact(buf,limit):
    # Repack embedded images on four-byte boundaries. Keep all geometry and animation buffers unchanged.
    end=20+struct.unpack_from('<I',buf,12)[0]
    doc=json.loads(buf[20:end])
    images={im['bufferView']:im for im in doc.get('images',[])}
    if not images:return buf
    data=memoryview(buf)[end+8:]
    out=bytearray()
    for i,view in enumerate(doc['bufferViews']):
        start=view.get('byteOffset',0)
        part=data[start:start+view['byteLength']]
        if i in images:
            image=Image.open(io.BytesIO(part))
            # Keep printed material sharp. Lighting maps and timber only carry surface detail.
            name=images[i].get('name','')
            size=min(limit,384) if name.endswith(('_n','_mr','_normal','_rough','_oak','_walnut')) else limit
            if max(image.size)>size:
                if image.mode=='P':image=image.convert('RGBA' if 'transparency' in image.info else 'RGB')
                image.thumbnail((size,size),Image.Resampling.LANCZOS)
                stream=io.BytesIO()
                alpha='A' in image.getbands() or 'transparency' in image.info
                image.save(stream,'PNG' if alpha else 'JPEG',quality=87)
                images[i]['mimeType']='image/png' if alpha else 'image/jpeg'
                part=stream.getvalue()
        view.update(byteOffset=len(out),byteLength=len(part))
        out.extend(part)
        out.extend(bytes(-len(out)%4))
    doc['buffers'][0]['byteLength']=len(out)
    head=json.dumps(doc,separators=(',',':')).encode()
    head+=b' '*(-len(head)%4)
    return struct.pack('<4s4I',b'glTF',2,28+len(head)+len(out),len(head),0x4e4f534a)+head+struct.pack('<II',len(out),0x004e4942)+out

def publish(folder,game,html,eth,gates,corridor):
    folder=P(folder)
    assets=folder/'assets'
    assets.mkdir(exist_ok=True,parents=True)
    (folder/'atrium').mkdir(exist_ok=True)
    def asset(name,data,suffix='glb.gz'):
        if suffix=='glb.gz':data=gzip.compress(data,compresslevel=5,mtime=0)
        key=hashlib.sha256(data).hexdigest()[:12]
        dest=assets/f'{name}-{key}.{suffix}'
        dest.write_bytes(data)
        return '/assets/'+dest.name
    def variants(path,limit):
        raw=path.read_bytes()
        full=asset(path.stem,raw)
        mobile=asset(path.stem,compact(raw,limit))
        return [full,mobile]
    models={x.stem:variants(x,960) for x in P('models').glob('*.glb') if x.stem!='Iris'}
    def atrium(page):
        a=page.index('window.models=')
        b=page.index('};',a)+2
        return page[:a]+'window.models='+json.dumps(models)+';'+page[b:]
    (folder/'atrium/index.html').write_text(atrium(P('world/index.html').read_text()))
    front={k:variants(P('galeri/models/gate',k+'.glb'),640) for k in gates}
    hall={k:variants(P('galeri/models/corridor',k+'.glb'),512) for k in corridor if k!='tex'}
    hall['tex']=corridor['tex']
    links=dict(gates=front,corridor=hall,kamarEntry=base64.b64encode(P('galeri/models/kamar/ENTRY.glb').read_bytes()).decode(),
               ethics=asset('book',eth.encode(),'html'),smki=asset('hall',atrium(html).encode(),'html'))
    room=variants(P('galeri/models/kamar/KAMAR.glb'),640)
    hosted=''.join('window.'+key+'='+json.dumps(value)+';' for key,value in links.items())
    hosted+='window.kamar='+json.dumps(room)+';'
    start=game.index('window.gates=')
    end=game.index('</script>',start)
    (folder/'index.html').write_text(game[:start]+hosted+game[end:])
