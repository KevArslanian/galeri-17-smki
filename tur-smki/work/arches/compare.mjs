import {chromium} from 'playwright'
import fs from 'node:fs'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1060,height:614}})
 const panel=(file,label)=>'<section><img src="data:image/png;base64,'+fs.readFileSync(file).toString('base64')+'"><span>'+label+'</span></section>'
 await p.setContent('<style>body{background:#231913;margin:0;display:grid;gap:4px}section{position:relative;overflow:hidden;height:305px}img{position:absolute;left:-209px;top:-192px}span{position:absolute;left:14px;top:14px;background:#201911;padding:7px 12px;color:#fff5df;font:500 20px system-ui}</style>'+panel('before-chrome-imersif-wide-up.png','Sebelum')+panel('live-chrome-imersif-wide-up.png','Sesudah'))
 await p.screenshot({path:'../../outputs/Lengkungan-Galeri.png'})
}finally{await b.close()}
