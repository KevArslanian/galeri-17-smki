import {chromium} from 'playwright'
import fs from 'node:fs'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1524,height:792}})
 const panel=(file,label)=>'<section><img src="data:image/png;base64,'+fs.readFileSync(file).toString('base64')+'"><span>'+label+'</span></section>'
 await p.setContent('<style>body{background:#131717;margin:0;display:flex;gap:4px}section{position:relative;overflow:hidden;width:760px;height:792px}img{position:absolute;left:-287px;top:-95px}span{position:absolute;left:14px;top:14px;background:#141918;padding:7px 12px;color:#fff5df;font:500 21px system-ui}</style>'+panel('before-centre.png','Sebelum')+panel('live-centre.png','Sesudah'))
 await p.screenshot({path:'../../outputs/Meja-08.png'})
}finally{await b.close()}
