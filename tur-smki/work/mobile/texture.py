from pathlib import Path as P
import io,json,struct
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
            if max(image.size)>limit:
                image.thumbnail((limit,limit),Image.Resampling.LANCZOS)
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
