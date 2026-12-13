"""Review renders of models/B7.glb through its own camera empties (what js/rig.js and world/atrium.js will frame).
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python studio/review_b7.py -- [NAME ...]
Every shot: 1920 x 1080, 55 deg vertical field of view, clips of the shot held at their end, the js/rig.js slot pose
(+0.05 units up, +0.34 rad about X) applied for doc >= 0. Writes qa/review/B7_<NAME>.png. With no NAME, renders all."""
import bpy, json, math, os, sys
from mathutils import Vector, Quaternion

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'qa', 'review')
want = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []

ZT = ['InspectAccess', 'InspectAsset', 'InspectHR', 'InspectRoom', 'InspectEndpoint', 'InspectLog', 'InspectBackup', 'InspectNetwork']
beats = json.load(open(os.path.join(ROOT, 'design', 'beats', '7.json')))['beats']
shots = {}   # name -> (camera, play, doc, note)
for i, row in enumerate(beats):
    for j, b in enumerate(row):
        shots.setdefault(b['cam'], (b['cam'], b.get('play', []), b.get('set', {}).get('doc', -1), []))[3].append(f'{i}.{j}')
for k, t in enumerate(ZT):
    shots.setdefault(f'CAM_Z0{k + 1}_s01', (f'CAM_Z0{k + 1}_s01', ['UnfoldCampus', t], -1, []))
for i in range(4):
    shots.setdefault(f'CAM_B72_s0{i + 2}', (f'CAM_B72_s0{i + 2}', ['UnfoldCampus'], i, []))
shots.setdefault('CAM_B74_s02', ('CAM_B74_s02', ['UnfoldCampus'], -1, []))
# Whole-desk views: rest, UnfoldCampus end, and the workpaper page in mid curl (TurnWorkpaper at 45 %).
shots['overview_rest'] = ('overview', [], -1, [])
shots['overview_end'] = ('overview', ['UnfoldCampus'], -1, [])
shots['TurnWorkpaper_mid'] = ('side_wp', [('TurnWorkpaper', 0.45)], -1, [])

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'models', 'B7.glb'))
sc = bpy.context.scene
O = bpy.data.objects

tracks = []
for o in O:
    ad = o.animation_data
    if not ad:
        continue
    ad.action = None
    for tr in ad.nla_tracks:
        for st in tr.strips:
            st.extrapolation = 'HOLD'
        tracks.append((o, tr))
span = {tr.name: max(st.frame_end for st in tr.strips) for _, tr in tracks}
rest = {n: (O[n].location.copy(), O[n].rotation_quaternion.copy()) for n in [f'B72_Slot{i}' for i in range(4)]}
for n in rest:
    O[n].rotation_mode = 'QUATERNION'


def pose(play, doc):
    """play: clip names (held at end) or (name, fraction) pairs. Other clips stay at rest (muted)."""
    frac = {p if isinstance(p, str) else p[0]: (1.0 if isinstance(p, str) else p[1]) for p in play}
    # Every clip starts at the rest pose, so frame 0 with all tracks live restores rest; a muted track then keeps it.
    for o, tr in tracks:
        tr.mute = False
    sc.frame_set(0)
    for o, tr in tracks:
        tr.mute = tr.name not in frac
    partial = [n for n, f in frac.items() if f < 1.0]
    # One partial clip at a time: evaluate at its fraction; complete clips hold their end through HOLD extrapolation.
    sc.frame_set(int(round(frac[partial[0]] * span[partial[0]])) if partial else 10000)
    for i in range(4):
        o = O[f'B72_Slot{i}']
        a = max(0.0, 1.0 - abs(i - doc))
        p, q = rest[o.name]
        o.location = p + Vector((0, 0, 0.05 * a))
        o.rotation_quaternion = q @ Quaternion((1, 0, 0), 0.34 * a)
    bpy.context.view_layer.update()


for name in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'Standard'
try:
    sc.eevee.taa_render_samples = 48
except Exception:
    pass
w = bpy.data.worlds.new('w')
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.05, 0.052, 0.055, 1)
bg.inputs['Strength'].default_value = 1.0
sc.world = w
# Desk surface under the board.
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, -0.0003))
desk = bpy.context.active_object
dm = bpy.data.materials.new('desk')
dm.use_nodes = True
pb = next(n for n in dm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
pb.inputs['Base Color'].default_value = (0.045, 0.046, 0.048, 1)
pb.inputs['Roughness'].default_value = 0.8
desk.data.materials.append(dm)


def sun(direction, energy, angle, color=(1, 1, 1)):
    d = bpy.data.lights.new('sun', 'SUN')
    d.energy, d.angle, d.color = energy, math.radians(angle), color
    o = bpy.data.objects.new('sun', d)
    sc.collection.objects.link(o)
    o.rotation_euler = (-Vector(direction)).to_track_quat('-Z', 'Y').to_euler()


# Raking key from the front left (the room notes), cool fill from the right, soft top light.
sun((-0.5, -0.5, 0.8), 3.2, 6, (1, 0.97, 0.92))
sun((0.9, -0.2, 0.6), 1.0, 20, (0.9, 0.95, 1))
sun((0.0, 0.3, 1.0), 0.9, 40)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.sensor_height = 24.0
cam.data.lens = 12.0 / math.tan(math.radians(27.5))
cam.data.clip_start = 0.002
cam.data.clip_end = 40


def place(c, t):
    cam.location = c
    cam.rotation_euler = (t - c).to_track_quat('-Z', 'Y').to_euler()


bpy.context.view_layer.update()
log = []
for key, (cname, play, doc, paras) in shots.items():
    if want and key not in want:
        continue
    pose(play, doc)
    if cname == 'overview':
        place(Vector((0, -0.3 - 2.5 * 0.64, 2.5 * 0.77)), Vector((0, -0.3, 0)))
    elif cname == 'side_wp':
        b = O['B74'].matrix_world.translation
        place(b + Vector((0.55, -1.15, 0.45)), b + Vector((0.0, 0.0, 0.03)))
    else:
        c, t = O[cname].matrix_world.translation.copy(), O[cname + '_t'].matrix_world.translation.copy()
        place(c, t)
        log.append(f'{key}: distance {(c - t).length / 0.003:.1f} mm, paragraphs {",".join(paras) or "-"}')
    sc.render.filepath = os.path.join(OUT, f'B7_{key}.png')
    bpy.ops.render.render(write_still=True)
print('\n'.join(log))
print('REVIEW_OK', len(log))
