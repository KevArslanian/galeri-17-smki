const entry=document.querySelector('.entry'),meter=entry.querySelector('.entry-track')
export function progress(fraction,stage){
 const n=Math.floor(100*fraction),text=document.getElementById('load-text')
 if(text.textContent!==stage)text.textContent=stage
 meter.setAttribute('aria-valuenow',n)
 document.getElementById('load-value').textContent=n+'%'
 document.getElementById('fill').style.transform='scaleX('+fraction+')'
}
export function depart(reduce,done){
 if(entry.hidden||entry.dataset.leaving)return
 entry.dataset.leaving='1'
 for(const b of entry.querySelectorAll('button'))b.hidden=true
 setTimeout(()=>{
  entry.hidden=true
  entry.replaceChildren()
  done()
 },reduce?0:1640)
}
