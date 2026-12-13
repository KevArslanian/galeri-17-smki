"""Review renders of models/B5.glb (imports the exported GLB, not the .blend).
Blender --background --factory-startup --python review_b5.py -- <glb> <outdir> [job ...]
Each job: name, camera empty, clips at their end, RT params (align, lens, form). 1920 x 1080, 55 deg vertical FOV."""
import bpy, sys, math
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
glb, outdir, only = args[0], args[1], set(args[2:])
F = 0.002
ALL = ['DrawHR', 'RevealRequest', 'WakeTerminal']
X_REST, X_ALIGN = [-246.0, -302.0, -268.0], -280.0
LENS = {0: 265.0, 1: -148.0, 2: -32.0, 3: 84.0}

JOBS = [
    ('rest_CAM_B5_s01', 'CAM_B5_s01', [], {}),
    ('allend_CAM_B5_s02', 'CAM_B5_s02', ALL, {}),
    ('allend_CAM_B5_s01', 'CAM_B5_s01', ALL, {'align': 1, 'lens': 1}),
    ('rest_CAM_B51_s01', 'CAM_B51_s01', [], {}),
    ('DrawHR_0.25_CAM_B51_s01', 'CAM_B51_s01', [('DrawHR', 0.25)], {}),
    ('DrawHR_0.5_CAM_B51_s01', 'CAM_B51_s01', [('DrawHR', 0.5)], {}),
    ('DrawHR_end_CAM_B51_s01', 'CAM_B51_s01', ['DrawHR'], {}),
    ('DrawHR_end_CAM_B51_s02', 'CAM_B51_s02', ['DrawHR'], {}),
    ('DrawHR_end_CAM_B51_s03', 'CAM_B51_s03', ['DrawHR'], {}),
    ('rest_CAM_B52_s01', 'CAM_B52_s01', [], {}),
    ('RevealRequest_end_CAM_B52_s01', 'CAM_B52_s01', ['RevealRequest'], {}),
    ('RevealRequest_end_CAM_B52_s02', 'CAM_B52_s02', ['RevealRequest'], {}),
    ('RevealRequest_end_CAM_B52_s03', 'CAM_B52_s03', ['RevealRequest'], {}),
    ('RevealRequest_end_form1_CAM_B52_s03', 'CAM_B52_s03', ['RevealRequest'], {'form': 1}),
    ('rest_CAM_B53_s03', 'CAM_B53_s03', [], {}),
    ('WakeTerminal_end_CAM_B53_s03', 'CAM_B53_s03', ['WakeTerminal'], {}),
    ('WakeTerminal_end_CAM_B53_s01', 'CAM_B53_s01', ['WakeTerminal'], {}),
    ('WakeTerminal_end_CAM_B53_s02', 'CAM_B53_s02', ['WakeTerminal'], {}),
    ('RT_align0_CAM_B54_s01', 'CAM_B54_s01', [], {'align': 0}),
    ('RT_align1_CAM_B54_s01', 'CAM_B54_s01', [], {'align': 1}),
    ('RT_align1_lens1_CAM_B55_s01', 'CAM_B55_s01', [], {'align': 1, 'lens': 1}),
    ('S4_beat_CAM_B55_s01', 'CAM_B55_s01', ALL, {'align': 1, 'lens': 1, 'thin': 1}),
    ('S4_beat_side_CAM_B51_s01', 'CAM_B51_s01', ALL, {'align': 1, 'lens': 1}),
    ('RT_align1_lens1_thin_CAM_B55_s01', 'CAM_B55_s01', [], {'align': 1, 'lens': 1, 'thin': 1}),
    ('RT_align1_lens2_CAM_B54_s01', 'CAM_B54_s01', [], {'align': 1, 'lens': 2}),
    ('RT_align1_lens3_CAM_B55_s01', 'CAM_B55_s01', [], {'align': 1, 'lens': 3}),
]

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene
O = bpy.data.objects
O['B55_Glass'].visible_shadow = False   # clear acrylic: no opaque shadow on the strips


def channelbag_curves(strip):
    act = strip.action
    try:
        from bpy_extras import anim_utils
        cb = anim_utils.action_get_channelbag_for_slot(act, strip.action_slot)
        return list(cb.fcurves) if cb else []
    except Exception:
        return list(act.fcurves)


TRACKS = []   # (object, track_name, fcurves, frame_start, frame_end)
for o in O:
    ad = o.animation_data
    if not ad:
        continue
    for tr in ad.nla_tracks:
        for st in tr.strips:
            fcs = channelbag_curves(st)
            lo = min(fc.range()[0] for fc in fcs)
            hi = max(fc.range()[1] for fc in fcs)
            TRACKS.append((o, tr.name, fcs, lo, hi))
        tr.mute = True
    ad.action = None
print('TRACKS', sorted({t[1] for t in TRACKS}))


def pose(play, params):
    frac = {}
    for p in play:
        if isinstance(p, tuple):
            frac[p[0]] = p[1]
        else:
            frac[p] = 1.0
    for o, name, fcs, lo, hi in TRACKS:
        f = lo + (hi - lo) * frac.get(name, 0.0)
        for fc in fcs:
            prop = o.path_resolve(fc.data_path)
            prop[fc.array_index] = fc.evaluate(f)
    a = params.get('align', 0)
    for k in range(3):
        p = min(1, max(0, (a - 0.2 * k) / 0.6))
        p = p * p * (3 - 2 * p)
        O[f'B54_Strip{k}'].location.x = (X_REST[k] + (X_ALIGN - X_REST[k]) * p) * F
    O['B55_Lens'].location.x = LENS[params.get('lens', 0)] * F
    O['B52_Form'].scale = (1, 1, 1) if params.get('form') else (0.001, 0.001, 0.001)
    # three.js treats transmission without KHR_materials_volume as thin glass (no refraction): IOR 1 approximates it
    lm = O['B55_Glass'].active_material
    next(n for n in lm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['IOR'].default_value = 1.0 if params.get('thin') else 1.49
    bpy.context.view_layer.update()


for name in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.image_settings.file_format = 'PNG'
try:
    sc.eevee.taa_render_samples = 48
    sc.eevee.use_raytracing = True
except Exception:
    pass
w = bpy.data.worlds.new('w'); w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.08, 0.08, 0.085, 1); bg.inputs['Strength'].default_value = 0.6
sc.world = w

desk = bpy.data.meshes.new('desk')
s = 4.0
desk.from_pydata([(-s, -s, -0.00005), (s, -s, -0.00005), (s, s, -0.00005), (-s, s, -0.00005)], [], [(0, 1, 2, 3)])
dm = bpy.data.materials.new('desk'); dm.use_nodes = True
b = next(n for n in dm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
b.inputs['Base Color'].default_value = (0.052, 0.047, 0.042, 1); b.inputs['Roughness'].default_value = 0.62
desk.materials.append(dm)
do = bpy.data.objects.new('desk', desk); sc.collection.objects.link(do)


def light(loc, energy, size, color, target=(0, 0, 0)):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


light((-1.6, -1.4, 2.2), 170, 1.6, (1.0, 0.95, 0.88))     # warm key, upper left
light((2.0, 0.2, 1.2), 50, 1.2, (0.86, 0.92, 1.0))       # cool edge, right
light((0.0, 2.2, 1.6), 40, 2.0, (1, 1, 1))               # back fill

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle_y = math.radians(55)
cam.data.clip_start = 0.002
cam.data.clip_end = 50

for jname, cname, play, params in JOBS:
    if only and jname not in only:
        continue
    pose(play, params)
    c = O[cname].matrix_world.translation.copy()
    t = O[cname + '_t'].matrix_world.translation.copy()
    cam.location = c
    cam.rotation_euler = (t - c).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f'{outdir}/B5_{jname}.png'
    bpy.ops.render.render(write_still=True)
    print('RENDERED', jname, 'cam-target mm', round((t - c).length / F, 1))
