from craft import *

def construct():
    for y,w,h,d,c in [(.047,2.998,.072,1.774,'nut'),(.104,2.955,.054,1.733,'brass'),(.175,2.874,.091,1.612,'nut'),(.54,2.602,.7,1.396,'wood:452519'),(.894,2.847,.064,1.649,'aged')]:
        box((0,y,0),(w,h,d),c,.021)
    for k in [-1,1]:
        for j in [-1,1]:
            with pose((1.332*k,0,.694*j)):
                lathe(O,[(.119,.191),(.123,.239),(.09,.277),(.081,.824),(.124,.858),(.114,.896)],'burl',16)
                for y in [.236,.304,.794,.845]:
                    cyl((0,y,0),.117 if y!=.794 and y!=.304 else .096,.027,'brass',16)
        for j in range(12):
            x=k*(.32+j*.076)
            box((x,.51,.701),(.041,.652,.077),'rose',.011)
    for j in [-1,1]:
        with pose((0,.448,.731*j),R(90-j*90)):
            box(O,(2.486,.488,.069),'brass',.023)
            box((0,0,.026),(2.413,.428,.061),'rail',.022)
            for i in [-1,1]:
                for u in [-1,1]:
                    cyl((i*1.118,u*.128,.066),.021,.019,'gilt',10,'Z')
            for x in [-.94,.94]:
                box((x,0,.068),(.016,.266,.01),'brass')
            marker((0,0,.062),1.734,.296,'Hukum Siber','15272a','ffdda0','f',False,I,132)
    for k in [-1,1]:
        x=k*1.222
        prism([(x-.089,.881),(x-.091,1.212),(x+.092,1.25),(x+.092,.88)],-.604,.169,'aged')
        with pose((x,1.057,-.681)):
            cyl(O,.054,.414,'brass')
    with pose((0,1.367,0),R(12,'X')):
        box((0,-.267,0),(3.428,.045,2.08),'brass',.019)
        box((0,-.303,0),(3.245,.047,1.991),'nut',.019)
        box((0,-.329,0),(3.128,.016,1.948),'brass')
    for j in range(9):
        box((0,.643+j*.031,.755),(.457,.013,.024),'aged')
    for k in [-1,1]:
        for j in range(11):
            cyl((1.26*k,.184+j*.059,.714),.053,.027,'brass',10)
    for j in range(3):
        box((0,.016,-.887+.086*j),(3.201,.015,.028),'aged')
    return surface_points

def surface_points():
    # Sample the finished bevels along with the panels, in the stand's local coordinates.
    dg=bpy.context.evaluated_depsgraph_get()
    faces=[]
    for obj in bpy.context.scene.objects:
        if obj.type!='MESH':continue
        data=obj.evaluated_get(dg).data
        data.calc_loop_triangles()
        faces.append(pull(data.vertices,'co',3)[pull(data.loop_triangles,'vertices',3,'i')])
    triangles=np.concatenate(faces)
    a,b,c=triangles.transpose(1,0,2)
    weights=np.linalg.norm(np.cross(b-a,c-a),axis=1).astype(float)
    rng=np.random.default_rng(17)
    chosen=rng.choice(len(weights),4800,p=weights/weights.sum())
    points=(triangles[chosen]*rng.dirichlet([1,1,1],len(chosen))[:,:,None]).sum(axis=1)
    points=points[:,[0,2,1]]
    points[:,2]*=-1
    return {'inlay':np.rint(points*1000).astype(int).ravel().tolist()}
