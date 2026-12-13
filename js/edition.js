import {atlas} from './lusion.js'
let release
export function unmount(){release?.();release=null;document.body.classList.remove('first','library','folio')}
export function cover(){
 document.body.classList.add('first')
 let h=document.querySelector('.hero')
 h.classList.add('jacket')
 h.insertAdjacentHTML('afterbegin',`<svg class="display" viewBox="0 0 1480 401" aria-hidden="true" preserveAspectRatio="none"><text x="-6" y="391" textLength="1486" lengthAdjust="spacingAndGlyphs" style="font:900 525px 'Helvetica Neue',Arial,sans-serif;letter-spacing:-.051em">SMKI</text></svg><span class="edition">Sistem Manajemen<br>Keamanan Informasi</span><span class="session">Kelas A<br>2026 — 27</span>`)
}
export function directoryArt(titles,labels,image){
 document.body.classList.add('library')
 const body=document.querySelector('article')
 const images=labels.slice(1,8).map((x,i)=>`<a class="spreadlink" href="#/bab/${i+1}"><span class="image" data-src="${image(i+1)}" style="background-image:url('${image(i+1)}')"></span><span class="plate"><small>0${i+1} / 07 &nbsp; — &nbsp; ${x}</small><strong>${titles[i+1]}</strong><span class="goto">Buka bab ↗</span></span></a>`).join('')
 body.insertAdjacentHTML('afterbegin',`<div class="exhibit"><h2>Arsip visual<em>.</em></h2>${images}</div>`)
 let canvas=document.createElement('canvas');canvas.className='sync';document.body.append(canvas)
 let stop=atlas(body,canvas)
 release=()=>{stop?.();canvas.remove()}
}
