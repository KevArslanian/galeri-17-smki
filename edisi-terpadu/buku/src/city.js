import * as T from 'three'
import {link,button,el} from './screen.js'
import {intro,index,url,places,lookup,read} from './pages.js'
import {icon,number} from './symbols.js'

const questions=[
 'Mengapa tagihan naik Rp10.000 setelah pembeli mengonfirmasi harga?',
 'Siapa yang bertanggung jawab atas rekaman suara tiruan?',
 'Bolehkah alamat mahasiswa dipakai untuk promosi?',
 'Apa yang harus diperiksa setelah laporan kebocoran data masuk?',
 'Perlukah pengelola stasiun mengenali setiap penumpang?',
 'Mengapa kopi tiba-tiba muncul di urutan pertama?',
 'Apa yang terjadi saat warga hanya melihat satu pendapat?',
 'Siapa yang mendapat bagian dari biaya pemasangan iklan?'
]
const emblem='<svg viewBox="0 0 44 58" aria-hidden="true"><path d="M20 13 14 8l11-5h14M7 41V19q0-6 15-6t15 6v22q0 3-4 3H11q-4 0-4-3ZM8 30h28M8 20h28m-14 0v10M13 44l-6 11m24-11 6 11M4 51h36M13 37h2m14 0h2M2 23v6m40-6v6" /><circle cx="22" cy="37" r="2.5"/></svg>'
export const aboard=()=>url(lookup(read('last')).n||1,2)
export function town(state){
 const panel=el('town')
 const p=state.page
 panel.hidden=!!p.n
 if(p.n){panel.innerHTML='';return}
 const map=p===index
 const last=lookup(read('last'))
 const pins=book.map(({title},j)=>link(url(j+1),number(j+1),'class="stop" style="--order:'+j+'" data-stop="'+(j+1)+'" aria-label="Bab '+(j+1)+'. '+title+'"')).join('')
 panel.innerHTML=(map?'<nav aria-label="Pilih lokasi" id="stops">'+pins+'</nav>':'')+
 '<div id="platform">'+link(aboard(),emblem,'class="tram" title="Ke latihan" aria-label="Naik trem untuk berlatih"')+'<div id="route"></div><nav aria-label="Buka buku">'+
 (map?button('index',icon('list')+'Judul bab'):link(index.url,icon('map')+'Pilih bab'))+
 (map&&last.n?link(last.url,'Lanjut Bab '+last.n+icon('forward'),'class="board"'):link(last.n?last.url:url(1),(last.n?'Lanjut Bab '+last.n:'Buka Bab 1')+icon('forward'),'class="board"'))+'</nav></div>'
 description(0)
 for(const pin of panel.querySelectorAll('.stop')){
  const select=()=>description(+pin.dataset.stop)
  pin.onmouseenter=pin.onfocus=select
  pin.onblur=pin.onmouseleave=()=>description(0)
 }
}
export function description(n){
 const route=el('route')
 if(!route||+route.dataset.hover===n)return
 const change=route.hasAttribute('data-hover')
 route.dataset.hover=n
 if(change)el('world').dispatchEvent(new Event('stationchange'))
 const map=document.body.classList.contains('map')
 const name=n===9?'Trem 17':n?'Bab '+n+' · '+places[n]:map?'Pilih bangunan':'Hukum Siber'
 const text=n===9?'Buka latihan untuk bab yang terakhir Anda baca.':n?book[n-1].title:map?'Setiap nomor membuka satu bab. Anda juga bisa memilih dari daftar judul.':questions[0]
 route.innerHTML='<h1>'+name+'</h1><p>'+text+'</p>'
 if(change&&!document.body.matches('.quiet-motion,.loading,.travelling')){
  for(const anim of route.getAnimations())anim.cancel()
  route.animate([{opacity:.24,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:236,easing:'cubic-bezier(.2,.74,.26,1)'})
 }
 for(const pin of document.querySelectorAll('.stop'))pin.classList.toggle('here',Number(pin.dataset.stop)===n)
}
export function vista(p){
 const slender=innerWidth<726&&innerHeight>innerWidth*1.25
 if(p===intro)return slender?[-7.32,4.32,8.724,-1.55,1.12,.013,45.4,1.52,.748]:[-1.49,5.817,15.261,-.031,1.31,0,30.8,1.635,1.647]
 return slender?[.09,15.53,9.415,.072,.681,.139,32.534,.29,1.326]:[.44,10.884,9.86,0,.759,.12,36.691,.52,1.527]
}
export function positionPins(city,camera,canvas){
 const holder=el('stops')
 if(!holder)return
 const r=canvas.getBoundingClientRect()
 for(const [i,node] of Array.from(holder.children).entries()){
  const [x,z,w,h,d]=city.motion.lots[i]
  const offset=city.parts['lot'+(i+1)].position.y
  const anchor=new T.Vector3(x,offset+[1.49,2.53,1.722,2.49,2.568,1.26,1.794,2.04][i],z+[.092,.18,0,.085,-.16,.23,.068,.124][i]).project(camera)
  node.style.left=(anchor.x*.5+.5)*r.width+r.x+'px'
  node.style.top=(.5-anchor.y*.5)*r.height+r.y+'px'
 }
}
export function bellTower(room,time,dt=0){
 const {parts,motion}=room
 const lap=clamp(time/17.5,0,1)
 const x=parts.tram.position.x
 const stop=Number(el('route')?.dataset.hover)
 const aim=stop===9?x:stop?clamp(motion.lots[stop-1][0],-3.88,3.88):3.88*Math.sin(Math.PI*2*smooth(lap))
 const speed=room.speed||0
 const resting=Math.abs(x-aim)<.001&&Math.abs(speed)<.006
 if(dt&&!resting){
  // A critically damped stop keeps the wheels on the line when the destination changes.
  const distance=clamp(x-aim,-.94,.94),change=(speed+8*distance)*dt
  const decay=Math.exp(-8*dt)
  parts.tram.position.x=clamp(x+(distance+change)*decay-distance,-3.88,3.88)
  room.speed=(speed-8*change)*decay
 }else{
  room.speed=0
  parts.tram.position.x=aim
 }
 const min=487+Math.min(time,17.5)*.072
 for(let j=0;j<4;j++){
  parts['clock'+j+'1'].rotation.z=-Math.PI/30*min
  parts['clock'+j+'0'].rotation.z=-Math.PI/360*min
 }
 return !resting||(!stop&&lap<1)
}
export function frameTexture(renderer,width=renderer.domElement.width,height=renderer.domElement.height){
 const texture=new T.FramebufferTexture(width,height)
 texture.format=T.RGBFormat
 texture.internalFormat="RGB8"
 texture.minFilter=texture.magFilter=T.LinearFilter
 return texture
}
export function capture(renderer,width,height){
 const texture=frameTexture(renderer,width,height)
 renderer.copyFramebufferToTexture(texture)
 return texture
}
let portal
export function screen(texture){
 if(!portal)portal=buildPortal()
 const {uniforms}=portal.material
 uniforms.view.value=texture
 uniforms.size.value.set(texture.image.width,texture.image.height)
 uniforms.close.value=0
 portal.scale.setScalar(1);portal.rotation.set(0,0,0)
 return {mesh:portal,texture}
}
export function buildPortal(){
 const material=new T.ShaderMaterial({
  uniforms:{view:{value:null},size:{value:new T.Vector2()},close:{value:0}},
  vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec2 size;
   uniform sampler2D view;
   uniform float close;
   varying vec2 vUv;
   void main(){
    vec2 p=mix((vUv-.5)*vec2(.5,.96)+.5,gl_FragCoord.xy/size,close);
    vec3 color=sRGBTransferEOTF(texture2D(view,p)).rgb;
    gl_FragColor=vec4(color*(.81+.19*close),1.);
    #include <colorspace_fragment>
   }`
 })
 return new T.Mesh(new T.PlaneGeometry(.54,.731),material)
}
const clamp=T.MathUtils.clamp
const mix=T.MathUtils.lerp
function smooth(v){
 const t=clamp(v,0,1)
 return t*t*(3-2*t)
}
function boarding(city,start,image){
 const {parts}=city,tram=parts.tram
 const trax=tram.position.x
 const {mesh,texture}=screen(image)
 tram.add(mesh)
 mesh.position.set(.734,.405,.289)
 mesh.scale.set(.389,.583,1)
 const vec=(x,y,z)=>new T.Vector3(x,y,z)
 const endX=clamp(trax*.38,-1.783,1.39)
 const a=vec(...start),b=vec(...start.slice(3))
 const target=vec(endX+.734,.457,2.919)
 const bend=vec(endX-.951,2.237,5.218)
 const actor=vec(endX+.659,.698,3.748)
 const eye=new T.CubicBezierCurve3(a,a.clone().lerp(bend,.628),bend,actor)
 const move=t=>{
  for(const k of [-1,1]){
   const leaf=parts['tramDoor11'+k]
   leaf.position.x=leaf.userData.rest.x+t*k*.119
  }
 }
 return {
  frame(t){
   const fraction=smooth(t/.59)
   tram.position.x=mix(trax,endX,fraction)
   const focus=vec(tram.position.x+.734,.457,2.919)
   move(smooth((t-.631)/.217))
   const u=1-(1-clamp(t/.832,0,1))**1.43
   const pos=eye.getPoint(u**1.58).lerp(target.clone().add(vec(0,0,.061)),smooth((t-.754)/.246))
   const at=b.clone().lerp(focus,smooth(t/.592))
   mesh.material.uniforms.close.value=smooth((t-.809)/.163)
   return [...pos.toArray(),...at.toArray(),mix(start[6],43,smooth(t/.725)),(start[7]||0)*(1-smooth(t/.57)),mix(start[8],.47,smooth(t/.649))]
  },
  dispose(){
   move(0);tram.position.x=trax;mesh.removeFromParent()
   mesh.material.uniforms.view.value=null;texture.dispose()
  }
 }
}
export function crossing(city,start,n,image){
 if(!n)return boarding(city,start,image)
 const {parts,motion}=city
 const lot=parts['lot'+n],left=parts['leaf'+n+'L'],right=parts['leaf'+n+'R']
 const d=motion.lots[n-1][4]/2
 const {mesh,texture}=screen(image)
 lot.add(mesh)
 mesh.position.set(0,.373,d+.036)
 const tram=parts.tram,trax=tram.position.x
 const vec=(x,y,z)=>new T.Vector3(x,y,z)
 const world=(y,z,x=0)=>lot.localToWorld(vec(x,y,d+z))
 const a=vec(...start),b=vec(...start.slice(3))
 const front=world(.392,0),sign=world(.91,0)
 const raised=lot.position.y>.2
 const above=world(raised?3.924:2.425,n===8?.227:raised?.813:1.39)
 const near=world(.442,n===8?.458:n===5?.619:raised?.619:.759)
 const entry=world(.392,.135)
 const high=a.clone().lerp(above,.69)
 high.y=Math.max(a.y*.81,above.y+1.282)
 const travel=new T.CubicBezierCurve3(a,high,above,near)
 return {
  frame(t){
   const u=1-(1-clamp(t/.78,0,1))**1.57
   const v=smooth((t-.764)/.236)
   const eye=travel.getPoint(u**1.552).lerp(entry,v)
   const target=b.clone().lerp(sign,smooth(t/.602)).lerp(front,smooth((t-.364)/.377))
   const angle=smooth((t-.651)/.236)*1.512
   left.rotation.y=-angle
   right.rotation.y=angle
   tram.position.x=mix(trax,n===1?2.922:-3.761,smooth(t/.54))
   mesh.material.uniforms.close.value=smooth((t-.746)/.22)
   return [...eye.toArray(),...target.toArray(),mix(start[6],47.3,smooth(t/.742)),(start[7]||0)*(1-smooth(t/.565)),mix(start[8],.57,smooth(t/.726))]
  },
  dispose(){
   left.rotation.y=right.rotation.y=0
   tram.position.x=trax
   mesh.removeFromParent()
   mesh.material.uniforms.view.value=null;texture.dispose()
  }
 }
}
