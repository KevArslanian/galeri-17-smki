// Keep the brass dial turning on the compositor during the document change.
// The ring radii match the front view captured by qa/stop.cjs.
export function timepiece(id,source,started){
 const cover=document.createElement('div')
 cover.id=id
 cover.setAttribute('aria-hidden','true')
 cover.style.cssText='position:fixed;inset:0;z-index:99999;overflow:hidden;background:#172d2b;pointer-events:none'
 const face=new Image()
 face.alt=''
 face.fetchPriority='high'
 face.src=source
 face.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover'
 const ring=face.cloneNode()
 ring.style.cssText='position:absolute;left:calc(50% - 50vmax);top:calc(50% - 50vmax);width:100vmax;height:100vmax;mask-image:radial-gradient(closest-side,transparent 54%,#000 55% 66.2%,transparent 67%)'
 cover.append(face,ring)
 document.body.append(cover)
 cover.wind=start=>{
  const turn=ring.animate([{transform:'rotate(0turn)'},{transform:'rotate(1turn)'}],{duration:9000,iterations:Infinity})
  turn.currentTime=Math.max(0,Date.now()-start)
  cover.angle=()=>-turn.currentTime*Math.PI/4500
 }
 if(started)cover.wind(started)
 return cover
}
