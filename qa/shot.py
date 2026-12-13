"""Headless contact render of one GLB for design review.
Blender --background --factory-startup --python qa/shot.py -- models/B3.glb out_prefix [CLIP FRACTION]
Writes out_prefix_front.png, _three.png, _top.png. With CLIP and FRACTION (0..1) the model is posed at that point of the clip."""
import bpy, sys, math
from mathutils import Vector

glb, prefix, *rest = sys.argv[sys.argv.index('--') + 1:]
clip = rest[0] if rest else None
frac = float(rest[1]) if len(rest) > 1 else 1.0
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene
# Optional pose: argv[4]=CLIP argv[5]=fraction 0..1 (solos that clip on every object, then evaluates at that fraction).
if clip:
    span = 0
    for o in bpy.data.objects:
        ad = o.animation_data
        if not ad:
            continue
        for tr in ad.nla_tracks:
            tr.is_solo = (tr.name == clip)
            for st in tr.strips:
                if tr.name == clip:
                    span = max(span, st.frame_end - st.frame_start)
    sc.frame_set(int(round(frac * span)))
    print('POSE', clip, frac, 'frames', span)
objs = [o for o in bpy.data.objects if o.type == 'MESH']
pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
ctr, size = (lo + hi) / 2, (hi - lo)
rad = max(size.length * 0.62, 0.1)

for name in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = name
        break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1000, 760
sc.render.image_settings.file_format = 'PNG'
try:
    sc.eevee.taa_render_samples = 32
except Exception:
    pass
w = bpy.data.worlds.new('w'); w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.012, 0.012, 0.012, 1); bg.inputs['Strength'].default_value = 1.0
sc.world = w


def light(loc, energy, size_m, color=(1, 1, 1)):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = energy; d.size = size_m; d.color = color
    o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = loc
    v = ctr - Vector(loc); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler()


light(ctr + Vector((-rad, -rad * 1.6, rad * 1.4)), 900 * rad * rad, rad * 1.4, (1, 0.96, 0.9))
light(ctr + Vector((rad * 1.6, rad * 0.4, rad * 0.9)), 500 * rad * rad, rad, (0.9, 0.95, 1))
light(ctr + Vector((0, rad * 1.3, rad * 1.5)), 350 * rad * rad, rad * 1.5)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 55
views = {'front': Vector((0, -1, 0.42)), 'three': Vector((0.75, -1, 0.7)), 'top': Vector((0, -0.2, 1))}
for k, d in views.items():
    d = d.normalized(); cam.location = ctr + d * rad * 3.1
    cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f'{prefix}_{k}.png'
    bpy.ops.render.render(write_still=True)
print('SHOT_OK', prefix, [round(x, 3) for x in size])
