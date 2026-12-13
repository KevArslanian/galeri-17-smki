import * as T from 'three'
import {grove} from './taman.js'
export function portalFX(renderer){
 const composite=new T.Scene(), lens=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d',{alpha:false})
 const preview=new T.CanvasTexture(buffer)
 preview.generateMipmaps=false;preview.minFilter=T.LinearFilter
 const size=new T.Vector2(),val=value=>({value})
 const U={outside:val(null),park:val(null),inside:val(preview),clock:val(0),phase:val(0),aspect:val(1),speed:val(0),panel:val(0),corner:val(Array.from({length:4},()=>new T.Vector2()))}
 const material=new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,toneMapped:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 precision highp float;
 varying vec2 v;
 uniform sampler2D outside,park,inside;
 uniform vec2 corner[4];
 uniform float clock,phase,aspect,speed,panel;
 float hash(vec2 p){
  vec3 z=fract(p.xyx*vec3(.1031,.1030,.0973));z+=dot(z,z.yzx+33.33);return fract((z.x+z.y)*z.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
 }
 float cross2(vec2 a,vec2 b){return a.x*b.y-a.y*b.x;}
 vec2 page(vec2 pos){
  vec2 a=corner[3],b=corner[2]-a,c=corner[0]-a,d=corner[1]-corner[0]-b;
  vec2 q=pos-a;
  float det=cross2(b,c);
  if(abs(det)<.0000001)return vec2(-4.);
  vec2 f=vec2(cross2(q,c),cross2(b,q))/det;
  for(int i=0;i<3;i++){
    vec2 e=q-b*f.x-c*f.y-d*f.x*f.y;
    vec2 x=b+d*f.y,y=c+d*f.x;
    float k=cross2(x,y);
    if(abs(k)>.00000001)f+=vec2(cross2(e,y),cross2(x,e))/k;
  }
  return f;
 }
 vec3 blur9(sampler2D tex,vec2 xy,vec2 delta){
  vec3 outC=vec3(0.);
  for(int i=0;i<9;i++){
   float f=float(i)*.125-.5;
   outC+=texture2D(tex,xy+delta*f).rgb;
  }
  return outC/9.;
 }
 void main(){
   vec2 p=v-.5;
   if(phase<=0.){gl_FragColor=vec4(blur9(outside,v,p*speed*.097),1.);return;}
   float t=phase;
   vec2 u=p*vec2(aspect,1.);
   float mov=smoothstep(.018,.398,t);
   float mask=1.;
   if(t<.405){
    vec2 q=u+vec2(.04*(1.-mov),.224*(1.-smoothstep(.08,.30,t)));
    float fine=noise(u*195.-clock*.69);
    float fuzz=(noise(u*12.-vec2(.86,.16)*clock)-.5)*.041+(noise(u*58.-clock*.94)-.5)*.033+(fine-.5)*.026;
    float width=(.32+.11*aspect)*smoothstep(.008,.185,t)+(.54*aspect)*smoothstep(.216,.401,t);
    float height=.066*smoothstep(.01,.102,t)+.352*smoothstep(.071,.236,t)+.48*smoothstep(.22,.397,t);
    vec2 edge=abs(q)-vec2(width,height)+min(.11,height*.78);
    float field=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-min(.11,height*.78)+fuzz;
    mask=(1.-smoothstep(-.026,.028,field))*smoothstep(.0,.066,t);
    mask=mix(mask,1.,smoothstep(.36,.404,t));
   }
   vec3 result=vec3(0.);
   if(mask<1.){
    vec2 xy=.5+p*(1.-.055*mov)+vec2(.019,-.006)*mov;
    vec3 hall=blur9(outside,xy,p*.025*mov);
    result=hall*(1.-mask);
   }
   if(mask>0.){
    vec2 sweep=p*speed*.074+vec2(.004,.002)*speed;
    vec3 tree=blur9(park,v,sweep);
    tree=clamp((tree-.25)*1.055+.244,0.,1.);
    float mist=exp(-length((u-vec2(-.51,.4))*vec2(.73,1.18))*3.9);
    float ray=pow(.5+.5*sin(atan(u.y-.72,u.x+.84)*92.+clock*.39),3.);
    tree+=vec3(.32,.23,.095)*mist*(.52+ray*.38)*(1.-smoothstep(.32,.71,t));
    float gleam=exp(-length((u-vec2(-.31,.28))*vec2(.91,1.))*3.9);
    tree+=vec3(.13,.087,.022)*gleam*(1.-smoothstep(.5,.84,t));
    tree*=1.-.195*dot(p,p);
    tree+=vec3(.058,.042,.012)*mask*(1.-mask);
    if(t>.38){
     vec2 sheet=page(v);
     float open=smoothstep(.746,.975,t);
     vec2 coord=mix(sheet,vec2(v.x,v.y/(1.-panel)),open);
     vec2 bounds=abs(sheet-.5);
     float dist=max(bounds.x,bounds.y);
     float w=.493+open*1.22;
     float fuzz=(noise(v*83.-clock*.25)-.5)*.05;
     float border=.008+.118*open;
     float alpha=(1.-smoothstep(w-border,w+border,dist+fuzz*open))*smoothstep(.38,.586,t);
     alpha=mix(alpha,1.,smoothstep(.86,.966,t));
     vec2 look=clamp(coord,0.,1.);
     vec3 dest=blur9(inside,look,(look-.5)*speed*.076);
     dest=mix(dest*vec3(1.31,1.22,1.09)+vec3(.105,.081,.044),dest,open);
     tree=mix(tree,dest,alpha);
     tree+=vec3(1.,.67,.25)*.094*exp(-abs(dist-w)*11.)*sin(open*3.1415926);
    }
    result+=mask*tree;
   }
   gl_FragColor=vec4(result,1.);
 }`})
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),material);screen.frustumCulled=false;composite.add(screen)
 let forest,stamp=-100
 function paint(source,force=false){
   const tm=performance.now()
   if(!force&&tm-stamp<24)return
   stamp=tm
   const w=Math.min(1600,source.width),h=Math.round(source.height*w/source.width)
   if(!w||!h)return
   if(buffer.width!==w||buffer.height!==h){buffer.width=w;buffer.height=h}
   ctx.drawImage(source,0,0,w,h);preview.needsUpdate=true
 }
 function copy(u){
   renderer.getDrawingBufferSize(size)
   let tex=u.value
   if(!tex||tex.image.width!==size.x||tex.image.height!==size.y){
     tex?.dispose();tex=new T.FramebufferTexture(size.x,size.y)
     tex.minFilter=tex.magFilter=T.LinearFilter;u.value=tex
   }
   renderer.copyFramebufferToTexture(tex)
 }
 function warm(){
   if(forest)return
   forest=grove()
   renderer.compileAsync?.(forest.scene,forest.cam).catch(()=>{})
 }
 function draw(x,y,phase,speed,time,side,bar=0){
   if(phase<=0||!U.outside.value)copy(U.outside)
   if(phase>0){
    warm()
    renderer.getDrawingBufferSize(size)
    const uv=forest.update(phase,time,side,size.x/size.y)
    U.corner.value.forEach((c,i)=>c.copy(uv[i]))
    renderer.render(forest.scene,forest.cam)
    copy(U.park)
   }
   U.aspect.value=size.x/size.y;U.panel.value=bar
   U.speed.value=speed;U.clock.value=time;U.phase.value=phase
   renderer.render(composite,lens)
 }
 return {draw,paint,warm}
}

