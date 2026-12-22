from objects import *
from buildings import tram
from streets import truck,bench,tree
from citizens import citizen,passage
from walking import discussion
def hall():
    box((0,-.63,-.881),(38,.738,19),'stucco:79736b')
    box((0,-.191,.285),(39,.336,10.188),'concrete')
    for i in range(25):
        for j in range(7):
            box((1.555*(i-12),-.039,1.386*(j-3)),(1.534,.075,1.363),'stucco:c8b8a4' if (i+j)%2 else 'stucco:cec1ab')
    for i in range(52):
        x=.72*(i-26)
        box((x,.007,-4.034),(.718,.034,.33),'amber')
        box((x,-.241,-6.503),(.327,.154,3.462),'nut')
    for j in [-1,1]:
        box((0,-.088,-6.582+j*.927),(39,.107,.096),'rail')
    with pose((.036,-.213,-19.727),R(0)@S(5.01)):
        tram()
    box((0,2.291,-10.576),(48,14,.261),'day:9ed0d9')
    for j in range(13):
        x=(j-6)*3.137
        with pose((x,0,-10.025)):
            linearch((0,0,0),3.013,6.577,1.506,.141,'pine',n=12)
            for k in range(4):
                box((.603*(k-1.5),2.57,0),(.057,5.142,.066),'iron')
            for y in (1.248,3.344,5.049):box((0,y,.019),(3.171,.092,.134),'iron')
            box((0,.427,.219),(3.19,.941,.431),'brick')
        with pose((x,-1.876,-8.617),S(3.627)):
            tree(O,1,31+j)
    for i in range(9):
        x=(i-4)*4.257
        with pose((x,0,-3.135)):
            lathe(O,[(.244,0),(.232,.515),(.151,.587),(.123,4.972),(.181,5.094),(.224,5.187),(.229,6.678)],'pine',14)
            for y in [.607,4.931,5.247]:
                cyl((0,y,0),.172,.091,'brass',12)
            for j in [-1,1]:
                rod((0,4.503,0),(1.437*j,5.836,0),.066,'pine',8)
                wire([(j*(1.617-1.501*math.cos(k*pi/22)),4.269+1.46*math.sin(k*pi/22),0) for k in range(12)],.025,'iron')
            with pose(O,R(90)):
                linearch((0,4.667,0),13.415,12.817,6.705,.147,'iron',n=16)
            if i%2:
                with pose((0,4.672,.327)):
                    clockface(O,.486,'iron')
        lampShade((x+1.977,5.719,-2.913),3.138,.623)
    for y in [5.719,5.942,6.627]:
        box((0,y,-3.193),(38,.122,.213),'pine')
    for z in [-8.63,-4.741,-.98,3.22]:
        box((0,6.794,z),(43,.099,.077),'iron')
    box((0,8.19,-4.042),(48,.147,18),'stucco:afcaca')
    for j in range(4):
        x=(j-1.5)*6.28
        with pose((x,0,-3.101)):
            for k in [-1,1]:
                cyl((1.339*k,4.895,0),.024,1.937,'iron',8)
            plate((0,4.095,.081),3.127,.536,'Stasiun Kota' if j==1 else ['Ruang diskusi','','Kios baca','Peron   2'][j],green,ivory,'s',.072,True,95)
def courier():
    with node('routeTable',(-3.139,0,0)):
        for j in [-1,1]:
            box((2.273*j,.527,0),(.158,1.031,1.648),'pine')
            box((2.273*j,2.219,-1.181),(.129,3.692,.118),'pine')
        box((0,1.018,0),(5.051,.261,2.779),'nut',.064)
        box((0,2.778,-1.132),(4.555,1.548,.17),'iron',.073)
        panel((0,2.777,-1.035),4.382,1.394,'journey')
        box((0,1.156,.357),(4.751,.028,1.082),'stucco:536473')
        for i in range(20):
            box(((i-9.5)*.229,1.187,.459),(.129,.014,.03),'ivory')
        for j,name in enumerate(['Toko','Stasiun','Rumah']):
            x=(j-1)*1.728
            with node('stop'+str(j),(x,1.202,-.526)):
                box((0,.327,0),(1.049,.647,.646),'sand' if j else 'ochre')
                for k in [-1,1]:pane((k*.313,.338,.332),.141,.303,'ivory','glass',1)
                roof((0,.639,0),1.177,.263,.831,'tile' if j!=1 else 'sea','ivory',9)
                box((0,.222,.338),(.237,.44,.049),'pine')
                if j!=1:canopy((0,.513,.307),1.071,.224,.091,'teal' if j==2 else 'tramRed',9)
                if j==1:clockface((0,.72,.381),.116)
                marker((0,-.151,1.918),1.317,.164,name,'49291e',ivory,'s')
            with node('dot'+str(j),(x,1.224,.958)):
                cyl((0,.014,0),.121,.027,'lamp',16)
                ring((0,.027,0),.138,.024,'stripe',18)
        with node('van',(-1.703,1.173,.476),S(1.214)):
            truck(O,0,True)
        for j in [0,1]:
            with node('trace'+str(j),(-1.717+1.717*j,1.229,.958)):
                box((.859,0,0),(1.718,.027,.041),'stripe')
        for side in [-1,1]:tree((side*.921,1.178,-.44),.843,46+side)
def attendees():
    with node('discussion',(-9.414,0,0),R(6)):
        for j in range(5):
            with pose(((j-2)*1.002,0,-.163),R(7*(2-j))):
                with pose(O,S(1.417,2.01,1.993)):
                    bench(O,0)
                with node('guest'+str(j),(0,0 if j==2 else -.025,.059),S(1.124)):
                    citizen([9,7,24,13,10][j],j!=2,True,'raka' if j==2 else '')
        passage((3.184,0,.518),'Keluar')
        for k in [-1,1]:
            box((k*2.392,1.643,-.932),(.118,3.312,.152),'pine')
            box((k*2.392,.037,-.932),(.368,.074,.541),'iron',.029)
        box((0,2.555,-.892),(5.088,1.586,.278),'iron',.061)
        panel((0,2.562,-.746),4.955,1.492,'attendance')
        box((0,1.793,-.888),(5.077,.071,.334),'pine')
        box((.519,.007,-.092),(6.512,.011,1.952),'stucco:e6ce99')
        for z in (-.947,.801):box((.52,.014,z),(6.478,.012,.061),'terra')
        for j in range(5):
            with node('name'+str(j),((j-2)*.994,1.764,-.854)):
                box((0,-.158,0),(.967,.322,.064),'ivory',.017)
                marker((0,-.158,.035),.901,.271,['Intan','Dian','Raka','Dita','Beni'][j],red if j==2 else ivory,ivory if j==2 else ink,'s')
def kiosk():
    with node('newsstand',(3.142,0,0),R(-5)):
        box((0,.423,-.022),(4.854,.838,1.647),'oak',.044)
        for j in range(6):box((0,j*.127+.114,.832),(4.83,.099,.026),'honey')
        for k in [-1,1]:
            box((k*2.353,2.035,-.702),(.13,3.856,.173),'nut')
        box((0,2.979,-.71),(4.703,1.062,.158),'iron',.031)
        panel((0,2.985,-.628),4.58,.958,'interest')
        canopy((0,4.151,-.929),5.13,1.856,.387,'tramRed',23)
        for j in range(3):
            with node('mag'+str(j),((j-1)*1.486,1.723,.147),R(-12,'X')):
                for n in range(5):
                    box((.016*n,-.056*n,-.109*n),(1.278,1.515,.102),'print' if n%2 else 'tan',.021)
                panel((0,0,.056),1.266,1.502,'coverMag'+str(j))
            with node('mark'+str(j),((j-1)*1.48,.607,.873)):
                box(O,(1.237,.331,.04),'pine',.016)
                marker((0,0,.022),1.224,.311,'Sudah dibaca',green,ivory,'s')
def security():
    with node('peron',(9.425,0,0),R(-6)):
        box((.234,0,.684),(5.911,.037,3.676),'stucco:ebd3a5',.012)
        for k in [-1,1]:
            box((2.252*k,1.672,-.994),(.164,3.297,.138),'iron')
            box((2.254*k,.216,-.994),(.307,.432,.325),'pine',.036)
        for k in range(9):
            x=(k-4)*.584
            box((x,.415,.038),(.151,.823,1.184),'rail',.061)
            box((x,.807,.035),(.186,.078,1.193),'tin',.033)
            box((x,.851,.438),(.129,.041,.222),'dark')
            box((x,.743,.642),(.121,.053,.019),'ivory')
        for j in range(8):
            x=(j-3.5)*.584
            with node('lane'+str(j),(x,.64,.653)):
                box(O,(.452,.196,.037),'pine',.017)
                marker((0,0,.026),.413,.166,'03','166553',ivory,'m')
        box((2.711,2.727,-.927),(.964,.152,.196),'iron',.017)
        box((2.974,1.359,-.927),(.134,2.708,.154),'iron')
        box((2.974,.119,-.927),(.336,.231,.319),'pine',.041)
        with node('facial',(2.974,2.764,-.888)):
            cyl((0,.121,0),.078,.341,'rail',12)
            with pose((0,.326,0),R(-29)@R(10,'X')):
                box(O,(.753,.654,1.104),'ivory',.069)
                box((0,0,.558),(.687,.587,.063),'rubber',.057)
                cyl((0,0,.619),.233,.112,'tin',18,'Z')
                cyl((0,0,.712),.173,.125,'glass',18,'Z')
                box((0,.336,.029),(.807,.067,1.184),'plaster',.031)
                ball((.061,.073,.773),.038,'frost',10)
                with node('cap',(.003,.313,.824)):
                    box((0,-.309,0),(.757,.631,.064),'pine',.032)
                    marker((0,-.281,.036),.713,.343,'Mati',green,ivory,'s',False,I,84)
                ball((-.241,.212,.599),.049,'signal',8)
        box((0,2.306,-.761),(5.259,1.984,.273),'iron',.087)
        panel((0,2.334,-.616),5.051,1.775,'counter')
        for j in range(24):
            x=(j%8-3.5)*.584
            z=1.129+j//8*.548
            with pose((x,.019,z),R((j%5-2)*11+180)@S(.566)):
                citizen(j,False,False)
            with node('traceId'+str(j),(x,.741,z)):
                box(O,(.373,.182,.028),'iron')
                marker((0,0,.017),.349,.158,'%02d'%(j+1),'ae301d',ivory,'m')
def construct():
    hall()
    courier()
    attendees()
    kiosk()
    security()
    with node('records',(-3.141,0,1.598)):
        for i in [-1,1]:
            side='A' if i<0 else 'B'
            with node('info'+side,(i*1.191,1.532,.043),R(-9*i)@R(-4,'X')):
                box((0,-.967,-.222),(.133,2.024,.115),'pine')
                box(O,(2.246,2.097,.204),'pine',.066)
                panel((0,0,.106),2.151,1.99,'sign'+side)
                bolts(2.147,2.018,.115,.016,'gilt')
    return discussion
