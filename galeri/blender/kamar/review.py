"""Review stills of KAMAR.glb, rendered from the re-imported GLB (not the build scene) in EEVEE, which honours the
single-sided walls the way the browser does.

/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python galeri/blender/kamar/review.py [-- a b c d]

Cameras are three.js positions with a vertical field of view of 21 degrees (16:9, 1280 x 720):
  a  (29.25, 27.86, 35.40) -> (0, -1.5, 4)    the far corner the page flies in from
  b  (14.6, 13.2, 19.7)    -> (0, -0.8, 2)    halfway
  c  (0, 3, 3)             -> (0, 0.1, 0)     reading view
  d  (-3, 10.5, 42)       -> (3.6, 3.4, 2)    the bed and the window wall with the moon, seen through the
                                               front wall, which is culled from outside
Lights copy the page (galeri/etika.htm): hemisphere sky #9c8774 over ground #140d08, the ceiling point light and the
cool window light without shadows, the warm desk spot with shadows. Stand-ins for what stays in code: the walnut desk
plane at y = 0 and a closed book. The fan head is turned to face the room (rotation.y = pi/2, as the page does), the
clock shows 21.47.
"""
import bpy, math, os, sys
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L

TB = L.TB


def B(p):
    return TB @ Vector(p)


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def camera(pos, look, name='cam'):
    c = bpy.data.cameras.new(name)
    c.sensor_fit, c.lens_unit, c.angle = 'VERTICAL', 'FOV', math.radians(21)
    c.clip_start, c.clip_end = 0.05, 400
    o = link(bpy.data.objects.new(name, c))
    o.location = B(pos)
    o.rotation_euler = (B(look) - B(pos)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = o
    return o


def light(kind, pos, energy, col, shadow, size=0.1, target=None, spot=None):
    d = bpy.data.lights.new(kind, kind)
    d.energy = energy
    d.color = L.C(col)
    d.use_shadow = shadow
    if kind != 'SUN':
        d.shadow_soft_size = size
    if spot:
        d.spot_size, d.spot_blend = spot
    o = link(bpy.data.objects.new(kind, d))
    o.location = B(pos)
    if target is not None:
        o.rotation_euler = (B(target) - B(pos)).to_track_quat('-Z', 'Y').to_euler()
    return o


def setup():
    L.clean_scene()
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE'
    sc.eevee.taa_render_samples = 64
    for k, v in (('use_shadows', True), ('use_raytracing', True)):
        try:
            setattr(sc.eevee, k, v)
        except AttributeError:
            pass
    sc.render.resolution_x, sc.render.resolution_y = 1280, 720
    for vt in ('ACES 1.3', 'AgX'):
        try:
            sc.view_settings.view_transform = vt
            break
        except TypeError:
            continue
    sc.view_settings.exposure = math.log2(1.05)
    sc.render.image_settings.file_format = 'PNG'
    w = bpy.data.worlds.new('w')
    sc.world = w
    w.use_nodes = True
    g = L.NG(w)
    for n in list(g.nodes):
        g.nodes.remove(n)
    out = g.n('ShaderNodeOutputWorld')
    tc = g.n('ShaderNodeTexCoord')
    sep = g.n('ShaderNodeSeparateXYZ')
    g.link(tc.outputs['Generated'], sep.inputs[0])
    f = g.n('ShaderNodeMapRange')
    g.link(sep.outputs[2], f.inputs[0])
    f.inputs['From Min'].default_value, f.inputs['From Max'].default_value = -1.0, 1.0
    hemi = g.mixc(f.outputs[0], L.C('#140d08'), L.C('#9c8774'))
    bg = g.n('ShaderNodeBackground')
    g.link(hemi, bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 0.55 / math.pi
    dark = g.n('ShaderNodeBackground')
    dark.inputs['Color'].default_value = (*L.C('#120d0a'), 1)
    lp = g.n('ShaderNodeLightPath')
    mix = g.n('ShaderNodeMixShader')
    g.link(lp.outputs['Is Camera Ray'], mix.inputs[0])
    g.link(bg.outputs[0], mix.inputs[1])
    g.link(dark.outputs[0], mix.inputs[2])
    g.link(mix.outputs[0], out.inputs['Surface'])
    return sc


def import_glb():
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=L.GLB)
    objs = [o for o in bpy.data.objects if o not in before]
    for m in bpy.data.materials:
        if m.name in ('WALLS', 'FLOOR'):
            print('CULLING', m.name, m.use_backface_culling)
    return {o.name: o for o in objs}


def stand_ins():
    """What the page draws in code: the walnut desk plane and the closed book."""
    me = bpy.data.meshes.new('deskplane')
    me.from_pydata([tuple(B(p)) for p in ((-4.5, 0, 2.8), (4.5, 0, 2.8), (4.5, 0, -2.8), (-4.5, 0, -2.8))], [], [(0, 1, 2, 3)])
    m = bpy.data.materials.new('deskplane')
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*L.C('#5c3a24'), 1)
    b.inputs['Roughness'].default_value = 0.58
    me.materials.append(m)
    link(bpy.data.objects.new('deskplane', me))
    me = bpy.data.meshes.new('book')
    import bmesh
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=(1.1, 1.45, 0.1), verts=bm.verts)
    bmesh.ops.translate(bm, vec=tuple(B((0.55, 0.05, 0.0))), verts=bm.verts)
    bm.to_mesh(me)
    m = bpy.data.materials.new('book')
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*L.C('#7a3326'), 1)
    me.materials.append(m)
    link(bpy.data.objects.new('book', me))


def pose(objs):
    # three rotation.y about +Y is a Blender rotation about +Z; rotation.z about +Z is a Blender rotation about -Y
    objs['FAN_HEAD'].rotation_mode = 'XYZ'
    objs['FAN_HEAD'].rotation_euler = (0, 0, math.pi / 2)
    h, m, s = 21, 47, 20
    for n, ang in (('CLOCK_H', -((h % 12) + m / 60) / 12 * 2 * math.pi), ('CLOCK_M', -(m + s / 60) / 60 * 2 * math.pi),
                   ('CLOCK_S', -s / 60 * 2 * math.pi)):
        o = objs[n]
        o.rotation_mode = 'QUATERNION'
        o.rotation_quaternion = (TB.to_3x3() @ Matrix.Rotation(ang, 3, 'Z') @ TB.to_3x3().inverted()).to_quaternion()


VIEWS = {
    'a': ((29.25, 27.86, 35.40), (0, -1.5, 4)),
    'b': ((14.6, 13.2, 19.7), (0, -0.8, 2)),
    'c': ((0, 3, 3), (0, 0.1, 0)),
    'd': ((-3, 10.5, 42), (3.6, 3.4, 2)),
}


def main():
    tags = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else list(VIEWS)
    sc = setup()
    objs = import_glb()
    stand_ins()
    pose(objs)
    # page lights; the page's ceiling light decays as d^1.6, roughly 2.5x inverse square at the room's distances
    light('POINT', (-5, 13.6 - 2.2, 8), 4 * math.pi * 140 * 2.5, '#ffe0bd', False, size=0.5)
    light('SPOT', (-1.3, 2.55, -1.05), 4 * math.pi * 62, '#ffd2a0', True, size=0.08, target=(0.15, 0, 0.15),
          spot=(2 * 0.66, 0.72))
    light('SUN', (4, 3, 3), 0.35, '#9db4d8', False, target=(0, 0, 0))
    light('POINT', (0, 0.5, 0.9), 4 * math.pi * 1.2, '#ffb070', False, size=0.2)
    for t in tags:
        pos, look = VIEWS[t]
        cam = camera(pos, look, 'cam_' + t)
        sc.render.filepath = os.path.join(L.REVIEW, 'kamar_%s.png' % t)
        bpy.ops.render.render(write_still=True)
        print('REVIEW', sc.render.filepath)


main()
