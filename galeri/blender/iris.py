"""Build the hinged metal sectors below the Atrium core and exhibit turntables."""
from pathlib import Path
from math import pi, radians, sin, cos, tan
import bpy
import bmesh
from mathutils import Vector

base = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 85
scene.render.engine = 'CYCLES'
scene.cycles.samples = 6
scene.render.resolution_x, scene.render.resolution_y = 1024, 576
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new('Atrium')
scene.world.color = (.045,.046,.056)

def alloy(name, color, gloss, emission=0):
    m = bpy.data.materials.new(name)
    if not m.node_tree:
        m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color,1)
    bsdf.inputs['Metallic'].default_value = gloss
    bsdf.inputs['Roughness'].default_value = .32
    if emission:
        bsdf.inputs['Emission Color'].default_value = (*color,1)
        bsdf.inputs['Emission Strength'].default_value = emission
    return m

materials = [alloy('Graphite',(.037,.046,.055),.69),alloy('Titanium',(.43,.44,.47),.89),
             alloy('Oxide',(.56,.071,.016),.55),alloy('Filament',(1,.27,.035),.26,2.3)]
bm = bmesh.new()
count, axis = 24, 2.39
def width(x):
    return tan(pi/count)*(axis+x)-.021

def block(u,v,x,y,z,h,index,bevel=0):
    paths = []
    for level in (z,z+h):
        paths.append([bm.verts.new((a,b*width(a),level)) for a,b in ((u,x),(v,x),(v,y),(u,y))])
    p,q=paths
    edges = set()
    for face in [p[::-1],q]+[[p[i-1],p[i],q[i],q[i-1]] for i in range(4)]:
        f=bm.faces.new(face)
        f.material_index=index
        edges.update(f.edges)
    if bevel:
        bmesh.ops.bevel(bm,geom=list(edges),offset=bevel,segments=1,affect='EDGES',material=index)

# A split fork leaves the floor visible through the centre of each sector.
block(.01,.46,-.98,.98,-.115,.115,0,.014)
block(.045,.124,-.83,.83,0,.032,1,.008)
block(.16,.187,-.76,.76,0,.013,3)
for s in (-1,1):
    def rail(a,b,l,r,z,h,m,bevel=0):
        block(a,b,*sorted([l*s,r*s]),z,h,m,bevel)
    rail(.426,1.94,.21,.96,-.091,.096,0,.011)
    rail(.45,1.94,.89,.97,.005,.012,1)
    rail(.44,1.95,.36,.42,.005,.012,3)
    rail(.44,1.89,.41,.53,.006,.014,2)
    rail(.28,.58,.68,.83,.009,.032,1,.006)
    for j in range(9):
        u=1.08+.078*j
        rail(u,u+.022,.58,.84 if j%3==0 else .72,.005,.014,1)
block(1.86,1.999,-.94,.94,-.114,.102,1,.013)
block(1.78,1.958,-.21,.21,-.018,.042,0,.007)
block(1.81,1.89,-.109,.109,.024,.009,3)
block(.49,1.63,-.081,.081,-.045,.055,1,.008)
block(.56,1.54,-.04,.04,.01,.01,3)

mesh=bpy.data.meshes.new('Sector')
bm.to_mesh(mesh)
bm.free()
for m in materials:
    mesh.materials.append(m)

for i in range(count):
    theta=2*pi*i/count
    leaf=bpy.data.objects.new('Sector_%02d'%i,mesh)
    scene.collection.objects.link(leaf)
    leaf.location=(axis*cos(theta),axis*sin(theta),.118)
    leaf.rotation_euler.z=theta
    # Opposing pairs arrive together, with the first pair opening toward the camera.
    for f in range(1,86,3):
        u=max(0,min(1,((f-1)/84-.032*((i+6)%12))/.648))
        bend=1-u**3*(10+u*(-15+6*u))
        leaf.rotation_euler.y=-radians(86)*bend
        leaf.keyframe_insert('rotation_euler',index=1,frame=f)
    data=leaf.animation_data
    track=data.nla_tracks.new()
    track.name='Deploy'
    track.strips.new('Deploy',1,data.action)
    data.action=None

scene.frame_set(1)
bpy.ops.export_scene.gltf(filepath=str(base.parents[1]/'models/Iris.glb'),export_format='GLB',
                         export_animation_mode='NLA_TRACKS',export_merge_animation='NLA_TRACK',
                         export_force_sampling=True,export_yup=True)

def aim(obj):
    obj.rotation_euler=(Vector((0,0,1))-obj.location).to_track_quat('-Z','Y').to_euler()

bpy.ops.object.camera_add(location=(5,-9.5,6.35))
scene.camera=bpy.context.object
scene.camera.data.lens=39
aim(scene.camera)
for xyz,power,color in [((-4,-4,5),820,(.8,.92,1)),((2,3,4),890,(1,.41,.22)),((0,-1,7),580,(1,.9,.81))]:
    bpy.ops.object.light_add(type='AREA',location=xyz)
    bulb=bpy.context.object
    bulb.data.energy,bulb.data.size,bulb.data.color=power,4.3,color
    aim(bulb)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(base/'Iris.blend'),compress=True)
