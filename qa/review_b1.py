"""Review renders for room B1 from the exported GLB (not the .blend).
Blender --background --factory-startup --python qa/review_b1.py -- [only_substring]
Poses: clip end states through the imported NLA tracks; cycle = number of B16 segments moved 14 mm toward the
viewer. Cameras: the GLB empties CAM_* and CAM_*_t at 1920 x 1080 with a 55 degree vertical field of view.
Writes qa/review/B1_*.png."""
import bpy, json, math, os, sys
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ONLY = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
F = 0.0015
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'models', 'B1.glb'))
sc = bpy.context.scene
O = bpy.data.objects
REST = {o.name: (o.location.copy(), o.rotation_quaternion.copy()) for o in O}
for o in O:
    if o.animation_data:
        o.animation_data.action = None
        for tr in o.animation_data.nla_tracks:
            for st in tr.strips:
                st.extrapolation = 'HOLD'


def pose(play=(), cycle=0.0):
    for n, (lo, q) in REST.items():
        o = O[n]
        o.location, o.rotation_quaternion = lo.copy(), q.copy()
        if o.animation_data:
            for tr in o.animation_data.nla_tracks:
                tr.mute = tr.name not in play
    sc.frame_set(400)
    for i in range(4):
        f = min(max(cycle - i, 0.0), 1.0)
        o = O[f'B16_Seg{i}']
        o.location = REST[o.name][0] + Vector((0, -14 * F * f, 0))     # glTF +Z is Blender -Y
    bpy.context.view_layer.update()


for name in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.image_settings.file_format = 'PNG'
for k, v in (('taa_render_samples', 48), ('use_raytracing', True), ('use_shadows', True)):
    try:
        setattr(sc.eevee, k, v)
    except Exception:
        pass
w = bpy.data.worlds.new('w'); w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.045, 0.047, 0.05, 1); bg.inputs['Strength'].default_value = 1.0
sc.world = w
sc.view_settings.view_transform = 'AgX'
try:
    sc.view_settings.look = 'AgX - Punchy'
except TypeError:
    pass


def light(kind, loc, energy, size, color, target):
    d = bpy.data.lights.new('l', kind); d.energy = energy; d.color = color
    if kind == 'AREA':
        d.size = size
    else:
        d.angle = size
    o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


# Room spans about 4 x 1 x 2.85 units: warm key from the upper left front, cool rim from the right, soft front fill.
light('SUN', (-3, -4, 5), 3.0, math.radians(6), (1.0, 0.94, 0.86), (0, 0, 1.0))
light('AREA', (4.0, -1.5, 2.6), 900, 2.5, (0.82, 0.9, 1.0), (0.5, 0, 1.2))
light('AREA', (0, -4.0, 2.4), 700, 4.0, (1, 1, 1), (0, 0, 1.2))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle_y = math.radians(55)
cam.data.clip_start, cam.data.clip_end = 0.004, 50


def from_empty(n):
    bpy.context.view_layer.update()
    p, t = O[n].matrix_world.translation, O[n + '_t'].matrix_world.translation
    cam.location = p
    cam.rotation_euler = (t - p).to_track_quat('-Z', 'Y').to_euler()
    return (p - t).length / F


def render(name):
    if ONLY and ONLY not in name:
        return
    sc.render.filepath = os.path.join(ROOT, 'qa', 'review', f'B1_{name}.png')
    bpy.ops.render.render(write_still=True)
    print('RENDERED', name)


pose()
from_empty('CAM_B1_s02'); render('rest_overview')
from_empty('CAM_B11_s01'); render('rest_CAM_B11_s01')
from_empty('CAM_B12_s01'); render('rest_CAM_B12_s01')
from_empty('CAM_B13_s01'); render('rest_CAM_B13_s01')
from_empty('CAM_B14_s01'); render('rest_CAM_B14_s01')
from_empty('CAM_B16_s01'); render('rest_CAM_B16_s01')
for clip, shot in (('ExtendTray', 'CAM_B11_s02'), ('RotateFilter', 'CAM_B12_s01'), ('AlignRecords', 'CAM_B13_s01'),
                   ('StallReader', 'CAM_B14_s01'), ('RestoreFeed', 'CAM_B15_s01')):
    pose((clip,))
    from_empty(shot); render(f'{clip}_end')
pose(('ExtendTray', 'RotateFilter', 'AlignRecords', 'StallReader'), 4)
from_empty('CAM_B1_s02'); render('all_end_overview')
pose(('ExtendTray', 'RestoreFeed'))
from_empty('CAM_B15_s01'); render('CAM_B15_s01_restore')
from_empty('CAM_B14_s01'); render('RestoreFeed_end_CAM_B14_s01')
beats = json.load(open(os.path.join(ROOT, 'design', 'beats', '1.json')))['beats']
state = {'cycle': 0.0}
play = ()
for i, sec in enumerate(beats):
    for j, b in enumerate(sec):
        state.update(b.get('set', {}))
        play = tuple(b.get('play', play))
        pose(play, state['cycle'])
        d = from_empty(b['cam'])
        print(f'BEAT {i}.{j} {b["cam"]} distance {d:.0f} mm state {state} play {play}')
        render(f'beat{i}{j}_{b["cam"]}')
