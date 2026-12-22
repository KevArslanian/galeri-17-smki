import bpy,math
scene=bpy.context.scene
leaves=sorted([o for o in scene.objects if o.name.startswith('Sector_')],key=lambda o:o.name)
assert len(leaves)==24 and scene.camera is not None
assert scene.render.fps==30
for frame in [1,45,85]:
 scene.frame_set(frame)
 vals=[round(math.degrees(o.rotation_euler.y),1) for o in leaves]
 assert vals[:12]==vals[12:]
 if frame==1:assert max(vals)==-86
 if frame==85:assert min(vals)==0
 print('Frame',frame,vals[:12])
print('Validated',bpy.app.version_string,scene.render.fps,'fps, 24 sectors')
