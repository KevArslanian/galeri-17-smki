from math import acos, atan2, cos, hypot, pi, sin

def ease(t):
    t=max(0,min(1,t))
    return t*t*(3-2*t)

def travel(t):
    # A short acceleration on either side leaves a long constant-speed section.
    r=.105
    if t<0:return 0
    if t<r:return t*t/(2*r*(1-r))
    if t<=1-r:return (t-r/2)/(1-r)
    if t<1:return 1-(1-t)**2/(2*r*(1-r))
    return 1

def joints(phase,height,stride,stand=1):
    angles=[]
    for side in [-1,1]:
        u=(phase+(side+1)*.25)%1
        swing=max(0,2*u-1)
        z=(.5-2*u if u<.5 else ease(swing)-.5)*stride+.208*(1-stand)
        d=height-.048-.101*sin(pi*swing)**2*min(1,stride*4)
        a=atan2(z,d)
        bend=acos(min(1,hypot(z,d)/.468))
        angles.extend([-a-bend,2*bend,a-bend,side*.409+1.324*z-.974*(1-stand)])
    return angles

def walk(t,length,scale):
    distance=length*travel(t)
    steps=max(1,round(length/(scale*.371)))
    phase=distance*steps/length/2
    weight=ease(min(t,1-t)/min(.21,.8/steps))
    stride=length/(steps*scale)*weight
    height=.505-weight*.032*cos(2*pi*phase)**2
    return distance,height,joints(phase,height,stride)

def departure(t,back):
    scale=1.124
    u=1-t if back else t
    rise=ease((u-.111)/.205)
    turn=ease((u-.243)/.171)
    z=.241*ease((u-.103)/.189)+.364*ease((u-.241)/.176)
    p=(u-.383)/.617
    x,h,angles=walk(1-p if back else p,3.206,scale)
    if p<0:
        h=.343+.162*rise
        angles=joints(0,h,0,rise)
    return [3.206-x if back else x,z,h,(-1 if back else 1)*turn*pi/2]+angles

def customer(t,i,back):
    first=-3.257
    last=[-.484,-1.351,-2.187,1.203][i]
    if i==0:return [last,1.865,.505,pi+.358]+joints(0,.505,0)
    u=1-t if back else t
    p=(u-.134)/.833 if back else u/.833
    dist,h,angles=walk(1-p if back else p,last-first,.945)
    face=ease((u-.737)/.263)
    z=2.589-.718*ease((u-.615)/.385)
    yaw=pi+(1 if back else -1)*(1-face)*pi/2+[.358,.073,-.255,-.207][i]*face
    return [last-dist if back else first+dist,z,h,yaw]+angles

def bake(fn,n):
    return [[[round(x,5) for x in fn(j/n,back)] for j in range(n+1)] for back in [False,True]]

def discussion():
    return {'raka':bake(departure,138)}

def stalls():
    return {'line'+str(i):bake(lambda t,b:customer(t,i,b),[1,82,58,152][i]) for i in range(4)}
