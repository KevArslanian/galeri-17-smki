from craft import *

def joinery(z,width,tone):
    with node('counterFront'):
        box((0,-2.267,z-.117),(width,3.64,.171),tone)
        for j in range(-4,5):
            x=j*1.662
            box((x,-2.176,z),(.096,3.463,.106),'oak',.016)
            if j<4:
                decorate((x+.83,-2.038,z),1.313,2.528,'burl',.067)
                decorate((x+.83,-2.038,z+.014),1.218,2.434,'brass',.016)
        for h in [-.594,-3.739]:
            box((0,h,z+.026),(width,.172,.179),'nut',.027)
            box((0,h,z+.116),(width,.031,.019),'brass')
        box((0,-4.141,0),(38,.243,37),'plank:633729')
    with node('rafters'):
        box((0,9.197,0),(36,.222,32),'stucco:bd9f73')
        for i in range(-5,6):
            box((0,8.941,i*2.453),(32,.373,.241),'nut')
        for j in range(-3,4):
            box((j*3.621,8.933,0),(.311,.42,30),'nut')

def panelcase(at,w,h,c,frame='carbon',t=.062,b=.039,border=.065):
    with pose(at):
        box((0,0,-t/2),(w+border*2,h+border*2,t),frame,b)
        panel((0,0,.001),w,h,c)
def cable(x,y,z,D=.75):
    wire([(x,y,z),(x,y-.02,z-.146),(x+.22,y-.024,z-.3),(x+.53,y-.04,z-.33),(x+.535,y-.061,z-D)],.023,'rubber')
def mobile(id,at,scale=1.0,pan=12,tilt=-14,mat='phone'):
    with node(id,at,R(pan)@R(tilt,'X')@S(scale)):
        box(O,(1.12,2.223,.131),'tin',.059)
        box((0,0,.032),(1.111,2.216,.088),'rubber',.044)
        for x in [-1,1]:
            for i in range(4 if x<0 else 2):
                y=.667-.232*i
                box((.564*x,y,0),(.027,.141,.042),'steel',.01)
        box((0,.001,.062),(1.062,2.173,.037),'black',.018)
        panel((0,.003,.083),1.004,2.04,mat)
        if id=='phone':
            with node('privacyKnob',(.271,-.199,.092)):
                cyl(O,.052,.017,'linen',32,'Z')
                cyl((0,0,.008),.047,.007,'paper:fff9eb',32,'Z')
        box((0,1.063,.079),(.236,.021,.009),'rail',.004)
        cyl((.196,1.063,.082),.023,.009,'window:2a355a',16,'Z')
        for i in range(-4,5):
            cyl((.308+i*.037,-1.113,0),.009,.009,'black',6)
        box((0,-1.113,0),(.174,.008,.044),'dark')
        box((0,-.532,-.133),(.626,1.207,.12),'rubber',.051)
        box((0,-.715,-.223),(.407,.72,.117),'tin',.032)
        box((0,-.999,.05),(.251,.02,.016),'dark')
def phoneStand(id,x,z,pan=12,scale=1,mat='phone'):
    with pose((x,0,z),R(pan)@S(scale)):
        box((0,.057,-.068),(1.173,.109,.88),'iron',.049)
        box((0,.123,-.079),(1.031,.05,.793),'rail',.023)
        with pose((0,.503,-.337),R(-9,'X')):
            box(O,(.452,.88,.125),'tin',.047)
        mobile(id,(0,1.246,0),1,0,-14,mat)
        for i in [-1,1]:
            with pose((.327*i,.168,.275),R(-14,'X')):
                box(O,(.208,.079,.349),'tin',.035)
                box((0,.033,.158),(.209,.14,.052),'steel',.018)
def bolts(w,h,z,r=.024,col='steel'):
    for x in [-w*.5,w*.5]:
        for y in [-h*.5,h*.5]:
            cyl((x,y,z),r,.008,col,10,'Z')
            with pose((x,y,z+.005),R(random.uniform(0,155),'Z')):
                box(O,(r*.95,r*.18,.003),'dark')
def keycap(at,w,h,c):
    with pose(at):
        box((0,0,-.037),(w,h,.076),'rubber',.028)
        box(O,(w-.017,h-.016,.069),c,.019)
def terminal(id,at,w,h,mat,pan=0,tilt=-7,frame='iron'):
    with node(id,at,R(pan)):
        box((0,.042,0),(w*.574,.084,.935),frame,.038)
        box((0,h*.463,-.151),(w*.116,h*.924,.249),frame,.035)
        box((0,.099,-.392),(w*.52,.088,.314),'rubber',.032)
        with pose((0,h*.5+.519,0),R(tilt,'X')):
            box((0,0,-.061),(w+.188,h+.201,.172),frame,.065)
            box((0,0,.031),(w+.124,h+.157,.029),'black',.012)
            panel((0,.021,.047),w,h,mat)
            cyl((w*.43,-h*.5-.045,.049),.011,.009,'mint',10,'Z')
            box((0,-h*.5-.047,.049),(.24,.016,.004),'steel')
            for x in [-1,1]:
                for j in range(20):
                    box((w*x*.427,h*.3-.046*j,-.149),(.16,.017,.009),'rubber')
def keyboard(at,w=2.49,pan=0,body='concrete'):
    with pose(at,R(pan)@S(w/2.49)@R(-86,'X')):
        box(O,(2.49,.87,.12),body,.054)
        for i in range(5):
            for j in range(15):
                if i==4 and 3<j<10:continue
                wide=i==4 and j==3
                keycap((.158*(j-7+3*wide),.158*(2-i),.114),1.086 if wide else .143,.14,'frost' if 0<j<14 else 'sea' if j or i>0 else 'tramRed')
def packet(at,w,h,d,pan=0,accent='honey',caption='RONA     ·     184'):
    with pose(at,R(pan)):
        box((0,h*.5,0),(w,h,d),'paper:c4915f',.024)
        for dx in [-1,1]:
            box((dx*w*.223,h,.001),(w*.443,.017,d*.996),'paper:b57e50',.007)
        box((0,h+.013,0),(w*.165,.018,d+.012),accent)
        for side in [-1,1]:
            box((0,h*.868,d*.501*side),(w*.165,h*.268,.013),accent)
            box((w*.396*side,h*.5,0),(w*.031,h+.06,d+.009),'paper:d2ac7d')
        with pose((0,h*.424,d*.5+.009),R(3,'Z')):
            box(O,(w*.62,h*.55,.012),'pulp')
            marker((0,h*.128,.009),w*.531,h*.134,caption,'fffaeb',ink,'b')
            marker((0,-h*.019,.009),w*.5,h*.09,'YOGYAKARTA','f9eddd',ink,'m')
            for i in range(26):
                box(((i-12.5)*w*.016,-h*.152,.009),(random.choice([.005,.011])*w,.122*h,.008),'rubber')
        for a in range(2):
            box((-.376*w,h*(.22+a*.063),d*.5+.009),(.096*w,.022*h,.008),'dark')
def mug(at,c='stone',fill='coffee',angle=18):
    with pose(at,R(angle)):
        lathe(O,[(.237,.012),(.295,.048),(.328,.559),(.326,.571),(.3,.571),(.271,.106)],c,40)
        cyl((0,.49,0),.299,.012,fill,40)
        wire([(.299+.184*math.sin(i*pi/14),.31+.17*math.cos(i*pi/14),0) for i in range(15)],.036,c,10)
        ring((0,.529,0),.325,.011,'sea',40)
def notebook(at,w=1.55,d=2.11,pan=-21,c='ox'):
    with pose(at,R(pan)):
        box((0,.11,0),(w,.163,d),'paper:e3d4b6',.012)
        box((-w*.5,.11,0),(.106,.192,d),c,.039)
        for j in [0,1]:
            box((0,.017+j*.19,0),(w+.084,.034,d+.061),c,.014)
        box((w*.355,.111,0),(.045,.244,d+.068),'cloth:24282a',.011)
def lampShade(at,length=3,r=.94):
    with pose(at):
        cyl((0,length/2,0),.022,length,'rail',9)
        cyl((0,0,0),r*.219,r*.4,'iron')
        lathe(O,[(r,-.65*r),(r*.985,-.602*r),(r*.79,-.354*r),(r*.45,-.129*r),(r*.251,0)],'pine',32)
        cyl((0,-.647*r,0),r*.95,.032,'shine',32)
        ring((0,-.65*r,0),r,.024,'gilt',32)
        ball((0,-.653*r,0),r*.163,'shine',18)
def storeCan(at,r,h,col,label=None):
    with pose(at):
        cyl((0,h/2,0),r,h,col,16)
        for y in [.01,h]:
            cyl((0,y,0),r*1.02,.03,'tin',16)
        if label:
            marker((0,h*.534,r+.004),r*1.55,h*.39,label,'ffe5b8','45241a','f',False,I,48)
def awning(at,w,d=.99):
    canopy(at,w,d,.288,'flag',19,'linen')
