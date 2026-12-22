const fs=require('node:fs'),esbuild=require('esbuild')
global.book=JSON.parse(fs.readFileSync('src/book.js','utf8').slice(13))
global.window=global
const code=esbuild.buildSync({stdin:{contents:`
import {pages} from './src/pages.js'
import {trial} from './src/trials.js'
import {file} from './src/evidence.js'
import {tickets,stubs} from './src/hints.js'
import {correction} from './src/feedback.js'
import {examples} from './src/notes.js'
import {discussion} from './src/discussion.js'
import {lesson} from './src/lessons.js'
globalThis.api={discussion,lesson,pages,trial,file,tickets,stubs,correction,examples}
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false,format:'cjs',loader:{'.geojson':'json'}}).outputFiles[0].text
Function(code)()
const {pages,trial,file,tickets,stubs,correction,examples}=api
const cases=[],raw=[]
function extract(obj){
 if(typeof obj==='string')raw.push(obj)
 else if(obj&&typeof obj==='object')Object.values(obj).forEach(extract)
}
extract(book);extract(api.discussion);extract(examples);extract(tickets);extract(stubs)
const rendered=JSON.parse(fs.readFileSync('qa/rendered.json'))
for(const p of pages.slice(1)){
 if(!p.k)extract(api.lesson(p))
 if(p.k===1){
  extract(file(p))
  cases.push([p.n+'.'+(p.i+1),p.item[0],file(p).map(a=>a.slice(0,4).join(' ')).join(' / ')].join(' | '))
 }
 if(p.k===2&&p.i<3)for(const c of 'ABCD')extract(correction(p.n,p.i,c))
 for(const [no,s,k] of Object.values(rendered)){
  if(p.no===no&&(!k||k==='0'||k==='000')){
   const a=trial(p,s)
   extract([a.note,a.question,a.buttons.map(([name])=>name)])
  }
 }
}
fs.writeFileSync('qa/cases.txt',cases.join('\n'))
fs.writeFileSync('qa/material.txt',[...new Set(raw)].join('\n'))
const phrases={}
for(const str of new Set(raw)){
 const words=str.toLowerCase().match(/[a-zA-Z0-9]+/g)||[]
 for(let i=0;i+4<=words.length;i++){
  const g=words.slice(i,i+4).join(' ')
  phrases[g]=(phrases[g]||0)+1
 }
}
console.log('entries',raw.length,'unique',new Set(raw).size)
console.log('Repeated phrases',Object.entries(phrases).sort((a,b)=>b[1]-a[1]).filter(([,n])=>n>=4).slice(0,14))

