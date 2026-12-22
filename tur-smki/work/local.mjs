import {createServer} from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
const home=process.env.W+'/site'
createServer((req,res)=>{
 let file=new URL('http://local'+req.url).pathname
 if(file.endsWith('/'))file+='index.html'
 let target=path.join(home,file)
 if(!target.startsWith(home+'/')||!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':file.endsWith('.glb')?'model/gltf-binary':'text/html; charset=utf-8','Content-Length':fs.statSync(target).size})
 fs.createReadStream(target).pipe(res)
}).listen(5195,'127.0.0.1')
