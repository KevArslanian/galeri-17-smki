"""Camera that walks into the Etika study room when a gallery door opens.

Writes galeri/models/kamar/ENTRY.glb: one camera, CAM_ENTRY, with a 2.4 s clip named `entry`. It starts just inside
the door at standing eye height, looking at the desk, and walks in toward the open book. The page plays the clip over
its own duration and blends the last part onto the reading pose, which depends on the screen, so the path only has to
end near it. The 40 degree lens is read by the page too, which narrows it to its own 21 degrees during that blend.

Run: /Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python entry.py
"""
import bpy
from pathlib import Path
from mathutils import Vector

OUT = Path(__file__).resolve().parents[2] / 'models' / 'kamar' / 'ENTRY.glb'
FPS, SECONDS = 25, 2.4
FOV = 40.0  # vertical degrees; the page narrows it to its own 21 at the end

# Points in three.js room units (y up). Floor y = -5.4, desk top y = 0, door on the left wall near z = 12.
# Standing eye height is about 10 units above the floor (desk 5.4 units = 0.8 m).
PATH = [((-8.2, 4.4, 11.2), (0.0, 0.3, 0.0)),
        ((-4.6, 4.0, 7.4), (0.0, 0.15, 0.3)),
        ((-1.7, 3.8, 4.0), (0.0, 0.08, 0.1)),
        ((-0.3, 3.85, 2.3), (0.0, 0.06, 0.02))]


def blender(p):
    x, y, z = p
    return Vector((x, -z, y))


def catmull(pts, s):
    """Point at s in [0, 1] on a centripetal-ish uniform Catmull-Rom through pts (ends clamped)."""
    n = len(pts) - 1
    f = min(s * n, n - 1e-6)
    i = int(f)
    t = f - i
    p0, p1, p2, p3 = pts[max(i - 1, 0)], pts[i], pts[i + 1], pts[min(i + 2, n)]
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)


bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = FPS
frames = round(FPS * SECONDS)
scene.frame_start, scene.frame_end = 0, frames

cam_data = bpy.data.cameras.new('CAM_ENTRY')
cam_data.sensor_fit = 'VERTICAL'
cam_data.angle_y = FOV * 3.141592653589793 / 180
cam_data.clip_start, cam_data.clip_end = 0.05, 400
cam = bpy.data.objects.new('CAM_ENTRY', cam_data)
scene.collection.objects.link(cam)
cam.rotation_mode = 'QUATERNION'

eyes = [blender(p) for p, _ in PATH]
aims = [blender(a) for _, a in PATH]
for f in range(frames + 1):
    # Keyed at an even pace: the page eases the clip's time once, so the walk starts from rest inside the door's face.
    s = f / frames
    eye, aim = catmull(eyes, s), catmull(aims, s)
    cam.location = eye
    cam.rotation_quaternion = (aim - eye).to_track_quat('-Z', 'Y')
    cam.keyframe_insert('location', frame=f)
    cam.keyframe_insert('rotation_quaternion', frame=f)

ad = cam.animation_data
track = ad.nla_tracks.new()
track.name = 'entry'
track.strips.new('entry', 0, ad.action)
ad.action = None

bpy.ops.object.select_all(action='DESELECT')
cam.select_set(True)
bpy.context.view_layer.objects.active = cam
OUT.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(OUT), export_format='GLB', use_selection=True, export_yup=True,
                          export_cameras=True, export_animations=True, export_animation_mode='NLA_TRACKS',
                          export_merge_animation='NLA_TRACK', export_force_sampling=True, export_frame_range=True)
print('wrote', OUT, OUT.stat().st_size)
