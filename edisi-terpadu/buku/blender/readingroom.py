from craft import *
from objects import lampShade
def cases(at,w,height=8.18,pan=0):
    n=max(1,round(w/3.225))
    lanes=round(height/1.245)
    with pose(at,R(pan)):
        box((0,height/2,0),(w,height,.186),'ebony')
        for i in range(lanes+1):
            y=height*i/lanes
            box((0,y,.394),(w,.093,.942),'shelf')
            box((0,y+.016,.882),(w,.018,.028),'aged')
        for k in range(n+1):
            x=w*(k/n-.5)
            box((x,height/2,.462),(.124,height,.969),'wood:462820')
            box((x,height/2,.964),(.041,height,.021),'aged')
            if k==n:continue
            bwidth=w/n
            for j in range(lanes):
                if k%3==1 and j%4==0:
                    box((x+bwidth*.5,j*height/lanes+.44,.431),(bwidth*.69,.81,.72),'cloth:735041')
                    box((x+bwidth*.5,j*height/lanes+.5,.801),(.42,.115,.023),'brass')
                    continue
                colors=['cloth:743932','cloth:52332b','cloth:593721','cloth:1a383a','cloth:2e353a','cloth:5a5043','cloth:48251e']
                a=.088
                while a<bwidth-.233:
                    bw=min(bwidth-a-.066,random.uniform(.128,.353))
                    h=random.uniform(.66,.923)*height/lanes
                    if bw<.022:break
                    z=random.uniform(.471,.555)
                    c=colors[int(random.random()*len(colors))]
                    box((x+a+bw/2,j*height/lanes+h/2+.045,z),(bw-.014,h,.553),c)
                    if random.random()>.533:
                        box((x+a+bw/2,j*height/lanes+.163,z+.282),(bw-.021,.042,.01),'aged')
                    a+=bw
def windows(w,r,bottom):
    arch((0,bottom,0),w,r-bottom,r,.315,'iron',n=40)
    arch((0,bottom+.095,.146),w-.566,r-bottom-.31,r-.282,.121,'fog',n=40)
    for i in range(3):
        linearch((0,bottom,.17),w+i*.54,r-bottom+i*.274,r+i*.274,[.211,.193,.129][i],['iron','honey','aged'][i],n=32)
    for i in range(1,5):
        d=r*i/5
        ring((0,0,.274),d,.058 if i!=4 else .124,'iron',36,'Z',0,180)
    for i in range(21):
        with pose(O,R(9*i,'Z')):
            rod((.56,0,.219),(r,0,.219),.093 if i%5==0 else .037,'pine',6)
    for i in range(-8,9):
        x=r*i/9
        box((x,bottom/2,.27),(.105 if i%3 else .209,-bottom+.16,.228),'iron')
    for i in range(4):
        box((0,bottom*i/4,.26),(w,.124 if i else .31,.247),'iron')
    cyl((0,0,.237),.908,.256,'aged',36,'Z')
    cyl((0,0,.414),.744,.11,'pine',36,'Z')
    marker((0,0,.48),1.311,.61,'XVII','153c37','f4d684','f')
def hall():
    box((0,-6.41,-3),(64,1,49),'plank:493330')
    box((0,2,-11.3),(56,23,.241),'stucco:71675b')
    with pose((0,1.482,-11.006)):
        windows(14.299,7.15,-5.172)
    box((0,-4.985,-10.588),(46,2.937,1),'plank:432922')
    for i in range(2):
        with pose((0,0,-10.109+i*6.312)):
            linearch((0,-5.9,0),23.644,21.27,11.822,.33,'shelf',n=26)
            linearch((0,-5.9,.275),23.5,21.19,11.75,.081,'copper',n=26)
    for side in [-1,1]:
        cases((side*12.083,-6,-10.95),8.383,16)
        cases((side*13.275,-6,-1.273),18.511,16,-90*side)
        for j in range(7):
            x=side*(7.823+2.621*j)
            box((x,1,-9.613),(.72,17,.771),'plank:341e19')
            for k in [-1,1]:box((x+.266*k,1,-9.217),(.049,17,.067),'aged')
            for y in [-3.4,2.571,8.614]:
                for t in range(3):
                    box((x,y+t*.141,-9.618),(.886+t*.128,.147,1.009+t*.129),'aged' if t==1 else 'nut')
        for j in range(3):
            box(((11.06+j*.053)*side,-2.2-j*.176,-.88),(1.979,.292,18.842),'nut')
            box((11*side,4.906+j*.1,-.88),(2.46,.162,18.842),'plank:372118')
        for j in range(5):
            lampShade((9.479*side,3.488,-8.658+j*4.409),6,.745)
    for z in [-8.743,-5.262,0,6.528]:
        for s in [-1,1]:
            for k in range(2):
                cyl((s*8.521,1.741,z+.15*k),.153,15.183,'pine',12)
            for y in [-2.422,5.214]:cyl((s*8.521,y,z),.362,.335,'brass',14)
    for y in [-3.222,-3.416,-.647]:
        box((0,y,-8.702),(25,.108,.132),'aged')
    for j in range(-12,13):
        cyl((j*.841,-1.927,-8.702),.04,2.629,'iron',8)
    for j in [-1,1]:
        with pose((j*7.8,1.194,-6.84),R(-20*j)):
            for y in [-.31,.38]:
                cyl((0,y,0),.067,1.223,'brass',10,'X')
            lathe((0,.281,0),[(.292,0),(.301,.193),(.294,1.173),(.236,1.269)],'bulb:ffd887',12)
            for y in (.255,1.584):cyl((0,y,0),.334,.148,'brass',16)
            cyl((0,4.068,0),.043,4.882,'aged',10)
    for z in [-5.21]:
        box((0,7.143,z),(27,.159,.19),'shelf')
        box((0,7.242,z),(27,.021,.22),'brass')
    with node('skylight'):
        box((0,14,-11.476),(32,5.8,.24),'plank:33251d')
        with pose((0,1.482,-10.738)):
            for radius in [7.99,8.34,10.99,11.35,12.86]:
                ring((0,0,0),radius,.074,'aged',64,'Z',0,180)
            for j in range(-10,11):
                with pose(O,R(8*j,'Z')):
                    box((0,9.65,0),(.13,3.31,.233),'shelf')
                    box((0,9.65,.13),(.032,3.31,.037),'brass')
                    if abs(j)<9:
                        with pose((0,9.628,.16),R(45,'Z')):
                            box(O,(.357,.357,.059),'honey')
                            box((0,0,.046),(.206,.206,.074),'brass')
        for deg in range(-80,81,8):
            with pose((0,3.51,0),R(deg,'Z')):
                box((0,12.13,-2),(1.754,.184,19),'paint:172d3e')
                box((.842,11.982,-2),(.144,.311,19),'nut')
                box((.842,11.81,-2),(.06,.049,19),'brass')
                for j in range(10):
                    box((0,12.015,-10+j*1.805),(1.728,.078,.053),'aged')
                    if (deg//8+j)%3==0:
                        with pose((0,11.955,-9.12+j*1.805),R(45)):
                            box(O,(.098,.064,.098),'sun')
def leafBlock():
    from binding_clock import ornament
    for i in [-1,1]:
        with node('leftBinding' if i<0 else 'rightBinding'):
            if i<0:ornament()
            box((i*3.011,-.578,0),(6.022,.166,7.833),'cloth:0e3437',.059)
            box((i*2.995,-.538,0),(5.99,.064,7.796),'brass',.019)
            box((i*2.942,-.477,0),(5.954,.062,7.744),'cloth:164348',.02)
            box((i*2.91,-.248,0),(5.754,.412,7.424),'paper:e6caa3',.041)
            with pose((i*2.914,-.233,0)):
                for side in [-1,1]:
                    panel((0,.006,3.713*side),5.72,.361,'edges',R(90-side*90))
                panel((i*2.88,.006,0),7.33,.372,'edges',R(i*90))
            for j in range(5):
                box((i*2.919,-.052+j*.011,0),(5.793-.001*j,.009,7.436-.024*j),'paper:e5d4b9' if j<4 else 'paper:fbf2d9')
                box((i*2.937,-.067-j*.084,0),(5.751,.004,7.433),'paper:cbbca0')
            for k in range(4):
                with pose((i*5.689,-.089-.097*k,-2.46+k*1.645),R(90*i)):
                    box((0,0,0),(1.128,.04,.638),'ribbon' if k==0 else 'cloth:1f5858',.012)
                    marker((0,.023,0),.392,.229,str(k+1+(4 if i>0 else 0)),'a02816' if k==0 else green,ivory,'s',False,R(-90,'X'))
            marker((i*3.329,.003,3.359),3.122,.196,'G A L E R I     X V I I' if i<0 else 'H U K U M    S I B E R','f0e6cd','795338','f',False,R(-90,'X'),69)
            box((i*2.91,.005,3.577),(5.103,.003,.012),'brass')
    cyl((0,-.468,0),.192,7.743,'cover',18,'Z')
    for j in range(9):
        cyl((0,-.468,3.718+.025*j),.168,.018,'tan' if j%2 else 'cherry',18,'Z')
    with pose((.703,-.18,3.77),R(-3,'Z')):
        road=[(.003,3.217),(.004,3.654),(-.016,3.724),(-.068,3.766),(-.407,3.825),(-.585,3.921),(-.601,4.644)]
    pts=[(x,y,z) for y,z in road for x in [.446,.714]]
    mesh(pts,[(i,i+2,i+3,i+1) for i in range(0,len(pts)-2,2)],'ribbon')
    mesh(pts,[(i,i+1,i+3,i+2) for i in range(0,len(pts)-2,2)],'ribbon')
    box((0,-1.056,0),(18.39,.812,11.113),'plank:4c2c1f',.066)
    box((0,-.676,0),(18.486,.09,11.125),'plank:79482f',.032)
    box((0,-.627,.03),(14.586,.031,9.57),'leather:14363c',.011)
    for side in [-1,1]:
        box((7.133*side,-.606,0),(.021,.008,9.26),'aged')
        box((0,-.606,4.612*side),(14.281,.008,.022),'aged')
    with pose((6.625,-.49,.951),R(-8)):
        cyl(O,.104,4.984,'tramRed',9,'Z')
        cyl((0,0,-2.34),.109,.304,'brass',18,'Z')
        cyl((0,0,-2.573),.103,.166,'paper:da9581',16,'Z')
        lathe((0,0,2.492),[(.104,0),(.025,.368)],'paper:e5bb87',9,'Z')
        lathe((0,0,2.851),[(.025,0),(.006,.09)],'carbon',9,'Z')
    for i in range(4):
        with pose((-6.977,-.594+.036*i,-2.352),R(17*i)):
            box((0,0,0),(1.895,.026,2.298),'paper:d6c6a7',.009)
            marker((0,.014,-.728),1.46,.364,'XVII','d9c9a9','482812','f',True,R(-90,'X'))
            for j in range(7):box((0,.016,.607-j*.135),(1.381,.003,.013),'paper:8f887a')
