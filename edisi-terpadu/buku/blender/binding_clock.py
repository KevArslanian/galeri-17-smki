from craft import *

def timepiece():
    for r,z,d,c in [(1.91,.019,.075,'bronze'),(1.84,.062,.054,'gilt'),(1.776,.088,.047,'pine'),(1.432,.103,.071,'brass'),(1.359,.129,.042,'cover')]:
        cyl((0,0,z),r,d,c,96,'Z',.012)
    for r,t,z,c in [(1.91,.024,.052,'brass'),(1.797,.023,.108,'gilt'),(1.492,.014,.122,'brass'),(1.408,.04,.143,'gilt'),(1.261,.012,.157,'aged'),(.971,.014,.163,'brass'),(.891,.022,.162,'gilt')]:
        ring((0,0,z),r,t,c,80,'Z')
    with node('minutes'):
        for i in range(60):
            with pose(O,R(i*6,'Z')):
                box((0,1.615,.133),(.047 if i%5 else .089,.164 if i%5 else .252,.041),'brass' if i%5 else 'gilt',.009)
                if i%5==0:
                    cyl((0,1.73,.166),.032,.042,'tramRed',10,'Z')
                else:
                    cyl((0,1.728,.135),.021,.023,'gilt',8,'Z')
    with node('compass'):
        for j in range(32):
            with pose(O,R(j*11.25,'Z')):
                h=1.236 if not j%4 else 1.082 if not j%2 else .809
                w=.129 if not j%4 else .077
                pts=[(0,.151,.156),(-w,.622,.159),(0,h,.16),(w,.622,.159),(0,.566,.231)]
                mesh(pts,[(0,4,1),(1,4,2)],'gilt')
                mesh(pts,[(0,3,4),(4,3,2)],'bronze')
                if j%2:cyl((0,1.121,.162),.037,.02,'gilt',10,'Z')
    for i,(a,r) in enumerate([(116,.958),(-42,1.334)]):
        with node('needle'+str(i),O,R(a,'Z')):
            z=.242+.044*i
            prism([(-.057,-.312),(.057,-.312),(.036,r-.211),(.092,r-.183),(0,r),(-.092,r-.183),(-.036,r-.211)],z,.035,'gilt' if i else 'brass',.008)
            box((0,.39,z+.021),(.024,.667,.011),'pine')
            cyl((0,-.292,z),.076,.045,'gilt',16,'Z')
    for r,z,c in [(.196,.269,'bronze'),(.162,.305,'gilt'),(.102,.332,'tramRed')]:
        cyl((0,0,z),r,.054,c,32,'Z',.014)
    for side in [-1,1]:
        for j in range(4):
            x=(2.31-j*.028)*side
            box((x,.137*j-.212,.056),(.862-.053*j,.083,.081),'brass',.027)
        for y in [-1,1]:
            with pose((side*1.971,1.934*y,0),R(-side*y*45,'Z')):
                ring(O,.188,.036,'brass',24,'Z')
                cyl((0,0,.042),.136,.052,'bronze',24,'Z')
                ball((0,0,.096),.067,'gilt',12)
                box((0,.32,.035),(.038,.286,.051),'brass')

def ornament():
    with node('jacket',(-2.983,-.663,0),R(180,'Z')@R(-90,'X')):
        box(O,(5.91,7.742,.049),'cloth:103639',.022)
        for w,h,t,c in [(5.653,7.52,.021,'aged'),(5.527,7.386,.043,'brass'),(5.395,7.258,.017,'gilt')]:
            decorate((0,0,.034),w,h,c,t)
        for i in [-1,1]:
            for j in [-1,1]:
                with pose((i*2.632,j*3.55,.05),R(90 if i>0 and j<0 else 180 if i>0 else -90 if j>0 else 0,'Z')):
                    prism([(-.196,-.238),(.702,-.238),(.702,-.116),(.012,.012),(-.116,.703),(-.196,.702)],0,.086,'brass',.018)
                    cyl((-.072,-.082,.056),.052,.061,'gilt',12,'Z')
            with pose((i*2.451,0,.032)):
                for j in [-1,1]:
                    box((0,j*1.634,0),(.019,2.418,.016),'aged')
            box((0,2.495*i,.033),(4.296,.014,.017),'brass')
        marker((0,2.989,.037),4.174,.714,'Hukum Siber','103639','ffdc8c','f',False,I,153)
        marker((0,-2.994,.037),3.127,.413,'G A L E R I   X V I I','103639','ffdc8c','f',False,I,94)
        timepiece()

def letter():
    with node('paperWing'):
        points=[(0,0,-.31),(-.259,.027,.159),(-.042,.033,.117),(0,-.062,.197),(.042,.033,.117),(.259,.027,.159)]
        for n,c in enumerate(['print','board','beige','cream']):
            mesh(points,[(0,n+1,n+2),(0,n+2,n+1)],c)
        mesh([(-.212,.029,.101),(-.259,.032,.16),(-.039,.035,.118)],[(0,1,2),(2,1,0)],'tramRed')


def atlas(lots):
    ink='paint:385755'
    faint='paint:ba9664'
    for side in [-1,1]:
        with node('chart'+str(side)):
            with pose((side*2.914,.023,0),R(-90,'X')):
                decorate((0,0,0),5.524,7.077,ink,.017)
                decorate((0,0,0),5.402,6.949,faint,.018)
                for j in range(-5,6):
                    box((.515*j,0,0),(.004,6.843,.003),'paper:dfd2b6')
                    box((0,.639*j,0),(5.291,.004,.003),'paper:dfd2b6')
                for j in [-1,1]:
                    box((0,-2.63+.142*j,.008),(5.396,.021,.01),ink)
                for j in range(37):
                    box(((j-18)*.142,-2.63,.005),(.026,.437,.009),faint)
                for i,(x,z,w,h,d,r) in enumerate(lots):
                    if side*x<0:continue
                    cx=side*max(abs(x),1.099)-side*2.914
                    with pose((cx,-z,.011),R(r,'Z')):
                        decorate(O,w*.875,d*.865,ink,.027)
                        decorate(O,w*.808,d*.799,faint,.016)
                        for k in [-1,1]:
                            for a in [-1,1]:
                                box((w*.381*k,d*.373*a,.014),(.104,.096,.012),ink)
                        ring((0,0,.009),.317,.018,faint,24,'Z')
                        cyl((0,0,.02),.298,.021,ink,24,'Z')
                        marker((0,0,.039),.397,.331,'0'+str(i+1),'385755','fff0b7','f',False,I,64)
            marker((side*2.941,.036,3.176),3.141,.282,'G A L E R I   X V I I' if side<0 else 'H U K U M   S I B E R','f3e6cb','384c47','f',False,R(-90,'X'),62)
    for i in range(4):
        with node('folio'+str(i)):
            box((2.846,.002,0),(5.68,.011,7.328),'paper:e3cdab' if i%2 else 'paper:fbf1dd')
            with pose((2.85,.013,0),R(-90,'X')):
                decorate(O,5.293,6.964,ink,.022)
                for j in range(10):
                    box((0,2.953-j*.134,0),(4.268,.027,.007),faint)
                    box((0,-2.953+j*.134,0),(4.268,.027,.007),faint)
                for r in [1.18,1.31,1.37]:ring(O,r,.016,faint,48,'Z')
                marker((0,0,.024),1.883,.831,['XVII','XVI','XV','XIV'][i],'eee1c9','284442','f',False,I,63)
