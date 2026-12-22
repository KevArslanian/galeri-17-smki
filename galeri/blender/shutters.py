"""Build the two banks of concentric sliding panels in the archive rooms."""
from pathlib import Path
from math import sin, cos, pi, radians
import bpy
import bmesh

base = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 49
scene.render.engine = 'CYCLES'
scene.cycles.samples = 4
scene.cycles.device = 'CPU'
scene.render.resolution_x, scene.render.resolution_y = 1280, 720
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new('Gallery')
scene.world.color = (.135, .112, .086)

def metal(name, color, metallic, rough):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = mat.diffuse_color
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = rough
    return mat

materials = [metal('Enamel', (.013,.085,.074), .33, .33),
             metal('Brushed brass', (.68,.362,.104), .76, .29),
             metal('Blackened steel', (.023,.019,.016), .54, .32),
             metal('Champagne', (.96,.677,.312), .62, .26)]
turn = radians(17)
def part(name, pieces):
    bm = bmesh.new()
    for verts, index, bevel in pieces:
        edges = set()
        rows = [[bm.verts.new(v) for v in ring] for ring in verts]
        faces = [rows[0], rows[-1][::-1]]
        for left, right in zip(rows, rows[1:]):
            faces.extend([left[i-1],right[i-1],right[i],left[i]] for i in range(4))
        for face in faces:
            f = bm.faces.new(face)
            f.material_index = index
            edges.update(f.edges)
        if bevel:
            bmesh.ops.bevel(bm, geom=list(edges), offset=bevel, segments=1, affect='EDGES', material=index)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    for material in materials:
        mesh.materials.append(material)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    return obj

def band(pieces, radius, depth, a, b, low, high, material, bevel=0, segments=1):
    rings = []
    for j in range(segments+1):
        t = a+(b-a)*j/segments
        rings.append([(r*sin(t),-r*cos(t),h) for r,h in
                      [(radius,low),(radius+depth,low),(radius+depth,high),(radius,high)]])
    pieces.append((rings,material,bevel))

def dial():
    pieces = []
    # Each half is attached to the leading panel; the centre seam is kept clear.
    def arc(r, outer, a, b, y, depth, material, segments=1, bevel=0):
        rings = []
        for i in range(segments+1):
            t = a+(b-a)*i/segments
            rings.append([(.004+u*sin(t),-d,1.83+u*cos(t)) for d,u in
                          [(y,r),(y,outer),(y+depth,outer),(y+depth,r)]])
        pieces.append((rings,material,bevel))
    for r, outer, y, mat in [(.004,.303,1.283,2),(.29,.308,1.303,1),(.283,.289,1.316,3),
                             (.23,.236,1.307,3),(.186,.222,1.306,0),(.17,.185,1.308,1),
                             (.115,.12,1.306,3),(.005,.085,1.306,1)]:
        arc(r,outer,0,pi,y,.018,mat,42)
    for j in range(30):
        t = pi*(j+.5)/30
        arc(.24 if j%3==1 else .255,.278,t-.014,t+.014,1.308,.019,3)
    for j in range(10):
        t = pi*(j+.5)/10
        arc(.128,.164,t-.055,t+.055,1.307,.014,1)
    for j in range(5):
        t = pi*(j+.5)/5
        arc(.089,.112,t-.10,t+.10,1.308,.012,3)
    return part('Lock_R',pieces)

def motion(obj, side, index):
    # Smaller-radius panels travel a shorter arc and stack behind the leading edge.
    for f in range(1, 50, 2):
        u = max(0., min(1., ((f-1)/48-.047*index)/.765))
        t = u*u*u*(10+u*(-15+6*u))
        obj.rotation_euler.z = side*radians(109-index*15)*t
        obj.keyframe_insert('rotation_euler',index=2,frame=f)
    data = obj.animation_data
    track = data.nla_tracks.new()
    track.name = 'Unlock'
    track.strips.new('Unlock',1,data.action)
    data.action = None

pieces = []
def strip(a,b,y,d,z,h,m,bevel=0,n=1):
    band(pieces,1.25+y,d,a,b,z,z+h,m,bevel,n)
a,b = .002,turn+.006
strip(a,b,0,.012,1.19,1.28,0,n=6)
for z in (1.21,2.425):
    strip(a,b,-.006,.007,z,.023,1,n=6)
for x in (a+.012,b-.019):
    strip(x,x+.007,-.006,.007,1.23,1.195,1,.001)
for z,h,m in [(1.19,.042,1),(1.25,.008,3),(1.284,.014,1),(2.366,.014,1),(2.40,.008,3),(2.428,.042,1)]:
    strip(a,b,.012,.006,z,h,m,n=6)
for p in [a+.004,b-.013]:
    strip(p,p+.009,.012,.011,1.192,1.276,1,.0015)
for j in range(5):
    p = turn/2+(j-2)*.033
    h = .46-.081*abs(2-j)
    strip(p-.004,p+.004,.012,.005,1.303,h,1,.001)
    strip(p-.004,p+.004,.012,.005,2.355-h,h,1,.001)
for p in [a+.025,b-.025]:
    for z in [1.204,2.439]:
        strip(p-.005,p+.005,.018,.006,z,.012,3,.002)
panel = part('Leaf_R',pieces)
lock = dial()

# Linked meshes keep the web payload independent of how many tracks the lock has.
for side in (1,-1):
    for k in range(6):
        name = ('R' if side>0 else 'L')+str(k)
        hinge = bpy.data.objects.new('Panel_'+name,None)
        scene.collection.objects.link(hinge)
        blade = panel
        if k or side<0:
            blade = bpy.data.objects.new('Leaf_'+name,panel.data)
            scene.collection.objects.link(blade)
        blade.parent = hinge
        scale = (1.25-k*.034)/1.25
        blade.scale = (side*scale,scale,1)
        blade.rotation_euler.z = side*k*turn
        if not k:
            half = lock
            if side<0:
                half = bpy.data.objects.new('Lock_L',lock.data)
                scene.collection.objects.link(half)
                half.scale.x = -1
            half.parent = hinge
        motion(hinge,side,k)

pieces=[]
for r,w,z,h,m in [(.91,.385,1.125,.025,2),(1.27,.031,1.115,.045,1),
                    (1.27,.028,1.085,.018,3),(.928,.34,1.069,.057,2),(.925,.297,1.036,.034,1)]:
    band(pieces,r,w,0,2*pi,z,z+h,m,segments=72)
for j in range(90):
    t = j*pi/45
    band(pieces,1.298,.008,t-.005,t+.005,1.11, 1.159 if j%5==0 else 1.136,3)
for k in range(6):
    band(pieces,1.25-k*.034,.01,0,2*pi,1.15,1.195,1,segments=72)
part('Tracks',pieces)
scene.frame_set(1)
path = base.parent/'models/corridor/shutters.glb'
bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',export_animation_mode='NLA_TRACKS',
                         export_merge_animation='NLA_TRACK',export_force_sampling=True,export_yup=True)
from mathutils import Vector
def aim(o):
    o.rotation_euler = (Vector((0,0,1.73))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.42,-4.55,2.32))
scene.camera = bpy.context.object
scene.camera.data.lens = 48
aim(scene.camera)
for xyz,power,color in [((-2,-2.8,4),290,(1,.87,.65)),((2.6,-2,2),160,(.78,.9,1)),((0,1.8,4),350,(1,.77,.52))]:
    bpy.ops.object.light_add(type='AREA',location=xyz)
    lamp = bpy.context.object
    lamp.data.energy, lamp.data.size, lamp.data.color = power, 2.4, color
    aim(lamp)
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(base/'Shutters.blend'),compress=True)
