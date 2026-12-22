import bpy
import math
scene=bpy.context.scene
panels=sorted([o for o in scene.objects if o.name.startswith('Panel_')],key=lambda o:o.name)
assert len(panels)==12
assert scene.camera and scene.frame_end==49
for f in [1,25,49]:
    scene.frame_set(f)
    angles=[math.degrees(o.rotation_euler.z) for o in panels]
    assert all(abs(a+b)<.01 for a,b in zip(angles[:6],angles[6:]))
    if f==1:assert not any(angles)
    if f==49:assert all(abs(a)>33.5 for a in angles)
    print('Frame',f,', '.join(str(round(a,1)) for a in angles))
print('Blender',bpy.app.version_string,'12 panels, 30 fps',scene.render.fps==30)
