let encoding=false
function film(t){
 const ease=a=>{a=clamp(a,0,1);return a*a*(3-2*a)}
 const mix=(a,b,f)=>a.map((n,i)=>lerp(n,b[i],f))
 let p,ang=-Math.PI/2
 if(t<5){
  let f=t/5
  p=[.08*Math.sin(f*pi),1.54+.21*f,3.72-11.64*f,.11*Math.sin(f*pi*2),.139-.071*f]
  showRoom('',0)
 }else if(t<10){
  let f=(t-5)/5
  p=mix([.7,1.43,-4.05,1.96,.19],[-.84,1.74,-5.78,1.52,.037],f)
  showRoom('S02',ease((t-8.1)/1.65))
 }else{
  let eth=t<17.5,i=eth?3:0,y=-5.6*i,f=t-(eth?10:17.5)
  if(eth){
   p=mix([-.82,1.65,y+1.47,ang+.347,.135],[.57,1.61,y,ang,.10],ease(f/3.1))
   p=mix(p,[4.68,1.987,y,ang,.05],ease((f-2.4)/4.45))
   p[2]-=.4*ease((f-5.1)/2.9);p[3]-=.172*ease((f-5.1)/2.9)
   showRoom('E04',ease((f-1.32)/2.25))
  }else{
   let q=f/5.5
   p=[4.13+.716*q,1.94+.16*q,1.24-2.16*q,ang+Math.atan2(1.24-2.16*q,2.81-.716*q),.035-.078*q]
   showRoom('E01',1)
  }
 }
 pose(p)
}
async function exportMovie(){
 if(encoding)return
 encoding=true;let frames=[]
 try{
  const enc=new VideoEncoder({output(chunk){const a=new Uint8Array(chunk.byteLength);chunk.copyTo(a);frames.push(a)},error(e){put('hint','Kesalahan '+e.message)}})
  enc.configure({codec:'avc1.42001f',width:1280,height:720,bitrate:8500000,framerate:24,avc:{format:'annexb'}})
  renderer.setPixelRatio(1);renderer.setSize(1280,720,false);cam.aspect=1280/720;cam.fov=59;cam.updateProjectionMatrix()
  for(let i=0;i<552;i++){
   film(i/24);renderer.render(scene,cam)
   const f=new VideoFrame(canvas,{timestamp:Math.round(1e6*i/24)})
   enc.encode(f,{keyFrame:i%48===0});f.close()
   if(i%6===0){put('hint','Render '+i+' / 552');await new Promise(r=>setTimeout(r,1))}
   if(enc.encodeQueueSize>8)await enc.flush()
  }
  await enc.flush();enc.close()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(frames,{type:'application/octet-stream'}));a.download='Galeri17_walk.h264';a.innerText='Simpan video';a.style.pointerEvents='auto';$('pair').appendChild(a);a.click()
  put('hint','Selesai · '+frames.length+' frame')
 }catch(e){put('hint',String(e));console.error(e)}
}
$('tour').textContent='Render video'
$('tour').onclick=exportMovie
