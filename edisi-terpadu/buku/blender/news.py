from objects import *
from buildings import pane

def factory():
    box((0,-.176,0),(41,.337,26),'stucco:737a7b')
    box((0,2.993,15.44),(43,13,.338),'stucco:6f3c2b')
    for j in range(12):
        with pose(((j-5.5)*3.277,3.244,15.171),R(180)):
            pane(O,2.843,4.183,'iron','window:29506a',4,True)
            box((0,-1.99,.062),(3.289,.061,.438),'tin')
            for i in range(6):box((.487*(i-2.5),-.794,.051),(.22,.059,.141),'lamp')
    box((0,2.993,-10.94),(46,13,.319),'stucco:813921')
    for k in range(7):
        y=.362*k
        for i in range(33):
            box(((i-16)*1.211+(k%2)*.551,y,-10.746),(1.177,.317,.133),'brick' if i%4 else 'stucco:983f26')
    for i in range(12):
        x=(i-5.5)*3.138
        with pose((x,0,-9.21)):
            box((1.541,3.227,0),(.251,8.421,.466),'iron')
            box((0,1.29,0),(3.072,.167,.596),'iron')
            box((0,5.147,0),(3.104,.17,.412),'iron')
            panel((0,3.22,.073),3.127,3.792,'skyline',I,(i/12,.04,(i+1)/12,1))
            for k in range(5):
                box((0,1.301+k*.938,.142),(3.122,.056,.086),'rail')
                box((.607*(k-2),3.213,.144),(.039,3.627,.082),'rail')
        for z in [-8.617,-2.126,4.013]:
            box((x,6.464,z),(3.142,.332,.198),'iron')
        if i%2:
            lampShade((x,5.417,-3.063),1.664,.894)
            lampShade((x-1,5.114,3.894),1.943,.637)
    box((0,7.616,-1.314),(44,.296,29),'plank:2e2520')
    for j in [-1,1]:
        box((j*18.414,3.049,0),(.118,12.614,26),'stucco:733f34')
        for k in range(3):
            wire([(j*(17.87+.123*k),5.412,-9.099),(j*(17.87+.123*k),4.216,-8.989),(j*16.572,4.118,-8.773),(j*9.032,4.289,-8.883)],.062,'iron')
        for k in range(5):
            x=j*(2.164+3.12*k)
            with pose((x,0,-5.56)):
                for a in [-1,1]:
                    box((a*1.15,1.616,0),(.258,3.231,1.631),'pine')
                    for y in [.623,1.651,2.696]:
                        cyl((a*1.287,y,0),.331,.143,'tin',14,'X')
                for v in range(3):
                    cyl((0,.61+v*1.039,0),.471,2.233,'paper:ece1bf' if k%3==0 or v==2 else 'rail',20,'X')
                for k in range(3):
                    box((0,.078*k,.889),(2.151,.076,.476),'pine')
    for x in [-3.14,3.14]:
        cyl((x,5.461,-8.521),.024,4.211,'aged',9)
    plate((0,4.047,-8.224),7.16,1.623,'Kabar Kota','5e2420',ivory,'f',.273,True,144)
def feed():
    with node('press',(0,.005,0)):
        for j in [-1,1]:
            x=j*2.446
            box((x,1.978,-.166),(.426,3.943,1.741),'enamel:235455',.119)
            for y in [.389,1.051,2.497,3.734]:
                cyl((x,y,.133),.271,.688,'rail',16,'X')
                cyl((x+j*.366,y,.133),.194,.098,'brass',16,'X')
                cyl((x,y,.711),.117,.071,'tin',12,'Z')
                box((x,y,.751),(.121,.024,.013),'iron')
            box((x,.117,.133),(.716,.209,2.669),'pine',.039)
        box((0,1.797,-.563),(4.906,3.392,.271),'iron',.029)
        for k in range(4):cyl((0,.46+k*.929,.023),.353,4.619,'rubber',20,'X')
        with node('roller',(0,3.764,.049)):
            cyl(O,.516,4.437,'paper:efdfbd',38,'X')
            for x in [-1.938,1.938]:
                ring((x,0,0),.521,.023,'tan',28,'X')
            for i in range(7):
                with pose(O,R(i*360/7,'X')):
                    box((0,0,.517),(3.949,.039,.014),'paper:a28155')
        for j in range(2):
            y=2.546-1.319*j
            with node('story'+str(j),(0,y,.561)):
                box(O,(4.247,1.279,.114),'ivory',.029)
                panel((0,0,.066),4.184,1.226,'storyCard'+str(j))
            marker((-2.437,y,.771),.413,.462,str(j+1),'f4e5b3',ink,'b',True)
        box((0,3.746,.592),(3.871,.741,.044),'aged',.019)
        panel((0,3.746,.616),3.732,.618,'sortNews')
        box((0,.273,.689),(4.971,.481,1.401),'pine',.061)
        for j in range(2):
            with node('printerKey'+str(j),((j-.5)*1.986,.336,1.473)):
                keycap(O,1.826,.375,'tramRed' if not j else 'sea')
                marker((0,0,.042),1.77,.363,'Komentar' if not j else 'Urutan awal',red if not j else green,ivory)
        with node('frontPages',(0,2.013,1.049)):
            for j in [-1,1]:
                side='A' if j<0 else 'B'
                with node('extra'+side,(j*1.211,0,0),R(-8*j)@R(-7,'X')):
                    box((0,0,-.086),(2.259,2.991,.153),'paper:ebdfc7',.039)
                    panel(O,2.241,2.941,'news'+side)
                    box((0,1.412,.034),(.436,.197,.091),'aged',.033)
def servers():
    with node('vault',(-6.862,.01,-.23),R(6)):
        for k in [-1,1]:
            x=k*1.441
            side='A' if k<0 else 'B'
            with node('vault'+side,(x,0,0)):
                box((0,1.712,-.171),(2.42,3.407,1.416),'pine' if k<0 else 'ink',.076)
                for j in [-1,1]:
                    box((j*1.103,1.733,.561),(.117,3.206,.161),'tin')
                for j in range(5):
                    y=.242+.283*j
                    box((0,y,.574),(1.986,.232,.197),'rail',.022)
                    for a in range(7):
                        box((.262*(a-3),y,.691),(.223,.163,.073),'rubber')
                        box((.261*(a-3),y+.023,.732),(.117,.017,.023),'mint' if a%3 else 'light')
                panel((0,2.441,.56),2.041,1.638,'vaultScreen'+side)
                with node('drawer'+side,(0,1.178,.557)):
                    box((0,0,.201),(2.014,.516,.571),'steel',.041)
                    marker((0,0,.489),1.903,.408,'Redaksi' if k<0 else 'Penyedia luar',ink,ivory,'s',True)
        wire([(-1.397,3.369,.017),(-1.387,3.621,.004),(-1.186,3.803,-.006),(1.173,3.801,0),(1.373,3.647,.001),(1.367,3.37,0)],.072,'amber')
        with node('replica',(-1.396,3.709,.176)):
            box(O,(1.354,.621,.108),'ivory',.025)
            marker((0,0,.06),1.311,.541,'Salinan','fbdea1','892018','s',True)
def ads():
    with node('ads',(6.744,.024,.015),R(-8)):
        box((0,.351,0),(5.579,.663,1.767),'nut',.048)
        box((0,.687,.053),(5.627,.154,1.811),'oak',.029)
        for k in [-1,1]:
            box((k*1.938,2.095,-.848),(.179,3.94,.216),'iron',.024)
        box((0,2.621,-.499),(4.729,3.298,.21),'pine',.079)
        panel((0,2.634,-.382),4.529,3.114,'adPage')
        for i in range(2):
            x=(i-.5)*2.277
            with node('bid'+str(i),(x,1.299,.201)):
                box(O,(2.076,1.216,.164),'aged',.044)
                panel((0,0,.091),1.966,1.148,'sponsor'+str(i))
        with node('winner',(-1.142,1.457,.359)):
            box(O,(2.527,.743,.091),'aged',.044)
            marker((0,0,.049),2.477,.731,'Toko Rona',red,ivory,'f',True,I,114)
        marker((0,.349,.899),4.896,.409,'Penawaran ruang iklan','4c221a',ivory,'f',True,I,74)
def bills():
    with node('office',(-13.399,0,-.071),R(9)):
        box((0,.406,.034),(5.423,.777,2.541),'nut',.087)
        for j in [-1,1]:
            side='A' if j<0 else 'B'
            with node('machine'+side,(1.358*j,.796,.056),R(-6*j)):
                box((0,.362,0),(2.571,.694,1.817),'paint:365c5a',.141)
                box((0,.644,-.183),(2.391,.802,1.19),'iron',.074)
                cyl((0,1.089,.09),.151,2.558,'tin',20,'X')
                with node('receipt'+side,(0,1.071,.217),R(-9,'X')):
                    box((0,1.15,0),(2.109,2.296,.057),'pulp',.013)
                    panel((0,1.145,.034),2.083,2.271,'price'+side)
                with pose((0,.719,.518),R(-61,'X')):
                    for k in range(5):
                        keycap(((k-2)*.432,.108,.088),.346,.266,'amber' if k==4 else 'ivory')
                marker((0,.354,.914),2.271,.423,'Pengiklan' if j<0 else 'Penerbit',ink,ivory,'s',True)
        panel((0,.421,1.317),4.925,.583,'difference')
def readers():
    with node('audience',(13.204,0,0),R(-9)):
        box((0,.486,0),(5.854,.963,3.054),'nut',.061)
        box((0,.981,0),(5.918,.136,3.129),'honey',.044)
        box((0,1.078,0),(5.706,.076,2.922),'leather',.023)
        for k in [-1,1]:
            x=k*2.111
            with pose((x,1.104,-.079)):
                box((0,.548,0),(1.142,1.092,1.041),'brick' if k<0 else 'ochre')
                roof((0,1.085,0),1.362,.509,1.27,'tile' if k<0 else 'sea','ivory',18)
                for side in [-1,1]:
                    pane((side*.363,.611,.521),.231,.571,'lime','pine',1,True)
                box((0,.34,.531),(.321,.689,.058),'pine')
                plate((0,.994,.68),1.531,.377,'Penerbit' if k<0 else 'Pembaca',green if k<0 else red,ivory,'f',.081,True,78)
        with node('intermediary',(0,1.115,-.818)):
            box((0,1.004,0),(2.076,2.027,.785),'north',.054)
            for k in range(4):
                for j in range(5):
                    box(((j-2)*.369,.267+k*.324,.417),(.302,.228,.051),'glass' if (j+k)%3 else 'lit:cfe1cf')
            plate((0,1.718,.509),2.14,.552,'Platform',ink,ivory,'s',.041,True)
        for j in [-1,1]:
            with node('via'+('A' if j<0 else 'B'),(1.092*j,1.323,.767),R(-22*j)):
                box(O,(2.293,.073,.178),'amber')
        with node('direct',(0,1.267,1.218)):
            box(O,(4.449,.079,.194),'mint')
        for j in [-1,1]:
            with node('cancel'+('A' if j<0 else 'B'),(1.025*j,1.571,.394)):
                box(O,(.153,.843,.192),'tramRed')
                marker((0,.222,.104),.573,.436,'Tutup',red,ivory,'s')
        with node('paper',(-1.282,1.558,1.274),R(-12,'X')@S(.718)):
            box(O,(1.182,.802,.074),'pulp',.019)
            marker((0,.223,.042),1.084,.271,'Kabar Kota','f9f3d9',ink,'f')
            for j in range(3):box((0,.003-.114*j,.044),(.871,.034,.011),'ink')
        panel((0,.51,1.539),4.87,.599,'access')
def dossier():
    with node('profile',(0,.01,11.884),R(180)):
        box((0,.519,0),(5.975,1.018,2.244),'nut',.079)
        box((0,1.112,0),(6.041,.157,2.298),'oak',.039)
        for j in [-1,1]:
            box((j*2.545,2.576,-.567),(.104,3.084,.11),'pine')
        plate((0,3.958,-.433),5.531,.734,'Satu kunjungan',green,ivory,'f',.098,True,92)
        with node('click',(0,2.339,.459)):
            box(O,(1.707,2.329,.236),'iron',.111)
            panel((0,0,.122),1.567,2.121,'readerVisit')
        for j in [-1,1]:
            side='A' if j<0 else 'B'
            with node('outcome'+side,(1.809*j,2.361,-.021),R(-13*j)):
                box(O,(1.718,2.069,.084),'aged',.027)
                panel((0,0,.047),1.669,1.998,'effect'+side)
            with node('cord'+side,(.851*j,2.367,.123)):
                rod(O,(.422*j,0,0),.056,'amber')
def construct():
    factory()
    feed()
    servers()
    ads()
    bills()
    readers()
    dossier()
