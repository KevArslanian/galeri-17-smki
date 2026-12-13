"""The archive card the SMKI light jump is made of: one bent index card, exported as galeri/models/warp/CARD.glb.

blender --background --factory-startup --python galeri/blender/warp_card.py
Run warp_tex.py first. The card is one quad grid the size of a 127 x 76 mm catalogue card plus its tab strip,
bowed a few millimetres along both sides as paper is once it has sat in a drawer. Its UVs cover one atlas cell;
the page picks the cell per card, and the atlas alpha cuts corners, tabs and the punched hole.
"""
from pathlib import Path
import bpy

HERE = Path(__file__).resolve().parent
TEX = HERE / 'tex' / 'warp_cards.png'
OUT = HERE.parent / 'models' / 'warp' / 'CARD.glb'
W = .127
H = W * 360 / 512
NX, NY = 16, 8

bpy.ops.wm.read_factory_settings(use_empty=True)
verts, faces, uvs = [], [], []
for j in range(NY + 1):
    for i in range(NX + 1):
        u, v = i / NX, j / NY
        x, y = (u - .5) * W, (v - .5) * H
        # A 3 mm bow across the width and 1 mm along the height.
        z = .003 * (2 * u - 1) ** 2 + .001 * (2 * v - 1) ** 2
        verts.append((x, y, z))
for j in range(NY):
    for i in range(NX):
        a = j * (NX + 1) + i
        faces.append((a, a + 1, a + NX + 2, a + NX + 1))
mesh = bpy.data.meshes.new('CARD')
mesh.from_pydata(verts, [], faces)
uv = mesh.uv_layers.new(name='UVMap')
for poly in mesh.polygons:
    for li in poly.loop_indices:
        vi = mesh.loops[li].vertex_index
        uv.data[li].uv = (vi % (NX + 1) / NX, vi // (NX + 1) / NY)
for p in mesh.polygons:
    p.use_smooth = True
obj = bpy.data.objects.new('CARD', mesh)
bpy.context.scene.collection.objects.link(obj)

mat = bpy.data.materials.new('CARD')
mat.use_nodes = True
nodes = mat.node_tree.nodes
bsdf = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
img = nodes.new('ShaderNodeTexImage')
img.image = bpy.data.images.load(str(TEX))
mat.node_tree.links.new(img.outputs['Color'], bsdf.inputs['Base Color'])
mat.node_tree.links.new(img.outputs['Alpha'], bsdf.inputs['Alpha'])
bsdf.inputs['Roughness'].default_value = .82
mesh.materials.append(mat)

OUT.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(OUT), export_format='GLB', export_apply=True, export_animations=False,
                          export_image_format='AUTO')
print('CARD', OUT, OUT.stat().st_size)
