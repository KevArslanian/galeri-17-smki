from objects import *
from citizens import citizen,passage
from walking import stalls

def coffee(at,s=1,pan=0,label='Kopi',color='paper:9d4421'):
    with pose(at,R(pan)@S(s)):
        box((0,.372,0),(.674,.726,.379),color,.045)
        prism([(-.337,.716),(.337,.716),(.311,.887),(-.311,.887)],0,.349,color)
        box((0,.857,0),(.711,.095,.397),'nut',.023)
        marker((0,.446,.197),.551,.351,label,'fae6b4','563022','f',True,I,78)
        for j in range(2):
            box((0,.093+.038*j,.191),(.606,.026,.01),'honey')
def produce(at,f=0,n=6,light=False):
    with pose(at):
        box((0,.087,0),(.169*n+.108,.157,.792),'oak')
        for j in [-1,1]:
            for z in [0,.096]:box((0,.153+z,j*.376),(.169*n+.134,.073,.033),'honey')
            box((j*(.0845*n+.041),.133,0),(.041,.268,.796),'nut')
        for i in range(n):
            for k in range(3):
                x=(i-(n-1)/2)*.176
                y=.259+.023*random.random()
                z=(k-1)*.187
                if not light:
                    cyl((x,y+.087,z),.012,.069,'nut',6)
                ball((x,y,z),.096,['paint:e05019','paint:88933d','paint:ffa51a','paint:cd5339'][f],6 if light else 9,1+.138*(f%2))
def hall():
    box((0,-.239,-.04),(42,.434,22),'stucco:b37f5c')
    for k in range(26):
        for j in range(10):
            x=(k-12.5)*1.524
            z=(j-5)*1.633
            box((x,-.026,z),(1.502,.052,1.614),'stucco:e9dec5' if (k+j)%2 else 'stucco:e0ceb2')
            if j==5:
                for w in [-1,1]:box((x,.003,z+.661*w),(1.488,.006,.093),'tile')
    box((0,2.216,-9.427),(48,11,.188),'stucco:e4c27e')
    for i in range(12):
        x=(i-5.5)*3.183
        with pose((x,0,-7.818)):
            pane((0,3.832,.071),2.798,3.964,'brick','day:b7d1d6',4,True)
            box((0,.562,.031),(3.07,1.104,1.056),'oak')
            canopy((0,2.898,-.109),3.111,1.546,.537,'pine' if i%2 else 'stripe',15)
            for j in [-1,1]:produce((j*.677,1.121,.051),(i+j+1)%4,6,True)
            for j in [-1,1]:
                cyl((j*1.533,3.521,.606),.091,7.381,'pine',9)
    for j in [-1,1]:
        box((0,6.312,j*4.17),(41,.227,7.459),'wood:794321')
        with pose((j*16.113,0,-.331),R(-90*j)):
            box((0,2.677,0),(18,8,.221),'stucco:d6b369')
            for k in range(5):pane((k*3.19-6.248,3.612,.273),2.497,4.577,'tile','day:c9eddc',3,True)
    box((0,7.18,0),(41,.121,6.119),'day:bbded6')
    for j in range(7):
        x=(j-3)*5.31
        box((x,6.24,0),(.099,.318,19),'oak')
        lampShade((x,4.764,-3.177),3,.637)
    for j in range(3):
        z=-4.564+j*1.033
        points=[]
        for k in range(68):
            x=(k-33.5)*.469
            y=4.87+.54*math.cos(tau*x/5.311+j*.131)-j*.091
            points.append((x,y,z))
            tone=['flag','cloth:e1a639','linen','sea'][(k+j)%4]
            prism([(x-.177,y),(x,y-.528),(x+.183,y)],z,.011,tone)
        wire(points,.014,'nut',5)
def shops():
    with node('shops',(-3.214,0,-.306)):
        for j in range(2):
            x=2.664*(j-.5)
            with pose((x,0,0)):
                box((0,1.422,-.887),(2.577,2.872,.227),'nut')
                for k in [-1,1]:
                    box((k*1.224,1.654,-.012),(.128,3.309,1.902),'rose')
                    box((k*1.258,1.487,1.146),(.101,2.923,.151),'pine')
                for k in range(3):
                    box((0,1.226+k*.534,-.437),(2.267,.083,.644),'honey')
                    for t in range(5):
                        if not j:coffee(((t-2)*.398,1.28+.534*k,-.301),.492,7*t-14)
                        else:storeCan(((t-2)*.386,1.254+.534*k,-.337),.147,.404,'sea' if (k+t)%2 else 'amber','Teh')
                box((0,.429,.559),(2.49,.812,.99),'nut')
                for k in range(4):
                    box((0,.144+.185*k,1.056),(2.45,.138,.042),'honey')
                for k in [-1,1]:
                    if j:produce((k*.577,.84,.632),k+1)
                    else:
                        for m in range(2):coffee((k*.557+m*.428-.213,.841,.571),.62,-7)
                with pose((.133,.073,-.041),S(1.606)):
                    citizen(5 if j else 1)
                canopy((0,3.269,-1.091),2.675,2.359,.618,'pine' if j else 'tramRed',15)
                plate((0,2.923,1.076),2.028,.461,'Buah Segar' if j else 'Kopi Rona',green if j else red,ivory,'f',.066,True,97)
                plate((0,.473,1.173),1.499,.333,'Kios 2' if j else 'Kios 1','352921',ivory,'s',.059,True)
        with node('curtain',(1.332,2.514,1.287)):
            for j in range(16):
                with node('slat'+str(j),(0,-.148*(j+.5),0)):
                    box(O,(2.395,.146,.071),'teal' if j%2 else 'paint:29605b',.011)
                    box((0,-.07,.04),(2.371,.017,.018),'pine')
                    if j==7:marker((0,0,.078),1.528,.429,'Tutup','e6d7b6','632716','f',True)
                    if j==15:
                        box((0,-.084,0),(2.484,.072,.119),'aged')
                        box((0,.064,.092),(.532,.106,.169),'brass',.033)
        passage((-3.257,0,2.589),'Masuk')
        for j in range(4):
            with node('buyer'+str(j),O,S(.945)):
                citizen(2*j+5,False,True,'line'+str(j))
def products():
    with node('shelves',(3.124,0,0),R(-5)):
        box((0,1.866,-2.001),(4.234,3.832,.218),'nut')
        for k in [-1,1]:
            box((k*2.031,1.755,-.721),(.197,3.501,2.567),'rose',.033)
            for j in range(2):box((k*(1.954+j*.113),1.789,.567),(.024,3.494,.018),'brass')
        box((0,.127,-.006),(4.335,.263,1.428),'oak',.039)
        box((0,3.821,-.122),(4.376,.218,1.413),'honey',.037)
        panel((0,3.487,.594),4.047,.464,'ranking')
        for j in range(3):
            y=2.271-j*1.015
            with node('goods'+str(j),(0,y,0)):
                box((0,.005,.049),(3.771,.109,1.024),'oak',.023)
                box((0,.007,.582),(3.868,.099,.067),'brass')
                box((.633,.486,.217),(2.293,.786,.152),'pine',.032)
                panel((.633,.481,.296),2.239,.734,'tag'+str(j))
                if j==0:
                    for k in [-1,1]:
                        storeCan((-1.135+.298*k,.069,.091),.253,.699,'sea','TEH')
                elif j==1:
                    for k in [-1,1]:coffee((-1.149+.31*k,.064,.114),.856,-9*k)
                else:
                    for k in [-1,1]:
                        with pose((-1.104+.257*k,.066,.092),R(-6*k)):
                            box((0,.382,0),(.46,.771,.215),'wine',.022)
                            marker((0,.434,.112),.426,.421,'KAKAO','743624',ivory,'b',True)
                            for u in range(4):box((u*.111-.167,.716,.111),(.077,.084,.033),'nut')
            marker((-2.053,y+.462,.595),.321,.384,str(j+1),'f3d6a2',ink,'b',True)
def reviews():
    with node('platforms',(-9.44,0,-.341),R(6)):
        for k in [-1,1]:
            side='A' if k<0 else 'B'
            x=k*1.378
            with node('seller'+side,(x,0,0)):
                box((0,1.622,-.324),(2.651,3.154,.491),'paint:314f52' if k<0 else 'paint:8e4931',.084)
                box((0,.533,.463),(2.667,1.047,1.312),'rose',.037)
                for j in range(5):box((0,.135+j*.197,1.118),(2.616,.164,.049),'oak')
                plate((0,3.169,-.026),2.634,.559,'Pasar Lama' if k<0 else 'Pasar Baru',green if k<0 else red,ivory,'f',.121,True,99)
                panel((0,2.521,-.058),2.438,.61,'reviews'+side)
                with node('slips'+side,(0,1.859,.048)):
                    for j in range(5):
                        with pose(((j-2)*.436,.037*math.cos(j*1.877),.039*j),R(-8+j*4,'Z')):
                            box(O,(.471,.601,.017),'print')
                            for m in range(4):box((0,.053-m*.076,.016),(.312,.017,.007),'nut')
                            cyl((0,.244,.026),.041,.036,'wax',10,'Z')
                            marker((0,.139,.014),.422,.113,str(181+j),'fdf0d4','8d291c','b')
                with node('listing'+side,(0,.584,1.197)):
                    box(O,(1.98,.638,.077),'aged',.027)
                    marker((0,0,.041),1.872,.538,'Kopi Rona','f4da9d',ink,'s',True,I,92)
        with node('sellerPack',(-1.371,1.052,.751)):
            for j in range(3):coffee(((j-1)*.615,0,0),.813,11-11*j)
def change():
    with node('cashDesk',(9.44,0,-.307),R(-7)):
        box((0,.527,0),(5.441,1.059,2.549),'nut',.084)
        box((0,1.086,0),(5.621,.134,2.655),'oak',.042)
        with pose((-1.274,1.19,0)):
            box((0,.298,0),(2.557,.579,1.711),'enamel:254740',.103)
            box((0,1.071,-.469),(2.482,1.211,.791),'enamel:36645f',.127)
            box((0,1.699,-.27),(2.372,.336,.719),'aged',.072)
            cyl((0,1.844,.021),.105,2.19,'iron',18,'X')
            with node('invoice',(0,1.872,.061),R(-6,'X')):
                box((0,.743,0),(2.002,1.495,.033),'pulp')
                panel((0,.738,.024),1.981,1.453,'fee')
            for j in range(12):
                with pose((.189*(j-5.5),.591,.379),R(-66,'X')):
                    for k in range(3):
                        cyl((0,.211*k,.036),.076,.126,'tin',12,'Z')
                        cyl((0,.211*k,.109),.071,.053,'ivory',12,'Z')
            for k in range(3):
                with node('rate'+str(k),((k-1)*.733,1.292,.066)):
                    keycap(O,.665,.447,'terra' if k==2 else 'pine')
                    marker((0,0,.043),.574,.391,['0%','8%','15%'][k],red if k==2 else green,ivory,'b',True)
        for k in range(2):
            x=.717+k*1.233
            with pose((x,1.173,.213)):
                cyl((0,.362 if k else .113,0),.562,.683 if k else .187,'pine',24,'Y',.033)
                with node('coins'+str(k),(0,.706 if k else .209,0)):
                    for j in range(14):
                        cyl((0,.052+.106*j,0),.428,.102,'brass' if j%2 else 'metal:e3b55a',28,'Y',.013)
                    ring((0,1.491,0),.333,.011,'gilt',24)
                with pose((0,.133,.794),R(-21,'X')):
                    box(O,(1.156,.729,.084),'aged',.027)
                    panel((0,0,.047),1.096,.67,'amount'+str(k))
        with node('caseCards',(0,1.27,1.193)):
            for j in [-1,1]:
                side='A' if j<0 else 'B'
                with node('bill'+side,(1.198*j,1.358,0),R(-7*j)@R(-7,'X')):
                    box(O,(2.278,2.663,.141),'pine' if j<0 else 'wine',.06)
                    panel((0,0,.076),2.167,2.55,'stall'+side)
                    box((0,1.294,.093),(.87,.138,.125),'brass',.027)
def construct():
    hall()
    shops()
    products()
    reviews()
    change()
    return stalls
