"""Review renders for B6 from the exported GLB.
blender -b --factory-startup --python rv6.py -- <glb> <outdir> [job ...]
Each job: name | clip spec | RT params | view. Clip spec 'CLIP:frac'. View = CAM name or a preset."""
import bpy, sys, math
from mathutils import Vector, Quaternion

a = sys.argv[sys.argv.index('--') + 1:]
glb, out, only = a[0], a[1], set(a[2:])
F = 0.002
LEVER_ROT = 8.0 / math.hypot(-66 - 20, 58 - 40)
ROLL = -24.0 / 20.0
MARKED = (1, 5, 8)

JOBS = [
    # name, clips, rt, view
    ('rest_hero', {}, {}, 'hero'),
    ('rest_front', {}, {}, 'front'),
    ('machine_rest', {}, {}, 'machine'),
    ('PressLever_mid', {'PressLever': 0.33}, {}, 'levers'),
    ('PressLever_end', {'PressLever': 1.0}, {}, 'levers'),
    ('lever2', {}, {'lever': 2}, 'levers'),
    ('step0', {}, {'step': 0}, 'paper'),
    ('step2', {}, {'step': 2}, 'paper'),
    ('step4', {}, {'step': 4, 'lever': 4}, 'machine'),
    ('FoldMargin_mid', {'FoldMargin': 0.55}, {}, 'note'),
    ('FoldMargin_end', {'FoldMargin': 1.0}, {}, 'b64'),
    ('sample0', {}, {'sample': 0}, 'tray'),
    ('sample1', {}, {'sample': 1}, 'tray'),
    ('follow0', {}, {'follow': 0}, 'rail'),
    ('follow4', {}, {'follow': 4}, 'rail'),
    ('end_hero', {'FoldMargin': 1.0}, {'sample': 1, 'lever': 4, 'step': 4, 'follow': 4}, 'hero'),
    ('CAM_B64_s01', {}, {}, 'CAM_B64_s01'),
    ('CAM_B64_s02', {'FoldMargin': 1.0}, {}, 'CAM_B64_s02'),
    ('CAM_B64_s03', {'FoldMargin': 1.0}, {}, 'CAM_B64_s03'),
    ('CAM_B62_s01', {}, {'lever': 4, 'step': 4}, 'CAM_B62_s01'),
    ('CAM_B63_s01', {}, {'lever': 4, 'step': 4}, 'CAM_B63_s01'),
    ('CAM_B61_s01', {}, {'sample': 0}, 'CAM_B61_s01'),
    ('CAM_B61_s02', {}, {'sample': 1}, 'CAM_B61_s02'),
    ('CAM_B65_s01', {}, {'follow': 0}, 'CAM_B65_s01'),
    ('CAM_B65_s02', {}, {'follow': 4}, 'CAM_B65_s02'),
    ('CAM_B65_s03', {}, {}, 'CAM_B65_s03'),
]
PRE = {'hero': ((-0.08, -0.12, 0.08), (0.2, -1.0, 0.85), 2.1), 'front': ((-0.08, -0.15, 0.1), (0, -1, 0.35), 2.1),
       'machine': ((0, 0.0, 0.26), (0.35, -1, 0.55), 1.15), 'levers': ((0, -0.13, 0.11), (0.25, -1, 0.75), 0.75),
       'paper': ((0, 0.12, 0.33), (0.15, -1, 0.3), 0.75), 'note': ((0.74, -0.2, 0.03), (0.35, -1, 0.9), 0.55),
       'b64': ((0.79, -0.02, 0.12), (0.2, -1, 0.6), 1.1), 'tray': ((-0.88, 0.1, 0.02), (0.1, -1, 1.1), 1.25),
       'rail': ((0, -0.48, 0.05), (0.1, -1, 0.6), 1.45)}

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene
obj = bpy.data.objects
for name in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.image_settings.file_format = 'PNG'
try:
    sc.eevee.taa_render_samples = 48
except Exception:
    pass
sc.view_settings.view_transform = 'Standard'
w = bpy.data.worlds.new('w'); w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.05, 0.05, 0.055, 1); bg.inputs['Strength'].default_value = 1.0
sc.world = w
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, -0.0004))
desk = bpy.context.object
dm = bpy.data.materials.new('desk'); dm.use_nodes = True
b = next(n for n in dm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
b.inputs['Base Color'].default_value = (0.045, 0.043, 0.04, 1); b.inputs['Roughness'].default_value = 0.65
desk.data.materials.append(dm)


def light(loc, energy, size, color=(1, 1, 1), tgt=(0, -0.1, 0)):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


light((-1.4, -2.4, 2.4), 140, 1.8, (1, 0.96, 0.9))
light((2.4, -1.2, 1.6), 70, 1.4, (0.9, 0.95, 1))
light((0.2, 1.8, 2.4), 50, 1.8)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle_y = math.radians(55)
cam.data.clip_start = 0.005

rest = {}
for o in obj:
    o.rotation_mode = 'QUATERNION' if o.rotation_mode == 'QUATERNION' else o.rotation_mode
    rest[o.name] = (o.location.copy(), o.rotation_quaternion.copy() if o.rotation_mode == 'QUATERNION' else o.rotation_euler.copy())


def reset():
    for o in obj:
        if o.name in rest:
            o.location = rest[o.name][0]
            if o.rotation_mode == 'QUATERNION':
                o.rotation_quaternion = rest[o.name][1]
            else:
                o.rotation_euler = rest[o.name][1]


def rotx(o, ang):
    q = Quaternion((1, 0, 0), ang)
    if o.rotation_mode == 'QUATERNION':
        o.rotation_quaternion = rest[o.name][1] @ q
    else:
        o.rotation_euler = (rest[o.name][1].to_quaternion() @ q).to_euler(o.rotation_mode)


def apply_rt(rt):
    s = rt.get('sample', 0)
    for i in MARKED:
        o = obj[f'B61_Sample{i}']
        o.location.y = rest[o.name][0].y - 76 * F * s
    lv = rt.get('lever', 0)
    for i in range(4):
        rotx(obj[f'B62_Lever{i}'], LEVER_ROT * min(1, max(0, lv - i)))
    st = rt.get('step', 0)
    o = obj['B63_Sheet']
    o.location.z = rest[o.name][0].z + 24 * F * st
    rotx(obj['B63_Roller'], ROLL * st)
    o = obj['B65_Carriage']
    o.location.x = rest[o.name][0].x + 100 * F * rt.get('follow', 0)


N = 1000


def apply_clips(spec):
    for o in obj:
        ad = o.animation_data
        if not ad:
            continue
        ad.action = None
        for tr in ad.nla_tracks:
            if tr.name in spec:
                tr.mute = False
                for st in tr.strips:
                    span = st.action_frame_end - st.action_frame_start
                    st.frame_start_ui = N - spec[tr.name] * span
                    st.extrapolation = 'HOLD'
            else:
                tr.mute = True
    sc.frame_set(N)


for name, clips, rt, view in JOBS:
    if only and name not in only:
        continue
    reset()
    apply_clips(clips)
    apply_rt(rt)
    bpy.context.view_layer.update()
    if view in PRE:
        t, d, dist = PRE[view]
        t, d = Vector(t), Vector(d).normalized()
        cam.location = t + d * dist
        tg = t
    else:
        cam.location = obj[view].matrix_world.translation
        tg = obj[view + '_t'].matrix_world.translation
    cam.rotation_euler = (tg - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f'{out}/B6_{name}.png'
    bpy.ops.render.render(write_still=True)
    print('RENDERED', name)
print('RV_OK')
