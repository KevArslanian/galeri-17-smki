from pathlib import Path as P
exec(P(__file__).with_name('code.py').read_text().split('for f in')[0])
edit('galeri/web/arcade.js',
 (' if(auto&&!tour)prepare(s,i)',' const target=auto&&!tour?prepare(s,i):null'),
 (' flight={path,t:0,sec:reduce?.012:path.sec,key,s,after:()=>{',""" if(target&&!target.ready){
  put('preload','Menyiapkan '+label(s,i))
  $('preload').hidden=false
  put('cancel','Batalkan');$('cancel').hidden=false
 }
 flight={path,t:0,sec:reduce?.012:path.sec,key,s,wait:target&&!target.ready?target:null,after:()=>{"""),
 ("function discard(){","function discard(){\n $('preload').hidden=true"),
 (" if(renderer){\n   studio.update", """ // The first GPU upload must finish before the camera leaves its starting position.
 if(flight?.wait){
  if(!flight.wait.ready)return
  flight.wait=null;$('preload').hidden=true
  return
 }
 if(renderer){
   studio.update"""),
 ("const worlds={}","const worlds={}\nwindow.loadGalleryModel=loadModel"),
 ("if(!phone&&!window.smki.startsWith('/assets/'))world(-1)","if(!phone&&!window.smki.startsWith('/assets/'))world(-1)"))
edit('galeri/web/arcade.htm',
 ('#failure{max-width:',"""#preload{position:fixed;z-index:5;left:50%;bottom:max(84px,calc(env(safe-area-inset-bottom) + 70px));transform:translateX(-50%);width:max-content;max-width:85vw;padding:12px 16px;color:#f7ecd9;text-align:center;background:#171610ef;border-bottom:2px solid #eab567}
#failure{max-width:"""),('<button id="jump"', '<div id="preload" role="status" hidden></div>\n<button id="jump"'))
edit('js/model-bytes.js',('// Avoid allocating',"""import {gunzipSync} from 'three/addons/libs/fflate.module.js'

// Avoid allocating"""),
 ("""export function loadModel(loader,source){
 return Array.isArray(source)?loader.loadAsync(source[mobile?1:0]):loader.parseAsync(modelBytes(source),'')
}""","""export async function loadModel(loader,source){
 if(!Array.isArray(source))return loader.parseAsync(modelBytes(source),'')
 const response=await fetch(source[mobile?1:0])
 if(!response.ok)throw Error('Model HTTP '+response.status)
 const bytes=new Uint8Array(await response.arrayBuffer())
 // Some hosts set Content-Encoding and let the browser decompress the model.
 return loader.parseAsync(bytes[0]===31&&bytes[1]===139?gunzipSync(bytes).buffer:bytes.buffer,'')
}"""))
edit('galeri/web/site_assets.py',('base64,hashlib','base64,hashlib,gzip'),("""    def asset(name,data,suffix='glb'):
        key""","""    def asset(name,data,suffix='glb.gz'):
        if suffix=='glb.gz':data=gzip.compress(data,compresslevel=5,mtime=0)
        key"""),
 ("""eth=eth.replace("parseAsync(bytes(parent.kamar), '')","loadAsync(parent.kamar)")""","""eth=eth.replace("new window.GALERI_LIB[2]().parseAsync(bytes(parent.kamar), '')","parent.loadGalleryModel(new window.GALERI_LIB[2](),parent.kamar)")
    assert 'parent.loadGalleryModel' in eth"""),
 ("""hosted+='window.kamar='+json.dumps(room)+'[matchMedia("(pointer:coarse)").matches||innerWidth<780?1:0];'""","""hosted+='window.kamar='+json.dumps(room)+';'"""))
