"""Review stills rendered from the exported GLBs (re-imported), not from the build scene.

/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python galeri/blender/corridor_review.py -- a b c

a: facade from the corridor, camera (0, -3.82, 1.61) looking along +y, neighbours at x = +-5.6
b: close-up 40 cm in front of DOOR_L
c: room from (0, 1.38, 1.955) looking at the podium (0, 3.64, 1.4)
Lighting copies the browser: a soft environment, one soft skylight, the sconce lamps and a lamp that travels with
the camera. No hard key light, so the detail has to come from geometry, bevels and baked occlusion.
"""
import bpy, math, os, sys
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import corridor_lib as L


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def camera(loc, look, vfov):
    c = bpy.data.cameras.new('cam')
    c.sensor_fit, c.lens_unit, c.angle, c.clip_start = 'VERTICAL', 'FOV', math.radians(vfov), .02
    o = link(bpy.data.objects.new('cam', c))
    o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = o
    return o


def lamp(kind, loc, energy, color, size=.05, rot=None):
    d = bpy.data.lights.new('l', kind)
    d.energy, d.color = energy, L.hexl(color)
    if kind == 'AREA':
        d.shape, d.size = 'DISK', size
    else:
        d.shadow_soft_size = size
    o = link(bpy.data.objects.new('l', d))
    o.location = loc
    if rot:
        o.rotation_euler = rot
    return o


def import_glb(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    return [o for o in bpy.data.objects if o not in before]


def tex_plane(name, tname, x0, x1, y0, y1, z):
    me = bpy.data.meshes.new(name)
    me.from_pydata([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name='UVMap')
    s = L.SCALE[tname]
    for i, l in enumerate(me.loops):
        co = me.vertices[l.vertex_index].co
        uv.data[i].uv = (co.x / s, co.y / s)
    m = bpy.data.materials.new(name)
    g = L.NG(m)
    bsdf = next(n for n in g.nodes if n.type == 'BSDF_PRINCIPLED')
    for kind, sock in (('albedo', 'Base Color'), ('rough', 'Roughness'), ('normal', None)):
        im = g.n('ShaderNodeTexImage')
        im.image = bpy.data.images.load(os.path.join(L.TEX, '%s_%s.jpg' % (tname, kind)))
        if kind != 'albedo':
            im.image.colorspace_settings.name = 'Non-Color'
        if sock:
            g.links.new(im.outputs['Color'], bsdf.inputs[sock])
        else:
            nm = g.n('ShaderNodeNormalMap')
            g.links.new(im.outputs['Color'], nm.inputs['Color'])
            g.links.new(nm.outputs[0], bsdf.inputs['Normal'])
    me.materials.append(m)
    return link(bpy.data.objects.new(name, me))


def setup(world=.55):
    L.clean_scene()
    sc = L.cycles(samples=64, threads=3)
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 1280, 720
    sc.render.film_transparent = False
    sc.view_settings.view_transform = 'AgX'
    sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True
    bg = next(n for n in sc.world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value = (*L.hexl('7a6a58'), 1)
    bg.inputs['Strength'].default_value = world
    return sc


def render(sc, tag):
    sc.render.filepath = os.path.join(L.REVIEW, 'corridor_%s.png' % tag)
    bpy.ops.render.render(write_still=True)
    print('REVIEW', sc.render.filepath)


def corridor_scene():
    sc = setup()
    objs = import_glb(os.path.join(L.OUT, 'facade.glb'))
    for dx in (-5.6, 5.6):
        for o in objs:
            if o.type == 'MESH':
                c = link(bpy.data.objects.new(o.name + '_n', o.data))
                c.matrix_world = o.matrix_world
                c.location.x += dx
    tex_plane('floor', 'floor', -8.4, 8.4, -6.6, 0, 0)
    tex_plane('ceil', 'basalt', -8.4, 8.4, -6.6, 0, 6.0).rotation_euler.x = 0
    for dx in (-5.6, 0, 5.6):
        lamp('POINT', (1.815 + dx, -.67, 1.87), 18, 'ffb86e', .04)
        lamp('AREA', (dx, -3.3, 5.85), 420, 'e6efff', 3.6)
    return sc


def main():
    tags = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['a', 'b', 'c']
    if 'a' in tags or 'b' in tags:
        sc = corridor_scene()
        if 'a' in tags:
            c = camera((0, -3.82, 1.61), (0, 0, 1.61), 65)
            f = lamp('POINT', (0, -3.6, 1.95), 35, 'ffdaa0', .2)
            render(sc, 'a')
            bpy.data.objects.remove(c)
            bpy.data.objects.remove(f)
        if 'b' in tags:
            # 40 cm in front of the leaf face (y = -0.012), aimed across the meeting stile, pull bar and lock rail
            camera((-.72, -.41, 1.36), (-.33, -.03, 1.14), 55)
            lamp('POINT', (-.6, -.6, 1.75), 12, 'ffdaa0', .15)
            render(sc, 'b')
    if 'd' in tags:  # doors slid open as the gallery does: nothing of the leaves may show in the wall pocket
        sc = corridor_scene()
        sc.cycles.samples = 24
        for o in bpy.data.objects:
            if o.name.startswith('DOOR_L'):
                o.location.x -= 1.119
            if o.name.startswith('DOOR_R'):
                o.location.x += 1.119
        import_glb(os.path.join(L.OUT, 'salon.glb'))
        camera((.9, -2.6, 1.5), (-.4, 0, 1.4), 65)
        lamp('POINT', (0, -2.4, 1.95), 35, 'ffdaa0', .2)
        lamp('AREA', (0, 3.62, 3.83), 260, 'ffe2b5', 2.0)
        render(sc, 'd')
    if 'c' in tags:
        sc = setup(.45)
        import_glb(os.path.join(L.OUT, 'salon.glb'))
        import_glb(os.path.join(L.OUT, 'facade.glb'))
        camera((0, 1.38, 1.955), (0, 3.64, 1.4), 65)
        lamp('AREA', (0, 3.62, 3.83), 260, 'ffe2b5', 2.0)
        lamp('POINT', (0, 1.2, 2.25), 35, 'ffdaa0', .2)
        render(sc, 'c')


main()
