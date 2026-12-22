from objects import *
def parcels():
    with node('packet'):
        packet((-3.753,0,-.441),2.213,1.587,1.477,17,'honey','PESANAN  184')
        packet((-3.741,1.62,-.769),1.599,.661,1.111,-2)
        with pose((-3.753,0,-.441),R(17)):
            with node('address',(0,1.474,.784),R(-5,'X')):
                for a in [0,180]:
                    with pose(O,R(a,'Y')):
                        box((0,-.634,.006),(1.734,1.258,.018),'print',.007)
                        panel((0,-.634,.017),1.724,1.246,'parcelA' if a==0 else 'parcelB',R(a,'Z'))
                for j in [-1,1]:
                    box((j*.633,0,0),(.21,.104,.091),'steel',.018)
                    cyl((j*.633,0,.016),.036,.285,'aged',10,'X')
            with pose((-1.423,.281,.188),R(-17)):
                cyl((0,0,0),.348,.529,'ivory',24)
                cyl((0,.27,0),.219,.003,'nut',24)
                cyl((0,.288,0),.091,.011,'ebony',24)

def disputes():
    with node('register',(4.133,.002,-.34),R(-23)):
        box((0,.105,-.589),(2.706,.199,.315),'enamel:224b49',.077)
        for j in [-1,1]:
            box((j*1.212,.63,-.131),(.213,1.241,1.33),'honey',.048)
            box((j*1.212,.734,-.694),(.193,1.298,.148),'brass',.034)
        box((0,.048,.06),(2.706,.086,1.713),'pine',.028)
        box((0,.551,.066),(2.702,.095,1.69),'pine',.035)
        with node('till',(0,.087,.212)):
            box((0,.208,0),(2.155,.415,1.136),'rail',.054)
            box((0,.422,0),(2.068,.036,1.007),'rubber',.012)
            box((0,.216,.595),(2.225,.413,.086),'teal',.038)
            box((0,.202,.693),(.896,.094,.196),'aged',.034)
            for i in range(6):
                h=.006*(2+(i*3+2)%8)
                for j in range(2):
                    x=(i-2.5)*.325
                    cyl((x,.401+h,.329-.348*j),.146,h*1.987,'brass' if i%2==0 else 'steel',16)
                    ring((x,.402+h*2,.329-.348*j),.106,.006,'gilt',16)
        with pose((0,1.919,-.354),R(-9,'X')):
            box(O,(2.708,1.559,.419),'enamel:1a4240',.093)
            box((0,0,.211),(2.514,1.347,.062),'aged',.029)
            box((0,0,.248),(2.434,1.273,.032),'rubber',.013)
            panel((0,0,.267),2.333,1.179,'bill')
            bolts(2.555,1.38,.221)
        with pose((0,.953,.167),R(-71,'X')):
            box(O,(2.226,.891,.147),'iron',.046)
            for i in range(4):
                for j in range(7):
                    keycap((-.883+j*.168,.275-.178*i,.143),.154,.158,'ivory' if j<6 else 'amber')
            for s in [0,1]:
                with node('pay'+str(s),(.634,.188-s*.391,.157)):
                    keycap(O,.789,.341,'tramRed' if s==0 else 'teal')
                    marker((0,0,.036),.696,.238,['Tagih','Tinjau'][s],red if s==0 else green,ivory)
        with node('hold',(0,.59,.958),R(-6,'X')):
            box((0,.289,0),(1.615,.57,.011),'paper:fceecc')
            marker((0,.407,.008),1.483,.194,'ADUAN   184','fceecc',ink,'m')
            marker((0,.165,.008),1.529,.235,'Dalam tinjauan','fceecc','992913','s')
def comparison():
    with node('ledger',(.627,1.278,.524),R(-8)@R(-12,'X')):
        box((0,.121,-.062),(2.459,1.899,.101),'leather:5c2f24',.034)
        box((0,.121,-.004),(2.337,1.784,.024),'paper:e0d1bc',.009)
        panel((0,.12,.011),2.302,1.76,'journal')
        with node('strip',(0,.242,.026)):
            panel(O,2.231,.281,'highlight')
            for i in [-1,1]:
                box((i*1.129,0,0),(.025,.282,.026),'brass',.005)
                box((i*1.182,0,.002),(.092,.058,.02),'ribbon',.004)
        for k in range(13):
            ring((.16*(k-6),.989,0),.106,.011,'brass',12,'X')
    for j in range(2):
      with node(['verification','duplicate'][j],(-.82+1.79*j,1.197,.874),R(7-14*j)@R(-9,'X')):
        box((0,.128,-.074),(1.582,1.622,.101),'pine',.034)
        panel((0,.133,-.019),1.526,1.57,'seal' if not j else 'copySeal')
        for y in range(3):
            box((0,.124-.008*y,-.025-.008*y),(1.551,1.58,.008),'ivory',.002)
        box((0,.898,-.013),(.5,.124,.061),'aged',.016)
        cyl((0,.948,.021),.032,.522,'brass',16,'X')
        for i in [-1,1]:
            cyl((.172*i,.897,.016),.026,.019,'steel',10,'Z')
def additions():
    parcels()
    disputes()
    comparison()
