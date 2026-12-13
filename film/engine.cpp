#include <algorithm>
#include <cstdio>
#include <cstring>
#include <cmath>
#include <vector>
#include <string>
#include <cassert>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(V b)const{return{x*b.x,y*b.y,z*b.z};}
 V operator*(float a)const{return{x*a,y*a,z*a};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V unit()const{return *this*(1.f/sqrtf(max(dot(*this),1.e-12f)));}
};
struct M{float m[16];V tr(V p,float v=1)const{
 return {p.x*m[0]+p.y*m[4]+p.z*m[8]+v*m[12],p.x*m[1]+p.y*m[5]+p.z*m[9]+v*m[13],p.x*m[2]+p.y*m[6]+p.z*m[10]+v*m[14]};}
 float w(V p)const{return p.x*m[3]+p.y*m[7]+p.z*m[11]+m[15];}
};
constexpr int W=1280,H=720,S=1440,P=1536;
struct Vertex{V p,n,uv;};
struct Proj{V p,n,t,l,uv;};
struct Mesh{V color;float metal,rough;V emit;vector<Vertex>v;vector<unsigned>idx;vector<Proj>q;int tw,th;float alpha;bool deform;vector<unsigned char>tex;};
struct Pixel{float z;V n,l,p,uv;int m;};
static unsigned char frame[H][W][3],base[H][W][3];
static float shadow[P*P];
static Pixel px[S*S],glass[S*S];
static unsigned char lut[65536];
const V L=V{-.56f,1,.52f}.unit(),R=V{.75f,.62f,-1}.unit(),LL=V{.52f,0,.56f}.unit(),LY=V{L.y*LL.z,L.z*LL.x-L.x*LL.z,-L.y*LL.x};
V light(V p){return {P*.5f+LL.dot(p)*165,P*.50f+LY.dot(p)*165,-L.dot(p)*165};}
float vis(V p){
 int x=int(p.x),y=int(p.y);
 if(x<4||y<4||x>=P-4||y>=P-4)return 1;
 float a=0;
 for(int j=-2;j<=2;j++)for(int k=-2;k<=2;k++)a+=(shadow[(y+j)*P+x+k]+2.3f>=p.z);
 return a*.04f;
}
template<bool sh>void tri(const Proj&A,const Proj&B,const Proj&C,int mesh,Pixel* px){
 V a=sh?A.l:A.t,b=sh?B.l:B.t,c=sh?C.l:C.t;
 V u=b-a,v=c-a;
 float det=u.x*v.y-u.y*v.x;if(fabsf(det)<.00001f)return;
 constexpr int N=sh?P:S;
 int x1=max(0,int(ceilf(min({a.x,b.x,c.x})))),x2=min(N-1,int(max({a.x,b.x,c.x})));
 int y1=max(0,int(ceilf(min({a.y,b.y,c.y})))),y2=min(N-1,int(max({a.y,b.y,c.y})));
 float dx=v.y/det,dy=-u.y/det;
 for(int y=y1;y<=y2;y++){
  float s=((x1-a.x)*v.y-(y-a.y)*v.x)/det,r=((y-a.y)*u.x-(x1-a.x)*u.y)/det;
  for(int x=x1;x<=x2;x++,s+=dx,r+=dy){
   if(s<-.00002f||r<-.00002f||s+r>1.00002f)continue;
   int p=y*N+x;float z=a.z+u.z*s+v.z*r;
   if(sh){shadow[p]=min(shadow[p],z);continue;}
   float t=1-s-r;
   z=1.f/(t/a.z+s/b.z+r/c.z);
   if(px[p].z<=z)continue;
   float ss=s*z/b.z,rr=r*z/c.z;t=t*z/a.z;
   px[p]={z,A.n*t+B.n*ss+C.n*rr,A.l*t+B.l*ss+C.l*rr,A.p*t+B.p*ss+C.p*rr,A.uv*t+B.uv*ss+C.uv*rr,mesh};
  }
 }
}
float sq(float v){return v*v;}
float pos(float v){return max(0.f,v);}
float spec(V n,V d,V l,float rough){
 float a=pos(n.dot((l+d).unit()));float b=sq(rough+.12f);
 return b/sq(1+(b-1)*a*a);
}
V paint(Pixel&p,const Mesh&m,V eye){
 V d=(eye-p.p).unit(),n=p.n.unit();if(n.dot(d)<0)n=n*(-1);
 float nv=pos(n.dot(d)),metal=m.metal,rough=m.rough;
 V ref=n*(2*nv)-d;
 float f=sq(sq(1-nv))*(1-nv);
 float a=vis(p.l);
 V k={1,.94f,.84f},r={.78f,.885f,1},w={1,1,1};
 V al=m.color;if(m.tw){int x=clamp(int(p.uv.x*m.tw),0,m.tw-1),y=clamp(int((m.th>m.tw*3?p.uv.y-floorf(p.uv.y):p.uv.y)*m.th),0,m.th-1);auto z=&m.tex[(y*m.tw+x)*3];al=al*V{sq(z[0]/255.f),sq(z[1]/255.f),sq(z[2]/255.f)};} V dif=k*(a*pos(n.dot(L))*0.84f)+r*(.53f*pos(n.dot(R)))+w*(.215f+.125f*n.y+.21f*pos(n.z));
 V F=al*metal+w*(.035f*(1-metal));F=F*(1-f)+w*f;
 float stripe=pos(1-fabsf(ref.y-.44f)*3.6f);
 V highlight=k*(spec(n,d,L,rough)*a*1.22f)+r*(spec(n,d,R,rough)*1.4f)+w*(.045f+.31f*pos(ref.y)+1.7f*stripe*stripe+.95f*pos(1-abs(ref.x+.58f)*9));
 return al*dif*(1-.66f*metal)+highlight*F+m.emit*1.35f;
}
template<typename T>T get(FILE*f){T x;assert(fread(&x,sizeof(T),1,f)==1);return x;}
int main(int argc,char**argv){
 for(int i=0;i<65536;i++){float x=i*.0001f;lut[i]=int(255*sqrtf(min(1.f,(x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f))));}
 string stem=argv[1];FILE*in=fopen((stem+".bin").c_str(),"rb"),*bg=fopen((stem+".rgb").c_str(),"rb");assert(in&&bg);
 assert(fread(base,sizeof base,1,bg)==1);
 int cnt=get<float>(in),total=get<float>(in);vector<Mesh>mesh(cnt);
 for(auto&m:mesh){
  int nv=get<float>(in),ni=get<float>(in);
  m.deform=get<float>(in);m.alpha=get<float>(in);m.color=get<V>(in);m.metal=get<float>(in);m.rough=get<float>(in);m.emit=get<V>(in);
  m.tw=get<float>(in);m.th=get<float>(in);m.tex.resize(m.tw*m.th*3);if(m.tw)assert(fread(m.tex.data(),1,m.tex.size(),in)==m.tex.size());m.v.resize(nv);m.q.resize(nv);m.idx.resize(ni);
  assert(fread(m.v.data(),sizeof(Vertex),nv,in)==nv&&fread(m.idx.data(),sizeof(unsigned),ni,in)==ni);
 }
 int last=-999;
 for(int t=0;t<total;t++){
  int offset=get<float>(in);M vp=get<M>(in);V eye=get<V>(in);vector<M>mat(cnt);assert(fread(mat.data(),sizeof(M),cnt,in)==cnt);
  for(auto&m:mesh)if(m.deform)assert(fread(m.v.data(),sizeof(Vertex),m.v.size(),in)==m.v.size());
  if(argc>2&&t!=atoi(argv[2]))continue;
  memcpy(frame,base,sizeof base);if(offset==280)memset(frame,0,sizeof frame);fill(shadow,shadow+P*P,1e5f);
  for(auto&p:glass){p.z=1.e5f;p.m=-1;}for(auto&p:px){p.z=1.e5f;p.m=-1;}
  for(int j=0;j<cnt;j++){
   auto&m=mesh[j];auto&M=mat[j];
   for(int i=0;i<m.v.size();i++){
    V p=M.tr(m.v[i].p);float w=vp.w(p);V q=vp.tr(p)*(1.f/w);
    m.q[i]={p,M.tr(m.v[i].n,0),{S*.5f+q.x*S*.5f*(offset==280?1.77778f:1.f),S*.5f-q.y*S*.5f,w},light(p),m.v[i].uv};
   }
   for(int i=0;i<m.idx.size();i+=3){
    auto&a=m.q[m.idx[i]],&b=m.q[m.idx[i+1]],&c=m.q[m.idx[i+2]];
    if(m.alpha>.98)tri<true>(a,b,c,j,px);tri<false>(a,b,c,j,m.alpha>.98?px:glass);
   }
  }
  for(int y=0;y<H;y++)for(int x=0;x<H;x++){
   V color={};int hits=0;float st=0;
   for(int j=0;j<2;j++)for(int i=0;i<2;i++){
    int u=int(2*x+i),v=int(2*y+j);
    Pixel&p=px[v*S+u];
    Pixel&gp=glass[v*S+u];if(p.m<0){if(gp.m>=0){color=color+paint(gp,mesh[gp.m],eye)*.13;hits++;}continue;}
    V val=paint(p,mesh[p.m],eye);
    if(gp.z<p.z&&gp.m>=0)val=val*.87+paint(gp,mesh[gp.m],eye)*.13;float ao=0;
    for(int stride:{5,17})for(int q:{stride,-stride,stride*S,-stride*S}){
     int b=v*S+u+q;if(b<0||b>=S*S)continue;
     float delta=p.z-px[b].z;
     if(delta>.028f&&delta<.6f)ao+=.049f;
    }
    color=color+val*(1-ao);hits++;
   }
   if(offset==280&&hits==0)continue;
   float fall=expf(-sq((x-360)/246.f)-sq((y-607)/70.f));
   for(int k=0;k<3;k++){
    int v=hits?lut[clamp(int((&color.x)[k]*(7400.f/hits)),0,65535)]:0;
    auto&c=frame[y][x+offset][k];c=offset==280?max(1,v):(v*hits+(4-hits)*c*(1-.62f*fall))*.25f;
   }
  }
  fwrite(frame,sizeof frame,1,stdout);
 }
}
