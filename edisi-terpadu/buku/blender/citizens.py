from craft import *
coats=['tramRed','sea','amber','north','paint:ca8151','teal','cloth:7c474b','paint:355e8a']
skins=['paint:d69056','paint:ae6841','paint:f5c899','paint:cb864f','paint:864829']
def citizen(k,seat=False,detail=True,rig=''):
    skin=skins[k%len(skins)]
    coat=coats[k%len(coats)]
    hair=['ebony','ink','nut','dark'][k%4]
    legs=['paint:243847','paint:395565','paint:996638'][k%3]
    n=10 if detail else 7
    y=.375 if seat else .451
    # The proportions and joint positions are shared by the station model and its miniature on the book.
    for sign in [-1,1]:
        x=sign*.076
        if rig:
            with node(rig+'Hip'+str(sign),(x,y,0)):
                rod(O,(0,-.234,0),.066,legs,n)
                ball((0,-.234,0),.069,legs,n)
                with node(rig+'Knee'+str(sign),(0,-.234,0)):
                    rod(O,(0,-.234,0),.061,legs,n)
                    with node(rig+'Heel'+str(sign),(0,-.234,0)):
                        box((0,0,.027),(.121,.091,.192),'iron',.021)
                        box((0,-.036,.024),(.124,.021,.204),'stone')
            continue
        knee=(x,y-.017 if seat else .247,.181 if seat else .057*sign)
        foot=(x,.053,.196 if seat else .094*sign)
        rod((x,y,.004),knee,.066,legs,n)
        ball(knee,.067,legs,n)
        rod(knee,foot,.061,legs,n)
        with pose(foot,R(7*sign)):
            box((0,0,.027),(.121,.091,.192),'iron',.021 if detail else 0)
            box((0,-.036,.024),(.124,.021,.204),'stone')
    with pose((0,y,0),R(-6 if seat else 3,'X')):
        with pose(O,S(1,1,.711)):
            lathe(O,[(.162,-.017),(.166,.038),(.139,.179),(.167,.291),(.114,.33),(.066,.338)],coat,n)
            cyl((0,.348,0),.063,.083,skin,9)
            if detail:
                cyl((0,.321,0),.117,.028,'ivory',n)
                if k%2:
                    for i in range(3):
                        cyl((0,.094+i*.069,.15),.011,.016,'gilt',7,'Z')
        for sign in [-1,1]:
            a=(sign*.145,.261,-.005)
            b=(sign*.189,.139,.031 if seat else -.057*sign)
            c=(sign*.13,.063,.156 if seat else .051-.1*sign)
            with node(rig+'Arm'+str(sign),a) if rig else pose(a):
                b,c=V(b)-V(a),V(c)-V(a)
                rod(O,b,.058,coat,n)
                ball(O,.059,coat,n)
                ball(b,.056,coat,n)
                rod(b,c,.051,coat,n)
                ball(c,.049,skin,n)
        with pose((0,.483,.009),R((k%7-3)*5)):
            ball(O,.134,skin,n,1.087,.918)
            if k%4==1:
                ball((0,.012,-.037),.157,coat,n,1.117,1.06)
                ball((0,-.021,.044),.118,skin,n,1.06,.777)
                lathe((0,-.187,-.047),[(.186,0),(.143,.154)],coat,n)
            else:
                ball((0,.079,-.029),.139,hair,n,.679,1.023)
                if k%3==0:
                    cyl((0,.117,.01),.162,.026,'north',12)
                    cyl((0,.147,0),.127,.063,'north',12)
                if k%5==2:
                    ball((0,.068,-.134),.078,hair,8)
            if detail:
                for j in [-1,1]:
                    ball((.051*j,.012,.122),.012,'ebony',6,1.23,1)
                ball((0,-.021,.131),.017,skin,6)
def bookCrowd():
    for k,(x,y,z,a) in enumerate([(-3.142,.04,1.978,-25),(-2.873,.027,1.778,-116),(-1.469,.03,1.883,38),
        (-.03,.161,.833,111),(.469,.026,1.435,-27),(1.009,.037,2.004,17),(1.209,.031,2.068,159),
        (2.49,.03,1.926,72),(3.516,.021,1.868,13),(4.671,.016,1.981,-55),(-3.728,.524,-.707,26),
        (2.39,.524,-.936,51),(-1.851,.538,-.919,-14),(-2.501,.52,-.821,-61),(-4.659,.028,2.071,109)]):
        with pose((x,y,z),R(a)@S(.219+(k%4)*.008)):
            citizen(k,False,False)

def passage(at,label):
    with pose(at):
        box((0,.814,-.333),(1.033,1.628,.113),'pine',.036)
        box((.475 if label=='Keluar' else -.475,.815,0),(.089,1.63,.738),'nut')
        box((0,.814,.419),(1.033,1.628,.09),'teal',.031)
        for j in range(9):box((-.416+j*.104,.705,.465),(.037,1.402,.039),'pine')
        box((0,1.646,0),(1.106,.085,.968),'oak',.025)
        plate((0,1.479,.52),1.135,.344,label,green,ivory,'s',.061,True,76)
