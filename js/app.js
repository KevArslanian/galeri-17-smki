import {cover,unmount,directoryArt} from './edition.js'
import {CHAPTERS as C,MEETINGS,GLOSSARY as G} from './data/chapters.js'
import {SOURCES,KIND_LABEL} from './data/sources.js'
import {TOUR,TOUR_ORDER} from './data/tour.js'
import * as P from './logic/progress.js'
import {LABS,esc as e} from './labs.js'
import {search} from './logic/annex.js'
import {stage,close} from './stage.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],main=$('main'),book=window.book,num=n=>String(n).padStart(2,'0')
const titles=['Siapa yang <br>masih punya akses<em>?</em>','Satu data,<br>tiga risiko<em>.</em>','Seberapa<br>besar risikonya<em>?</em>','93 kontrol<em>.</em><br>Mana yang<br>relevan?','Sehari<br>di UDN<em>.</em>','Mana<br>buktinya<em>?</em>','Tiga dari<br>sepuluh<em>.</em>','Delapan<br>lokasi audit<em>.</em>','Tutup<br>berkas<em>.</em>']
const labels=['Berkas P–17','Rekam akademik','Penilaian risiko','Annex A dan SoA','Perencanaan audit','Verifikasi bukti','Laporan temuan','Simulasi UCD','Catatan akhir']
const notes=['Seorang pegawai sudah keluar. Kapan aksesnya benar-benar dicabut?','Pisahkan siapa yang bisa melihat, siapa yang mengubah, dan kapan data bisa dipakai.','Lihat pergeseran kategori ketika satu asumsi diubah.','Bedakan kebutuhan kontrol dengan status penerapannya.','Tetapkan tujuan, ruang lingkup, dan kriteria sebelum memeriksa bukti.','Cocokkan identitas, waktu, dan status. Catat bagian yang belum terbukti.','Batasi kesimpulan pada sampel yang diperiksa.','Telusuri empat dokumen per kelompok dan uji keterangan narasumber.','Lihat kembali keputusan dan bukti yang kamu catat.']
const acts=book.assets,tracks=key=>acts.filter(x=>x.engine==='GLB'&&(x.id.startsWith(key)||key==='B7'&&x.id.startsWith('Z')))
const store=(()=>{try{return localStorage}catch{return null}})()
let state=P.load(store),n=0,rig,lab,timer,toast,sound,read=false,run=false,slide=0,ac,homeStep=0,current,sel={},tourTimer
function say(s){$('#notice').textContent=s;clearTimeout(toast);toast=setTimeout(()=>$('#notice').textContent='',3000)}
function click(){if(!sound)return;ac??=new AudioContext();let o=ac.createOscillator(),g=ac.createGain();o.connect(g).connect(ac.destination);o.frequency.value=430;o.frequency.exponentialRampToValueAtTime(92,ac.currentTime+.06);g.gain.value=.055;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.09);o.start();o.stop(ac.currentTime+.1)}
function save(next){state=next;if(!P.save(store,state))say('Penyimpanan dibatasi. Ekspor catatan sebelum menutup buku.');progress()}
const done=k=>C[k-1].steps.filter(x=>P.isDone(state,k,x)).length
function progress(){if($('#count')&&n>0&&n<8)$('#count').textContent=done(n)+' / '+C[n-1].steps.length+' kegiatan'}
function gallery(k){return k===0?'H':k===8?'F':'B'+k}
function image(k){let file=gallery(k);return window.posters?.[file]?'data:image/jpeg;base64,'+window.posters[file]:'posters/'+file+'.jpg'}
function poster(k){return `<figure><div class="viewport" role="img" aria-label="Model tiga dimensi · ${labels[k]}"><img alt="" src="${image(k)}"></div><figcaption><span id="cap">Seret untuk memutar</span><div><button data-turn="-0.18" aria-label="Putar kiri">↶</button><button data-turn=".18" aria-label="Putar kanan">↷</button><button data-zoom=".16" aria-label="Dekatkan">＋</button><button data-zoom="-.16" aria-label="Jauhkan">−</button><button data-rewind aria-label="Atur ulang model">⟲</button></div></figcaption></figure>`}
function mount(k){
 close();if(read)return
 rig=stage($('.viewport'),gallery(k),obj=>{
 if(!k)return $('[data-examine]')?examine():jump('#case')
 if(k===7){let o=obj;while(o){let m=o.name.match(/Z0([1-8])/);if(m){lab?.onPick({name:'M07_Zone_'+m[1]});return}o=o.parent}}
 if(k===2&&obj.userData.type==='cell')return lab?.onPick(obj.userData)
 if(k===3&&obj.userData.folio!=null)return lab?.open(book.annex[obj.userData.folio].code)
 if(k===7&&obj.name.startsWith('paper')){let d=all('.doc')[+obj.name.slice(5)];if(d){d.open=true;d.scrollIntoView({block:'center'});return}}
 let list=tracks(gallery(k)),a=list.find(x=>obj.name.includes(x.id));if(!a)a=list[(sel.i??0)%list.length];sel.i=(sel.i??0)+1;play(a)
 },s=>{$('#cap').textContent=s})
}
function play(a){if(a){rig?.play(a.track);$('#cap').textContent=a.name;click()}}
function jump(id){$(id)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function index(only=false){return `<div class="listing">${C.filter(c=>!only||state.bookmarks.includes(c.id)).map(c=>`<a href="#/bab/${c.id}"><small>${num(c.id)}</small><strong>${labels[c.id]}</strong><span>${c.meeting}</span><small>${done(c.id)}/${c.steps.length}</small><b>↗</b></a>`).join('')||'<p>Belum ada penanda. Buka bab dan pilih Tandai.</p>'}</div>`}
function footer(){return `<footer><a href="#/">SMKI A · UAJY</a><a href="#/daftar-isi">Indeks</a><a href="#/cari">Glosarium & pencarian</a><a href="#/penanda">Catatan</a><a href="#/sumber">21 sumber</a><a href="#/tur">Tur 3D ↗</a></footer>`}
const strip=k=>`<div class="strip"><span>${num(k)}  /  08</span><div class="ruler">${labels.map((l,i)=>`<a title="${l}" aria-label="${l}" class="${i===k?'here':''}" href="#/${i?'bab/'+i:''}">${num(i)}</a>`).join('')}</div><a href="#/${k===8?'daftar-isi':'bab/'+(k+1)}">${k===8?'Indeks':labels[k+1]} ↗</a></div>`
function home(){
 homeStep=0
 main.innerHTML=`<section class="hero"><div class="copy"><small class="red">00 &nbsp; / &nbsp; Simulasi fiktif &nbsp; — &nbsp; P–17</small><h1>${titles[0]}</h1><p>${notes[0]}</p><button class="cta" data-examine>Periksa kartu <b>↗</b></button> <a class="flat" href="#/daftar-isi">Lihat arsip</a></div>${poster(0)}${strip(0)}</section>
 <article id="case"><small>Latihan buatan buku &nbsp; / &nbsp; Batas penonaktifan 24 jam</small><h2>Kapan aksesnya berhenti?</h2><div class="timeline"><div><b>03 Mei · 08.00</b>SDM mencatat pegawai keluar.</div><div><b>03 Mei · 10.00</b>Atasan menyetujui permintaan.</div><div id="last"><b>Belum diketahui</b>Waktu eksekusi di sistem.</div></div><div class="clock"><i></i><mark>24 jam</mark></div>
 <p>Bukti mana yang mengonfirmasi waktu penonaktifan?</p><div class="seg"><button data-proof="0">Surat keluar</button><button data-proof="1">Persetujuan atasan</button><button data-proof="2">Log perubahan akun</button></div><p id="answer" role="status"></p>
 <a class="cta" href="#/bab/1">Mulai bab pertama ↗</a><a class="flat" href="#/bab/5">Ke verifikasi bukti</a></article>${footer()}`
 if(!read)cover();mount(0)
}
function examine(){
 homeStep=(homeStep%3)+1
 const b=$('[data-examine]')
 if(read)return jump('#case')
 rig.direct(['ReleaseCard','PeelCorner','ExplodeContact'].slice(0,homeStep),{zoom:[0,.09,.33,.47][homeStep]},true)
 $('#cap').textContent=['','Kartu dilepas dari klip','Sudut laminasi terangkat','Lapisan kontak · ilustrasi'][homeStep]
 b.innerHTML=['','Buka laminasi ↗','Pisahkan kontak ↗','Periksa kronologi ↓'][homeStep]
 if(homeStep===3){b.removeAttribute('data-examine');b.dataset.jump='#case'}
}
function proof(i){
 const ok=i===2
 $('#answer').textContent=ok?'Log mencatat 4 Mei pukul 12.00. Selisihnya 28 jam, sehingga akses dicabut 4 jam setelah batas simulasi.':i?'Persetujuan menunjukkan izin untuk memproses. Cari bukti kapan perubahan terjadi.':'Surat keluar hanya memberi waktu awal perhitungan.'
 if(ok){rig?.direct([],{answer:1});$('.clock').classList.add('reconcileClock');$('#last').innerHTML='<b>04 Mei · 12.00</b>Log sistem · terlambat 4 jam.';save({...state,p17:true})}
}
function motion(u){
 const a=state.attempts[n]||{},s=u.s??-1,selected=book.annex.findIndex(x=>x.code===a.sel)
 let tracks=[]
 if(n===1)tracks=['ExtendTray',...([...u.picked||[]].map(k=>({C:'RotateFilter',I:'AlignRecords',A:'StallReader'})[k]))]
 if(n===2&&a.treat)tracks=['UnfoldScale']
 if(n===3)tracks=[s>=0&&'OpenRail',u.soa&&'LiftFolio',a.rows?.[a.sel]?.status&&'SlideDecision']
 if(n===4)tracks=['UnrollPlan',Object.keys(a.kinds||{}).length&&'OpenFolder']
 if(n===5)tracks=[...u.seen||[]].map(k=>({record:'DrawHR',badge:'RevealRequest',display:'WakeTerminal'})[k])
 if(n===6)tracks=[s>=0&&'PressLever',a.cls&&'FoldMargin']
 if(n===7)tracks=['UnfoldCampus',s>=0&&acts.find(x=>x.id==='Z'+num(s+1))?.track,a.tab==='kertas'&&'TurnWorkpaper']
 rig?.direct(tracks,{s,a:u.a??0,b:u.b??0,sel:n===3&&selected<0?[0,37,45,59][s]??-1:selected,session:u.session??0,sample:1,doc:a.doc??-1,zoom:s>=0?.1:0},true)
}
function tasks(k){return Object.entries(book.tasks).filter(([id])=>k===2?id==='tanyaklausul':k===3&&id!=='tanyaklausul').map(([id,list])=>`<details><summary>${book.sources.find(x=>x.id===id).file} · ${list.length} soal</summary><p>Jawaban mandiri tersimpan di perangkat ini. ${id==='tanyaklausul'?'Soal terakhir menyebut klausul 9 di bagian 10 sesuai naskah sumber.':'Isi kode kontrol dan alasan. Untuk Annex 6–8, sertakan C atau NC.'}</p>${list.map((q,i)=>`<label class="field">${i+1}. ${e(q)}<textarea data-task="${id+i}">${e(state.notes?.[id+i])}</textarea></label>`).join('')}</details>`).join('')}

function insights(k){
 let a=state.attempts[k]||{},row=a.rows?.[a.sel]||{},z=book.ucd.paket[(a.zone||1)-1]
 const clauses=['Konteks organisasi','Kepemimpinan','Perencanaan','Dukungan','Operasi','Evaluasi kinerja','Peningkatan']
 const examples=['Batas lingkup SMKI','Penetapan tanggung jawab','Penilaian risiko dan rencana penanganan','Kompetensi dan dokumen terkendali','Catatan pelaksanaan penanganan','Hasil pengukuran dan audit internal','Tindakan korektif dan uji efektivitas']
 const notes=[
 '',`<button data-play="RestoreFeed">Uji pemulihan ↗</button><p id="recover"></p>`,
 `<div class="grid5">${[10,8,4,2,1].flatMap((v,i)=>[1,10,50,100,200].map((d,j)=>`<button data-pair="${4-i}${j}" title="${v} × ${d}">${v*d}</button>`)).join('')}</div><p class="note">Kemungkinan meningkat ke atas, dampak ke kanan. Pilih sel untuk menguji kombinasi.</p><label>Asumsi skor sisa setelah penanganan<select id="res"><option value="">Pilih dua nilai</option>${[1,2,4,8,10].flatMap(v=>[1,10,50,100,200].map(d=>`<option value="${v*d}">${v} × ${d}</option>`)).join('')}</select></label><output id="resval"></output>`,
 `<div class="setImplementation">${['Belum Diterapkan','Sebagian Diterapkan','Sudah Diterapkan Penuh'].map(x=>`<span>${x}</span>`).join('')}</div><div class="compareControl"><p>FintechPintar · A.8.5<br>Applicable<br>Sebagian Diterapkan</p><p id="chosen">Pilih kontrol untuk membandingkan.</p></div>`,
 `<div class="separatePlan"><span>Tujuan</span><span>Lingkup</span><span>Kriteria</span></div><div class="layoutAgenda">${[30,90,60,60,60,60,60,30].map((x,i)=>`<span style="flex:${x}" data-hour="${i===4?-1:i>4?i-1:i}">${x}</span>`).join('')}</div><p class="note">Durasi dalam menit, termasuk jeda 12.00–13.00. Pilih sesi di jadwal.</p><label>Uji tambahan waktu sesi (menit)<input type="number" min="0" max="240" id="extra" value="0"></label><output id="conflict"></output>`,
 `<div class="alignEvidence">${['EMP-014','EMP-022','EMP-031'].map((x,i)=>`<button data-inspect="${i}">${x}</button>`).join('')}</div><p id="inspectEvidence">Pilih ID untuk menelusuri AC-03 dan AC-02.</p>`,
 `<div class="feedFinding">${['Kriteria','Kondisi','Bukti','Kesenjangan'].map(x=>`<div>${x}</div>`).join('')}</div><progress id="followUp" max="4" value="0"></progress><p>Uji ulang memerlukan bukti baru. Status efektivitas belum terverifikasi.</p>`,
 `<div id="papers"></div>`]
 return `<section class="bench"><h3>${['','Kapan layanan pulih?','Bandingkan asumsi','Bandingkan dengan contoh','Alokasi waktu','Cocokkan identitas','Jejak laporan','Hubungkan bukti'][k]}</h3>${notes[k]}${k<3?`<h4>Klausul 4–10 · week 2.pdf</h4><div class="traceCycle">${clauses.map((x,i)=>`<button data-clause="${i}">${4+i} · ${x}</button>`).join('')}</div><p id="separateClauses">Pilih klausul untuk melihat contoh bukti dan kaitannya dengan PDCA.</p>`:''}</section>`
}
function refresh(u={}){
 let a=state.attempts[n]||{}
 if(n===2)all('[data-pair]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pair===''+(a.l??2)+(a.i??2)))
 if(n===3&&$('#chosen')){
  let row=a.rows?.[a.sel]||{}
  all('.setImplementation span').forEach(b=>b.classList.toggle('on',b.textContent===row.impl))
  $('#chosen').textContent=a.sel?'A.'+a.sel+' · '+[row.status,row.impl,row.just].filter(Boolean).join(' / '):'Pilih satu kontrol.'
 }
 if(n===4){all('.separatePlan span').forEach((b,i)=>b.classList.toggle('on',i===a.sheet));all('[data-hour]').forEach(b=>b.classList.toggle('on',+b.dataset.hour===a.session));if($('#extra'))$('#extra').oninput()}
 if(n===5)$('.alignEvidence')?.classList.toggle('aligned',Object.keys(a.open||{}).length>=2)
 if(n===6){all('.feedFinding div').forEach((b,i)=>b.classList.toggle('on',!!u.seen?.has(i)));if($('#followUp'))$('#followUp').value=a.order?.length||0}
 if(n===7&&$('#papers')){
 let z=book.ucd.paket[a.zone-1]
 if(!z){$('#papers').textContent='Pilih satu kelompok terlebih dahulu.';return}
 $('#papers').innerHTML=`<div class="seg">${z.dokumen.map((d,i)=>`<button data-doc="${i}" aria-pressed="${i===a.doc}">${d.kode}</button>`).join('')}</div><h4>Kertas kerja kelompok ${z.no}</h4>${['Rencana audit','Daftar periksa','Log bukti','Temuan','Laporan','Pembukaan','Penutupan'].map((x,i)=>`<details class="wp"><summary>E${i+1} · ${x}</summary><label>Catatan<textarea data-task="wp-${z.no}-${i}">${e(state.notes?.['wp-'+z.no+'-'+i])}</textarea></label></details>`).join('')}<p>Pilih bukti yang mendukung E4.</p><div class="linkEvidence">${z.dokumen.map(d=>`<label><input type="checkbox" data-link="${d.kode}" ${state.links?.[d.kode]?'checked':''}> ${d.kode} <i></i> E4</label>`).join('')}</div><output id="linked"></output>`
 linked()
 }
}
function linked(){if($('#linked'))$('#linked').textContent=all('[data-link]:checked').length?'Dasar E4 · '+all('[data-link]:checked').map(b=>b.dataset.link).join(', '):'Belum ada bukti terhubung ke E4.'}
function chapter(k){
 document.body.dataset.chapter=k;if(!read)document.body.classList.add('folio')
 let c=C[k-1],a=c.apply
 main.innerHTML=`<section class="spread"><aside>${poster(k)}<div id="controls">${tracks(gallery(k)).map(x=>`<button title="${e(x.name)}" data-play="${x.track}">${x.id}</button>`).join('')}</div></aside>
 <div class="reading"><div class="intro"><small>${num(k)} &nbsp; / &nbsp; ${labels[k]}</small><h1>${titles[k]}</h1><p>${c.question}</p><button class="cta" data-jump="#activity">Buka latihan ↓</button> <button class="flat" id="mark">${state.bookmarks.includes(k)?'Hapus penanda':'Tandai'}</button></div>
 <section id="activity"><small>${c.meeting} &nbsp; · &nbsp; <span id="count"></span></small><h2>${labels[k]}</h2><p>${notes[k]}</p><div id="lab"></div>${insights(k)}${tasks(k)}
 <section class="quiz"><small>Cek pemahaman</small><h3>${a.q}</h3>${a.options.map((x,i)=>`<button data-quiz="${i}">${x}</button>`).join('')}<p role="status" id="feedback"></p></section>
 <details><summary>Rujukan bab · ${c.refs.length}</summary>${c.refs.map(x=>`<p><b>${e(SOURCES[x.src]?.file||x.src)}</b> · ${e(x.at)}<br>${e(x.note)} <small>${KIND_LABEL[x.kind]||''}</small></p>`).join('')}</details>
 <button class="flat" id="retry">Ulangi latihan bab ini</button><a class="cta" href="#/bab/${k+1}">${labels[k+1]} ↗</a></section></div></section>${strip(k)}${footer()}`
 mount(k);save({...state,last:k})
 if(k===4)$('#extra').oninput=()=>{let s=state.attempts[4]?.session,m=+$('#extra').value;$('#conflict').textContent=s==null?'Pilih sesi dahulu.':s===6?'Waktu selesai bergeser '+m+' menit.':m>(s===3?60:0)?'Bertabrakan dengan sesi berikutnya.':'Tidak ada benturan dengan sesi berikutnya.'}
 lab=LABS[k]($('#lab'),{get:()=>state.attempts[k]||{},set:p=>{save(P.setAttempt(state,k,p));if(k===3||k===2)queueMicrotask(()=>{if(n===k)lab?.sync()})},done:id=>save(P.markStep(state,k,id)),isDone:id=>P.isDone(state,k,id),announce:say,data:book,motion:u=>{if(k===n){motion(u);refresh(u)}}})
 $('#mark').onclick=()=>{save(P.toggleBookmark(state,k));$('#mark').textContent=state.bookmarks.includes(k)?'Hapus penanda':'Tandai'}
 $('#retry').onclick=()=>{if(confirm('Kosongkan jawaban latihan utama bab ini? Progres dan catatan terpisah tetap tersimpan.')){save(P.resetAttempt(state,k));chapter(k);jump('#activity')}}
 if(k===7)$('#lab').addEventListener('toggle',ev=>{if(ev.target.matches('.doc[open]'))selectDoc(all('.doc').indexOf(ev.target))},true)
 if(k===3&&current[2]&&book.annex.some(x=>x.code===current[2])){lab.open(current[2]);jump('.soa')}
}
function selectDoc(i){save(P.setAttempt(state,7,{doc:i}));rig?.direct([],{doc:i});refresh()}
function summary(){
 let t=P.trackProgress(state,Object.fromEntries(C.map(c=>[c.id,c.steps.length])))
 return `<small>Progres kegiatan · bukan nilai ujian</small><h2>Kontrol ${Math.round(t.A*100)}%<br>Audit ${Math.round(t.B*100)}%</h2><p>${state.p17?'P–17 · Selisih 4 jam terkonfirmasi dari log fiktif.':'P–17 · Belum memeriksa log.'}</p><p>${Object.keys(state.notes||{}).filter(x=>state.notes[x].trim()).length} catatan · ${e(Object.keys(state.links||{}).filter(x=>state.links[x]).join(', '))||'Belum ada bukti tertaut'}</p><button class="cta" id="export">Ekspor catatan ↓</button> <label class="flat">Impor JSON<input type="file" id="import" accept=".json"></label>`
}
function directory(page){
 if(page==='penanda'||n===8){
 main.innerHTML=`<section class="hero"><div class="copy">${summary()}</div>${poster(8)}</section><article class="closeCase"><h2>Penanda</h2>${index(true)}<h2>Semua kegiatan</h2>${index()}</article>${footer()}`
 mount(8);rig?.direct(['ReturnCard'])
 $('#export').onclick=()=>{let b=document.createElement('a');b.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));b.download='Catatan-SMKI.json';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),2000)}
 $('#import').onchange=async ev=>{try{let data=JSON.parse(await ev.target.files[0].text());if(data.version!==1||!Array.isArray(data.bookmarks)||!data.steps||!data.attempts||Object.values(data.notes||{}).some(x=>typeof x!=='string'))throw Error();if(confirm('Ganti progres perangkat ini dengan isi berkas?')){save(data);route()}}catch{say('Berkas catatan tidak cocok.')}}
 return
 }
 let body=page==='sumber'?`<h1>Sumber<em>.</em></h1><p>21 berkas perkuliahan. Tautan situs kuliah memerlukan akses kelas.</p>${book.sources.map(x=>`<p class="source"><small>Bab ${e(x.chapters)}</small> ${SOURCES[x.id]?.url?`<a target="_blank" rel="noopener" href="${SOURCES[x.id].url}">${e(x.file)} ↗</a>`:e(x.file)}</p>`).join('')}`:page==='cari'?`<h1>Telusuri<em>.</em></h1><input id="query" aria-label="Cari istilah atau kontrol" placeholder="Misalnya A.8.5, MFA, integritas"><div id="hits"></div>`:`<small>Sistem Manajemen Keamanan Informasi A · UAJY</small><h1>Indeks<em>.</em></h1><p><a href="#/tur">Tur 3D ↗</a> &nbsp; <a href="#/penanda">Catatan dan penanda ↗</a> ${state.last?` &nbsp; <a href="#/bab/${state.last}">Lanjutkan bab ${state.last} ↗</a>`:''}</p>${index()}<details><summary>Urutan pertemuan</summary>${MEETINGS.map(m=>`<p>${m.label} · ${m.topic} ${m.chapters.map(x=>`<a href="#/bab/${x}">Bab ${x} ↗</a>`).join(' ')}</p>`).join('')}</details>`
 main.innerHTML=`<article>${body}</article>${footer()}`
 if(!read&&page==='daftar-isi')directoryArt(titles,labels,image)
 if($('#query')){let q=$('#query');q.oninput=()=>{let s=q.value.trim(),items=s?search(book.annex,s):book.annex;$('#hits').innerHTML=G.filter(x=>Object.values(x).join(' ').toLowerCase().includes(s.toLowerCase())).map(x=>`<p><b>${x.id}</b> · ${x.en}<br>${x.def} <small>${x.ref}</small></p>`).join('')+items.map(x=>`<p class="source"><a href="#/bab/3/${x.code}">A.${x.code} · ${e(x.title_id)} ↗</a></p>`).join('')||'Tidak ada hasil.'};q.oninput();q.focus()}
}

const frames=TOUR_ORDER.flatMap(k=>[{k,title:labels[k],text:notes[k],src:C[k-1].meeting},...TOUR[k].map(x=>({...x,k}))])
function tour(){
 clearTimeout(tourTimer);const f=frames[slide];n=f.k
 main.innerHTML=`<section class="hero tour"><div class="copy"><small>Tur terpandu &nbsp; / &nbsp; ${num(slide+1)} — ${frames.length}</small><h2>${e(f.title)}</h2><p>${e(f.zone?book.ucd.paket[f.zone-1].lingkup:f.text)}</p><small>${e(f.src)}</small><div><button data-slide="-1" aria-label="Sebelumnya">←</button><button id="pause">${run?'Jeda':'Putar'}</button><button data-slide="1" aria-label="Berikutnya">→</button><a class="flat" href="#/bab/${n}">Buka bab ↗</a></div></div>${poster(n)}</section>${footer()}`
 mount(n);motion(f.sel||{})
 $('#pause').onclick=()=>{run=!run;tour()}
 if(run)tourTimer=setTimeout(()=>{if(slide===frames.length-1){run=false;$('#pause').textContent='Putar';return}slide++;tour()},f.sel?7800:3000)
}
function route(){
 unmount();clearTimeout(tourTimer);close();rig=lab=null;run=false;sel={}
 current=location.hash.slice(2).split('/');let page=current[0]
 n=page==='bab'&&/^[1-8]$/.test(current[1])?+current[1]:0
 window.scrollTo(0,0)
 if(!page)home()
 else if(page==='tur'){slide=0;run=!matchMedia('(prefers-reduced-motion: reduce)').matches;tour()}
 else if(n&&n<8)chapter(n)
 else directory(page)
 document.title=(page==='tur'?'Tur terpandu':n?labels[n]:'Anatomi Kepercayaan')+' · SMKI'
 if(!$('#query'))main.focus({preventScroll:true})
}
const clauses=['Batas lingkup SMKI','Penetapan tanggung jawab','Penilaian risiko dan rencana penanganan','Kompetensi dan dokumen terkendali','Catatan pelaksanaan penanganan','Hasil pengukuran dan audit internal','Tindakan korektif dan uji efektivitas']
main.addEventListener('input',ev=>{let t=ev.target;if(t.dataset.task)save({...state,notes:{...state.notes,[t.dataset.task]:t.value}})
 if(t.dataset.link){save({...state,links:{...state.links,[t.dataset.link]:t.checked}});linked()}
 if(t.id==='res'){let a=state.attempts[2]||{},v=[1,2,4,8,10][a.l??2]*[1,10,50,100,200][a.i??2];$('#resval').textContent=!a.treat?'Pilih penanganan dahulu.':t.value?'Skor awal '+v+' → sisa '+t.value+' menurut asumsi yang dipilih.':'';rig?.play('UnfoldScale')}
 if(t.name?.startsWith('el-'))rig?.play('PressLever')
})
document.querySelector('.skip').onclick=ev=>{ev.preventDefault();main.focus()}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button,a');if(!b)return
 click();let d=b.dataset
 if('examine'in d)examine()
 if(d.jump)jump(d.jump)
 if(d.proof)proof(+d.proof)
 if(d.zoom)rig?.zoom(+d.zoom)
 if(d.turn)rig?.turn(+d.turn)
 if('rewind'in d){rig?.reset();if(!n&&$('#case')){homeStep=0;let c=$('.cta');delete c.dataset.jump;c.dataset.examine='';c.innerHTML='Periksa kartu ↗';$('#cap').textContent='Seret untuk memutar'}}
 if(d.play){play(acts.find(x=>x.track===d.play));if(d.play==='RestoreFeed'&&$('#recover'))$('#recover').textContent='Baki bergerak lagi. Bandingkan waktu layanan pulih dengan waktu saat data dibutuhkan.'}
 if(d.slide){run=false;slide=(slide+Number(d.slide)+frames.length)%frames.length;tour()}
 if(d.pair)lab.onPick({type:'cell',row:+d.pair[0],col:+d.pair[1]})
 if(d.clause){let j=+d.clause;all('[data-clause]').forEach(t=>t.setAttribute('aria-pressed',b===t));$('#separateClauses').textContent=['Plan','Plan','Plan','Dukungan lintas tahap','Do','Check','Act → Plan'][j]+' · '+clauses[j];rig?.direct([],{s:j,zoom:.12});$('#separateClauses').animate([{transform:'translateY(12px)'},{transform:'none'}],{duration:500})}
 if(d.inspect){let j=+d.inspect;$('#inspectEvidence').textContent=['Dosen-014','Staf-022','Staf-031'][j]+' · Nomor yang serupa belum membuktikan identitas. Minta konfirmasi pemetaan akun dari SDM.';rig?.direct([],{s:j,zoom:.3})}
 if(d.doc){let x=all('.doc')[+d.doc];if(x){x.open=true;x.scrollIntoView({block:'center'})}selectDoc(+d.doc)}
 if(d.quiz){let a=C[n-1].apply,i=+d.quiz;$('#feedback').textContent=(a.answer===i?'Tepat. '+a.why:a.miss[i]);all('[data-quiz]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(b.id==='sound'){sound=!sound;b.setAttribute('aria-pressed',sound);b.textContent='Suara '+(sound?'+':'−');if(sound)click()}
 if(b.id==='read'){read=!read;document.body.classList.toggle('reader',read);b.textContent=read?'Mode 3D':'Mode baca';route()}
})
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape')location.hash='/daftar-isi'
 if(current[0]==='tur'&&['ArrowLeft','ArrowRight',' '].includes(ev.key)&&!ev.target.closest('button')){ev.preventDefault();if(ev.key===' ')$('#pause').click();else $('[data-slide="'+(ev.key==='ArrowLeft'?-1:1)+'"]').click()}
})
document.addEventListener('pointerdown',ev=>{if(run&&ev.target.closest('.viewport')){run=false;clearTimeout(tourTimer);$('#pause').textContent='Putar'}})
window.addEventListener('hashchange',route)
window.addEventListener('scroll',()=>{if(!n&&$('.jacket')&&!read){let p=Math.min(1,scrollY/innerHeight);$('.hero').style.setProperty('--scroll',p);rig?.direct([],{zoom:p*.18+Math.min(.47,homeStep*.15)})}},{passive:true})
route()
