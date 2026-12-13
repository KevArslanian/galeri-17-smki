"""Review renders for room B3 from the exported GLB (not the .blend).
Blender --background --factory-startup --python qa/review_b3.py -- [only_substring]
Poses: clip end states through the imported NLA tracks, runtime parameters as the room fragment recommends
(sel: lift 96 mm and neighbour lean within the rail; impl: B35 marker; cmp: B36 leaf). Cameras: the GLB empties
CAM_* and CAM_*_t at 1920 x 1080 with a 55 degree vertical field of view. Writes qa/review/B3_*.png."""
import bpy, json, math, os, sys
from mathutils import Vector, Quaternion

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ONLY = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
F = 0.002
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'models', 'B3.glb'))
sc = bpy.context.scene
O = bpy.data.objects
REST = {o.name: (o.location.copy(), o.rotation_quaternion.copy()) for o in O}
for o in O:
    if o.animation_data:
        o.animation_data.action = None
        for tr in o.animation_data.nla_tracks:
            for st in tr.strips:
                st.extrapolation = 'HOLD'


def pose(play=(), sel=-1, impl=None, cmp=0.0):
    for n, (lo, q) in REST.items():
        o = O[n]
        o.location, o.rotation_quaternion = lo.copy(), q.copy()
        if o.animation_data:
            for tr in o.animation_data.nla_tracks:
                tr.mute = tr.name not in play
    sc.frame_set(400)
    folios = sorted([o for o in O if o.name.startswith('B32_Folio_')], key=lambda o: o.name)
    if sel >= 0:
        rail = folios[sel].parent
        for i, o in enumerate(folios):
            if o.parent != rail:
                continue
            d = i - sel
            lo, q = REST[o.name]
            if d == 0:
                o.location = lo + Vector((0, 0, 96 * F))
            elif abs(d) <= 18:
                th = -math.copysign(1, d) * math.radians(4.0) * math.exp(-(abs(d) - 1) / 6.0)   # about glTF +Z
                o.rotation_quaternion = q @ Quaternion((0, -1, 0), th)
    m = O['B35_Marker']
    if impl is not None:
        m.location = REST[m.name][0] + Vector((0, -25 * (impl + 1) * F, 0))
    O['B36_Folio'].rotation_quaternion = Quaternion((0, -1, 0), math.pi * (1 - cmp))
    bpy.context.view_layer.update()


# Render setup ------------------------------------------------------------------------------------------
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
sc.view_settings.view_transform = 'AgX'      # closest built-in match to the site's ACES filmic: dark ink stays dark
try:
    sc.view_settings.look = 'AgX - Punchy'
except TypeError:
    pass


def light(kind, loc, energy, size, color, target=(0, -0.2, 0.1)):
    d = bpy.data.lights.new('l', kind); d.energy = energy; d.color = color
    if kind == 'AREA':
        d.size = size
    else:
        d.angle = size
    o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


light('SUN', (-2, -2, 3), 3.2, math.radians(6), (1.0, 0.94, 0.86))         # warm key from the upper left
light('AREA', (2.6, -1.0, 1.6), 260, 1.6, (0.82, 0.9, 1.0))                 # cool edge from the right
light('AREA', (0, -2.4, 2.2), 180, 3.0, (1, 1, 1))                           # soft front fill
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle_y = math.radians(55)
cam.data.clip_start, cam.data.clip_end = 0.004, 50


def look(pos, tgt):
    cam.location = pos
    cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()


def render(name):
    if ONLY and ONLY not in name:
        return
    sc.render.filepath = os.path.join(ROOT, 'qa', 'review', f'B3_{name}.png')
    bpy.ops.render.render(write_still=True)
    print('RENDERED', name)


def from_empty(n):
    bpy.context.view_layer.update()
    look(O[n].matrix_world.translation, O[n + '_t'].matrix_world.translation)
    d = (O[n].matrix_world.translation - O[n + '_t'].matrix_world.translation).length / F
    return d


HOLD = ('OpenRail', 'LiftFolio')
# Rest and clip ends
pose()
from_empty('CAM_B3_s01'); render('rest_overview')
pose(('OpenRail',))
from_empty('CAM_B31_s01'); render('OpenRail_end')
pose(('LiftFolio',))
c = O['B33_Clamp'].matrix_world.translation
look(c + Vector((0.55, -0.62, 0.42)), c + Vector((0.2, -0.27, 0.12))); render('LiftFolio_end_side')
pose(('SlideDecision',))
from_empty('CAM_B34_s01'); render('SlideDecision_end')
pose(HOLD + ('SlideDecision',), sel=45, impl=2, cmp=1)
from_empty('CAM_B3_s01'); render('held_overview')
# Beats
beats = json.load(open(os.path.join(ROOT, 'design', 'beats', '3.json')))['beats']
state = {'sel': -1, 'impl': None, 'cmp': 0.0}
for i, sec in enumerate(beats):
    for j, b in enumerate(sec):
        state.update(b.get('set', {}))
        pose(tuple(b['play']), state['sel'], state['impl'], state['cmp'])
        d = from_empty(b['cam'])
        print(f'BEAT {i}.{j} {b["cam"]} distance {d:.0f} mm state {state}')
        render(f'beat{i}{j}_{b["cam"]}')
# Folio close-ups, raised pose
for k, idx in enumerate((0, 37, 45, 59, 75)):
    pose(HOLD + ('SlideDecision',), sel=idx)
    from_empty(f'CAM_B32_s{k + 1:02d}'); render(f'CAM_B32_s{k + 1:02d}_sel{idx}')
# Whole desk camera, B35 park and Sudah, B36 half open
pose(HOLD + ('SlideDecision',))
from_empty('CAM_B34_s02'); render('B35_park')
pose(HOLD + ('SlideDecision',), impl=2)
from_empty('CAM_B34_s02'); render('B35_impl2')
pose(HOLD, cmp=0.5)
c = O['B36'].matrix_world.translation
look(c + Vector((0.25, -0.75, 0.45)), c + Vector((0.0, 0, 0.05))); render('B36_cmp05')
