from craft import *
from math import asin
def strips(u0,v0,u1,v1,coat,z=.013):
    if min(u1-u0,v1-v0)<=0:return
    panel(((u1+u0)*.5,(v1+v0)*.5,z),u1-u0,v1-v0,coat,I,(u0,1-v1,u1,1-v0))
def book():
    import desk
    desk.surface()
    for k in range(-4,5):
        box((0,.5+.383*k,-.107),(5.9,.3827,.04),'plank:6f3a21' if k%2==0 else 'plank:62321e',.0015)
    for s in [-1,1]:
        for at,size in [((s*.509,-.013,-.05),(1.026,.034,.026)),((s*.51,1.014,-.05),(1.026,.029,.026)),((s*1.01,.5,-.05),(.026,1.023,.029))]:
            box(at,size,'cloth:14343a',.0045)
        for i in range(14):
            m=.016*(1-i/14)
            z=-.026+.0023*i
            col=random.choice(['paper:e1d2ac','paper:b5a283','paper:f2ebce','paper:e5d9bc'])
            box((s*(1+m*.55-.002),.5,z),(.007+m,1+.93*m,.0025),col)
            for t in [1,-1]:
                box((s*(.51+m/5),.5+t*(.495+m*.368),z),(.985+.962*m,.012+m*.49,.0025),col)
        with pose((s*.932,1.014,-.014)):
            box(O,(.114,.015,.009),'ribbon' if s>0 else 'teal')

    with node('marker',(.932,1.005,.034)):
        prism([(-.021,-.053),(0,-.039),(.021,-.053),(.021,.025),(-.021,.025)],0,.003,'ribbon')
        for x in [-.016,.016]:
            box((x,-.008,.002),(.001,.078,.001),'cloth:ff905d')
    with pose((-1,0,0)):
        strips(0,0,1,1,'paperL')
    strips(0,0,1,1,'paperR')
    for s in [-1,1]:
        with pose((s*.003,.5,.017)):
            box(O,(.006,1,.006),'paper:58422d',.001)
    for i in range(8):
        y=.0625+i*.1249
        for side in [-1,1]:
            cyl((side*.007,y,.019),.0033,.002,'rubber',8,'Z')
        wire([(-.007,y,.019),(-.003,y+.001,.024),(.003,y+.001,.024),(.007,y,.019)],.0013,'linen',5)
    with node('turn'):
        rows=12
        cols=44
        pts=[(x/cols,y/rows,0) for y in range(rows+1) for x in range(cols+1)]
        faces=[]
        for y in range(rows):
            for x in range(cols):
                k=x+y*(cols+1)
                faces.append((k,k+1,k+cols+2,k+cols+1))
        mesh(pts,faces,'leaf',uv=[[(pts[j][0],1-pts[j][1]) for j in face] for face in faces])
def trajectory():
    # Integrate each strip at constant arclength so the loose corner leads the spine.
    keys=[]
    for frame in range(33):
        t=frame/32
        wave=sin(pi*t)
        result=[]
        for u in [0,.5,1]:
            x,z=0,0
            result.extend([0,0])
            for i in range(44):
                angle=pi*t+wave*(.93*(i/43-.54)+.18*(.5-u))+.42*sin(2*pi*t)*(i/43)**3
                x+=cos(angle)/44
                z+=sin(angle)/44
                result.extend([round(x,5),round(max(z,0),5)])
        keys.append(result)
    # Two folded paper supports rise from the page. The shorter one seats first.
    pleats=[]
    for frame in range(33):
        u=frame/32
        def rise(t):
            t=min(1,max(0,t))
            return sin(t*t*(3-2*t)*pi/2)
        heel=rise((u-.218)/.782)
        edge=rise(u/.842)
        pleats.append([round(heel,6),round(asin(.736*(edge-heel)),6)])
    return {'turn':keys,'pleats':pleats}
