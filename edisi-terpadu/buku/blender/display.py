from craft import *
from buildings import block
from town import lots
from streets import tree
from citizens import citizen

def sign():
    with pose((1.694,.049,-.082)):
        box((0,.034,0),(4.379,.113,.655),'nut',.019)
        for side in [-1,1]:
            x=side*2.034
            box((x,.627,0),(.081,1.211,.089),'lampPost',.018)
            for y,w in [(.125,.195),(.201,.136),(.918,.153)]:
                box((x,y,0),(w,.141,w),'aged',.014)
            cyl((x,1.097,0),.138,.113,'iron',16,'X')
            cyl((x,1.097,0),.083,.213,'brass',16,'X')
        cyl((0,1.097,0),.066,4.35,'aged',16,'X')
        with node('notice',(0,1.097,0)):
            box(O,(3.903,1.277,.131),'brass',.036)
            box(O,(3.856,1.241,.167),'enamel:214239',.058)
            for i,mat in enumerate(['inkA','inkB']):
                with pose(O,R(180*i,'X')):
                    panel((0,0,.088),3.714,1.124,mat)
                    for x in [-1.862,1.862]:
                        for y in [-.565,.565]:
                            cyl((x,y,.088),.025,.019,'brass',10,'Z')
        for y in [.145,.289]:
            cyl((0,y,.24),.019,3.72,'brass',8,'X')
        for i in range(-12,13):
            box((i*.152,.218,.219),(.021 if i%3 else .039,.149,.033),'metal:4a3929')
        with node('slider',(-1.795,.218,.249)):
            box(O,(.241,.228,.074),'tramRed',.017)
            cyl((0,0,.049),.073,.018,'gilt',16,'Z')
            cyl((0,0,.062),.035,.016,'ink',8,'Z')

def place(n):
    with node('street',(0,-200,0)):
        box((-2.013,-.061,.023),(3.942,.123,1.998),'nut',.054)
        box((-2.013,.006,.023),(3.916,.042,1.97),'stone',.014)
        for j in range(23):
            box((-3.865+j*.168,.034,.949),(.163,.047,.117),'sand' if j%3 else 'lime')
        x,z,w,h,d,rot=lots[n-1]
        scale=[1,.548,.934,.685,.679,1.024,1.062,.863][n-1]
        with pose((-2.43,.041,-.243),R(12)@S(scale)):
            block(n,w,h,d)
        tree((-.929,.043,-.42),1.12,n+2)
        lamp((-3.752,.041,.726),1.153)
        for j,(x,z,r) in enumerate([(-1.523,.732,-103),(-1.142,.662,36)]):
            with pose((x,.074,z),R(r)@S(.483)):
                citizen(n+j)
        sign()
