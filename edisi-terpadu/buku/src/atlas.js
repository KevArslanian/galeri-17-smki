import * as T from 'three'
export function lettering(labels){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=2048
 const c=sheet.getContext('2d')
 c.textAlign='center'
 c.textBaseline='middle'
 for(const [x,y,w,h,t,bg,fg,font,rule] of labels){
  c.fillStyle='#'+bg
  c.fillRect(x-2,y-2,w+4,h+4)
  c.fillStyle=c.strokeStyle='#'+fg
  if(rule){c.lineWidth=Math.max(h*.021,1.2);c.strokeRect(x+3,y+3,w-6,h-6)}
  const lines=t.split('|')
  const height=h/lines.length
  c.font=(font==='f'?'650 ':font==='b'?'820 ':'675 ')+Math.round(height*(font==='b'?.914:rule?.71:.799))+'px '+(font==='f'?'Folio':font==='m'?'monospace':'Index')
  lines.forEach((v,j)=>c.fillText(v,x+w*.5,y+height*(.526+j),w*(rule?.868:.954)))
 }
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace
 map.flipY=false
 map.anisotropy=8
 // Avoid depth ties with the signboard when the whole town fits on screen.
 const m=new T.MeshStandardMaterial({map,polygonOffset:true,polygonOffsetUnits:-2,roughness:.68,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.23})
 m.userData.decal=true
 return m
}
