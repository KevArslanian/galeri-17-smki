const smaller=document.querySelector('[data-zoom="-1"]'),larger=document.querySelector('[data-zoom="1"]')
const step=.17
export let zoom=0
export function setZoom(value){
 zoom=Math.max(-.34,Math.min(.96,value))
 smaller.setAttribute('aria-disabled',zoom===-.34)
 larger.setAttribute('aria-disabled',zoom===.96)
}
smaller.onclick=()=>setZoom(zoom-step)
larger.onclick=()=>setZoom(zoom+step)
export function zoomKey(event){
 if(!['-','+','='].includes(event.key))return false
 event.preventDefault()
 setZoom(zoom+(event.key==='-'?-step:step))
 return true
}
