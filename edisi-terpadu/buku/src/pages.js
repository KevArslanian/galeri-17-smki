export const routes=['ringkasan','pembahasan','latihan']
export const tabs=['Ringkasan','Pembahasan','Latihan']
export const places=['','Toko Rona','Radio Kota','Kampus','Pusat Data','Stasiun Kota','Pasar Pagi','Balai Warga','Kabar Kota']
export const buildings=['city','shop','radio','campus','data','station','market','hallroom','news']
export function url(n,k=0,i=0){return '#bab-'+n+'-'+routes[k]+(i?'-'+(i+1):'')}
export const intro={url:'#sampul',n:0,no:-1,title:'Hukum Siber'}
export const index={url:'#daftar-isi',n:0,no:0,title:'Daftar isi'}
export const pages=[index]
for(const [j,chapter] of book.entries()){
 const n=j+1
 const sections=[chapter.topics,chapter.cases,[...chapter.mcqs,...chapter.essays]]
 const start=pages.length
 for(const [k,rows] of sections.entries())for(const [i,item] of rows.entries()){
  const no=pages.length,title=k!==2?item[0]:i<3?'Pilihan ganda '+(i+1):'Esai '+(i-2)
  pages.push({n,k,i,item,no,title,chapter,url:url(n,k,i),position:no-start+1,total:sections.reduce((t,s)=>t+s.length,0),length:rows.length})
 }
}
export const lookup=value=>!value||value===intro.url?intro:pages.find(p=>p.url===value)||index
export const next=p=>pages[p.no+1]||index
export const prev=p=>pages[p.no-1]||intro
const cache=new Map()
export function read(key){
 if(cache.has(key))return cache.get(key)
 try{return sessionStorage.getItem('hs:'+key)||''}catch{return ''}
}
export function save(key,value){
 cache.set(key,value)
 try{sessionStorage.setItem('hs:'+key,value);return true}catch{return false}
}
export const keyFor=(p,type)=>p.n+'-'+type+'-'+(p.i-(type==='esai'||type==='nilai'?3:0))
export const choice=p=>read(keyFor(p,'pilihan'))
export const draft=p=>read(keyFor(p,p.k===1?'catatan':'esai'))
export const marks=p=>[0,1,2].map(j=>read(keyFor(p,'nilai')+'-'+j)==='1')
export const score=p=>p.chapter.mcqs.filter((q,i)=>q[5]===choice({...p,i})).length
export const progress=p=>p.chapter.mcqs.filter((q,i)=>choice({...p,i})).length
