from studio import *
style.update({
    'stone':'stucco:efe5cc','lime':'stucco:fcf4db','sand':'stucco:ceb996','plaster':'stucco:e3ccac',
    'tile':'stucco:b44225','terracotta':'stucco:c6582b','brick':'stucco:a13e26','gutter':'paint:733822',
    'sea':'paint:306564','verdigris':'metal:428779','roof':'paint:245057','pine':'paint:184445',
    'rail':'metal:444c4f','iron':'metal:27313a','dark':'paint:142831','rubber':'paint:1d2124',
    'frost':'enamel:d9e4dd','glass':'window:264450','sun':'lit:ffd085','shine':'bulb:fff0be',
    'fog':'day:cee6ea','azure':'day:85bad0','tramRed':'enamel:c73517','stripe':'paint:fb5422',
    'linen':'cloth:f5eaca','cherry':'cloth:bc3820','flag':'cloth:f1461b','lampPost':'metal:314747',
    'amber':'enamel:e99729','ochre':'stucco:f3ad58','concrete':'stucco:adb5b3','pave':'stucco:928477',
    'north':'paint:264c65','tin':'metal:7d9099','chrome':'metal:ecf1ea','honey':'wood:b46b38',
    'cover':'cloth:15313c','ribbon':'cloth:ed4928','carbon':'paint:28363b','pulp':'paper:f8f3e6'
})
ink,ivory,red,green='142b34','ffefcc','c33819','164647'
def reset():
    global labels,areas,cursor
    labels=[]
    areas={}
    cursor=[2,2,0]
def marker(at,w,h,text,bg=ink,fg=ivory,font='s',rule=False,rot=I,px=55):
    key=(text,bg,fg,font,rule,round(w/h,1))
    if key not in areas:
        side=2048
        height=px
        width=min(1020,max(12,round(w/h*height)))
        x,y,line=cursor
        if x+width+3>side:
            x=2
            y+=line+5
            line=0
        if y+height+2>side: raise ValueError(('label sheet',text))
        labels.append([x,y,width,height,text,bg,fg,font,rule])
        areas[key]=(x/side,y/side,(x+width)/side,(y+height)/side)
        cursor[:]=[x+width+5,y,max(line,height)]
    panel(at,w,h,'signage',rot,areas[key])
def artwork():
    return {'labels':labels}
def plate(at,w,h,text,bg=green,fg=ivory,style='s',depth=.035,border=True,px=59):
    with pose(at):
        box((0,0,-depth/2),(w,h,depth),'pine')
        marker((0,0,.0005),w,h,text,bg,fg,style,border,I,px)
def corner(x,y,z,w,h,d,color,t=.023):
    for dx in [-w*.5,w*.5]:
        for dz in [-d*.5,d*.5]:
            box((x+dx,y,z+dz),(t,h,t),color)
def roof(at,w,h,d,finish='tile',gables='stone',ribs=30):
    with pose(at):
        a=math.atan2(h,w*.5)
        length=math.hypot(h,w*.5)
        prism([(-w*.5,0),(w*.5,0),(0,h)],0,d*.9,gables)
        for i in [-1,1]:
            with pose((w*.25*i,h*.5,0),R(-i*math.degrees(a),'Z')):
                box(O,(length+.048,.054,d),finish)
                for j in range(ribs+1):
                    box((0,.026,d*(j/ribs-.5)),(length+.05,.012 if j%4 else .024,.014),finish)
                for j in [-1,1]:
                    box((0,0,j*d*.5),(length+.095,.081,.041),gables)
                box((i*length*.49,-.032,0),(.065,.079,d+.045),finish)
        cyl((0,h+.025,0),.042,d+.08,finish,8,'Z')
def pane(at,w,h,frame='lime',light='glass',bars=1,archtop=False,sill=True):
    with pose(at):
        if archtop:
            arch((0,-h/2,0),w+.046,h+.024,w*.49,.04,frame,n=10)
            arch((0,-h/2+.016,.014),w,h-.018,w*.47,.043,light,n=10)
            box((0,h/2-w*.47,.04),(w,.019,.023),frame)
        else:
            box(O,(w+.042,h+.036,.043),frame)
            box((0,0,.022),(w,h,.022),light)
            box((0,h*.18,.036),(w,.018,.015),frame)
        for j in range(bars):
            box((w*((j+1)/(bars+1)-.5),0,.038),(.015,h*.975,.015),frame)
        if sill:box((0,-h*.5-.01,.018),(w+.102,.044,.113),frame)
def canopy(at,w,d,drop,color='flag',count=13,other='linen'):
    with pose(at):
        width=w/count
        for i in range(count):
            c=color if i%2==0 else other
            x=w*(-.5+(i+.5)/count)
            with pose((x,-drop*.5,d*.5),R(math.degrees(math.atan2(drop,d)),'X')):
                box(O,(width,.018,math.hypot(d,drop)),c)
            box((x,-drop-.044,d),(width,.098,.021),c)
            if width<.26:cyl((x,-drop-.082,d),width/2,.019,c,12,'Z')
        for x in [-w*.47,w*.47]:
            rod((x,-drop-.24,0),(x,-drop-.023,d*.96),.012,'iron',6)
def clockface(at,r,shell='aged',id=None):
    with pose(at,S(r)):
        cyl((0,0,-.08),1.12,.17,shell,40,'Z')
        cyl(O,1,.049,'ivory',48,'Z')
        ring((0,0,.044),1,.047,shell,42,'Z')
        for i in range(60):
            with pose(O,R(i*6,'Z')):
                box((0,.81 if i%5==0 else .87,.036),(.065 if i%5==0 else .023,.231 if i%5==0 else .085,.018),'dark')
        for j,deg in enumerate([-35,71]):
            with node(id+str(j),O,R(deg,'Z')) if id else pose(O,R(deg,'Z')):
                box((0,.245+.062*j,.072+.066*j),(.103-.04*j,.701+.147*j,.042),'dark')
        cyl((0,0,.17),.098,.08,'tramRed',12,'Z')
def lamp(at,h=1.045,twin=False):
    with pose(at,S(h)):
        lathe(O,[(.085,0),(.09,.046),(.051,.075),(.044,.244),(.029,.277),(.022,.9),(.042,.93)],'lampPost',10)
        for side in ([-1,1] if twin else [0]):
            x=side*.155
            if side:rod((0,.76,0),(x,.925,0),.018,'lampPost',6)
            lathe((x,.91,0),[(.049,0),(.086,.161)],'shine',6)
            lathe((x,1.07,0),[(.115,0),(.033,.063),(.012,.105)],'lampPost',8)
            for a in [-1,1]:
                rod((x+.05*a,.91,0),(x+.087*a,1.07,0),.009,'iron',5)
def walllines(at,w,h,step=.091):
    with pose(at):
        n=int(h/step)
        for k in range(n):
            box((0,k*step,0),(w,.006,.009),'sand')
def stairs(at,w,d,h,n):
    for j in range(n):
        height=h*(n-j)/n
        box((at[0],at[1]+height/2,at[2]+d*(j+.5)/n),(w,height,d/n+.002),'stone')
