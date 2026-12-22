from craft import *
from buildings import *
from streets import streets
from readingroom import hall,leafBlock
lots=[
    (-4.08,1.02,2.13,1.38,1.38,13),
    (-4.39,-1.46,1.61,2.45,1.3,10),
    (-2.35,-1.88,2.05,1.72,1.55,4),
    (2.04,-1.88,1.52,2.45,1.35,-11),
    (-.19,-.77,2.04,1.18,1.38,0),
    (1.51,1.16,1.8,1.02,1.24,-7),
    (3.99,.84,1.97,1.51,1.52,-16),
    (4.13,-1.4,2.06,2.03,1.48,-13)
]
def layout():
    return {'lots':lots}
def model():
    leafBlock()
    from binding_clock import letter,atlas
    letter()
    atlas(lots)
    with node('district'):
        streets()
        from citizens import bookCrowd
        bookCrowd()
    for i,(x,z,w,h,d,rot) in enumerate(lots,1):
        with node('lot'+str(i),(x,.52 if i in (2,3,4,8) else .001,z),R(rot)):
            block(i,w,h,d)
    tram()
