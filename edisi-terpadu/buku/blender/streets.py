from craft import *
def tree(at,h=1,seed=1):
    rng=random.Random(seed*917)
    with pose(at,S(h)):
        x=rng.uniform(-.063,.063)
        wire([(0,0,0),(.008,.267,.009),(x,.524,0),(-x,.764,0)],.028,'nut',7)
        tones=[['34542b','45723b','679346','96aa43','beae3b'],['153e32','1e5340','23715b','598948','91a64f'],['784226','a95a2b','c87821','dd9726','fbbc44']][seed%3 if seed%5==1 else seed%2]
        def bush(x,y,z,r,f):
            n=7
            verts=[]
            for j in range(5):
                a=(j/4-.5)*pi
                for k in range(n):
                    d=r*rng.uniform(.74,1.23)
                    b=(k+.473*j)*tau/n
                    verts.append((x+d*cos(b)*cos(a),y+r*f*sin(a)+.026*rng.uniform(-1,1),z-d*sin(b)*cos(a)))
            for j in range(4):
                for k in range(n):
                    a,b=j*n+k,j*n+(k+1)%n
                    tone=tones[min(4,max(0,int(j*.86+y*2.3-1.02+rng.uniform(-.94,1.08))))]
                    mesh(verts[a:a+1]+verts[b:b+1]+verts[b+n:b+n+1]+verts[a+n:a+n+1],[(0,1,2,3)],'paint:'+tone)
        for j in range(6):
            theta=j*tau/6+.42*rng.random()
            radius=.183*rng.uniform(.59,1.13)
            branch=(x+radius*sin(theta),.624+rng.uniform(-.1,.1),radius*cos(theta))
            rod((x,.318+(.043*j),0),branch,.016,'nut',6)
            bush(*branch,rng.uniform(.105,.157),rng.uniform(1.0,1.52))
        for j in range(4):
            bush(x+rng.uniform(-.104,.105),.78+rng.uniform(0,.099),rng.uniform(-.107,.095),rng.uniform(.104,.151),1.46)
        for i in range(38):
            angle=rng.random()*tau
            d=rng.random()*.26
            with pose((x+sin(angle)*d,.954-d*.981+rng.uniform(-.136,.074),cos(angle)*d),R(rng.random()*360)@R(rng.uniform(-40,40),'X')):
                mesh([(-.056,0,0),(0,.022,.029),(.065,.006,0),(0,.023,-.022)],[(0,1,2),(0,2,3)],'paint:'+rng.choice(tones[2:]))
def bench(at,pan):
    with pose(at,R(pan)):
        for i in [-1,1]:
            for z in [-.068,.069]:
                box((.263*i,.067,z),(.026,.134,.026),'iron')
            rod((.263*i,.1,-.068),(.263*i,.314,-.106),.013,'iron',6)
        for j in range(4):box((0,.14,-.074+.046*j),(.707,.029,.038),'honey')
        for j in range(3):box((0,.184+.044*j,-.077-.01*j),(.707,.032,.023),'oak')
def railing(at,w,height=.246,pan=0):
    with pose(at,R(pan)):
        n=round(w/.097)
        for i in range(n+1):
            x=w*(i/n-.5)
            if i==0 or i==n or i%5==0:
                box((x,height*.5,0),(.026,height+.037,.026),'iron')
                ball((x,height+.026,0),.026,'brass',6)
            else:box((x,height*.5,0),(.013,height,.013),'rail')
        for y in [height,.063]:
            box((0,y,0),(w,.022,.021),'iron')
def truck(at,pan=-90,roll=False):
    with pose(at,R(pan)):
        for side in [-1,1]:
            for x in [-.255,.255]:
                axle=(x,.084,.161*side)
                wheel='tire'+('R' if side>0 else 'L')+('1' if x>0 else '0')
                with node(wheel,axle) if roll else pose(axle):
                    cyl(O,.088,.066,'rubber',16,'Z')
                    cyl((0,0,.036*side),.045,.015,'steel',12,'Z')
                    if roll:
                        for j in range(4):
                            with pose(O,R(j*90,'Z')):
                                box((0,.025,.046*side),(.009,.031,.006),'ink')
            with pose((0,0,0),R(90-side*90)):
                marker((-.124*side,.344,.209),.452,.146,'184    RONA',ivory,red,'b',True,I,59)
                box((.29*side,.341,.187),(.174,.134,.023),'glass')
        box((0,.16,0),(.882,.099,.39),'tramRed',.03)
        box((-.132,.338,0),(.585,.382,.396),'ivory',.032)
        box((.29,.308,0),(.257,.264,.364),'tramRed',.039)
        box((.411,.341,0),(.023,.131,.311),'glass')
        box((.436,.165,0),(.041,.06,.41),'iron')
        for z in [-.121,.121]:cyl((.42,.23,z),.033,.021,'shine',10,'X')
def rails():
    with pose((0,0,2.63)):
        box((0,.005,0),(10.953,.015,.675),'stucco:6e6b64')
        for j in range(85):
            x=.128*(j-42)
            box((x,.019,0),(.057,.023,.557),'wood:745038')
        for side in [-1,1]:
            box((0,.038,.184*side),(10.84,.029,.027),'rail')
            box((0,.054,.184*side),(10.84,.009,.026),'steel')
            for x in [-5.094,5.09]:
                rod((x,.025,.185*side),(x*1.03,.24,.185*side),.027,'iron',6)
                box((x*1.037,.178,.185*side),(.046,.239,.052),'rail')
                box((x*1.037,.236,0),(.063,.088,.59),'tramRed')
        for x in [-4.933,-1.516,2.012,4.823]:
            y=1.222
            z=-.469
            lathe((x,0,z),[(.053,0),(.053,.074),(.035,.12),(.023,1.229),(.035,1.257),(.02,1.389)],'lampPost',10)
            rod((x,y+.033,z),(x,y+.033,.177),.019,'rail',8)
            rod((x,y-.257,z),(x,y+.033,-.043),.009,'tin',6)
            cyl((x,y+.035,.015),.034,.054,'lampPost',9)
        rod((-5.085,1.229,0),(5.045,1.229,0),.005,'iron',6)
        for x,x1 in [(-4.933,-1.516),(-1.516,2.012),(2.012,4.823)]:
            wire([(x+(x1-x)*i/10,1.375-.156*sin(pi*i/10),-.461) for i in range(11)],.004,'iron',5)
def waterway():
    with pose((-.177,0,1.954)):
        box((0,.007,0),(.802,.031,3.249),'enamel:288891')
        for i in range(82):
            x=random.uniform(-.35,.35)
            z=random.uniform(-1.597,1.585)
            box((x,.024,z),(random.uniform(.04,.144),.003,.012),random.choice(['paint:87c3b1','enamel:4bb2ae','enamel:207789']))
        for s in [-1,1]:
            for j in range(19):
                box((s*.434,.045,j*.176-1.563),(.112,.109,.168),'sand')
            railing((s*.417,.099,-.122),.701,.119,90)
        with pose((0,.025,-1.112)):
            for i in range(16):
                x=.079*(i-7.5)
                y=.104-.246*x**2
                box((x,y,0),(.081,.038,.521),'honey')
                if i%3==0:
                    for d in [-.255,.255]:
                        cyl((x,y+.091,d),.019,.201,'brick',7)
                        ball((x,y+.194,d),.025,'gilt',8)
            for d in [-.255,.255]:
                wire([(.079*(i-7.5),.28-.246*(.079*(i-7.5))**2,d) for i in range(16)],.022,'tramRed')
        for j in [-1,1]:
            for i in range(7):
                x=.186*(i-3)
                h=.108-.206*x*x
                box((x,.04,1.07),(.175,.098,.093),'stone')
    for x in [-.796,.435]:
        lamp((x,.022,.454),.72)
def streets():
    box((0,.255,-1.966),(10.767,.51,2.534),'stucco:967568')
    box((0,.501,-1.981),(10.884,.031,2.654),'concrete')
    for i in range(16):
        x=.678*(i-7.5)
        with pose((x,0,-.694)):
            arch((0,.001,.006),.534,.446,.23,.052,'sand',n=7)
            arch((0,.001,.034),.441,.403,.212,.034,'stucco:645149',n=7)
    for j in [-1,1]:
        stairs((j*2.769,0,-.689),.742,.776,.524,11)
        for x in [1.799,4.149]:
            railing((x*j,.518,-.718),1.018,.16)
        box((j*2.844,-.004,-.154),(4.972,.041,.843),'stucco:848987')
        box((j*2.94,-.005,1.249),(4.96,.035,1.813),'stucco:e9ddc5')
        box((j*2.914,-.004,-.722),(4.977,.04,.061),'plaster')
        for i in range(12):
            box(((.561+i*.401)*j,.018,-.128),(.209,.002,.021),'ivory')
        for k in range(5):
            box(((1.143+.103*k)*j,.018,-.128),(.06,.002,.694),'ivory')
        for k in range(19):
            box((j*(.498+k*.268),.027,2.142),(.259,.068,.097),'sand')
            box((j*(.499+k*.267),.029,3.031),(.255,.058,.106),'plaster')
    for k,(x,z,h) in enumerate([(-2.296,1.153,.92),(-1.384,.482,.78),(-.907,1.949,.613),(-5.237,.13,1.21),(-5.114,1.751,.71),
      (2.757,.541,1.043),(4.994,1.512,.865),(5.146,.16,.949),(3.119,1.897,.492),(.611,1.894,.61),(-.962,.227,.61)]):
        cyl((x,.028,z),h*.174,.059,'sand',12)
        tree((x,.05,z),h,21+k)
    for k,x in enumerate([-5.234,-3.419,-1.194,1.093,2.936,5.096]):
        tree((x,.521,-.891),.795+.17*(k%3),39+k)
    for x in [-5.17,-3.231,-.968,.692,2.982,5.087]:
        lamp((x,.016,1.927),.728)
    for i in [-1,1]:lamp((i*3.284,.52,-.827),.831,True)
    bench((-1.689,.024,1.514),-15)
    bench((-1.648,.024,.816),-15)
    rails()
    waterway()
    truck((-2.137,.021,-.112),0)
    truck((3.264,.021,-.132),180)
