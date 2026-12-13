"""Review renders of models/B2.glb through its own camera empties (1920 x 1080, 55 deg vertical field of view).
Blender --background --factory-startup --python studio/review_b2.py -- [shot names ...]
Imports the exported GLB (what the runtime receives), then poses the RT nodes exactly as studio/build/B2.json
notes describe (a, b, clause) and the UnfoldScale clip, and writes qa/review/B2_<name>.png."""
import math
import os
import sys
import bpy
from mathutils import Quaternion, Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = 0.002
LIK = [1, 2, 4, 8, 10]
IMP = [1, 10, 50, 100, 200]
NEEDLE = [60.0, 20.0, -20.0, -60.0]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 100
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'models', 'B2.glb'))
O = bpy.data.objects
rest = {o.name: (o.location.copy(), o.rotation_quaternion.copy()) for o in O if o.name.startswith(('B21_Cell', 'B22_', 'B23_', 'B24_', 'B26_Layer'))}
for o in O:
    if o.type == 'EMPTY' and o.name.startswith('CAM_'):
        o.hide_render = True
span = 0
for o in O:
    ad = o.animation_data
    if ad and ad.action:
        span = max(span, ad.action.frame_range[1])
    if ad:
        for tr in ad.nla_tracks:
            for st in tr.strips:
                span = max(span, st.frame_end)
print('CLIP_SPAN_FRAMES', span)


def category(s):
    return 0 if s <= 50 else 1 if s <= 200 else 2 if s <= 500 else 3


def pose(a=0, b=0, clause=0, clip=0.0):
    for r in range(5):
        for c in range(5):
            o = O[f'B21_Cell_r{r}c{c}']
            p, q = rest[o.name]
            o.location = p + Vector((0, 0, 6 * F * max(0.0, 1 - math.hypot(r - a, c - b))))
    O['B22_Slider'].location = rest['B22_Slider'][0] + Vector((0, 46 * F * a, 0))
    O['B23_Slider'].location = rest['B23_Slider'][0] + Vector((46 * F * b, 0, 0))
    k = category(LIK[round(a)] * IMP[round(b)])
    O['B24_Needle'].rotation_quaternion = Quaternion((0, 0, 1), math.radians(NEEDLE[k]))
    w = lambda n: max(0.0, 1 - abs(clause - n))
    for n in range(4, 11):
        o = O[f'B26_Layer{n}']
        p, q = rest[o.name]
        o.location = p + q @ Vector((0, 0, 110 * F * w(n)))
        o.rotation_quaternion = q @ Quaternion((1, 0, 0), math.radians(6 * (w(n + 1) - w(n - 1))))
    sc.frame_set(int(round(clip * span)))
    bpy.context.view_layer.update()


# Studio: dark desk, warm key from the front left, cool fill from the right, soft top light ------------------
for name in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.image_settings.file_format = 'PNG'
try:
    sc.eevee.taa_render_samples = 64
    sc.eevee.use_raytracing = True
except Exception:
    pass
sc.view_settings.view_transform = 'Standard'
world = bpy.data.worlds.new('w')
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.010, 0.009, 0.008, 1)
bg.inputs['Strength'].default_value = 1.0
sc.world = world
desk_m = bpy.data.materials.new('desk')
desk_m.use_nodes = True
bs = next(n for n in desk_m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
bs.inputs['Base Color'].default_value = (0.036, 0.032, 0.029, 1)
bs.inputs['Roughness'].default_value = 0.62
bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, -0.00004))
bpy.context.active_object.data.materials.append(desk_m)
centre = Vector((0.0, 0.0, 0.05))


def light(loc, energy, size, color):
    d = bpy.data.lights.new('l', 'AREA')
    d.energy, d.size, d.color = energy, size, color
    o = bpy.data.objects.new('l', d)
    sc.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (centre - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


light((-1.3, -1.5, 1.7), 70, 1.4, (1.0, 0.95, 0.88))
light((1.6, -0.4, 1.0), 22, 1.0, (0.88, 0.93, 1.0))
light((0.2, 1.4, 1.8), 30, 1.6, (1.0, 1.0, 1.0))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle = math.radians(55)
cam.data.clip_start, cam.data.clip_end = 0.002, 50


def shoot(out, shot, **state):
    pose(**state)
    c = O[f'CAM_{shot}'].matrix_world.translation
    t = O[f'CAM_{shot}_t'].matrix_world.translation
    cam.location = c
    cam.rotation_euler = (t - c).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(ROOT, 'qa', 'review', f'B2_{out}.png')
    bpy.ops.render.render(write_still=True)
    print('SHOT', out, 'distance', round((c - t).length / F, 1), 'mm')


PLAN = [
    ('rest_overview', 'B2_s01', {}),
    ('UnfoldScale_1.0_overview', 'B2_s01', {'clip': 1.0}),
    ('CAM_B21_s01_a3b1', 'B21_s01', {'a': 3, 'b': 1}),
    ('CAM_B21_s02', 'B21_s02', {}),
    ('CAM_B21_s03', 'B21_s03', {}),
    ('CAM_B22_s01_a0', 'B22_s01', {}),
    ('CAM_B22_s01_a3', 'B22_s01', {'a': 3, 'b': 1}),
    ('CAM_B23_s01_b0', 'B23_s01', {}),
    ('CAM_B23_s01_b4', 'B23_s01', {'b': 4}),
    ('CAM_B24_s01_low_a0b2', 'B24_s01', {'a': 0, 'b': 2}),
    ('CAM_B24_s01_medium_a3b1', 'B24_s01', {'a': 3, 'b': 1}),
    ('CAM_B24_s01_high_a4b2', 'B24_s01', {'a': 4, 'b': 2}),
    ('CAM_B24_s01_veryhigh_a4b4', 'B24_s01', {'a': 4, 'b': 4}),
    ('CAM_B25_s01_rest', 'B25_s01', {'clip': 0.0}),
    ('CAM_B25_s01_0.5', 'B25_s01', {'clip': 0.5}),
    ('CAM_B25_s01_end', 'B25_s01', {'clip': 1.0}),
    ('CAM_B26_s01_clause6', 'B26_s01', {'clause': 6}),
    ('CAM_B26_s01_rest', 'B26_s01', {}),
    ('CAM_B26_s02_clause6', 'B26_s02', {'clause': 6}),
    ('CAM_B26_s03_clause6', 'B26_s03', {'clause': 6}),
]
only = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
for out, shot, state in PLAN:
    if not only or any(k in out for k in only):
        shoot(out, shot, **state)
