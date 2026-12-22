"""Small scenery workshop. The public drawing coordinates match the reader (Y up)."""
import bpy, sys, math, random, gzip, base64, json, struct, contextlib
from pathlib import Path
from math import sin, cos, pi, tau, radians
from mathutils import Vector as V, Matrix as M
from collections import defaultdict
from functools import lru_cache
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
TARGET=ROOT/'generated'
I=M.Identity(4)
B=M.Rotation(pi/2,4,'X')
O=(0,0,0)
def T(p): return M.Translation(V(p))
def R(a,axis='Y'): return M.Rotation(radians(a),4,axis)
def S(x,y=None,z=None): return M.Diagonal((x,y if y!=None else x,z if z!=None else x,1))
def to_linear(c):
    return c/12.92 if c<.04045 else ((c+.055)/1.055)**2.4
@lru_cache(None)
def rgb(hexcode):
    return tuple(to_linear(i/255) for i in bytes.fromhex(hexcode))
style={
 'oak':'wood:865338', 'nut':'wood:5b3023', 'rose':'wood:824232','burl':'wood:ab6242','ebony':'wood:321f1b','shelf':'wood:432923','desk':'plank:663419',
 'pen':'enamel:142228','ink':'paint:1c2930','black':'paint:17181b','oil':'enamel:164641','teal':'paint:32615b','blue':'paint:193b4b','slate':'paint:4d6570','pewter':'metal:7b817b',
 'brass':'metal:d99942','gilt':'metal:fad483','aged':'metal:aa612e','bronze':'metal:865332','copper':'metal:d17c52','steel':'metal:bcc3c5','nickel':'metal:eee8db',
 'cream':'paper:f2dfbb','print':'paper:fff1d7','ivory':'enamel:f7ecd0','board':'paper:b5804c','beige':'paper:deb982','wax':'enamel:a92c14','terra':'paint:b54124',
 'cloth':'cloth:15353c','cord':'cloth:803221','ox':'cloth:762b24','tan':'cloth:ad643b','ocean':'cloth:1a3c52','moss':'cloth:3f5b4b',
 'leather':'leather:17413e','wine':'leather:6f241a','wall':'stucco:29403c','china':'enamel:eee4d4','coffee':'enamel:32160f',
 'lamp':'bulb:ffcf8c','light':'lit:ffbd64','mint':'lit:7be7be','signal':'lit:f54c2b','sky':'lit:396a9a',
}
books=['ox','ocean','moss','cloth','tan','cloth:5d2430','cloth:a16b35','cloth:45464b','cloth:1d4440','cloth:965338','cloth:44353a']
class Section:
    def __init__(self,name,parent,mat):
        self.name=name
        self.meshes=defaultdict(lambda:[[],[],[],[],[]])
        self.obj=bpy.data.objects.new(name,None)
        bpy.context.collection.objects.link(self.obj)
        if parent:self.obj.parent=parent.obj
        self.obj.matrix_local=B@mat@B.inverted()
        self.mat=mat
        self.parent=parent
def begin(name):
    global section, sections, transform, title, mats
    bpy.ops.wm.read_factory_settings(use_empty=True)
    random.seed(722+sum(map(ord,name)))
    sections=[]
    title=name
    transform=I
    section=Section(name,None,I)
    sections.append(section)
    mats={}
@contextlib.contextmanager
def node(name,at=O,rot=I):
    global section,transform
    parent,save=section,transform
    section=Section(name,parent,transform@T(at)@rot)
    sections.append(section)
    transform=I
    yield section
    section,transform=parent,save
@contextlib.contextmanager
def pose(at=O,rot=I):
    global transform
    old=transform
    transform=transform@T(at)@rot
    yield
    transform=old
def mesh(v,f,c,bevel=0,uv=None,smooth=False):
    mat,color=style.get(c,c if ':' in c else c+':ffffff').split(':')
    pts,faces,colors,tex,sflag=section.meshes[(mat,bevel)]
    start=len(pts)
    pts.extend((B@transform)@V(p) for p in v)
    for i,face in enumerate(f):
        faces.append(tuple(j+start for j in face))
        colors.append(color)
        tex.append(None if uv is None else uv[i])
        sflag.append(smooth if type(smooth)==bool else smooth[i])
def box(at,size,c,b=0):
    x,y,z=at
    a,h,d=(n*.5 for n in size)
    v=[(x+i*a,y+j*h,z+k*d) for k in [-1,1] for j in [-1,1] for i in [-1,1]]
    mesh(v,[(0,2,3,1),(4,5,7,6),(0,4,6,2),(1,3,7,5),(0,1,5,4),(2,6,7,3)],c,b)
def panel(at,w,h,c,rot=I,uv=(0,0,1,1)):
    x,y=w/2,h/2
    u,v,r,b=uv
    with pose(at,rot):
        mesh([(-x,-y,0),(x,-y,0),(x,y,0),(-x,y,0)],[(0,1,2,3)],c,uv=[[(u,b),(r,b),(r,v),(u,v)]])
def top(at,w,d,c,uv=(0,0,1,1)): panel(at,w,d,c,R(-90,'X'),uv)
def lathe(at,path,c,n=24,axis='Y',s=True,closed=True,angle=360):
    """Radii and heights from bottom to top. Horizontal steps stay flat."""
    full=angle==360
    count=n if full else n+1
    with pose(at,{'Y':I,'Z':R(90,'X'),'X':R(-90,'Z')}[axis]):
        v=[(r*cos(radians(angle)*j/n),h,-r*sin(radians(angle)*j/n)) for r,h in path for j in range(count)]
        f=[];smooth=[]
        for i in range(len(path)-1):
            for j in range(n):
                a=i*count+j; b=i*count+(j+1)%count
                f.append((a,b,b+count,a+count))
                smooth.append(s and abs(path[i+1][1]-path[i][1])>1e-7)
        if closed and full:
            f.extend([tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))])
            smooth.extend([False,False])
        mesh(v,f,c,smooth=smooth)
def cyl(at,r,h,c,n=24,axis='Y',b=0):
    h=h/2
    p=[(r,-h),(r,h)] if not b else [(r-b,-h),(r,-h+b),(r,h-b),(r-b,h)]
    lathe(at,p,c,n,axis)
def ball(at,r,c,n=18,sy=1,sz=1):
    with pose(at,S(1,sy,sz)):
        path=[(max(.00001,r*cos(t)),r*sin(t)) for t in (pi*(i/(n//2)-.5) for i in range(n//2+1))]
        lathe(O,path,c,n)
def rod(a,b,r,c,n=10):
    d=V(b)-V(a)
    with pose((V(a)+V(b))/2,V((0,1,0)).rotation_difference(d).to_matrix().to_4x4()):
        cyl(O,r,d.length,c,n)
def wire(points,r,c,n=8):
    pts=list(map(V,points))
    v=[]; f=[]
    for i,p in enumerate(pts):
        direction=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
        if i==0: normal=direction.orthogonal().normalized()
        q=direction.cross(normal).normalized()
        normal=q.cross(direction).normalized()
        for k in range(n):
            v.append(p+r*(cos(k*tau/n)*normal+sin(k*tau/n)*q))
            if i:
                a=(i-1)*n+k;b=(i-1)*n+(k+1)%n
                f.append((a,b,b+n,a+n))
    mesh(v,f,c,smooth=True)
def ring(at,r,t,c,n=28,axis='Y',start=0,end=360,segments=6):
    with pose(at,{'Y':I,'Z':R(90,'X'),'X':R(-90,'Z')}[axis]):
        wire([(r*cos(a),0,-r*sin(a)) for a in (radians(start+(end-start)*i/n) for i in range(n+1))],t,c,segments)
def prism(points,z,d,c,b=0):
    n=len(points)
    v=[(x,y,k) for k in [z-d/2,z+d/2] for x,y in points]
    f=[tuple(reversed(range(n))),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh(v,f,c,b)
def arch(at,w,h,r,d,c,b=0,n=24):
    x,y,z=at
    prism([(x-w/2,y),(x+w/2,y)]+[(x+w/2*cos(pi*i/n),y+h-r+sin(pi*i/n)*r) for i in range(n+1)],z,d,c,b)
def linearch(at,w,h,r,t,c,n=24):
    x,y,z=at
    wire([(x+w/2,y,z)]+[(x+w/2*cos(pi*i/n),y+h-r+sin(pi*i/n)*r,z) for i in range(n+1)]+[(x-w/2,y,z)],t,c)
def decorate(at,w,h,c,r=.01):
    x,y,z=at
    for j in [-1,1]:
        box((x+j*w/2,y,z),(r,h,r),c)
        box((x,y+j*h/2,z),(w,r,r),c)
def flush():
    grouping=defaultdict(list)
    for sec in sections:
        for (kind,bevel),(verts,faces,colors,tex,sflag) in sec.meshes.items():
            data=bpy.data.meshes.new(kind)
            data.from_pydata(verts,[],faces)
            data.update()
            ob=bpy.data.objects.new(kind,data)
            bpy.context.collection.objects.link(ob)
            ob.parent=sec.obj
            uv=data.uv_layers.new()
            data.polygons.foreach_set('use_smooth',np.array(sflag,dtype=bool))
            for color in dict.fromkeys(colors):
                key=(kind,color)
                if key not in mats:
                    mat=bpy.data.materials.new(kind+' '+color)
                    mat.diffuse_color=(*rgb(color),1)
                    mat.roughness=.32 if kind in ('enamel','metal') else .73
                    mat.metallic=.85 if kind=='metal' else 0
                    mats[key]=mat
                data.materials.append(mats[key])
            ci={col:i for i,col in enumerate(dict.fromkeys(colors))}
            data.polygons.foreach_set('material_index',np.array([ci[k] for k in colors],dtype='i'))
            if any(tex):
                for face,coords in zip(data.polygons,tex):
                    if coords:
                        for j,p in zip(face.loop_indices,coords):
                            uv.data[j].uv=(p[0],1-p[1])
            if bevel:
                mod=ob.modifiers.new('Softened edges','BEVEL')
                mod.width=bevel
                mod.segments=3 if bevel>.014 else 2
                mod.limit_method='ANGLE'
                mod.angle_limit=.6
                mod.harden_normals=True
                mod.use_clamp_overlap=False
                mod2=ob.modifiers.new('Keep large faces planar','WEIGHTED_NORMAL')
                mod2.keep_sharp=True
            grouping[sec,kind].append(ob)
        sec.meshes.clear()
    return grouping
def pull(seq,prop,shape,dtype='f'):
    values=np.empty((len(seq),shape),dtype=dtype)
    seq.foreach_get(prop,values.reshape(-1))
    return values
def extract(ob,dg,kind):
    d=ob.evaluated_get(dg).data
    d.calc_loop_triangles()
    idx=pull(d.loop_triangles,'loops',3,'i').ravel()
    vi=pull(d.loops,'vertex_index',1,'i').ravel()
    coords=pull(d.vertices,'co',3)[vi][:,[0,2,1]]
    normal=pull(d.corner_normals,'vector',3)[:,[0,2,1]]
    coords[:,2]*=-1;normal[:,2]*=-1
    uv=pull(d.uv_layers.active.data,'uv',2)
    uv[:,1]=1-uv[:,1]
    if kind in ('wood','plank','paper','leather','cloth','stucco','paint','enamel','metal'):
        dominant=np.argmax(abs(normal),axis=1)
        uv[:,0]=np.where(dominant==0,coords[:,2],coords[:,0])
        uv[:,1]=np.where(dominant==1,coords[:,2],-coords[:,1])
    ids=pull(d.polygons,'material_index',1,'i').ravel()
    count=pull(d.polygons,'loop_total',1,'i').ravel()
    col=np.array([list(bytes.fromhex(m.name.split(' ')[-1][:6])) for m in d.materials],dtype='f')[np.repeat(ids,count)]
    return np.hstack((coords,normal,uv,col)),idx
def export(animation=None):
    groups=flush()
    dg=bpy.context.evaluated_depsgraph_get()
    manifest={'name':title,'nodes':[],'chunks':[]}
    if animation:manifest['motion']=animation()
    for sec in sections:
        manifest['nodes'].append([sec.name,sections.index(sec.parent) if sec.parent else -1,[round(v,6) for row in sec.mat for v in row]])
    buf=bytearray()
    tris=0
    for (sec,kind),obs in groups.items():
        vs=[];fs=[];length=0
        for ob in obs:
            v,i=extract(ob,dg,kind)
            vs.append(v);fs.append(i+length);length+=len(v)
        ar=np.concatenate(vs)
        index=np.concatenate(fs)
        xyz=ar[:,:3];low=xyz.min(0);span=np.maximum(xyz.max(0)-low,.000001)
        packed=np.zeros((len(ar),16),dtype=np.uint8)
        packed[:,:6]=np.rint((xyz-low)*65535/span).astype('<u2').view('B')
        packed[:,6:9]=np.rint(ar[:,3:6]*127).astype('b').view('B')
        packed[:,9:12]=ar[:,8:]
        packed[:,12:16]=ar[:,6:8].astype('<f2').view('B')
        uniq,rev=np.unique(packed.view('V16').reshape(-1),return_inverse=True)
        corners=rev.reshape(-1)[index].astype('<u2' if len(uniq)<65536 else '<u4')
        buf.extend(uniq.tobytes())
        buf.extend(corners.tobytes())
        while len(buf)%4:buf.append(0)
        manifest['chunks'].append([sections.index(sec),kind,len(uniq),len(corners),low.tolist(),span.tolist()])
        tris+=len(index)//3
    header=json.dumps(manifest,separators=(',',':')).encode()
    header+=b' '*((-len(header))%4)
    packed=gzip.compress(struct.pack('<I',len(header))+header+buf,compresslevel=6,mtime=0)
    path=TARGET/(title+'.js')
    path.write_text('window.folioAsset("'+title+'","'+base64.b64encode(packed).decode()+'")')
    print(title,tris,'triangles,',len(groups),'batches,',len(packed)//1024,'kB',flush=True)
    if '--blend' in sys.argv:
        bpy.ops.wm.save_as_mainfile(filepath=str(TARGET/(title+'.blend')),compress=True)
