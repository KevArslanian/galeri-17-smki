from objects import *

def rack(at,angle):
    with pose(at,R(angle)):
        box((0,1.26,-.655),(2.51,7.814,1.322),'ink')
        for x in [-1.17,1.17]:
            box((x,1.26,.085),(.122,7.765,.248),'rail')
            box((x-.041,1.26,.23),(.031,7.602,.014),'tin')
        for i in range(19):
            y=i*.388-2.27
            box((0,y,.031),(2.183,.344,.13),'dark' if i%3 else 'tin')
            for j in [-1,1]:
                box((.87*j,y,.139),(.055,.184,.109),'rail')
                for k in range(3):
                    box((.692*j,y+.067*(k-1),.099),(.048,.034,.017),random.choice(['mint','sky','sky','lit:44aa9c','glass','lit:fc843d']))
            for k in range(5):
                box((.228*(k-2),y,.132),(.213,.204,.091),'iron')
                box((.228*(k-2),y+.019,.18),(.192,.047,.014),'rubber')
            if i%5==0:
                for k in range(5):
                    x=-.627+.096*k
                    wire([(x,y,.12),(x,y-.072,.324),(x+.017,y-.193,.44),(.741,y-.477-.055*k,.374),(.991,y-.432-.055*k,.063)],.019,['north','amber','sea','stripe','chrome'][k],5)
        box((0,4.977,.092),(2.216,.282,.173),'iron')
        box((0,4.994,.193),(1.759,.054,.038),'mint')
def room():
    box((0,-.234,0),(16,.446,8.001),'paint:263946',.076)
    box((0,-.017,.193),(14.511,.026,5.14),'leather:172a33',.01)
    for x in [-7.167,7.167]:
        box((x,.003,0),(.069,.017,6),'amber')
    box((0,-2.85,-3.441),(26,.247,25),'concrete')
    box((0,5.946,-3.441),(27,.141,25),'stucco:46535c')
    box((0,1.397,-12.354),(32,12,.264),'north')
    for i in range(5):
        x=(i-2)*2.581
        rack((x,0,-10.872),0)
    for j in [-1,1]:
        for k in range(5):
            rack((j*7.732,0,-8.643+2.615*k),-90*j)
        for i in range(9):
            box((j*3.83,5.697,-9.96+i*1.794),(2.975,.132,1.061),'lit:9cddfe')
        box((j*6.416,1.24,-8.494),(.202,8.24,.168),'lit:7cb8db')
        box((j*6.416,1.24,-8.91),(.659,8.28,.691),'ink')
        box((j*1.85,2.535,-9.118),(.057,3.871,.034),'tin')
    plate((0,4.201,-9.035),4.271,1.16,'Pusat Data','122839','b3def6','s',.131,False,118)
    for i in range(14):
        box((0,5.653,-11.912+1.195*i),(2.308,.041,.059),'rail')
    for i in range(7):
        cyl((.143*(i-3),5.665,-4.651),.059,17.236,'tramRed' if i%2==0 else 'tin',10,'Z')
def archive():
    with pose((0,.041,-.624)):
        terminal('history',(0,.416,-.536),4.372,2.215,'historyScreen',0,-6,'iron')
        box((0,.212,-.072),(4.531,.441,1.56),'tin',.058)
        with node('timeline',(0,.814,.449),R(-14,'X')):
            box((0,0,-.109),(4.656,.811,.211),'iron',.038)
            for i in range(5):
                x=(i-2)*.887
                with node('year'+str(i),(x,.015,.047)):
                    box(O,(.809,.637,.109),'paint:28333a',.035)
                    marker((0,.136,.057),.745,.327,str(i+2019),'1d3542','ffd67a' if i==3 else 'c4efe9','m')
                    marker((0,-.154,.057),.741,.174,['Google','Tokopedia','BPJS','UU PDP','Meta'][i],ink,ivory,'s')
            with node('dateFrame',(-.887,0,.143)):
                for k in [-1,1]:
                    box((.446*k,0,0),(.044,.716,.055),'amber')
                    box((0,.354*k,0),(.896,.045,.055),'amber')
        with node('bays',(0,.426,.536),R(-17,'X')):
            for j in [-1,1]:
                k='A' if j<0 else 'B'
                with node('bay'+k,(j*1.116,0,0)):
                    box((0,0,-.355),(2.127,.764,1.25),'dark',.063)
                    box((0,0,.266),(2.051,.671,.176),'rail',.041)
                    for side in [-1,1]:
                        box((side*.964,0,.364),(.092,.391,.031),'rubber',.014)
                        cyl((side*.964,.003,.387),.033,.031,'tin',8,'Z')
                    for a in range(3):box((-.786,.127-.106*a,.376),(.091,.048,.029),['light','mint','sky'][a])
                    panel((.099,0,.372),1.556,.525,'drive'+k)
                    box((0,-.032,.176),(2.114,.076,.074),'steel')
        keyboard((0,.116,2.096),3.051,0,'iron')
        for j in [-1,1]:
            with node('server'+('A' if j<0 else 'B'),(1.148*j,2.087,.037),R(-3*j)@R(-7,'X')):
                box(O,(2.221,2.029,.09),'tin',.046)
                box((0,0,.044),(2.135,1.958,.031),'rubber',.013)
                panel((0,0,.064),2.073,1.904,'system'+('A' if j<0 else 'B'))
def printer():
    with node('printer',(-4.671,0,-.462),R(33)):
        box((0,.407,-.224),(3.997,.783,1.821),'paint:b3c1c8',.116)
        box((0,.241,.658),(3.772,.285,.314),'iron',.058)
        box((0,.594,.611),(3.809,.227,.283),'north',.053)
        cyl((0,.755,.153),.189,3.954,'rubber',20,'X')
        for j in [-1,1]:
            side='A' if j<0 else 'B'
            with node('letter'+side,(.912*j,.717,.279),R(-14,'X')):
                box((0,1.135,-.016),(1.735,2.269,.038),'print',.01)
                panel((0,1.134,.008),1.706,2.248,'notice'+side)
                for s in [-1,1]:
                    for i in range(18):
                        cyl((s*.818,.053+.127*i,.009),.022,.006,'stucco:a89d82',8,'Z')
            with node('select'+side,(1.423*j,.515,.849),R(-43,'X')):
                keycap(O,.717,.312,'sea' if j<0 else 'tramRed')
                marker((0,0,.039),.641,.232,'Awal' if j<0 else 'Revisi',green if j<0 else red,ivory)
            cyl((2.05*j,.723,.144),.16,.224,'rail',16,'X')
        for k in range(21):
            box(((k-10)*.081,.597,.765),(.024,.132,.032),'rubber')
        plate((0,.241,.829),1.636,.202,'Pemberitahuan','132530',ivory,'s',.013,False)
        with pose((.021,.039,1.472),R(8)):
            for i in range(7):
                box((0,.011*i,.003*i),(2.927,.009,1.162),'paper:fffffa')
            marker((0,.083,0),2.144,.336,'Tertulis   /   3 × 24 jam','fdfdf7',ink,'s',False,R(-90,'X'))
def sphere():
    pts=[]
    faces=[]
    uv=[]
    n=64
    m=36
    for j in range(m+1):
        phi=pi*(j/m-.5)
        for i in range(n+1):
            theta=tau*(i/n-.5)
            pts.append((cos(phi)*sin(theta),sin(phi),cos(phi)*cos(theta)))
            if i and j:
                k=i+j*(n+1)
                faces.append((k-n-2,k-n-1,k,k-1))
                uv.append([((i-1)/n,1-(j-1)/m),(i/n,1-(j-1)/m),(i/n,1-j/m),((i-1)/n,1-j/m)])
    mesh(pts,faces,'earth',uv=uv,smooth=True)
def globe():
    with node('transfer',(4.592,.047,-.289),R(-32)):
        cyl((0,.131,0),1.194,.262,'iron',40,'Y',.027)
        cyl((0,.286,0),.943,.108,'brass',36)
        cyl((0,.449,0),.291,.325,'tin',20)
        ring((0,1.866,0),1.394,.052,'aged',56,'Z')
        with node('world',(0,1.866,0),R(-67)@S(1.231)):
            sphere()
        for j in [-1,1]:
            name='A' if j<0 else 'B'
            with node('country'+name,(j*1.469,.519,.53)):
                box(O,(1.347,.991,.908),'ink',.069)
                for i in range(3):
                    box((0,.137+i*.103,.454),(1.149,.081,.028),'tin')
                    box((-.465,.131+i*.103,.476),(.122,.057,.023),'mint')
                panel((0,-.158,.463),1.196,.481,'region'+name)
                cyl((0,.626,0),.053,.276,'aged',8)
                ball((0,.771,0),.091,'lamp',10)
        wire([(-1.489+2.978*i/32,1.364+1.344*math.sin(pi*i/32),1.383) for i in range(33)],.014,'gilt',7)
        for j in [-1,1]:
            rod((1.469*j,1.292,.521),(1.489*j,1.364,1.383),.022,'aged',6)
        with node('copy',(-1.489,1.364,1.383)):
            box(O,(1.029,.529,.097),'paper:ffe7b3',.037)
            marker((0,0,.051),.98,.466,'Salinan','f1d9b0','852013','f',True)
        with pose((0,.343,1.105),R(-27,'X')):
            box(O,(1.464,.559,.099),'aged',.025)
            panel((0,0,.051),1.41,.478,'route')
def construct():
    room()
    archive()
    printer()
    globe()
