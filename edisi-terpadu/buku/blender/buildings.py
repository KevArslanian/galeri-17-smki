from craft import *
names=['Toko  Rona','Radio  Kota','Kampus','Pusat  Data','Stasiun  Kota','Pasar  Pagi','Balai  Warga','Kabar  Kota']
def entry(n,z,w=.54,h=.74):
    with pose((0,0,z)):
        box((0,h*.5,-.014),(w+.047,h+.092,.096),'iron')
        for side in [-1,1]:
            with node('leaf'+str(n)+('L' if side<0 else 'R'),(side*w*.5,0,.049)):
                with pose((-side*w*.25,0,0)):
                    width=w*.496
                    box((0,h*.5,0),(width,h,.023),'pine')
                    box((0,h*.594,.012),(width-.035,h*.742,.008),'glass')
                    for j in range(1,5):
                        box((0,h*(.213+j*.149),.019),(width-.036,.012,.013),'sea')
                    box((0,h*.598,.02),(.012,h*.75,.009),'sea')
                    box((0,.086,.015),(width-.052,.096,.02),'sea')
                    cyl((-side*.091,h*.404,.042),.012,.161,'gilt',8)
        for side in [-1,1]:
            box((side*(w*.5+.053),h*.5,.026),(.073,h+.17,.122),'lime')
            box((side*(w*.5+.053),.104,.051),(.115,.218,.141),'sand')
        box((0,.012,.088),(w+.221,.032,.177),'stone')
        box((0,h+.032,.047),(w+.225,.059,.176),'lime')
def cafe(w,h,d):
    box((0,h*.5,0),(w,h,d),'ochre')
    box((0,.091,0),(w+.055,.182,d+.047),'tile')
    corner(0,h*.5,0,w,h,d,'stone',.097)
    roof((0,h,0),w+.208,.497,d+.325,'terracotta','stone',31)
    for side in [-1,1]:
        with pose((side*w*.5,0,0),R(side*90)):
            for x in [-.365,.354]:
                pane((x,.48,0),.465,.55,'sea','glass',2,True)
                pane((x,1.121,0),.371,.316,'stone','pine')
            canopy((0,.786,.006),1.362,.23,.11,count=11)
    with pose((0,0,d*.5)):
        for side in [-1,1]:
            pane((side*.696,.431,.02),.532,.553,'pine','window:456775',2)
            for j in range(5):
                box((side*.696+.086*(j-2),.252,.061),(.065,.124,.05),['tile','cream','amber','terra','oil'][j])
            pane((side*.723,1.147,0),.32,.332,'sea','glass',1,True)
            box((side*.723,1.008,.064),(.367,.077,.12),'nut')
            for j in range(6):
                ball((side*.723+(j-2.5)*.05,1.076,.069),.051,'paint:688436',8)
                ball((side*.723+(j-2.5)*.05,1.097,.113),.021,'stripe',6)
        canopy((0,.934,.017),w+.095,.414,.135,count=17)
        plate((0,1.193,.112),1.018,.302,'Toko Rona',red,ivory,'f',.122,True,116)
        clockface((0,1.633,.092),.096)
        for j in [-1,1]:
            box((j*.953,.553,.22),(.039,.915,.039),'pine')
            box((j*.953,.128,.22),(.086,.25,.086),'pine')
    with pose((-.741,h+.176,-.35)):
        box(O,(.174,.502,.23),'brick')
        box((0,.231,0),(.218,.071,.268),'stone')
        for j in [-1,1]:cyl((0,.325,j*.059),.044,.13,'gutter',10)
def station(w,h,d):
    box((0,h*.5,0),(w,h,d),'brick')
    corner(0,h*.5,0,w,h,d,'stone',.124)
    for y in [.181,.713,1.072]:
        box((0,y,0),(w+.04,.041,d+.06),'plaster')
    for side in [-1,1]:
        with pose((side*w*.5,0,0),R(side*90)):
            for j in [-1,0,1]:
                pane((.447*j,.578,0),.294,.676,'stone','glass',1,True)
        pane((side*.69,.538,d*.5),.365,.656,'stone','glass',2,True)
    roof((0,h,0),w+.18,.461,d+.21,'roof','stone',19)
    with pose((0,0,d*.5)):
        for j in [-1,1]:
            for z in [0,.386]:
                cyl((.955*j,.493,z),.022,.961,'pine',10)
                rod((.955*j,.662,z),(.718*j,.947,z),.012,'pine',6)
        box((0,.968,.222),(2.32,.039,.593),'roof')
        for j in range(31):
            box(((j-15)*.073,.994,.222),(.015,.027,.6),'sea')
        plate((0,.935,.539),1.477,.186,'STASIUN  KOTA',green,ivory,'s',.057,True,86)
    with pose((0,0,-.11)):
        box((0,2.153,0),(.831,2.302,.807),'tile')
        corner(0,2.298,0,.799,1.981,.776,'stone',.106)
        for y,wid,thick,style in [(1.662,.944,.089,'stone'),(1.764,.919,.041,'plaster'),(2.354,.955,.11,'stone'),(2.454,1,.034,'lime'),(3.212,.954,.082,'stone'),(3.284,1.02,.068,'sand')]:
            box((0,y,0),(wid,thick,wid),style)
        for j in range(4):
            with pose(O,R(90*j)):
                clockface((0,2.824,.432),.288,'pine','clock'+str(j))
                for x in [-.133,.133]:
                    pane((x,2.032,.408),.144,.388,'stone','dark',0,True,False)
                for a in range(7):
                    box((.118*(a-3),3.152,.413),(.069,.082,.089),'lime')
        with pose((0,3.326,0),R(45)):
            lathe(O,[(.83,0),(.619,.128),(.483,.279),(.229,.756),(.23,.78)],'verdigris',4,s=False)
            for j in range(4):
                with pose(O,R(j*90)):
                    wire([(.83,0,0),(.619,.128,0),(.483,.279,0),(.229,.776,0)],.024,'roof',5)
        cyl((0,4.14,0),.141,.163,'dark',8)
        lathe((0,4.19,0),[(.224,0),(.118,.109),(.028,.254)],'verdigris',8)
        cyl((0,4.527,0),.014,.339,'aged',8)
        ball((0,4.473,0),.059,'gilt',10)
        box((.144,4.619,0),(.268,.129,.017),'flag')
def tram():
    with node('tram',(0,.052,2.63)):
        for side in [-1,1]:
            for x in [-.66,-.469,.469,.66]:
                cyl((x,.086,side*.187),.086,.055,'iron',12,'Z')
                cyl((x,.086,side*.213),.037,.015,'rail',12,'Z')
            for x in [-.565,.565]:
                box((x,.104,side*.202),(.39,.079,.052),'dark')
        box((0,.163,0),(1.87,.106,.497),'iron',.02)
        box((0,.278,0),(1.821,.263,.54),'tramRed',.047)
        box((0,.394,0),(1.826,.022,.55),'gilt',.01)
        box((0,.532,0),(1.818,.252,.536),'ivory',.042)
        for side in [-1,1]:
            with pose(O,R(90-side*90)):
                for j in range(-3,4):
                    x=j*.174
                    box((x,.528,.273),(.152,.199,.022),'dark',.009)
                    box((x,.529,.286),(.138,.181,.009),'window:254655')
                    box((x,.567,.296),(.14,.009,.003),'pewter')
                    box((x,.469,.294),(.072,.052,.006),['terra','north','tin'][j%3])
                for j in [-1,1]:
                    x=.734*j
                    box((x,.387,.274),(.226,.461,.028),'pine')
                    for k in [-1,1]:
                        with node('tramDoor'+str(side)+str(j)+str(k),(x+k*.052,.405,.29)):
                            box(O,(.099,.422,.008),'tramRed')
                            box((0,.118,.009),(.079,.17,.015),'glass')
                            box((-k*.028,-.058,.009),(.008,.082,.009),'brass')
                    box((x,.137,.283),(.247,.022,.089),'rail')
                marker((0,.292,.273),.69,.129,'TREM   17','b22810',ivory,'s',False,I,71)
                with pose((.913,0,0),R(90)):
                    box((0,.517,0),(.426,.193,.012),'glass')
                    box((0,.52,.012),(.014,.205,.013),'ivory')
                    plate((0,.644,.018),.224,.085,'17',ink,ivory,'b',.03,False)
                    for x in [-.152,.152]:
                        cyl((x,.318,.009),.047,.025,'aged',12,'Z')
                        cyl((x,.318,.023),.037,.014,'shine',12,'Z')
                    box((0,.164,.073),(.439,.053,.133),'iron',.012)
        box((0,.671,0),(1.899,.089,.601),'roof',.044)
        box((0,.734,0),(1.247,.071,.433),'rail',.029)
        for side in [-1,1]:
            for j in range(6):
                box((side*(.341+j*.037),.775,0),(.015,.03,.372),'iron')
            z=side*.09
            wire([(-.18,.771,z),(.094,.966,z),(-.101,1.167,z)],.014,'iron',7)
        rod((-.101,1.167,-.261),(-.101,1.167,.261),.017,'rail')

def radio(w,h,d):
    box((0,h*.5,0),(w,h,d),'stucco:de7951')
    for y in [.17,.81,.88,1.49,1.55,2.2,2.29,h]:
        box((0,y,0),(w+.111,.047,d+.111),'stone')
    for side in [-1,1]:
        with pose((w*.5*side,0,0),R(90*side)):
            for i in range(3):
                pane((0,.473+i*.68,0),d-.238,.377,'pine','glass',5)
        with pose((w*.355*side,0,d*.5)):
            for y in [.466,1.158,1.888]:
                pane((0,y,.017),.251,.387,'lime','window:345b60',1,False)
            for j in [-1,1]:
                box((.178*j,1.31,0),(.031,2.324,.099),'stone')
        box((.31*side,1.723,d*.51),(.072,1.804,.284),'lime')
    for y in [.828,.877,.921]:
        box((0,y,d*.512),(.944,.031,.414),'lime')
    box((0,1.878,d*.55),(.526,1.849,.204),'plaster')
    plate((0,1.895,d*.55+.142),.43,1.736,'R|A|D|I|O','9c2f20',ivory,'b',.064,True,320)
    with pose((-.267,h+.019,-.151)):
        for j in range(3):
            with pose(O,R(j*120)):
                rod((0,0,.252),(0,1.541,.039),.018,'tile',7)
                for k in range(7):
                    r=.252-k*.03
                    r2=r-.03
                    y=.22*k
                    a,b=(0,y,r),(.866*r2,y+.22,-r2*.5)
                    wire([a,b,(0,y+.22,r2)],.009,'rail',5)
        cyl((0,1.603,0),.015,.644,'lime',8)
        ball((0,1.964,0),.042,'bulb:ff4923',8)
        for i in range(3):
            cyl((0,1.549+i*.12,0),.009,.571,'rail',7,'X')
    with pose((.541,h+.05,.171),R(11)):
        rod(O,(0,.283,0),.02,'tin')
        with pose((0,.271,0),R(-51,'X')):
            lathe(O,[(.03,0),(.13,.024),(.226,.104),(.218,.123),(.122,.044),(.029,.025)],'concrete',16,'Z')
            cyl((0,0,.139),.018,.26,'steel',6,'Z')
            ball((0,0,.29),.041,'rail',8)
def campus(w,h,d):
    box((0,h/2,0),(w,h,d),'stucco:f2cf8a')
    roof((0,h,0),w+.18,.496,d+.318,'sea','stone',26)
    for side in [-1,1]:
        with pose((side*w*.5,0,0),R(side*90)):
            for x in [-.49,0,.49]:
                for y in [.492,1.251]:pane((x,y,.01),.286,.492,'stone','glass',1,True)
        for y in [.456,1.261]:
            pane((side*.695,y,d*.5),.377,.503,'lime','pine',2,True)
        for x in [.409,.938]:
            with pose((side*x,0,d*.5+.174)):
                lathe(O,[(.113,0),(.113,.13),(.079,.177),(.059,1.348),(.103,1.399),(.103,1.516)],'stone',10)
    with pose((0,0,d*.5)):
        for j in [-1,0,1]:
            pane((j*.184,1.183,0),.121,.417,'lime','glass',0,True)
        box((0,1.549,.165),(w+.201,.204,.481),'lime')
        prism([(-1.153,1.651),(1.153,1.651),(0,2.161)],.238,.262,'stone')
        prism([(-.918,1.692),(.918,1.692),(0,2.06)],.386,.028,'sea')
        for i in range(-10,11):box((i*.104,1.687,.415),(.064,.071,.081),'lime')
        cyl((0,1.869,.422),.12,.034,'brass',16,'Z')
        marker((0,1.869,.443),.16,.123,'XVII',green,ivory,'f')
        plate((0,1.51,.424),1.53,.221,'K A M P U S',green,ivory)
        for y in [.811,.857]:box((0,y,.121),(.948,.031,.439),'stone')
    with pose((0,2.12,-.12),R(45)):
        lathe(O,[(.31,0),(.278,.214),(.121,.286)],'verdigris',4,s=False)
        ball((0,.282,0),.063,'gilt',8)
def chiller(at,w,d):
    with pose(at):
        box((0,.156,0),(w,.312,d),'concrete')
        for i in range(10):box((0,.036+i*.026,d*.503),(w*.89,.012,.01),'iron')
        for x in [-w*.249,w*.249]:
            cyl((x,.314,0),min(w*.218,d*.46),.023,'dark',16)
            for j in range(4):
                with pose((x,.337,0),R(j*90+12)):
                    box((0,0,d*.184),(d*.177,.015,d*.341),'tin')
def data(w,h,d):
    box((0,h*.5,0),(w,h,d),'north')
    for j in range(4):
        a,dz=(w,d/2) if j%2==0 else (d,w/2)
        with pose(O,R(90*j)):
            with pose((0,0,dz)):
                box((0,h*.644,0),(a,.71*h,.057),'window:173750')
                for i in range(5):
                    for k in range(6):
                        col=random.choice(['window:366482','window:284f66','lit:b9ecf5','window:316e88','glass'])
                        box((a*(k-2.5)/6,.989+i*.306,.039),(a/6-.052,.269,.026),col)
                    box((0,.814+i*.31,.054),(a+.035,.047,.122),'rail')
                for k in range(7):
                    box((a*(k-3)/6,1.645,.058),(.025,1.774,.189),'chrome')
                box((0,2.499,.063),(a+.197,.095,.243),'concrete')
                for i in [-1,1]:
                    box(((a*.5-.115)*i,.441,.041),(.12,.88,.172),'tin')
                if j:
                    for i in range(11):box((0,.092+i*.064,.024),(a-.36,.027,.054),'rail')
    box((0,.898,d*.5+.09),(w+.198,.055,.531),'steel')
    plate((0,.901,d*.5+.365),1.322,.204,'PUSAT  DATA','162d42','b4f4fc','s',.052)
    chiller((.231,h+.025,-.249),.868,.536)
    for i in range(3):
        box((-.515+.08*i,2.594,.115),(.024,.221,.896),'tin')
    cyl((-.421,h+.347,-.094),.019,.726,'tin')
    for y in [.371,.546]:cyl((-.421,h+y,-.094),.068,.045,'stone')
    ball((-.421,h+.712,-.094),.036,'signal',8)
def kiosk(x,side):
    with pose((x,0,0)):
        box((0,.174,.067),(.503,.347,.456),'oak')
        for i in range(4):box((0,.057+i*.083,.298),(.508,.065,.022),'honey')
        for j in range(4):
            for k in range(3):
                with pose(((j-1.5)*.118,.388+k*.049,.231-k*.154)):
                    if side:
                        ball(O,.071,['stripe','amber','paint:788f22'][k],8,1.062)
                    else:
                        box((0,.046,0),(.104,.189,.135),['board','linen','terra'][k])
def market(w,h,d):
    box((0,h*.442,0),(w,h*.894,d),'brick')
    for j in [-1,1]:
        with pose((w*.5*j,0,0),R(j*90)):
            pane((0,.544,0),.949,.463,'pine','glass',4)
            canopy((0,.913,0),1.354,.27,.103,'teal',13)
        pane((j*.642,.435,d*.5),.459,.626,'dark','glass',1)
        with pose((0,0,d*.5+.066)):
            kiosk(j*.651,j>0)
        cyl((j*.951,.486,d*.5+.492),.031,.972,'pine',8)
    for j in range(2):
        roof(((j-.5)*w*.5,h-.055,0),w*.501+.102,.496,d+.369,'tile','stone',24)
        pane(((j-.5)*w*.5,h+.073,d*.5+.095),.34,.15,'pine','sun',1,False,False)
    with pose((0,0,d*.5)):
        canopy((0,1.021,0),2.028,.542,.176,'pine',15)
        plate((0,1.26,.314),1.367,.276,'Pasar Pagi','235444',ivory,'f',.082,True,96)
        for j in [-1,1]:
            for k in range(3):
                x=j*(.439+.19*k)
                cyl((x,.636,.441),.057,.14,'lit:ffa642',10)
                cyl((x,.732,.441),.01,.09,'iron',6)
def forum(w,h,d):
    box((0,h/2,0),(w,h,d),'stucco:bd7d57')
    for y in [1.161,1.209,1.499]:
        box((0,y,0),(w+.24,.065,d+.213),'stone')
    for side in [-1,1]:
        with pose((w*.5*side,0,0),R(side*90)):
            for x in [-.461,.006,.48]:
                pane((x,.649,.017),.318,.725,'lime','glass',1,True)
        for x in [.435,.904]:
            lathe((x*side,0,d*.5+.082),[(.094,0),(.094,.28),(.066,.38),(.054,1.104),(.099,1.129),(.099,1.162)],'stone',12)
        pane((side*.667,.696,d*.5),.297,.718,'lime','glass',1,True)
    with pose((0,0,d*.5)):
        for i in range(17):
            box((.118*(i-8),1.328,0),(.047,.212,.091),'stone')
        plate((0,1.068,.228),1.647,.215,'BALAI WARGA','883324',ivory,'s',.105)
    with pose((0,h+.039,0)):
        cyl(O,.835,.144,'stone',32)
        cyl((0,.135,0),.711,.211,'pine',32)
        for j in range(24):
            with pose(O,R(j*15)):
                box((0,.139,.7),(.035,.188,.041),'lime')
        cyl((0,.239,0),.751,.041,'lime',32)
        lathe((0,.261,0),[(.724*cos(t),.674*sin(t)) for t in [pi*j/24 for j in range(12)]],'verdigris',40)
        for k in range(12):
            with pose((0,.262,0),R(k*30)):
                wire([(.734*cos(t),.681*sin(t),0) for t in [pi*j/20 for j in range(10)]],.016,'sea',5)
        lathe((0,.893,0),[(.119,0),(.098,.155),(.017,.257)],'aged',14)
        ball((0,1.154,0),.042,'gilt',8)
def press(w,h,d):
    box((0,h*.5,0),(w,h,d),'stucco:973e2b')
    for j in range(4):
        a,dz=(w,d/2) if j%2==0 else (d,w/2)
        with pose(O,R(90*j)):
            with pose((0,0,dz)):
                for k in [-1,0,1]:
                    for y in [.458,1.431]:
                        if j==0 and k==0 and y<1:continue
                        pane((k*a*.326,y,.016),a*.194,.636,'dark','window:607d84',1,True)
                        box((k*a*.326,y+.306,.027),(a*.23,.046,.073),'sand')
                for k in [-.49,-.164,.164,.49]:
                    box((a*k,h*.5,.035),(.068,h,.055),'tile')
                for y in [.162,.923,1.91,2.015]:box((0,y,.035),(a+.139,.046,.165),'plaster')
    for j in range(3):
        roof(((j-1)*w/3,h,.01),w/3-.011,.293,d+.129,'roof','brick',12)
    with pose((0,0,d*.5)):
        box((0,.896,.093),(2.149,.063,.48),'roof')
        plate((0,.896,.34),1.44,.224,'Kabar Kota',ink,ivory,'f',.074,True,91)
        marker((0,1.453,.063),.692,.53,'K','ae321f',ivory,'f',True,I,120)
    for j in range(2):
        with pose((.623-j*.38,h-.062,-.46)):
            lathe(O,[(.157,0),(.111,.9),(.13,.914),(.13,1.039)],'brick',12)
            for k in [.56,.77]:
                cyl((0,k,0),.136,.09,'stone',12)
            cyl((0,1.041,0),.094,.012,'rubber',12)
def block(n,w,h,d):
    [cafe,radio,campus,data,station,market,forum,press][n-1](w,h,d)
    entry(n,d/2)
