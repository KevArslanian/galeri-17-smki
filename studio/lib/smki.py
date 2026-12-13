"""Shared helpers for the SMKI V2 room builders (Blender 5.2, headless).

Conventions
- Authoring is in millimetres through mm(); every room has one units-per-mm factor, baked into the
  geometry, so the exported GLB needs no root scale.
- Blender is Z-up and the subject's front faces -Y. The glTF exporter (+Y up) turns that into
  front = +Z, so the subject faces a camera at (0, 0, 5).
- Clips: one Blender action per (clip, object), pushed onto an NLA track named after the clip.
  The exporter (animation mode NLA_TRACKS) merges same-named tracks across objects into one glTF
  animation. Samples are written every frame at 100 fps, so every millisecond value in the plan
  lands on an exact frame.
"""
import bpy, bmesh, json, math, os
from mathutils import Matrix, Vector

FPS = 100
STUDIO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(STUDIO)
TEX = os.path.join(STUDIO, 'tex')

S = {'F': 0.001, 'room': None, 'coll': None, 'clips': {}, 'ids': {}, 'mats': {}, 'notes': {}}

INK = (0.0052, 0.0056, 0.0056)        # #101111, linear
PAPER = (0.879, 0.863, 0.807)         # #F1EFE8
STEEL = (0.258, 0.296, 0.305)         # #8B9496
HEAT = (1.0, 0.093, 0.040)            # #FF5638
RED_INK = (0.314, 0.026, 0.013)       # #982D1E
GREEN = (0.0070, 0.114, 0.080)        # #145F50


def srgb(hexstr):
    h = hexstr.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


# Scene ------------------------------------------------------------------------------------------

def setup(room, units_per_mm):
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.actions, bpy.data.armatures, bpy.data.curves, bpy.data.images):
        for x in list(coll):
            coll.remove(x)
    for c in list(bpy.data.collections):
        bpy.data.collections.remove(c)
    sc = bpy.context.scene
    sc.render.fps = FPS
    sc.frame_start, sc.frame_end = 0, 200
    sc.unit_settings.system = 'METRIC'
    bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
    S.update(F=units_per_mm, room=room, clips={}, ids={}, mats={}, notes={})
    coll = bpy.data.collections.new(room)
    sc.collection.children.link(coll)
    S['coll'] = coll
    return empty(room, None, (0, 0, 0))


def mm(v):
    if isinstance(v, (tuple, list, Vector)):
        return Vector([x * S['F'] for x in v])
    return v * S['F']


def link(obj, parent=None):
    S['coll'].objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def empty(name, parent, loc_mm=(0, 0, 0), rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = mm(4)
    e.location = mm(loc_mm)
    e.rotation_euler = rot
    return link(e, parent)


def obj_from_bm(name, bm, mat=None, parent=None, loc_mm=(0, 0, 0), smooth=True, weighted=True):
    me = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    o.location = mm(loc_mm)
    link(o, parent)
    for p in me.polygons:
        p.use_smooth = smooth
    if mat is not None:
        for m in (mat if isinstance(mat, (list, tuple)) else [mat]):
            me.materials.append(m)
    if smooth and weighted:
        wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
        wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
    return o


def _bevel(bm, bevel_mm, segs, edges=None):
    if bevel_mm and bevel_mm > 0:
        bmesh.ops.bevel(bm, geom=list(edges if edges is not None else bm.edges), offset=mm(bevel_mm), segments=segs,
                        profile=0.5, affect='EDGES', clamp_overlap=True)


def box(name, size_mm, loc_mm=(0, 0, 0), mat=None, parent=None, bevel=0.4, segs=2, pivot=(0, 0, 0)):
    """Axis-aligned box. pivot is the object origin as a fraction of the half size: (0,0,-1) = bottom centre."""
    w, d, h = size_mm
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=mm((w, d, h)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=-Vector((pivot[0] * mm(w) / 2, pivot[1] * mm(d) / 2, pivot[2] * mm(h) / 2)), verts=bm.verts)
    _bevel(bm, min(bevel, min(size_mm) * 0.45), segs)
    box_uv(bm)
    loc = Vector(loc_mm) + Vector((pivot[0] * w / 2, pivot[1] * d / 2, pivot[2] * h / 2))
    return obj_from_bm(name, bm, mat, parent, loc)


def box_uv(bm, scale=1.0):
    uv = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            co = l.vert.co
            u, v = [(co.y, co.z), (co.x, co.z), (co.x, co.y)][ax]
            if (ax == 0 and n.x < 0) or (ax == 1 and n.y > 0):
                u = -u
            l[uv].uv = (u * scale / S['F'] / 100, v * scale / S['F'] / 100)


def cyl(name, r_mm, h_mm, loc_mm=(0, 0, 0), axis='Z', mat=None, parent=None, segs=40, bevel=0.3, r2_mm=None, pivot_base=False):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=mm(r_mm),
                          radius2=mm(r2_mm if r2_mm is not None else r_mm), depth=mm(h_mm))
    if pivot_base:
        bmesh.ops.translate(bm, vec=(0, 0, mm(h_mm) / 2), verts=bm.verts)
    _bevel(bm, min(bevel, r_mm * 0.4, h_mm * 0.4), 2, [e for e in bm.edges if _is_cap_edge(e)])
    rot = {'Z': Matrix(), 'X': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'Y': Matrix.Rotation(math.pi / 2, 4, 'X')}[axis]
    bmesh.ops.transform(bm, matrix=rot, verts=bm.verts)
    box_uv(bm)
    return obj_from_bm(name, bm, mat, parent, loc_mm)


def _is_cap_edge(e):
    if len(e.link_faces) != 2:
        return False
    a, b = e.link_faces
    return abs(a.normal.dot(b.normal)) < 0.5


def prism(name, pts_mm, depth_mm, plane='XZ', loc_mm=(0, 0, 0), mat=None, parent=None, bevel=0.3, segs=2, center=True):
    """Extrude a 2D outline. plane 'XZ' extrudes along Y, 'YZ' along X, 'XY' along Z."""
    bm = bmesh.new()
    vs = []
    for a, b in pts_mm:
        co = {'XZ': (a, 0, b), 'YZ': (0, a, b), 'XY': (a, b, 0)}[plane]
        vs.append(bm.verts.new(mm(co)))
    f = bm.faces.new(vs)
    bmesh.ops.recalc_face_normals(bm, faces=[f])
    ax = {'XZ': Vector((0, 1, 0)), 'YZ': Vector((1, 0, 0)), 'XY': Vector((0, 0, 1))}[plane]
    if f.normal.dot(ax) < 0:
        f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    moved = [v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=ax * mm(depth_mm), verts=moved)
    if center:
        bmesh.ops.translate(bm, vec=-ax * mm(depth_mm) / 2, verts=bm.verts)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=[x for x in bm.faces if len(x.verts) > 4 and x.normal.dot(ax) ** 2 > 0.9])
    _bevel(bm, bevel, segs, [e for e in bm.edges if _is_cap_edge(e)])
    box_uv(bm)
    return obj_from_bm(name, bm, mat, parent, loc_mm)


def rounded_rect(w, h, r, n=8):
    """Outline (counter-clockwise, centred) of a rounded rectangle, in mm."""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def slab(name, outline_mm, t_mm, plane='XZ', loc_mm=(0, 0, 0), mats=None, parent=None, uv_box=None, back_mirror=True, bevel=0.0):
    """Thin plate from an outline. Front face (towards -Y for 'XZ', +Z for 'XY') gets planar UVs over uv_box
    (x0, y0, x1, y1 in outline space). Material slots: 0 front, 1 back, 2 edge."""
    bm = bmesh.new()
    if plane == 'XZ':
        to3 = lambda a, b, y: (a, y, b)
        front_y, back_y = -t_mm / 2, t_mm / 2
    else:
        to3 = lambda a, b, z: (a, b, z)
        front_y, back_y = t_mm / 2, -t_mm / 2
    fv = [bm.verts.new(mm(to3(a, b, front_y))) for a, b in outline_mm]
    bv = [bm.verts.new(mm(to3(a, b, back_y))) for a, b in outline_mm]
    ff = bm.faces.new(fv)
    bf = bm.faces.new(list(reversed(bv)))
    n = len(outline_mm)
    sides = [bm.faces.new((fv[i], fv[(i + 1) % n], bv[(i + 1) % n], bv[i])) for i in range(n)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    want_front = Vector((0, -1, 0)) if plane == 'XZ' else Vector((0, 0, 1))
    if ff.normal.dot(want_front) < 0:
        for f in bm.faces:
            f.normal_flip()
    ff.material_index, bf.material_index = 0, 1
    for f in sides:
        f.material_index = 2
        f.smooth = True
    ff.smooth = bf.smooth = False
    tri = bmesh.ops.triangulate(bm, faces=[ff, bf], quad_method='BEAUTY', ngon_method='BEAUTY')
    uv = bm.loops.layers.uv.verify()
    x0, y0, x1, y1 = uv_box or (min(a for a, _ in outline_mm), min(b for _, b in outline_mm), max(a for a, _ in outline_mm), max(b for _, b in outline_mm))
    for f in bm.faces:
        for l in f.loops:
            co = l.vert.co / S['F']
            a, b = (co.x, co.z) if plane == 'XZ' else (co.x, co.y)
            u, v = (a - x0) / (x1 - x0), (b - y0) / (y1 - y0)
            if f.material_index == 1 and back_mirror:
                u = 1 - u
            l[uv].uv = (u, v)
    if bevel:
        _bevel(bm, bevel, 1, [e for e in bm.edges if _is_cap_edge(e)])
    o = obj_from_bm(name, bm, mats, parent, loc_mm, smooth=True, weighted=False)
    for p in o.data.polygons:
        p.use_smooth = p.material_index == 2
    return o


def slab_holed(name, outline_mm, holes_mm, t_mm, loc_mm=(0, 0, 0), mats=None, parent=None, uv_box=None):
    """XZ-plane plate (front towards -Y) with through-holes. Material slots: 0 front, 1 back, 2 walls.
    UVs are planar over uv_box on front and back (back mirrored)."""
    bm = bmesh.new()
    loops = [outline_mm] + list(holes_mm)
    edges = []
    for lp in loops:
        vs = [bm.verts.new(mm((a, -t_mm / 2, b))) for a, b in lp]
        edges += [bm.edges.new((vs[i], vs[(i + 1) % len(vs)])) for i in range(len(vs))]
    fill = bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=edges)
    front = [f for f in fill['geom'] if isinstance(f, bmesh.types.BMFace)]
    for f in front:
        if f.normal.y > 0:
            f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=front)
    bmesh.ops.translate(bm, vec=(0, mm(t_mm), 0), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uv = bm.loops.layers.uv.verify()
    x0, y0, x1, y1 = uv_box
    for f in bm.faces:
        n = f.normal
        f.material_index = 0 if n.y < -0.9 else (1 if n.y > 0.9 else 2)
        for l in f.loops:
            co = l.vert.co / S['F']
            u, v = (co.x - x0) / (x1 - x0), (co.z - y0) / (y1 - y0)
            l[uv].uv = (1 - u if f.material_index == 1 else u, v)
    o = obj_from_bm(name, bm, mats, parent, loc_mm, smooth=True, weighted=False)
    for p in o.data.polygons:
        p.use_smooth = p.material_index == 2
    return o


def grid_sheet(name, w_mm, h_mm, nx, ny, plane='XY', loc_mm=(0, 0, 0), mat=None, parent=None, origin=(0.5, 0.5), thick_mm=0.0):
    """Subdivided sheet for skinning. Origin is a fraction of the sheet (0,0 = min corner). UV 0..1."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    rows = []
    for j in range(ny + 1):
        row = []
        for i in range(nx + 1):
            a, b = (i / nx - origin[0]) * w_mm, (j / ny - origin[1]) * h_mm
            co = {'XY': (a, b, 0), 'XZ': (a, 0, b)}[plane]
            row.append(bm.verts.new(mm(co)))
        rows.append(row)
    for j in range(ny):
        for i in range(nx):
            f = bm.faces.new((rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]))
            for l, (di, dj) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
                l[uv].uv = ((i + di) / nx, (j + dj) / ny)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    want = Vector((0, 0, 1)) if plane == 'XY' else Vector((0, -1, 0))
    if bm.faces[0].normal.dot(want) < 0:
        for f in bm.faces:
            f.normal_flip()
    if thick_mm:
        ext = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
        mv = [v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)]
        bmesh.ops.translate(bm, vec=-want * mm(thick_mm), verts=mv)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = obj_from_bm(name, bm, mat, parent, loc_mm, smooth=True, weighted=False)
    return o


def tube(name, pts_mm, r_mm, mat=None, parent=None, segs=10, loc_mm=(0, 0, 0)):
    cu = bpy.data.curves.new(name + '_c', 'CURVE')
    cu.dimensions = '3D'
    sp = cu.splines.new('POLY')
    sp.points.add(len(pts_mm) - 1)
    for p, q in zip(sp.points, pts_mm):
        p.co = (*mm(q), 1)
    cu.bevel_depth, cu.bevel_resolution, cu.use_fill_caps = mm(r_mm), max(1, segs // 4), True
    tmp = bpy.data.objects.new(name + '_tmp', cu)
    bpy.context.scene.collection.objects.link(tmp)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg))
    bpy.data.objects.remove(tmp)
    bpy.data.curves.remove(cu)
    o = bpy.data.objects.new(name, me)
    o.location = mm(loc_mm)
    link(o, parent)
    for p in me.polygons:
        p.use_smooth = True
    if mat:
        me.materials.append(mat)
    return o


def join(name, objs):
    """Merge static meshes into the first one (keeps its parent and origin) to save draw calls."""
    vl = bpy.context.view_layer
    for o in list(bpy.context.selected_objects):
        o.select_set(False)
    for o in objs:
        for m in list(o.modifiers):
            if m.type == 'WEIGHTED_NORMAL':
                o.modifiers.remove(m)
        o.select_set(True)
    vl.objects.active = objs[0]
    bpy.ops.object.join()
    o = vl.objects.active
    o.name = o.data.name = name
    wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
    wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
    return o


# Materials --------------------------------------------------------------------------------------

def img(path, non_color=False):
    full = path if os.path.isabs(path) else os.path.join(TEX, path)
    im = bpy.data.images.load(full, check_existing=True)
    if non_color:
        im.colorspace_settings.name = 'Non-Color'
    return im


def mat(name, color=PAPER, rough=0.5, metal=0.0, tex=None, mr=None, normal=None, normal_strength=1.0,
        alpha=None, transmission=0.0, ior=1.5, aniso=0.0, aniso_rot=0.0, emission=None, emission_strength=1.0,
        clearcoat=0.0, clearcoat_rough=0.05, specular=0.5, double=False, tex_alpha=False):
    if name in S['mats']:
        return S['mats'][name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['IOR'].default_value = ior
    b.inputs['Specular IOR Level'].default_value = specular
    if tex:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(tex)
        nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
        if tex_alpha:
            nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
            m.surface_render_method = 'BLENDED'
    if mr:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(mr, True)
        sep = nt.nodes.new('ShaderNodeSeparateColor')
        nt.links.new(t.outputs['Color'], sep.inputs['Color'])
        nt.links.new(sep.outputs['Green'], b.inputs['Roughness'])
        nt.links.new(sep.outputs['Blue'], b.inputs['Metallic'])
    if normal:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(normal, True)
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = normal_strength
        nt.links.new(t.outputs['Color'], nm.inputs['Color'])
        nt.links.new(nm.outputs['Normal'], b.inputs['Normal'])
    if transmission:
        b.inputs['Transmission Weight'].default_value = transmission
    if aniso:
        b.inputs['Anisotropic'].default_value = aniso
        b.inputs['Anisotropic Rotation'].default_value = aniso_rot
    if clearcoat:
        b.inputs['Coat Weight'].default_value = clearcoat
        b.inputs['Coat Roughness'].default_value = clearcoat_rough
    if emission:
        b.inputs['Emission Color'].default_value = (*emission, 1)
        b.inputs['Emission Strength'].default_value = emission_strength
    if alpha is not None:
        b.inputs['Alpha'].default_value = alpha
        m.surface_render_method = 'BLENDED'
    m.use_backface_culling = not double
    S['mats'][name] = m
    return m


# Rigging ----------------------------------------------------------------------------------------

def armature(name, parent, bones, loc_mm=(0, 0, 0)):
    """bones: list of (bone_name, head_mm, tail_mm, z_axis_vector, parent_name_or_None). Returns the object.
    Bone positions are in the armature's local space (mm)."""
    data = bpy.data.armatures.new(name + '_data')
    arm = bpy.data.objects.new(name, data)
    arm.location = mm(loc_mm)
    link(arm, parent)
    vl = bpy.context.view_layer
    for o in list(bpy.context.selected_objects):
        o.select_set(False)
    vl.objects.active = arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    for bn, head, tail, zax, par in bones:
        eb = data.edit_bones.new(bn)
        eb.head, eb.tail = mm(head), mm(tail)
        eb.align_roll(Vector(zax))
        if par:
            eb.parent = data.edit_bones[par]
            eb.use_connect = (eb.parent.tail - eb.head).length < 1e-6
    bpy.ops.object.mode_set(mode='OBJECT')
    for pb in arm.pose.bones:
        pb.rotation_mode = 'XYZ'
    return arm


def skin(mesh_obj, arm, weights_fn):
    """weights_fn(local_co_mm) -> {bone_name: weight}. Mesh becomes a child of the armature."""
    bpy.context.view_layer.update()
    mw = mesh_obj.matrix_world.copy()
    mesh_obj.parent = arm
    mesh_obj.matrix_world = mw
    for bn in arm.data.bones.keys():
        if bn not in mesh_obj.vertex_groups:
            mesh_obj.vertex_groups.new(name=bn)
    to_arm = arm.matrix_world.inverted() @ mesh_obj.matrix_world
    for v in mesh_obj.data.vertices:
        co = (to_arm @ v.co) / S['F']
        for bn, w in weights_fn(co).items():
            if w > 0:
                mesh_obj.vertex_groups[bn].add([v.index], w, 'REPLACE')
    md = mesh_obj.modifiers.new('arm', 'ARMATURE')
    md.object = arm
    return mesh_obj


# Animation --------------------------------------------------------------------------------------

def ease(t, kind='inout'):
    t = min(1.0, max(0.0, t))
    if kind == 'linear':
        return t
    if kind == 'out':  # ease-out quart
        return 1 - (1 - t) ** 4
    if kind == 'in':
        return t ** 3
    if kind == 'outexpo':
        return 1.0 if t >= 1 else 1 - 2 ** (-10 * t)
    return t * t * t * (t * (6 * t - 15) + 10)  # smootherstep


def spring(t, cycles=1.5):
    """Settle for elastic parts only: reaches 1 at t=1 after one small decaying overshoot (about 9 %)."""
    t = min(1.0, max(0.0, t))
    return 1 - (1 - t) ** 3 * math.cos(t * math.pi * cycles)


def segs(*spans):
    """Piecewise value over time. spans: (t0_ms, t1_ms, v0, v1, easing). Returns f(ms)."""
    spans = sorted(spans, key=lambda s: s[0])

    def f(ms):
        val = spans[0][2]
        for t0, t1, v0, v1, k in spans:
            if ms < t0:
                break
            val = v1 if ms >= t1 else v0 + (v1 - v0) * (ease((ms - t0) / (t1 - t0), k) if callable(k) is False else k((ms - t0) / (t1 - t0)))
        return val
    return f


def track(clip, target, path, fn, duration_ms, index=None, bone=None):
    """Register a channel: fn(ms) -> value (float for index, sequence otherwise). Values in Blender units
    (use mm() for distances) and radians."""
    S['clips'].setdefault(clip, {'duration': duration_ms, 'channels': []})
    S['clips'][clip]['duration'] = max(S['clips'][clip]['duration'], duration_ms)
    S['clips'][clip]['channels'].append((target, bone, path, index, fn, duration_ms))


def bake_clips():
    """Write every registered clip into actions + NLA tracks. Rest pose = value at 0 ms."""
    sc = bpy.context.scene
    by_owner = {}
    for clip, c in S['clips'].items():
        for target, bone, path, index, fn, dur in c['channels']:
            by_owner.setdefault((clip, target.name), (target, []))[1].append((bone, path, index, fn, c['duration']))
    rest = {}
    for (clip, oname), (target, chans) in by_owner.items():
        ad = target.animation_data_create()
        act = bpy.data.actions.new(f'{clip}|{oname}')
        ad.action = act
        for bone, path, index, fn, dur in chans:
            holder = target.pose.bones[bone] if bone else target
            key = (oname, bone, path, index)
            if key not in rest:
                rest[key] = (getattr(holder, path)[index] if index is not None else tuple(getattr(holder, path)))
            frames = int(round(dur * FPS / 1000))
            for fr in range(frames + 1):
                v = fn(fr * 1000 / FPS)
                if index is None:
                    setattr(holder, path, v)
                else:
                    getattr(holder, path)[index] = v
                holder.keyframe_insert(data_path=path, index=-1 if index is None else index, frame=fr)
        ad.action = None
        t = ad.nla_tracks.new()
        t.name = clip
        t.strips.new(clip, 0, act)
    for (oname, bone, path, index), v in rest.items():
        o = bpy.data.objects[oname]
        holder = o.pose.bones[bone] if bone else o
        if index is None:
            setattr(holder, path, v)
        else:
            getattr(holder, path)[index] = v
    sc.frame_set(0)


# Export and catalog -----------------------------------------------------------------------------

def gl(v):
    """Blender (Z up, front -Y) to glTF (Y up, front +Z), units."""
    return [round(v[0], 5), round(v[2], 5), round(-v[1], 5)]


def gl_axis(v):
    return [round(v[0], 4), round(v[2], 4), round(-v[1], 4)]


def register(asset_id, **info):
    S['ids'][asset_id] = info


def world_pivot(o):
    return gl(o.matrix_world.translation)


def export(room):
    bake_clips()
    bpy.context.view_layer.update()
    out = os.path.join(ROOT, 'models', f'{room}.glb')
    for o in list(bpy.context.selected_objects):
        o.select_set(False)
    for o in S['coll'].objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
        export_animations=True, export_animation_mode='NLA_TRACKS', export_force_sampling=True,
        export_optimize_animation_size=True, export_optimize_animation_keep_anim_armature=False,
        export_optimize_animation_keep_anim_object=False, export_anim_slide_to_zero=False,
        export_lights=False, export_cameras=False, export_extras=False, export_def_bones=True,
        export_image_format='AUTO', export_draco_mesh_compression_enable=False, export_tangents=False)
    blend = os.path.join(STUDIO, f'{room}.blend')
    bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
    frag = {'room': room, 'unitsPerMm': S['F'], 'glb': f'models/{room}.glb', 'blend': f'studio/{room}.blend',
            'clips': {k: v['duration'] for k, v in S['clips'].items()}, 'ids': S['ids'], 'notes': S['notes']}
    with open(os.path.join(STUDIO, 'build', f'{room}.json'), 'w') as fh:
        json.dump(frag, fh, indent=1, ensure_ascii=False)
    print('EXPORTED', out)


def chain_sheet(name, parent, pts_mm, width_mm, width_dir, mats, rigid=False, thick_mm=0.25, sub=2, prefix=None):
    """Paper-like strip along a polyline (mm, parent space) with a bone per segment.

    width_dir is the bending axis (unit, parent space); bones get local X = width_dir, so rotating a bone by
    +a about local X turns everything after it by +a about width_dir (right hand). Returns
    (armature, mesh, bone_names, rel) where rel[k] is the signed rest angle of bone k relative to bone k-1
    about width_dir (rel[0] = 0). Flattening bone k means rotation = -rel[k]."""
    import bmesh as _bm
    w = Vector(width_dir).normalized()
    P = [Vector(p) for p in pts_mm]
    D = [(P[i + 1] - P[i]).normalized() for i in range(len(P) - 1)]
    rel = [0.0]
    for k in range(1, len(D)):
        rel.append(math.atan2(w.dot(D[k - 1].cross(D[k])), D[k - 1].dot(D[k])))
    pre = prefix or name
    bones = [f'{pre}_{k:02d}' for k in range(len(D))]
    spec = [(bones[k], tuple(P[k]), tuple(P[k + 1]), tuple(w.cross(D[k])), bones[k - 1] if k else None) for k in range(len(D))]
    arm = armature(f'{pre}_Rig', parent, spec)
    # Samples along the path: (point, tangent, segment, t)
    samples = []
    for k in range(len(D)):
        for j in range(sub):
            t = j / sub
            samples.append((P[k].lerp(P[k + 1], t), D[k], k, t))
    samples.append((P[-1], D[-1], len(D) - 1, 1.0))
    total = sum((P[i + 1] - P[i]).length for i in range(len(P) - 1))
    bm = _bm.new()
    uv = bm.loops.layers.uv.verify()
    rows_t, rows_b, us, acc = [], [], [], 0.0
    for i, (p, d, k, t) in enumerate(samples):
        if i:
            acc += (p - samples[i - 1][0]).length
        n = w.cross(d)  # sheet normal (top side)
        if i and 0 < i < len(samples) - 1:
            n = (n + w.cross(samples[i - 1][1])).normalized()
        a, b = p - w * width_mm / 2, p + w * width_mm / 2
        rows_t.append([bm.verts.new(mm(a + n * thick_mm / 2)), bm.verts.new(mm(b + n * thick_mm / 2))])
        rows_b.append([bm.verts.new(mm(a - n * thick_mm / 2)), bm.verts.new(mm(b - n * thick_mm / 2))])
        us.append(acc / total)
    for i in range(len(samples) - 1):
        ft = bm.faces.new((rows_t[i][0], rows_t[i + 1][0], rows_t[i + 1][1], rows_t[i][1]))
        fb = bm.faces.new((rows_b[i][1], rows_b[i + 1][1], rows_b[i + 1][0], rows_b[i][0]))
        ft.material_index, fb.material_index = 0, 1
        for f, cols in ((ft, (0, 0, 1, 1)), (fb, (1, 1, 0, 0))):
            for l, (ri, c) in zip(f.loops, ((i, cols[0]), (i + 1, cols[1]), (i + 1, cols[2]), (i, cols[3]))):
                l[uv].uv = (us[ri], 1.0 if c else 0.0) if f is ft else (us[ri], 1.0 - (1.0 if c else 0.0))
    for f in bm.faces:
        f.smooth = True
    vmeta = []
    for i, (p, d, k, t) in enumerate(samples):
        vmeta += [(k, t)] * 2
    order = []
    for i in range(len(samples)):
        order += [rows_t[i][0], rows_t[i][1]]
    for i in range(len(samples)):
        order += [rows_b[i][0], rows_b[i][1]]
    meta = {v: m for v, m in zip(order, vmeta + vmeta)}
    bm.verts.index_update()
    weights_by_index = {v.index: meta[v] for v in bm.verts}
    o = obj_from_bm(name, bm, mats, parent, smooth=True, weighted=False)
    for bn in bones:
        o.vertex_groups.new(name=bn)
    for vi, (k, t) in weights_by_index.items():
        if rigid or k == 0 or t >= 0.5:
            o.vertex_groups[bones[k]].add([vi], 1.0, 'REPLACE')
        else:
            o.vertex_groups[bones[k]].add([vi], 0.5 + t, 'REPLACE')
            o.vertex_groups[bones[k - 1]].add([vi], 0.5 - t, 'REPLACE')
    bpy.context.view_layer.update()
    mw = o.matrix_world.copy()
    o.parent = arm
    o.matrix_world = mw
    md = o.modifiers.new('arm', 'ARMATURE')
    md.object = arm
    return arm, o, bones, rel
