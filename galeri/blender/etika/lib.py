"""Shared helpers for the Etika gate objects (Blender 5.2, headless).

Geometry helpers come from studio/lib/smki.py (authoring in millimetres through K.mm, front faces -Y). This module adds
the gate frame: 30 fps clips, the CAM track, the WINDOW face, export to galeri/models/gate/, a placeholder room for the
review stills and frame-by-frame contract checks. Nothing here writes outside galeri/.
"""
import bpy, bmesh, json, math, os, sys
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
BL = os.path.dirname(HERE)
GALERI = os.path.dirname(BL)
PROJ = os.path.dirname(GALERI)
sys.path.insert(0, os.path.join(PROJ, 'studio', 'lib'))
import smki as K  # noqa: E402

TEX = os.path.join(BL, 'tex')
OUT = os.path.join(GALERI, 'models', 'gate')
REVIEW = os.path.join(BL, 'review')
SCRATCH = os.environ.get('ETIKA_SCRATCH', '/private/tmp/claude-501/s/936940330508/scratchpad/etika')
K.TEX = TEX
FPS = 30
TOP = 1236.0            # podium top, mm
ENTRY = Vector((0.0, -2.26, 1.955))
VFOV = math.radians(65)
TAN = math.tan(VFOV / 2)
mm = K.mm
srgb = K.srgb
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []


def start(code, dur_s):
    K.FPS = FPS
    root = K.setup(code, 0.001)
    sc = bpy.context.scene
    sc.render.fps = FPS
    sc.frame_start, sc.frame_end = 0, int(round(dur_s * FPS))
    return root


def fit_distance(w, h):
    """Camera distance (m) at which a w x h face covers a 16:9 frame at vfov 65 (the tighter of width and height)."""
    return min(w / (2 * TAN * 16 / 9), h / (2 * TAN))


# Splines -------------------------------------------------------------------------------------------

def hermite(keys):
    """keys: [(t, Vector)]. Cubic Hermite through the keys, finite-difference tangents, zero speed at both ends."""
    ts = [k[0] for k in keys]
    ps = [Vector(k[1]) for k in keys]
    n = len(keys)
    ms = []
    for i in range(n):
        if i == 0 or i == n - 1:
            ms.append(Vector((0, 0, 0)))
        else:
            ms.append((ps[i + 1] - ps[i - 1]) / (ts[i + 1] - ts[i - 1]))

    def f(t):
        if t <= ts[0]:
            return ps[0].copy()
        if t >= ts[-1]:
            return ps[-1].copy()
        i = max(j for j in range(n - 1) if ts[j] <= t)
        dt = ts[i + 1] - ts[i]
        s = (t - ts[i]) / dt
        h00, h10 = 2 * s ** 3 - 3 * s ** 2 + 1, s ** 3 - 2 * s ** 2 + s
        h01, h11 = -2 * s ** 3 + 3 * s ** 2, s ** 3 - s ** 2
        return ps[i] * h00 + ms[i] * dt * h10 + ps[i + 1] * h01 + ms[i + 1] * dt * h11
    return f


def look_quat(pos, aim, up=Vector((0, 0, 1))):
    f = (Vector(aim) - Vector(pos)).normalized()
    r = f.cross(Vector(up))
    if r.length < 1e-6:
        r = f.cross(Vector((0, 1, 0)))
    r.normalize()
    u = r.cross(f).normalized()
    return Matrix((r, u, -f)).transposed().to_quaternion()


def camera(parent, pos_fn, aim_fn, dur_ms, up_fn=None):
    """CAM with vfov 65 (sensor fit vertical). pos_fn / aim_fn / up_fn take ms and return Blender-space Vectors."""
    cd = bpy.data.cameras.new('CAM')
    cd.sensor_fit = 'VERTICAL'
    cd.angle_y = VFOV
    cd.clip_start, cd.clip_end = 0.01, 200.0
    o = bpy.data.objects.new('CAM', cd)
    K.link(o, parent)
    o.rotation_mode = 'QUATERNION'
    frames = int(round(dur_ms * FPS / 1000))
    qs, prev = [], None
    for fr in range(frames + 1):
        ms = fr * 1000 / FPS
        q = look_quat(pos_fn(ms), aim_fn(ms), up_fn(ms) if up_fn else Vector((0, 0, 1)))
        if prev is not None and prev.dot(q) < 0:
            q.negate()
        qs.append(q)
        prev = q
    K.track('gate', o, 'location', lambda ms: tuple(pos_fn(ms)), dur_ms)
    K.track('gate', o, 'rotation_quaternion', lambda ms: tuple(qs[min(frames, int(round(ms * FPS / 1000)))]), dur_ms)
    o.location = pos_fn(0)
    o.rotation_quaternion = qs[0]
    bpy.context.scene.camera = o
    return o


# Window --------------------------------------------------------------------------------------------

def window_mat(tex, emissive=0.0, rough=0.35):
    m = bpy.data.materials.new('WINDOW')
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    t = nt.nodes.new('ShaderNodeTexImage')
    t.image = K.img(tex)
    t.extension = 'EXTEND'
    nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    if emissive:
        nt.links.new(t.outputs['Color'], b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value = emissive
    K.S['mats']['WINDOW'] = m
    return m


def window(w_mm, h_mm, mat, parent=None, loc_mm=(0, 0, 0), nx=1, ny=1, sag=None, plane='XZ'):
    """The WINDOW face: a w x h grid centred on its origin. plane 'XZ' faces -Y (u to +X, v to +Z);
    'XY' faces +Z (u to +X, v to +Y). sag(u, v) -> mm offset along the normal (negative = away from the viewer)."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    rows = []
    for j in range(ny + 1):
        row = []
        for i in range(nx + 1):
            u, v = i / nx, j / ny
            a, b = (u - 0.5) * w_mm, (v - 0.5) * h_mm
            d = sag(u, v) if sag else 0.0
            co = (a, -d, b) if plane == 'XZ' else (a, b, d)
            row.append(bm.verts.new(mm(co)))
        rows.append(row)
    for j in range(ny):
        for i in range(nx):
            f = bm.faces.new((rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]))
            for l, (di, dj) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
                l[uv].uv = ((i + di) / nx, (j + dj) / ny)
    bm.normal_update()
    bm.faces.ensure_lookup_table()
    want = Vector((0, -1, 0)) if plane == 'XZ' else Vector((0, 0, 1))
    if bm.faces[0].normal.dot(want) < 0:
        for f in bm.faces:
            f.normal_flip()
    o = K.obj_from_bm('WINDOW', bm, mat, parent, loc_mm, smooth=True, weighted=False)
    o.data.name = 'WINDOW'
    return o


# Materials and UV helpers ---------------------------------------------------------------------------

def tiled(m, sx, sy=None):
    """Repeat every image of a material sx by sy times (exported as KHR_texture_transform)."""
    sy = sx if sy is None else sy
    nt = m.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (sx, sy, 1)
    nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
    for n in list(nt.nodes):
        if n.type == 'TEX_IMAGE':
            nt.links.new(mp.outputs['Vector'], n.inputs['Vector'])
    return m


def uv_xform(o, fn, slot=None):
    """Rewrite UVs of an object: fn(u, v) -> (u, v). Only faces of material slot `slot` if given."""
    me = o.data
    uvl = me.uv_layers.active.data
    for p in me.polygons:
        if slot is not None and p.material_index != slot:
            continue
        for li in p.loop_indices:
            u, v = uvl[li].uv
            uvl[li].uv = fn(u, v)


def uv_swap(o, slot=None):
    uv_xform(o, lambda u, v: (v, u), slot)


def atlas(o, rect, slot=None):
    """Map an object's 0..1 UVs into the atlas rectangle (u0, v0, u1, v1)."""
    u0, v0, u1, v1 = rect
    uv_xform(o, lambda u, v: (u0 + u * (u1 - u0), v0 + v * (v1 - v0)), slot)


def no_uv(o):
    while o.data.uv_layers:
        o.data.uv_layers.remove(o.data.uv_layers[0])


def wbox(name, size_mm, loc_mm=(0, 0, 0), mats=None, parent=None, bevel=2.0, segs=2, pivot=(0, 0, 0)):
    """Box whose bevel faces get material slot 1 (worn edges)."""
    w, d, h = size_mm
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=mm((w, d, h)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=-Vector((pivot[0] * mm(w) / 2, pivot[1] * mm(d) / 2, pivot[2] * mm(h) / 2)), verts=bm.verts)
    for f in bm.faces:
        f.material_index = 0
    res = bmesh.ops.bevel(bm, geom=list(bm.edges), offset=mm(min(bevel, min(size_mm) * 0.45)), segments=segs, profile=0.5,
                          affect='EDGES', clamp_overlap=True)
    for f in res['faces']:
        f.material_index = 1
    K.box_uv(bm)
    loc = Vector(loc_mm) + Vector((pivot[0] * w / 2, pivot[1] * d / 2, pivot[2] * h / 2))
    return K.obj_from_bm(name, bm, mats, parent, loc)


def lathe(name, prof_mm, segs=32, mat=None, parent=None, loc_mm=(0, 0, 0), axis='Z', uvr=100.0):
    """Surface of revolution about local Z. prof_mm: (r, z) pairs from bottom to top."""
    bm = bmesh.new()
    vs = [bm.verts.new(mm((r, 0, z))) for r, z in prof_mm]
    es = [bm.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=segs, use_merge=True,
                   use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=mm(0.001))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uvl = bm.loops.layers.uv.verify()
    for f in bm.faces:
        ang = [math.atan2(l.vert.co.y, l.vert.co.x) for l in f.loops]
        if max(ang) - min(ang) > math.pi:
            ang = [a + 2 * math.pi if a < 0 else a for a in ang]
        for l, a in zip(f.loops, ang):
            l[uvl].uv = (a / (2 * math.pi), l.vert.co.z / K.S['F'] / uvr)
    if axis == 'Y':
        bmesh.ops.transform(bm, matrix=Matrix.Rotation(-math.pi / 2, 4, 'X'), verts=bm.verts)
    elif axis == 'X':
        bmesh.ops.transform(bm, matrix=Matrix.Rotation(math.pi / 2, 4, 'Y'), verts=bm.verts)
    return K.obj_from_bm(name, bm, mat, parent, loc_mm)


def screw(name, loc_mm, normal='-Y', r=3.0, mat=None, parent=None, slot=True, segs=10):
    """Low dome head with a slot, facing `normal`."""
    prof = [(0.001, 0.0), (r, 0.0), (r, 0.4), (r * 0.8, r * 0.38), (r * 0.45, r * 0.5), (0.001, r * 0.52)]
    o = lathe(name, prof, segs=segs, mat=mat, parent=parent, loc_mm=loc_mm)
    rot = {'-Y': (math.pi / 2, 0, 0), '+Y': (-math.pi / 2, 0, 0), '+Z': (0, 0, 0), '-Z': (math.pi, 0, 0),
           '+X': (0, math.pi / 2, 0), '-X': (0, -math.pi / 2, 0)}[normal]
    o.rotation_euler = rot
    return o


def sharp(o, deg=40):
    o.data.set_sharp_from_angle(angle=math.radians(deg))
    return o


def moulding(name, a_mm, b_mm, profile, mat=None, parent=None, loc_mm=(0, 0, 0), uvs=100.0, plane='XZ'):
    """Mitred rectangular frame. Inner edge half sizes a (x) and b (second axis). profile: closed loop of (o, y)
    where o is the outward offset from the inner edge and y the depth (negative = towards the viewer for 'XZ', i.e.
    -Y; for 'XY' negative is +Z). u runs along each side (wood grain), v along the profile."""
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.verify()
    n = len(profile)
    arc = [0.0]
    for i in range(1, n + 1):
        p, q = profile[i - 1], profile[i % n]
        arc.append(arc[-1] + math.hypot(q[0] - p[0], q[1] - p[1]))

    def co(x, z, y):
        return mm((x, y, z)) if plane == 'XZ' else mm((x, z, -y))
    sides = [(lambda o: (-(a_mm + o), -(b_mm + o)), lambda o: ((a_mm + o), -(b_mm + o)), 0),
             (lambda o: ((a_mm + o), -(b_mm + o)), lambda o: ((a_mm + o), (b_mm + o)), 1),
             (lambda o: ((a_mm + o), (b_mm + o)), lambda o: (-(a_mm + o), (b_mm + o)), 0),
             (lambda o: (-(a_mm + o), (b_mm + o)), lambda o: (-(a_mm + o), -(b_mm + o)), 1)]
    for c0, c1, ax in sides:
        ring = []
        for i in range(n + 1):
            o, y = profile[i % n]
            p0, p1 = c0(o), c1(o)
            ring.append((bm.verts.new(co(p0[0], p0[1], y)), bm.verts.new(co(p1[0], p1[1], y)), p0[ax], p1[ax], arc[i]))
        for i in range(n):
            A, B = ring[i], ring[i + 1]
            f = bm.faces.new((A[0], A[1], B[1], B[0]))
            for l, (u, v) in zip(f.loops, ((A[2], A[4]), (A[3], A[4]), (B[3], B[4]), (B[2], B[4]))):
                l[uvl].uv = (u / uvs, v / uvs)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=mm(0.0001))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = K.obj_from_bm(name, bm, mat, parent, loc_mm, smooth=True, weighted=False)
    return sharp(o, 35)


def merge(name, objs):
    """Join static parts that share a parent into one mesh (fewer nodes, smaller file)."""
    objs = [o for o in objs if o is not None]
    if len(objs) == 1:
        objs[0].name = name
        return objs[0]
    return K.join(name, objs)


# Bake, export --------------------------------------------------------------------------------------

def bake():
    K.bake_clips()
    for o in bpy.data.objects:
        ad = o.animation_data
        if ad:
            for t in ad.nla_tracks:
                for s in t.strips:
                    s.extrapolation = 'HOLD'


def export(code, extras, bench=False):
    root = bpy.data.objects[code]
    root['gate'] = json.dumps(extras, ensure_ascii=False)
    bake()
    bpy.context.view_layer.update()
    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, f'{code}.glb')
    for o in list(bpy.context.selected_objects):
        o.select_set(False)
    for o in K.S['coll'].objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
        export_animations=True, export_animation_mode='NLA_TRACKS', export_merge_animation='NLA_TRACK',
        export_force_sampling=True, export_optimize_animation_size=True,
        export_optimize_animation_keep_anim_armature=False, export_optimize_animation_keep_anim_object=False,
        export_anim_slide_to_zero=False, export_lights=False, export_cameras=True, export_extras=True,
        export_def_bones=True, export_image_format='AUTO', export_tangents=False, export_vertex_color='NONE',
        export_jpeg_quality=86)
    print('EXPORTED', out, os.path.getsize(out) // 1024, 'KB')
    return out


# Checks --------------------------------------------------------------------------------------------

def meshes():
    return [o for o in K.S['coll'].objects if o.type == 'MESH']


def check(dur_s, footprint=0.85, top=3.0, floor=1.236, near=0.05, skip_bounds=(), bench=False):
    """Every frame: footprint radius and height of all geometry, nearest geometry to CAM; WINDOW at rest in the
    last quarter. Prints a summary line and returns the list of problems."""
    sc = bpy.context.scene
    cam = bpy.data.objects['CAM']
    win = bpy.data.objects['WINDOW']
    frames = int(round(dur_s * FPS))
    problems, worst_r, worst_top, worst_low, worst_near = [], 0, 0, 9, 9
    win_m = []
    for fr in range(frames + 1):
        sc.frame_set(fr)
        dg = bpy.context.evaluated_depsgraph_get()
        verts, polys = [], []
        for o in meshes():
            ev = o.evaluated_get(dg)
            me = ev.to_mesh()
            mw = ev.matrix_world
            base = len(verts)
            pts = [mw @ v.co for v in me.vertices]
            verts += pts
            polys += [[base + i for i in p.vertices] for p in me.polygons]
            if o.name not in skip_bounds and not bench:
                for p in pts:
                    r = math.hypot(p.x, p.y)
                    worst_r = max(worst_r, r)
                    worst_top = max(worst_top, p.z)
                    worst_low = min(worst_low, p.z)
            ev.to_mesh_clear()
        tree = BVHTree.FromPolygons(verts, polys)
        hit = tree.find_nearest(cam.matrix_world.translation)
        if hit[0] is not None:
            worst_near = min(worst_near, hit[3])
            if hit[3] < near:
                problems.append(f'frame {fr}: geometry {hit[3] * 100:.1f} cm from CAM')
        win_m.append(win.matrix_world.copy())
    q0 = int(math.floor(frames * 0.75))
    for fr in range(q0, frames + 1):
        d = max(abs(a - b) for ra, rb in zip(win_m[fr], win_m[frames]) for a, b in zip(ra, rb))
        if d > 1e-5:
            problems.append(f'WINDOW moves at frame {fr} (last quarter)')
            break
    if not bench:
        if worst_r > footprint:
            problems.append(f'footprint radius {worst_r:.3f} m > {footprint}')
        if worst_top > top:
            problems.append(f'top {worst_top:.3f} m > {top}')
        if worst_low < floor - 0.002:
            problems.append(f'lowest point {worst_low:.3f} m below the podium top')
    sc.frame_set(0)
    print(f'CHECK radius {worst_r:.3f} top {worst_top:.3f} low {worst_low:.3f} nearestToCam {worst_near * 100:.1f} cm')
    for p in problems[:12]:
        print('PROBLEM', p)
    return problems


def window_report():
    """Distance and alignment of CAM to WINDOW at the last frame."""
    sc = bpy.context.scene
    sc.frame_set(sc.frame_end)
    cam, win = bpy.data.objects['CAM'], bpy.data.objects['WINDOW']
    me = win.data
    pts = [win.matrix_world @ v.co for v in me.vertices]
    c = sum(pts, Vector()) / len(pts)
    n = (win.matrix_world.to_3x3() @ me.polygons[0].normal).normalized()
    cp = cam.matrix_world.translation
    fwd = (cam.matrix_world.to_3x3() @ Vector((0, 0, -1))).normalized()
    to_c = (c - cp)
    off = (to_c - fwd * to_c.dot(fwd)).length
    print(f'WINDOW centre {tuple(round(x, 4) for x in c)} distance {to_c.length:.3f} m, axis error '
          f'{math.degrees(fwd.angle(-n)):.2f} deg, centre offset {off * 1000:.1f} mm')
    sc.frame_set(0)


# Review room and stills ----------------------------------------------------------------------------

def _m(name, col, rough=0.6, metal=0.0, emit=None, strength=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = strength
    return m


def _cube(name, size, loc, m, coll):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    o.location = loc
    me.materials.append(m)
    coll.objects.link(o)
    return o


def _disc(name, r, h, loc, m, coll, segs=64):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r, radius2=r, depth=h)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    o = bpy.data.objects.new(name, me)
    o.location = loc
    me.materials.append(m)
    coll.objects.link(o)
    return o


def review_room():
    """Dark placeholder room in the gallery room frame. Not exported (export runs before this)."""
    coll = bpy.data.collections.new('ReviewRoom')
    bpy.context.scene.collection.children.link(coll)
    wall = _m('rv_wall', srgb('#2a1a14'), 0.8)
    shelf = _m('rv_shelf', srgb('#5a3a26'), 0.7)
    floor = _m('rv_floor', srgb('#3c4140'), 0.5)
    ceil = _m('rv_ceil', srgb('#2a1c16'), 0.9)
    red = _m('rv_red', srgb('#5e1612'), 0.7)
    brass = _m('rv_brass', srgb('#b08d57'), 0.35, 1.0)
    pod = _m('rv_pod', srgb('#8a6a4c'), 0.6)
    cap = _m('rv_cap', srgb('#141617'), 0.45)
    lamp = _m('rv_lamp', (1, 0.9, 0.75), 0.5, emit=(1, 0.88, 0.7), strength=6)
    _cube('rv_floor', (5.3, 6.76, 0.02), (0, -0.26, -0.01), floor, coll)
    _cube('rv_ceil', (5.3, 6.76, 0.02), (0, -0.26, 4.11), ceil, coll)
    _cube('rv_back', (5.3, 0.05, 4.1), (0, 3.145, 2.05), wall, coll)
    _cube('rv_front', (5.3, 0.05, 4.1), (0, -3.665, 2.05), wall, coll)
    _cube('rv_panel', (2.8, 0.02, 3.7), (0, 3.11, 2.05), red, coll)
    for x in (-1.475, 1.475):
        _cube('rv_fr', (0.06, 0.03, 3.87), (x, 3.1, 2.05), brass, coll)
    for z in (0.115, 3.985):
        _cube('rv_fr', (2.95, 0.03, 0.06), (0, 3.1, z), brass, coll)
    for s in (-1, 1):
        _cube('rv_side', (0.05, 6.76, 4.1), (s * 2.675, -0.26, 2.05), wall, coll)
        for k in range(8):
            _cube('rv_shelfb', (0.32, 6.6, 0.03), (s * 2.49, -0.26, 0.3 + k * 0.48), shelf, coll)
        for k in range(14):
            _cube('rv_upr', (0.34, 0.04, 4.0), (s * 2.48, -3.4 + k * 0.48, 2.0), shelf, coll)
    _disc('rv_podium', 0.94, 1.2, (0, 0, 0.6), pod, coll)
    _disc('rv_podium2', 0.92, 0.036, (0, 0, 1.218), cap, coll)
    _disc('rv_light', 1.2, 0.04, (0, 0, 3.99), lamp, coll)
    sc = bpy.context.scene
    w = sc.world or bpy.data.worlds.new('rv_world')
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value = (0.20, 0.17, 0.14, 1)
    bg.inputs['Strength'].default_value = 0.45
    sun = bpy.data.lights.new('rv_sun', 'SUN')
    sun.energy, sun.color, sun.angle = 2.2, (1, 0.93, 0.82), math.radians(8)
    so = bpy.data.objects.new('rv_sun', sun)
    so.rotation_euler = (math.radians(38), 0, math.radians(8))
    coll.objects.link(so)
    pt = bpy.data.lights.new('rv_pt', 'POINT')
    pt.energy, pt.color, pt.shadow_soft_size = 18, (1, 0.8, 0.6), 0.1
    po = bpy.data.objects.new('rv_pt', pt)
    coll.objects.link(po)
    po.parent = bpy.data.objects['CAM']
    po.location = (0.25, 0.25, 0.1)
    ar = bpy.data.lights.new('rv_area', 'AREA')
    ar.energy, ar.size, ar.color = 260, 2.2, (1, 0.88, 0.72)
    ao = bpy.data.objects.new('rv_area', ar)
    ao.location = (0, 0, 3.9)
    coll.objects.link(ao)
    return coll


def garden_frame(dest_img):
    """Mix the WINDOW texture towards a destination picture (render-only preview of the reveal)."""
    m = bpy.data.materials['WINDOW']
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    t = next(n for n in nt.nodes if n.type == 'TEX_IMAGE')
    d = nt.nodes.new('ShaderNodeTexImage')
    d.image = bpy.data.images.load(dest_img, check_existing=True)
    d.extension = 'EXTEND'
    mix = nt.nodes.new('ShaderNodeMix')
    mix.data_type = 'RGBA'
    mix.inputs['Factor'].default_value = 0.0
    nt.links.new(t.outputs['Color'], mix.inputs['A'])
    nt.links.new(d.outputs['Color'], mix.inputs['B'])
    nt.links.new(mix.outputs['Result'], b.inputs['Base Color'])
    em = nt.nodes.new('ShaderNodeEmission')
    sh = nt.nodes.new('ShaderNodeMixShader')
    out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    nt.links.new(mix.outputs['Result'], em.inputs['Color'])
    em.inputs['Strength'].default_value = 1.0
    nt.links.new(b.outputs['BSDF'], sh.inputs[1])
    nt.links.new(em.outputs['Emission'], sh.inputs[2])
    nt.links.new(sh.outputs['Shader'], out.inputs['Surface'])
    sh.inputs['Fac'].default_value = 0.0
    return mix, sh


def render_stills(code, frames, dest_img=None, fac=(0.0, 0.5, 1.0), room=True, samples=48, extra_setup=None):
    sc = bpy.context.scene
    if room:
        review_room()
    if extra_setup:
        extra_setup()
    try:
        sc.render.engine = 'BLENDER_EEVEE'
    except TypeError as e:
        print('engine', e)
    try:
        sc.eevee.taa_render_samples = samples
        sc.eevee.use_shadows = True
        sc.eevee.use_raytracing = True
    except AttributeError:
        pass
    sc.render.resolution_x, sc.render.resolution_y = 1280, 720
    sc.render.film_transparent = False
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'None'
    sc.render.image_settings.file_format = 'PNG'
    os.makedirs(REVIEW, exist_ok=True)
    mix = sh = None
    if dest_img:
        mix, sh = garden_frame(dest_img)
    for i, (fr, f) in enumerate(zip(frames, fac)):
        sc.frame_set(fr)
        if mix:
            mix.inputs['Factor'].default_value = f
            sh.inputs['Fac'].default_value = f
        sc.render.filepath = os.path.join(REVIEW, f'{code}_{i}.png')
        bpy.ops.render.render(write_still=True)
        print('RENDERED', sc.render.filepath)
