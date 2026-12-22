from objects import *
def thermal():
    with node('printer',(.704,0,-.065),R(-8)):
        box((0,.258,0),(2.629,.495,1.366),'dark',.069)
        box((0,.51,-.081),(2.68,.728,1.377),'enamel:346067',.092)
        for j in [-1,1]:
            x=.633*j
            with pose((x,0,0)):
                box((0,.486,.485),(1.227,.537,.547),'carbon',.087)
                box((0,.745,.334),(1.209,.17,.277),'rubber',.032)
                box((0,.708,-.281),(1.209,.39,.773),'frost',.058)
                box((0,.782,.122),(1.149,.212,.073),'dark',.026)
                cyl((0,.833,.17),.061,1.134,'rubber',20,'X')
                for v in [-1,1]:
                    cyl((.543*v,.831,.17),.065,.023,'steel',12,'X')
                with pose((0,.84,.187),R(-15,'X')):
                    with node('roll'+('L' if j<0 else 'R')):
                        box((0,.79,-.008),(1.087,1.585,.017),'pulp',.004)
                        panel((0,.79,.002),1.081,1.58,'ticketA' if j<0 else 'ticketB')
                    box((0,.017,.03),(1.196,.096,.062),'steel',.017)
                    for k in range(48):
                        box(((k-23.5)*.022,.067,.014),(.014,.018,.018),'tin')
                with pose((0,.468,.767)):
                    bolts(1.036,.369,.008)
                    keycap((.384,.022,.048),.18,.18,'stripe' if j>0 else 'sea')
                    for k in range(3):cyl((-.435+k*.101,.061,.01),.03,.022,['mint','lit:ff952f','rail'][k],16,'Z')
                    marker((-.061,-.089,.007),.794,.099,'RONA    '+('01' if j<0 else '02'),'192729','f5e4c3','m')
        for j in range(22):
            box((-1.339,.53,-.582+.042*j),(.016,.131,.021),'dark')
        cable(-.8,.11,-.408)
def shop():
    joinery(4.057,14.62,'wood:682f1d')
    box((0,-.22,.61),(15,.418,7.46),'plank:88452b',.061)
    box((-.11,-.015,.521),(5.288,.031,3.668),'leather:284649',.013)
    for i in [-1,1]:
        box((-.11,.002,.521+1.763*i),(5.167,.009,.009),'paint:a89059')
        box((-.11+2.59*i,.002,.521),(.01,.009,3.526),'paint:a89059')
    phoneStand('phone',-1.442,.115,17,1.013)
    thermal()
    import counter
    counter.additions()
    packet((-5.927,0,-.986),1.111,2.066,1.817,9)
    notebook((2.572,0,1.652),1.1,1.756,-22,'cloth:b34b25')
    mug((2.523,.23,1.628),'ivory')
    for i in range(3):
        with pose((-1.631+i*.511,.048+i*.009,1.655),R(-8+i*13)):
            cyl(O,.033,1.217,'amber' if i<1 else 'pine',12,'X')
            cyl((-.57,0,0),.038,.14,'steel',12,'X')
            cyl((-.683,0,0),.032,.095,'stripe',12,'X')
    for i in range(6):
        cyl((1.439,.017+.033*i,1.421),.14,.029,'brass',24,'Y',.006)
    cyl((1.129,.025,1.503),.136,.042,'gilt',24)
    for side in [-1,1]:
        with pose((side*7.48,1,-1.69),R(-90*side)):
            box((0,0,-.11),(19,14,.22),'stucco:2f5149')
            for k in range(4):
                box((0,.713*k-.6,.015),(16,.118,.031),'nut')
            for k in range(-3,4):
                box((2.445*k,1,.164),(.198,14,.156),'oak')
                if k<0:
                    pane((2.445*k+1.22,1.196,.167),1.767,3.985,'nut','window:447484',3,True)
    box((0,1.2,-9.62),(28,17,.421),'stucco:526560')
    for i in [-2,-1,1,2]:
        with pose((i*3.64,.34,-8.286)):
            box((0,.717,-.329),(3.666,7.204,.344),'shelf')
            for x in [-1.765,1.765]:
                box((x,.717,.394),(.091,7.32,1.62),'nut')
            for k in range(5):
                y=.99*(k-1)
                box((0,y,.362),(3.648,.097,1.29),'oak')
                for u in range(6):
                    color=['sea','ochre','pine','stripe','plaster','cream','terra','tin'][(i*3+k+(u//3))%8]
                    if (i+k)%2:
                        storeCan(((u-2.5)*.535,y+.068,.51),.224,.605+(u%3)*.048,color,'KOPI')
                    elif u%2:
                        with pose(((u-3)*.56,y+.056,.542),R((u%3)*8-6)):
                            if k==2: continue
                            box((0,.335,0),(.956,.689,.73),'paper:ac6933')
                            box((0,.4,0),(.097,.622,.742),'paper:e0ba80')
                            plate((0,.232,.38),.548,.206,'RONA','ede1c7','663e29','f',.013,False)
                box((0,y,1.003),(3.6,.035,.05),'aged')
    for j in range(9):
        box((0,j*.46-1.58,-7.15),(3.572,.448,.24),'plank:35463f')
    plate((0,2.755,-6.86),3.543,1.363,'Toko Rona','14312e','ecd5a5','f',.156,True,140)
    for i in [-1,1]:
        box((i*1.839,1,-6.926),(.177,6.78,.474),'nut')
    with pose((0,5.097,-6.918)):
        plate(O,7.71,1.579,'Toko Rona',red,ivory,'f',.27,True,112)
    for x in [-3.728,4.106]:
        lampShade((x,4.82,-3.82))
def construct(name):
    if name in ('welcome','coach','radio','campus','data','station','market','hallroom','news'):
        module=__import__(name)
        return module.construct()
    if name=='shop':
        shop()
        return None
    raise ValueError(name)
