let encoding=false
const under=document.createElement('canvas'),take=document.createElement('canvas')
for(const o of [under,take]){o.width=1280;o.height=720}
const underCtx=under.getContext('2d'),takeCtx=take.getContext('2d',{alpha:false})
function captureStage(source){
 underCtx.drawImage(source,0,0,1280,720)
 window.forcePaint=false
}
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
 if(p>=glideStart){
  window.forcePaint=true
  preparing.el.contentWindow.portalSeek(Math.min(.998,zoomAt((t-3.86)/flightDuration)))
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
  printForFilm(preparing.el.contentWindow)
  const enc=new VideoEncoder({output(chunk){const a=new Uint8Array(chunk.byteLength);chunk.copyTo(a);frames.push(a)},error(e){put('hint','Kesalahan '+e.message)}})
  enc.configure({codec:'avc1.42001f',width:1280,height:720,bitrate:16500000,framerate:30,avc:{format:'annexb'}})
  renderer.setPixelRatio(1);renderer.setSize(1280,720,false);cam.aspect=1280/720;cam.fov=59;cam.updateProjectionMatrix()
  for(let i=0;i<300;i++){
   await film(i/30)
   takeCtx.drawImage(under,0,0)
   takeCtx.drawImage(canvas,0,0)
   const f=new VideoFrame(take,{timestamp:Math.round(1e6*i/30)})
   enc.encode(f,{keyFrame:i%60===0});f.close()
   if(i%6===0){put('hint','Render '+i+' / 300');await new Promise(r=>setTimeout(r,1))}
   if(enc.encodeQueueSize>8)await enc.flush()
  }
  await enc.flush();enc.close()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(frames,{type:'application/octet-stream'}));a.download='BukuTunggal_E07.h264';a.innerText='Simpan video';a.style.pointerEvents='auto';$('pair').appendChild(a);a.click()
  put('hint','Selesai · '+frames.length+' frame')
 }catch(e){put('hint',String(e));console.error(e)}
}
$('tour').textContent='Render video'
$('tour').onclick=exportMovie

// The browser paints the readable page with CSS3D. Print its text into the
// camera pass only for the offline video, whose frames do not include DOM.
function printForFilm(w){
 const [T]=w.GALERI_LIB
 const {scene,pageObj}=w.STAGE
 if(!pageObj)return
 const page=pageObj.element, body=page.querySelector('.sheet-body')
 const sheet=w.document.createElement('canvas')
 sheet.width=1280;sheet.height=Math.round(parseFloat(page.style.height)*2)
 const ink=sheet.getContext('2d')
 ink.scale(2,2);ink.fillStyle='#8f4821'
 ink.font='bold 17px Arial';ink.fillText('BAB 07    /    FOKUS UAS',48,59)
 ink.fillRect(48,78,540,1);ink.fillStyle='#272017'
 let y=136
 const line=(text,font,step,max=540)=>{
   ink.font=font
   let phrase=''
   for(const word of text.trim().split(/\s+/)){
     const next=phrase?phrase+' '+word:word
     if(ink.measureText(next).width>max){ink.fillText(phrase,48,y);y+=step;phrase=word}
     else phrase=next
   }
   if(phrase){ink.fillText(phrase,48,y);y+=step}
 }
 line(body.querySelector('h1').textContent,'bold 39px Georgia',45)
 y+=14;line(body.querySelector('h1+p').textContent,'23px Georgia',31)
 y+=19;ink.fillStyle='#653a28';line('Isi bab','bold 25px Georgia',38)
 let i=0
 for(const li of body.querySelectorAll('.toc .t')){
  if(y>sheet.height/2-70)break
  line(++i+'    '+li.textContent,'bold 18px Arial',29);y+=7
 }
 const tx=new T.CanvasTexture(sheet)
 tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
 const label=new T.Mesh(new T.PlaneGeometry(640,sheet.height*.5),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}))
 label.position.copy(pageObj.position);label.position.y+=.001
 label.quaternion.copy(pageObj.quaternion);label.scale.copy(pageObj.scale)
 scene.add(label)
}

