import fs from 'node:fs'
import path from 'node:path'
const [planFile,actualFile]=process.argv.slice(2)
if(!planFile||!actualFile){console.error('node verify.mjs SMKI_V2.plan.json /path/ke/actual.json');process.exit(2)}
const json=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const plan=json(planFile),result=json(actualFile),base=fs.realpathSync(path.dirname(actualFile)),errors=[],cache=new Map()
function check(ok,reason){if(!ok)throw new Error(reason)}
function file(rel){
 check(typeof rel==='string'&&rel&&!path.isAbsolute(rel),'jalur relatif kosong atau tidak valid')
 const p=fs.realpathSync(path.resolve(base,rel))
 check(p.startsWith(base+path.sep)&&fs.statSync(p).isFile()&&fs.statSync(p).size>0,'jalur atau ukuran salah '+rel)
 return p
}
function load(p){
 if(cache.has(p))return cache.get(p)
 const b=fs.readFileSync(p)
 check(b.toString('ascii',0,4)==='glTF'&&b.readUInt32LE(4)===2&&b.readUInt32LE(8)===b.length,'header GLB rusak')
 const end=20+b.readUInt32LE(12)
 check(b.toString('ascii',16,20)==='JSON'&&b.toString('ascii',end+4,end+7)==='BIN','butuh GLB dengan JSON dan BIN tertanam')
 let value={g:JSON.parse(b.toString('utf8',20,end)),buf:b.subarray(end+8)}
 cache.set(p,value);return value
}
function rows({g,buf},idx){
 const a=g.accessors[idx],v=g.bufferViews[a.bufferView],n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type]
 check(n&&a.componentType===5126&&!a.sparse&&!v.extensions?.EXT_meshopt_compression&&v.buffer===0,'gunakan ekspor QA track float32 tanpa kompresi atau sparse')
 const stride=v.byteStride||4*n,offset=(v.byteOffset||0)+(a.byteOffset||0)
 check(a.count>1&&offset+(a.count-1)*stride+4*n<=buf.length,'data keyframe terpotong')
 return Array.from({length:a.count},(_,i)=>Array.from({length:n},(_,j)=>buf.readFloatLE(offset+i*stride+j*4)))
}
function animated(p,r){
 const d=load(p),g=d.g,clip=g.animations?.find(x=>x.name===r.track)
 check(r.node&&clip?.channels?.length,'klip atau nama node hilang')
 const active=clip.channels.filter(c=>g.nodes[c.target.node]?.name===r.node&&['translation','rotation','scale','weights'].includes(c.target.path))
 check(active.length,'tidak ada channel untuk node target')
 const valid=active.some(c=>{
  const s=clip.samplers[c.sampler],times=rows(d,s.input).flat(),out=rows(d,s.output)
  const k=s.interpolation==='CUBICSPLINE'?3:1
  check(times.every((t,i)=>Number.isFinite(t)&&t>=0&&(!i||t>times[i-1])),'waktu klip tidak valid')
  const width=out.length/(k*times.length)
  check(Number.isInteger(width)&&width>=1&&out.flat().every(Number.isFinite),'nilai track tidak valid')
  const val=i=>out.slice((k*i+(k===3?1:0))*width,(k*i+(k===3?1:0)+1)*width).flat()
  const v=val(0)
  return times.some((_,i)=>{
   const w=val(i)
   if(c.target.path==='rotation')return 1-Math.abs(w.reduce((t,x,j)=>t+x*v[j],0)/(Math.hypot(...v)*Math.hypot(...w)))>1e-7
   return w.some((x,j)=>Math.abs(x-v[j])>1e-7)
  })
 })
 check(valid,'pose semua keyframe identik')
}
function compare(key,want,got){
 if(!Array.isArray(got)){errors.push(key+' tidak ada');return}
 const s=new Set(got),missing=want.filter(x=>!s.has(x)),extra=got.filter(x=>!want.includes(x))
 if(s.size!==got.length||missing.length||extra.length)errors.push(key+' kurang '+missing.length+' ekstra '+extra.length+' duplikat '+(got.length-s.size)+' '+missing.slice(0,8).join(', '))
}
const actual=Array.isArray(result.assets)?result.assets:[]
compare('assets',plan.assets.map(a=>a.id),actual.map(a=>a.id))
compare('sourceIds',plan.sources.map(a=>a.id),result.sourceIds)
compare('documentIds',plan.zones.flatMap(z=>z.documents.map(a=>a.id)),result.documentIds)
compare('controlIds',plan.controls.map(a=>a.id),result.controlIds)
compare('workpaperIds',plan.workpapers.map(a=>a.id),result.workpaperIds)
compare('activityIds',plan.chapters.flatMap(c=>c.steps.map(a=>c.id+'/'+a.id)),result.activityIds)
let ok=0
for(const item of plan.assets){
 const r=actual.find(x=>x.id===item.id)
 if(!r)continue
 try{
  check(r.engine===item.engine&&r.track===item.track,'mesin atau track tidak sesuai')
  const p=file(r.source)
  if(item.engine==='GLB')animated(p,r)
  else check(/\.(m?js|ts|tsx|jsx|vue|svelte)$/i.test(p)&&fs.readFileSync(p,'utf8').includes(item.track),'nama track runtime tidak ditemukan')
  check(/\.(mp4|webm)$/i.test(file(r.proof))&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start>=0&&r.end>r.start,'video atau rentang waktu bermasalah')
  check(/\.(png|jpe?g|webp|webm|mp4)$/i.test(file(r.resetProof)),'bukti reset salah')
  ok++
 }catch(e){errors.push(item.id+' '+e.message)}
}
console.log(ok+'/'+plan.assets.length+' aset lolos pemeriksaan struktur. Isi video, fungsi RT, aksesibilitas dan kualitas gerak perlu uji terpisah.')
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}

