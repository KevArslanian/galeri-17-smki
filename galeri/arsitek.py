from math import sin,cos,pi,sqrt
import random,json
from pathlib import Path
R=random.Random(168)
M={'limestone':'c4b69e','travertine':'e5d8bb','relief':'a59377','basalt':'212625','black':'101816','bronze':'816043','gold':'dfb578','brass':'b28349','walnut':'563423','umber':'2a1a10','teak':'866046','oak':'9a6b45','green':'144a45','jade':'237065','red':'863620','clay':'c05234','page':'edddba','floor':'8b897e','tile':'565b54','light':'ffdda0','glass':'ddf2ff','white':'fffbe7','book1':'284638','book2':'702e22','book3':'252c34','book4':'977f50','book5':'553632','book6':'404342'}
N=[['Rekam Akademik','Penilaian Risiko','Annex A dan SoA','Rencana Audit','Verifikasi Bukti','Laporan Temuan','Kampus UCD'],['Pengantar Etika','Pengguna dan Pekerja','Etika Organisasi','Kekayaan Intelektual','Keamanan Siber','Etika di Lapangan','Pengembangan Perangkat Lunak']]
B=[];W=[];L=[];G='Arcade';Y=0;S=0;A=0
def pt(x,y,z):
 if not S:return x,y,z
 return S*(3.3+y),Y-S*x,z
def shape(kind,m,x,y,z,w,d,h,a=0,t=0):
 B.append([G,kind,m,*pt(x,y,z),w,d,h,A+a,t])
def b(*a):shape('b',*a)
def c(m,x,y,z,r,h):shape('c',m,x,y,z,2*r,2*r,h)
def line(m,x,y,z,x2,z2,w,d):
 b(m,(x+x2)*.5,y,(z+z2)*.5,((x-x2)**2+(z-z2)**2)**.5,d,w,0,-__import__('math').atan2(z2-z,x2-x))
def arch(m,x,y,z,r,w,d,n=32):
 for i in range(n):
  a=i*pi/n;q=(i+1)*pi/n
  line(m,x+r*cos(a),y,z+r*sin(a),x+r*cos(q),z+r*sin(q),w,d)
def txt(m,string,x,y,z,w,h,style=0):
 W.append([G,m,string,*pt(x,y,z),w,h,A,style])
def lamp(x,y,z,power,size,clr):
 L.append([*pt(x,y,z),power,size,clr])
def book(x,y,z,n=9):
 for i in range(n):
  w=R.uniform(.044,.104);h=R.uniform(.22,.38);v=y+R.uniform(-.022,.017)
  b('book'+str(R.randint(1,6)),x+w/2,v,z+h/2,w-.003,.215,h)
  for j in (.04,h-.045):b('brass',x+w/2,v-.109,z+j,w-.008,.005,.007)
  x+=w
def frame(m,x,y,z,w,h,q,d):
 for s in [-1,1]:
  b(m,x+s*(w-q)*.5,y,z,q,d,h)
  b(m,x,y,z+s*(h-q)*.5,w-2*q,d,q)
def statue(i,col):
 x=0;y=3.64;z=1.22
 for r,h in [(.76,.09),(.67,.04),(.63,.05)]:c('brass' if r==.67 else 'basalt',0,y,z,r,h);z+=h
 if i==1:
  c('gold',0,y,1.91,.028,1.1);c('brass',0,y,1.44,.25,.071)
  line('gold',-.67,y,2.29,.67,2.46,.048,.05)
  for s in [-1,1]:
   x=s*.52
   for side in [-1,1]:line('gold',x,y,2.37+s*.066,x+side*.202,1.88+s*.066,.009,.012)
   c(col,x,y,1.85+s*.066,.218,.064)
   c('gold',x,y,1.89+s*.066,.224,.024)
 elif i==2:
  for j in range(4):
   x=(j-1.5)*.326;h=[.37,.68,1.04,.80][j]
   b(col if j%2 else 'brass',x,y,1.42+h/2,.23,.25,h)
   for k in range(3):b('gold',x,y-.128,1.46+k*.065,.2,.015,.012)
 elif i==3:
  for k in range(3):
   for j in range(3-k):
    b(['gold',col,'brass'][k],(j-(2-k)*.5)*.42,y,1.62+k*.393,.375,.375,.371,pi*.08)
 elif i==4:
  for s in [-1,1]:
   b(col,s*.36,y,1.77,.79,.84,.085,0,-s*.49)
   for i in range(15):b('page',s*.36,y,1.83+i*.011,.76,.77,.008,0,-s*(.49+i*.009))
 elif i==5:
  for i in range(7):
   c(col if i%2 else 'brass',0,y,1.48+i*.135,.37+.15*cos(i*.7),.105)
   c('gold',0,y,1.53+i*.135,.38+.15*cos(i*.7),.01)
 elif i==6:
  for i in range(31):
   j=i/30;b('gold' if i%4==0 else col,0,y,1.43+j,.85,.24,.029,j*pi*.86)
 else:
  for j in [-1,1]:
   for s in [-1,1]:line('gold',j*.68,y,1.92,j*.27,1.92+s*.39,.094,.18)
  line(col,-.14,y,1.47,.18,2.42,.10,.19)
b('basalt',0,16,-.1,7.1,41,.17)
for j in range(36):
 y=-3.8+j*1.12
 for x in range(-3,4):b('floor' if abs(x)<3 else 'tile',x*.94,y,-.034,.935,1.115,.065)
 for s in [-1,1]:
  for x in [1.68,1.74,2.38]:b('brass',s*x,y,.001,.016,1.12,.004)
  b('basalt',s*1.93,y,.002,.16,.16,.005,pi/4)
  b('gold',s*1.93,y,.006,.069,.069,.005,pi/4)
b('black',0,16.8,6.24,6.94,41,.24)
for i in range(7):
 Y=i*5.6;G='Vault.%02d'%i
 # Every vault part spans its whole 5.6 m bay: a seam of a few centimetres reads as a broken line that flickers once it
 # is thinner than a pixel down the corridor.
 b('glass',0,Y,6.04,2.62,5.6,.08)
 for j in range(10):b('bronze',0,Y-2.8+j*.56,5.97,2.78,.036,.119)
 for j in [-1,1]:
  b('brass',1.39*j,Y,5.95,.113,5.61,.18)
  b('light',1.52*j,Y,5.91,.036,5.6,.062)
  for k in range(13):b('walnut',j*(1.65+k*.13),Y,5.97,.086,5.6,.23)
  # Dark wood behind the slats instead of the black roof, so the gaps stay recessed without a hard stripe that shimmers.
  b('umber',j*2.43,Y,6.095,1.66,5.6,.02)
 for y in [Y-2.8]:
  # Both metal trims must stand proud of the wood on each face to avoid z-fighting.
  for r,m,w,d in [(3.1,'walnut',.2,.21),(3,'brass',.025,.235),(3.18,'bronze',.081,.235)]:arch(m,0,y,2.79,r,w,d)
  for s in [-1,1]:
   b('bronze',3.23*s,y,4.57,.22,.32,2.68)
 lamp(0,Y,5.85,600,3.7,'d4eaff')
 for S in [-1,1]:
  A=-S*pi/2;side='E' if S==1 else 'S';code=side+str(i+1).zfill(2);G='Facade.'+code
  primary='red' if S==1 else 'green';accent='clay' if S==1 else 'jade'
  b('basalt',0,.235,4.41,5.61,.49,3.02)
  for j in [-1,1]:b('basalt',j*1.99,.24,1.48,1.63,.48,2.96)
  for k in range(10):
   for j in [-1,1]:
    b('limestone' if k%3 else 'travertine',j*2.01,-.012,k*.56+.28,1.56,.105,.549)
   if k>=6:b('limestone',0,-.006,k*.56+.28,2.44,.09,.55)
  for j in [-1,1]:
   x=j*2.62
   b('walnut',x,-.13,2.63,.38,.32,5.26)
   for h,w,d,z,m in [(.16,.59,.46,.08,'basalt'),(.48,.49,.41,.40,'bronze'),(.04,.53,.46,.66,'gold'),(.12,.51,.4,2.92,'brass'),(.2,.58,.51,3.07,'walnut'),(.06,.61,.54,3.2,'gold')]:
    b(m,x,-.18,z,w,d,h)
   for k in range(8):b('oak' if k%2 else 'teak',x+(k-3.5)*.044,-.313,1.77,.031,.071,2.19)
   x=j*1.815
   b('walnut',x,-.12,1.48,1.12,.12,2.92)
   for k in range(19):b('teak' if k%3 else 'oak',x-.507+k*.0563,-.207,1.69,.027,.069,2.327)
   b('basalt',x,-.221,.239,1.17,.215,.478)
   for k in range(9):b('brass',x,-.334,.10+.033*k,.91,.02,.009)
   for k in range(6):b('black',x-.4+.16*k,-.346,.226,.009,.009,.259)
   b('bronze',x,-.243,1.747,.992,.074,1.535)
   b(primary,x,-.288,1.75,.902,.04,1.44)
   frame('gold',x,-.316,1.75,.855,1.39,.012,.023)
   for e in [-1,1]:
    for t in [-1,1]:
     b('gold',x+e*.386,-.326,1.75+t*.648,.031,.023,.031,0,.785)
   if j==-1:
    txt('page',code,x,-.336,1.94,.728,.437)
    txt('gold','E T I K A' if S==1 else 'S M K I',x,-.336,1.516,.62,.108)
    for k in range(7):b('white' if k==i else 'bronze',x+(k-3)*.093,-.33,1.27,.065,.02,.06)
   else:
    b('black',x,-.34,1.82,.262,.088,.776)
    c('light',x,-.48,1.83,.077,.76)
    for k in [-1,1]:
     c('gold',x,-.48,1.83+k*.401,.109,.058)
     b('brass',x,-.385,1.83+k*.403,.089,.22,.034)
    for k in [-1,1]:b('brass',x+k*.044,-.555,1.83,.008,.015,.762)
    lamp(x,-.67,1.87,34,.47,'ffb86e')
   for xx,d,w,m in [(1.17,.3,.103,'black'),(1.248,.33,.063,'brass'),(1.313,.36,.04,'gold')]:b(m,j*xx,-.111,1.463,w,d,2.926)
  b('bronze',0,-.163,2.97,2.70,.35,.135)
  b('light',0,-.349,2.995,2.26,.019,.027)
  b('black',0,-.137,3.627,2.555,.19,1.222)
  for k in range(25):
   a=k*pi/24
   line('brass' if k%3 else 'gold',cos(a)*.32,-.258,3.06+sin(a)*.32,cos(a)*1.17,3.06+sin(a)*1.17,.018 if k%3 else .044,.047)
  for r,w,m in [(1.255,.143,'walnut'),(1.189,.027,'gold'),(.96,.026,'brass'),(.66,.021,'brass'),(.32,.035,'gold')]:arch(m,0,-.241,3.055,r,w,.18)
  b('black',0,-.342,3.31,2.325,.081,.42)
  frame('bronze',0,-.39,3.31,2.33,.421,.018,.037)
  txt('white',N[(S+1)//2][i],0,-.418,3.312,2.094,.19,1)
  for h,m,z in [(.14,'walnut',4.52),(.045,'gold',4.62),(.16,'bronze',4.74),(.028,'light',4.843),(.38,'teak',5.08)]:
   b(m,0,-.151,z,5.60,.32,h)
  for k in range(67):b('brass',k*.083-2.73,-.34,5.08,.024,.087,.319)
  for j in [-1,1]:
   G='Door.'+code+'.'+str(j)
   x=j*.56
   b(primary,x,.071,1.46,1.115,.166,2.91)
   for z,h in [(.546,.761),(1.773,1.451),(2.674,.206)]:
    frame('bronze',x,-.061,z,.934,h,.053,.102)
    frame('gold',x,-.124,z,.914,h-.012,.009,.026)
    b(accent,x,-.021,z,.788,.033,h-.145)
    if h>1:
     for k in range(9):b(primary,x-.339+.085*k,-.055,z,.035,.049,h-.18)
   for k in [-1,1]:b('brass',j*.127,-.133,1.33+k*.35,.061,.26,.042)
   c('gold',j*.127,-.253,1.33,.029,.763)
   b('brass',x,-.076,.069,1.102,.025,.132)
  G='Salon.'+code
  b('floor',0,3.45,-.056,5.61,6.9,.1)
  b('walnut',0,3.425,4.183,5.64,6.81,.155)
  b(primary,0,6.76,2.064,5.58,.15,4.13)
  b('tile',0,3.854,.004,4.72,4.37,.015)
  for s in [-1,1]:
   b('brass',s*2.229,3.84,.015,.016,4.2,.009)
   b('walnut',s*2.723,3.5,2.07,.145,6.65,4.14)
   b('light',s*2.215,3.45,4.024,.065,6.36,.065)
   for k in range(31):b('oak' if k%3 else 'teak',s*2.585,.61+.192*k,2.033,.154,.06,3.93)
   for k in range(5):b('bronze',s*2.49,3.53,.183+k*.887,.287,6.35,.077)
   for k in range(7):b('oak',s*(1.55+k*.165),6.57,2,.096,.193,4.03)
   for k in range(7):
    z=.37+k*.462;b('teak',s*1.91,6.39,z,1.083,.46,.045);book(s*1.91-.48,6.334,z+.026,12)
  frame('brass',0,6.622,2.05,2.948,3.87,.024,.076)
  txt('gold','E T I K A   P R O F E S I' if S==1 else 'S M K I',0,6.574,3.371,1.697,.147)
  txt('page',N[(S+1)//2][i],0,6.547,3,2.58,.265,1)
  for r,h,z,m in [(.94,.144,.096,'basalt'),(.86,.069,.206,'brass'),(.74,.903,.69,'walnut'),(.94,.094,1.16,'brass'),(.916,.048,1.212,'black')]:c(m,0,3.64,z,r,h)
  for j in range(49):
   a=j*2*pi/49;c('teak',.742*cos(a),3.64+.742*sin(a),.675,.026,.839)
  c('light',0,3.64,3.986,1.197,.06);lamp(0,3.62,3.83,406,1.99,'ffe2b5')
  G='Emblem.'+code;statue(i+1,accent)
 S=0;A=0
for s in [-1,1]:
 G='Portico';y=36.37 if s==1 else -4.18
 b('green',0,y,3,6.61,.212,6.12)
 for j in range(-32,33):
  if abs(j)<20:continue
  b('teak',j*.10,y-s*.185,2.98,.055,.151,5.99)
 if s==1:
  txt('gold','XVII',0,y-.24,3.53,2.85,1.36,1)
  txt('page','G A L E R I   A R S I P',0,y-.25,2.282,2.714,.26)
  for r in [1.849,1.933]:arch('brass',0,y-.22,3,r,.036,.075)
  lamp(0,y-1.2,4.66,140,1.89,'ffdf9f')
def clean(o):
 if isinstance(o,list):return [clean(i) for i in o]
 return round(o,5) if isinstance(o,float) else o
Path(__file__).with_name('ruang.json').write_text(json.dumps(dict(M=M,B=clean(B),W=clean(W),L=clean(L),N=N),separators=(',',':')))
print(len(B),len(W),len(L))

