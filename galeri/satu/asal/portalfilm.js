let encoding=false
async function film(t){
 const smooth=T.MathUtils.smoothstep
 const a=smooth(t,0,1.64),b=smooth(t,1.13,3.86)
 const p=clamp((t-3.86)/flightDuration,0,1)
 const x=-.75+.35*a+5.08*b
 const z=2.38*(1-a)+.18*Math.sin(pi*b)
 showRoom('E07',smooth(t,.98,2.43))
 cam.fov=65;cam.updateProjectionMatrix()
 pose([x,1.61+.345*b,-33.6+z,-pi/2+Math.atan2(z,Math.max(1.87,3.3-x)),.104-.101*b])
 if(p<=0){
   renderer.render(scene,cam)
   windowFX.draw(.5,.5,0,.4*Math.pow(Math.sin(pi*b),2),t,1)
   return
 }
 if(p>.817){
  window.forcePaint=true
  preparing.el.contentWindow.portalSeek(Math.min(.86,zoomAt((t-3.86)/flightDuration)))
  const mark=performance.now()
  while(window.forcePaint&&performance.now()-mark<4000)await new Promise(r=>setTimeout(r,5))
  if(window.forcePaint) throw Error('Diorama tidak merespons')
 }
 windowFX.draw(.5,.5,p,breeze(p),t,1)
}
async function exportMovie(){
 if(encoding)return
 encoding=true;let frames=[]
 try{
  preload(1,6)
  while(!preparing.ready)await new Promise(r=>setTimeout(r,25))
  if(!preparing.hasImage)throw Error('Diorama belum siap')
  const enc=new VideoEncoder({output(chunk){const a=new Uint8Array(chunk.byteLength);chunk.copyTo(a);frames.push(a)},error(e){put('hint','Kesalahan '+e.message)}})
  enc.configure({codec:'avc1.42001f',width:1280,height:720,bitrate:16500000,framerate:30,avc:{format:'annexb'}})
  renderer.setPixelRatio(1);renderer.setSize(1280,720,false);cam.aspect=1280/720;cam.fov=59;cam.updateProjectionMatrix()
  for(let i=0;i<300;i++){
   await film(i/30)
   const f=new VideoFrame(canvas,{timestamp:Math.round(1e6*i/30)})
   enc.encode(f,{keyFrame:i%60===0});f.close()
   if(i%6===0){put('hint','Render '+i+' / 300');await new Promise(r=>setTimeout(r,1))}
   if(enc.encodeQueueSize>8)await enc.flush()
  }
  await enc.flush();enc.close()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(frames,{type:'application/octet-stream'}));a.download='Semilir_Final.h264';a.innerText='Simpan video';a.style.pointerEvents='auto';$('pair').appendChild(a);a.click()
  put('hint','Selesai · '+frames.length+' frame')
 }catch(e){put('hint',String(e));console.error(e)}
}
$('tour').textContent='Render video'
$('tour').onclick=exportMovie

