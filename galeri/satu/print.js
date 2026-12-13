// The browser paints the readable page with CSS3D. Print its text into the
// camera pass only for the offline video, whose frames do not include DOM.
function printForFilm(w){
 const {scene,pageObj}=w.STAGE
 if(!pageObj)return
 const page=pageObj.element, body=page.querySelector('.sheet-body')
 const sheet=document.createElement('canvas')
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

