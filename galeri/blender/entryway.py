"""Render the gallery entrance for the loading screen with Blender in background mode."""
from math import cos, sin, pi
from pathlib import Path
import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 4
scene.render.resolution_x = scene.render.resolution_y = 1152
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.world = bpy.data.worlds.new('Evening')
scene.world.color = (.06, .045, .04)
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'

def finish(name, rgb, metallic=.65, rough=.3, light=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    s = m.node_tree.nodes.get('Principled BSDF').inputs
    s['Base Color'].default_value = (*rgb, 1)
    s['Roughness'].default_value = rough
    s['Metallic'].default_value = metallic
    if light:
        s['Emission Color'].default_value = (*rgb, 1)
        s['Emission Strength'].default_value = light
    return m

brass = finish('Gilding', (.78,.414,.108), .84, .245)
pale = finish('Champagne', (.97,.69,.31), .8, .22)
dark = finish('Bronze', (.124,.052,.016), .88)
black = finish('Obsidian', (.012,.014,.015), .42)
green = finish('Malachite', (.007,.085,.059), .22, .47)
red = finish('Vermilion', (.19,.019,.008), .22, .46)
lit = finish('Filament', (1,.49,.125), 0, .3, 4)
em = finish('Skylight', (1,.65,.32), 0, .3, 8)

def part(o, m, edge):
    o.data.materials.append(m)
    if edge:
        mod = o.modifiers.new('Chamfer', 'BEVEL')
        mod.width = edge
        mod.segments = 2
        mod.harden_normals = True
    return o

def box(m, x, z, w, h, y, depth=.08, edge=.009, rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x,y,z))
    o = bpy.context.object
    o.scale = (w,depth,h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.rotation_euler.y = rot
    return part(o, m, edge)

def ring(m, r, width, y, depth=.08, arc=pi, z=2.4):
    verts, faces = [], []
    for i in range(145):
        a = arc*i/144
        verts += [(s*cos(a),d,z+s*sin(a)) for s,d in
                  [(r,y),(r-width,y),(r-width,y+depth),(r,y+depth)]]
        if i:
            for k in range(4):
                p = 4*i+k
                q = 4*i+(k+1)%4
                faces.append((p-4,q-4,q,p))
    me = bpy.data.meshes.new('Moulding')
    me.from_pydata(verts, [], faces)
    me.update()
    o = bpy.data.objects.new('Moulding',me)
    scene.collection.objects.link(o)
    return part(o,m,.006)

ring(black,2.29,2.29,.06)
for r,w,y,m in [(2.32,.073,-.12,dark),(2.25,.034,-.17,pale),(2.16,.011,-.12,lit),
                (2.07,.094,-.14,brass),(1.95,.03,-.17,pale),(1.82,.012,-.13,brass),
                (1.64,.064,-.14,brass),(1.55,.017,-.16,lit),(1.34,.025,-.15,pale),(.55,.1,-.13,brass),(.33,.027,-.14,lit)]:
    ring(m,r,w,y)
for i in range(1,72):
    a = pi*i/72
    for r,h,w,m in [(2.118,.085 if i%3==0 else .04,.012,pale),(1.795,.28,.04 if i%3==0 else .016,brass),
                    (.987,1.08,.036 if i%4==0 else .009,pale if i%4==0 else dark)]:
        box(m,r*cos(a),2.4+r*sin(a),w,h,-.053,.046,.003,pi/2-a)
for side,colour in [(-1,green),(1,red)]:
    x = .8*side
    box(colour,x,0,1.599,4.8,.08,.15,.021)
    for j in range(21):
        box(black,x+(j-10)*.069,0,.024,4.4,-.014,.027,.005)
    for z,h in [(0,3.10),(1.998,.59),(-1.998,.59)]:
        for w,pad,y,m in [(1.39,.15,-.04,brass),(1.33,.09,-.079,dark),(1.24,0,-.113,colour),
                         (1.115,-.142,-.143,pale),(1.093,-.164,-.15,colour)]:
            box(m,x,z,w,h+pad,y,.059,.01)
        for j in [-1,1]:
            box(pale,x,z+j*(h/2-.189),.115,.115,-.193,.05,.014,pi/4)
    for j in range(8):
        for end in (-1,1):
            h = .145+.089*j
            box(brass,x+side*(.461-j*.056),end*(1.397-h*.5),.013,h,-.186,.02,.003)
    for s in (-1,1):
        box(pale,x+.758*s,0,.032,4.8,-.074)
        box(dark,x+.725*s,0,.018,4.8,-.062)
    box(brass,side*.315,-.14,.096,.912,-.205,.08,.024)
    box(pale,side*.315,-.14,.044,.765,-.276,.16,.016)
    box(lit,side*.014,0,.018,4.799,-.16,.021,.002)
    box(black,side*1.945,0,.69,4.8,.0,.24,.01)
    for j in range(11):
        box(brass if j%2==0 else dark,side*(1.68+.051*j),0,.034,4.18,-.137,.066)
    for r,w,m in [(1.63,.06,pale),(2.25,.023,lit),(2.314,.08,brass)]:
        box(m,side*r,0,w,4.8,-.15)
    for s in (-1,1):
        for z,width,h,y,m in [(2.32,.944,.114,-.26,brass),(2.192,.844,.143,-.219,dark),(2.101,.844,.036,-.27,pale),(2.04,.73,.062,-.24,brass)]:
            box(m,side*1.97,s*z,width,h,y,.14)
    box(dark,side*1.94,0,.191,1.44,-.246,.27,.045)
    box(em,side*1.94,0,.075,1.218,-.395,.12,.026)
    for j in range(20):
        box(dark,side*(2.42+j*.105),0,.052,5.58-j*.158,.42+j*.115,.25,.016)
box(brass,0,2.447,3.22,.083,-.231,.15)
box(lit,0,2.405,3.22,.011,-.313)
for i in range(4):
    box(black,0,-2.49-.157*i,5.26+i*.51,.175,-.15-i*.19,.75,.024)
    box(brass,0,-2.44-.157*i,5.26+i*.51,.034,-.533-i*.19,.06)

def aim(o,target=(0,0,0)):
    o.rotation_euler = (Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def light(p,energy,size,rgb):
    bpy.ops.object.light_add(type='AREA', location=p)
    o = bpy.context.object
    o.data.energy,o.data.size,o.data.color = energy,size,rgb
    aim(o)

light((-3.7,-4,5.4),490,3,(1,.84,.64))
light((3,-3,1.6),228,2,(1,.66,.4))
light((.2,-7,.2),70,3,(1,.92,.76))
light((0,-2,-3.8),84,3,(1,.57,.29))
bpy.ops.object.camera_add(location=(0,-14,0))
scene.camera = bpy.context.object
aim(scene.camera)
scene.camera.data.type = 'ORTHO'
# The leaves occupy the central third of the frame and half its height. The web hinges use this projection.
scene.camera.data.ortho_scale = 9.6
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.quality = 89
scene.render.filepath = str(Path(__file__).resolve().parents[1]/'models/corridor/entryway.webp')
bpy.ops.render.render(write_still=True)
