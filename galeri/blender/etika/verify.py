"""Re-import an exported gate GLB into an empty scene and render its CAM at the first and last frame (640 x 360) to
the scratch folder, proving that the exported camera, axes and animation are right. Also prints the CAM pose.
Run: Blender -b --factory-startup -t 4 --python galeri/blender/etika/verify.py -- <file.glb> [--bench]
"""
import bpy, math, os, sys
args = sys.argv[sys.argv.index('--') + 1:]
path = args[0]
code = os.path.splitext(os.path.basename(path))[0]
scratch = os.environ.get('ETIKA_SCRATCH', '/private/tmp/claude-501/s/936940330508/scratchpad/etika')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=path)
sc = bpy.context.scene
cam = next(o for o in sc.objects if o.type == 'CAMERA')
sc.camera = cam
acts = {o.animation_data.action.name for o in sc.objects if o.animation_data and o.animation_data.action}
end = max(int(math.ceil(a.frame_range[1])) for a in bpy.data.actions)
print('ACTIONS', sorted(acts)[:6], 'end frame', end, 'fps', sc.render.fps)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.5, 0.45, 0.4, 1); bg.inputs['Strength'].default_value = 0.8
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3
sun.rotation_euler = (math.radians(40), 0, math.radians(15)); sc.collection.objects.link(sun)
sc.render.engine = 'BLENDER_EEVEE'
sc.eevee.taa_render_samples = 16
sc.render.resolution_x, sc.render.resolution_y = 640, 360
shots = [('first', 0), ('last', end)]
if '--frames' in args:   # extra frames (importer runs at 24 fps), optionally seen from --look x,y,z,tx,ty,tz
    shots += [(f'f{f}', int(f)) for f in args[args.index('--frames') + 1].split(',')]
if '--look' in args:
    from mathutils import Vector
    v = [float(x) for x in args[args.index('--look') + 1].split(',')]
    lc = bpy.data.objects.new('look', bpy.data.cameras.new('look'))
    sc.collection.objects.link(lc)
    lc.location = v[:3]
    lc.rotation_euler = (Vector(v[3:]) - Vector(v[:3])).to_track_quat('-Z', 'Y').to_euler()
    shots = shots[2:]
    sc.camera = cam = lc
for tag, fr in shots:
    sc.frame_set(fr)
    m = cam.matrix_world
    fwd = m.to_3x3() @ __import__('mathutils').Vector((0, 0, -1))
    print('CAM', tag, 'frame', fr, 'loc', tuple(round(x, 4) for x in m.translation), 'fwd', tuple(round(x, 4) for x in fwd),
          'fov', round(math.degrees(cam.data.angle_y), 2))
    sc.render.filepath = os.path.join(scratch, f'verify_{code}_{tag}.png')
    bpy.ops.render.render(write_still=True)
