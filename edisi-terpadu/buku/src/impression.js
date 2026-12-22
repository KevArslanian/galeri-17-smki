function font(style){
  return style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily
}
function box(c,style,x,y,w,h){
  if(style.backgroundColor!=='rgba(0, 0, 0, 0)'){
    c.fillStyle=style.backgroundColor
    c.beginPath()
    c.roundRect(x,y,w,h,style.borderRadius.endsWith('%')?Math.min(w,h)*.5:parseFloat(style.borderRadius)||0)
    c.fill()
  }
  for(const side of ['Top','Left','Right','Bottom']){
    const width=parseFloat(style['border'+side+'Width'])
    if(width>0){
      c.fillStyle=style['border'+side+'Color']
      const row=side==='Top'||side==='Bottom'
      c.fillRect(x+(side==='Right'?w-width:0),y+(side==='Bottom'?h-width:0),row?w:width,row?width:h)
    }
  }
}
export function impression(el){
  // Take word positions from the laid-out page, retaining manual breaks and emphasis.
  const original=el.style.transform
  el.style.transform='none'
  const bounds=el.getBoundingClientRect(),range=document.createRange()
  const lines=[]
  function collect(node,style){
    if(node.nodeType===Node.TEXT_NODE){
      for(const m of node.data.matchAll(/\S+/gu)){
        range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length)
        const r=range.getBoundingClientRect()
        if(!r.width)continue
        const word=m[0],x=r.left-bounds.left,y=r.top-bounds.top,h=r.height
        const ink=style.color, face=font(style)
        lines.push(c=>{
          c.font=face
          c.fillStyle=ink
          c.textBaseline='middle'
          c.fillText(word,x,y+h*.51,r.width+.35)
        })
      }
      return
    }
    if(node.nodeType!==Node.ELEMENT_NODE||node.tagName==='svg'||node.classList.contains('tabs'))return
    style=getComputedStyle(node)
    if(style.display==='none'||style.visibility==='hidden')return
    const rects=Array.from(node.getClientRects())
    for(const r of rects) lines.push(c=>box(c,style,r.left-bounds.left,r.top-bounds.top,r.width,r.height))
    if(style.overflowY==='auto'||style.overflowY==='hidden'){
      const r=node.getBoundingClientRect()
      lines.push(c=>{c.save();c.beginPath();c.rect(r.left-bounds.left,r.top-bounds.top,r.width,r.height);c.clip()})
    }
    if(node.tagName==='TEXTAREA'){
      const r=node.getBoundingClientRect(),text=node.value
      lines.push(c=>{
        c.save()
        c.beginPath();c.rect(r.left-bounds.left,r.top-bounds.top,r.width,r.height);c.clip()
        c.font=font(style);c.fillStyle=style.color
        let i=0
        for(const line of text.split('\n')){
          let run=''
          for(const word of line.split(' ')){
            if(c.measureText(run+word).width>r.width-25){
              c.fillText(run,r.left-bounds.left+10,r.top-bounds.top+24+i*25);i++;run=''
            }
            run+=word+' '
          }
          c.fillText(run,r.left-bounds.left+10,r.top-bounds.top+24+i*25);i++
        }
        c.restore()
      })
    }
    for(const child of node.childNodes)collect(child,style)
    if(style.overflowY==='auto'||style.overflowY==='hidden')lines.push(c=>c.restore())
  }
  collect(el)
  el.style.transform=original
  return (c,w,h)=>{
    c.save();c.scale(w/bounds.width,h/bounds.height)
    for(const line of lines)line(c)
    c.restore()
  }
}
