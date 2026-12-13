"""Shared code for the SMKI gate objects S00 to S07 (Blender 5.2, headless, metres, Z up, entrance toward -Y).

Geometry helpers come from studio/lib/smki.py (bevelled box, cyl, prism, slab, armature, track, bake_clips) with one
unit per metre (mm() divides by 1000). Never call smki.export(): it writes into models/ and studio/.
Each object script calls: setup -> build -> camera -> finish(...), which bakes the `gate` clip, runs the extra checks
(lens clearance, final ray casts, WINDOW at rest, roll, UV orientation), exports galeri/models/gate/<code>.glb, prints a
size breakdown and renders the three review stills into galeri/blender/review/.
"""
import bpy, bmesh, json, math, os, struct, sys
import numpy as np
from mathutils import Vector, Matrix, Quaternion

HERE = os.path.dirname(os.path.abspath(__file__))
BL = os.path.dirname(HERE)
GALERI = os.path.dirname(BL)
ROOT = os.path.dirname(GALERI)
sys.path.insert(0, os.path.join(ROOT, 'studio', 'lib'))
import smki as K  # noqa: E402

K.FPS = 30
TEX = os.path.join(BL, 'tex')
OUT = os.path.join(GALERI, 'models', 'gate')
REVIEW = os.path.join(BL, 'review')
VFOV = math.radians(65)
TAN = math.tan(VFOV / 2)
START = Vector((0.0, -2.26, 1.955))
TOP = 1.236
mm = K.mm


def T(name):
    return os.path.join(TEX, name)


def setup(code):
    root = K.setup(code, 0.001)
    sc = bpy.context.scene
    sc.render.fps = 30
    sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
    return root


# Materials ------------------------------------------------------------------------------------------

def mapping(m, scale):
    """Repeat every image texture of m (exported as KHR_texture_transform). scale = UV repeats per 100 mm."""
    nt = m.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (scale, scale, 1)
    nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
    for n in list(nt.nodes):
        if n.type == 'TEX_IMAGE':
            nt.links.new(mp.outputs['Vector'], n.inputs['Vector'])
    return m


def walnut(name, rough=0.4, tone=None):
    m = K.mat(name, tex=T('smki_walnut.jpg'), normal=T('smki_walnut_n.jpg'), normal_strength=0.5, rough=rough)
    return mapping(m, 0.4)


def brass(name, rough=0.3, color='#B8904F'):
    m = K.mat(name, color=K.srgb(color), rough=rough, metal=1.0, normal=T('smki_brushed_n.jpg'), normal_strength=0.35)
    return mapping(m, 1.0)


def flat(name, color, rough=0.5, metal=0.0, **kw):
    return K.mat(name, color=K.srgb(color) if isinstance(color, str) else color, rough=rough, metal=metal, **kw)


def printed(name, image, rough=0.7, paper_normal=False, emissive=False, emit=1.0):
    kw = {}
    if paper_normal:
        kw = dict(normal=T('smki_paper_n.jpg'), normal_strength=0.25)
    m = K.mat(name, tex=T(image), rough=rough, **kw)
    if paper_normal:
        nt = m.node_tree
        for n in nt.nodes:
            if n.type == 'TEX_IMAGE' and n.image.name.startswith('smki_paper_n'):
                tc, mp = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeMapping')
                mp.inputs['Scale'].default_value = (6, 6, 1)
                nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
                nt.links.new(mp.outputs['Vector'], n.inputs['Vector'])
    if emissive:
        nt = m.node_tree
        b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
        t = next(n for n in nt.nodes if n.type == 'TEX_IMAGE' and n.image.name == os.path.basename(T(image)))
        nt.links.new(t.outputs['Color'], b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value = emit
    return m


# Geometry -------------------------------------------------------------------------------------------

def freeze(o):
    """Bake modifiers (weighted normals) into the mesh so linked duplicates share one exported mesh."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    old = o.data
    o.modifiers.clear()
    o.data = me
    me.name = o.name
    if old.users == 0:
        bpy.data.meshes.remove(old)
    return o


def proto(o):
    """Freeze o and drop the object, keeping its mesh for linked duplicates."""
    freeze(o)
    me = o.data
    bpy.data.objects.remove(o)
    return me


def merge(name, objs):
    """Join static parts into one mesh (fewer glTF nodes, meshes and accessors)."""
    objs = [o for o in objs if o.type == 'MESH']
    return K.join(name, objs) if len(objs) > 1 else objs[0]


def kids(parent, exclude=()):
    return [o for o in parent.children if o.type == 'MESH' and o.data.users == 1 and o.name not in exclude and o.name != 'WINDOW']


def set_origin(o, loc_mm):
    """Move the object origin to loc_mm (parent space) without moving its geometry; scale-hidden parts collapse there."""
    new = mm(Vector(loc_mm))
    d = o.location - new
    o.data.transform(Matrix.Translation(d))
    o.location = new
    return o


def inst(name, src, loc_mm=(0, 0, 0), rot=(0, 0, 0), parent=None, scale=None):
    o = bpy.data.objects.new(name, src if isinstance(src, bpy.types.Mesh) else src.data)
    o.location = mm(loc_mm)
    o.rotation_euler = rot
    if scale:
        o.scale = scale
    return K.link(o, parent)


def quad_uv(obj, rect, faces=None):
    """Remap the 0..1 UVs of obj (or of the given polygon indices) into rect = (u0, v0, u1, v1)."""
    u0, v0, u1, v1 = rect
    me = obj.data
    uv = me.uv_layers.active.data
    polys = me.polygons if faces is None else [me.polygons[i] for i in faces]
    for p in polys:
        for li in p.loop_indices:
            u, v = uv[li].uv
            uv[li].uv = (u0 + (u1 - u0) * u, v0 + (v1 - v0) * v)


def uv_planar(obj, rect, axes=(0, 1)):
    """Planar UV over the object's local bounding box on two axes (0 x, 1 y, 2 z), remapped into rect."""
    me = obj.data
    co = [v.co for v in me.vertices]
    lo = [min(c[a] for c in co) for a in axes]
    hi = [max(c[a] for c in co) for a in axes]
    uv = me.uv_layers.active.data
    u0, v0, u1, v1 = rect
    for p in me.polygons:
        for li, vi in zip(p.loop_indices, p.vertices):
            c = me.vertices[vi].co
            a = (c[axes[0]] - lo[0]) / (hi[0] - lo[0])
            b = (c[axes[1]] - lo[1]) / (hi[1] - lo[1])
            uv[li].uv = (u0 + (u1 - u0) * a, v0 + (v1 - v0) * b)


def window(w_mm, h_mm, mat, parent=None, loc_mm=(0, 0, 0), rot=(0, 0, 0)):
    """The WINDOW face: one quad in the local XZ plane facing -Y, UV (0,0) bottom-left seen from -Y."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    vs = [bm.verts.new(mm(c)) for c in ((-w_mm / 2, 0, -h_mm / 2), (w_mm / 2, 0, -h_mm / 2), (w_mm / 2, 0, h_mm / 2), (-w_mm / 2, 0, h_mm / 2))]
    f = bm.faces.new(vs)
    for l, t in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        l[uv].uv = t
    bm.normal_update()
    if f.normal.y > 0:
        f.normal_flip()
    me = bpy.data.meshes.new('WINDOW')
    bm.to_mesh(me)
    bm.free()
    me.materials.append(mat)
    o = bpy.data.objects.new('WINDOW', me)
    o.location = mm(loc_mm)
    o.rotation_euler = rot
    return K.link(o, parent)


def plate_xz(name, w_mm, h_mm, t_mm, mats, parent=None, loc_mm=(0, 0, 0), bevel=0.0, r_mm=0.0, n=6):
    """Thin plate in XZ (front toward -Y), front face UV 0..1, slots 0 front, 1 back, 2 edge."""
    outline = K.rounded_rect(w_mm, h_mm, r_mm, n) if r_mm else [(-w_mm / 2, -h_mm / 2), (w_mm / 2, -h_mm / 2), (w_mm / 2, h_mm / 2), (-w_mm / 2, h_mm / 2)]
    return K.slab(name, outline, t_mm, 'XZ', loc_mm, mats, parent, uv_box=(-w_mm / 2, -h_mm / 2, w_mm / 2, h_mm / 2), bevel=bevel)


def sheet_xy(name, w_mm, h_mm, t_mm, mats, parent=None, loc_mm=(0, 0, 0), origin=(0.5, 0.5)):
    """Paper sheet lying in XY (top face +Z, UV 0..1 with v along +Y), slots 0 top, 1 bottom, 2 edge."""
    x0, y0 = -origin[0] * w_mm, -origin[1] * h_mm
    outline = [(x0, y0), (x0 + w_mm, y0), (x0 + w_mm, y0 + h_mm), (x0, y0 + h_mm)]
    return K.slab(name, outline, t_mm, 'XY', loc_mm, mats, parent, uv_box=(x0, y0, x0 + w_mm, y0 + h_mm))


def disc_xz(name, r_mm, t_mm, mats, parent=None, loc_mm=(0, 0, 0), segs=48, outline=None):
    """Disc (or any outline) in XZ facing -Y with planar front UV over its bounding square; slots 0 front, 1 back, 2 edge."""
    pts = outline or [(r_mm * math.cos(2 * math.pi * i / segs), r_mm * math.sin(2 * math.pi * i / segs)) for i in range(segs)]
    R = max(max(abs(a), abs(b)) for a, b in pts)
    return K.slab(name, pts, t_mm, 'XZ', loc_mm, mats, parent, uv_box=(-R, -R, R, R))


def gear_outline(r_mm, teeth, depth_mm):
    pts = []
    for i in range(teeth):
        a = 2 * math.pi * i / teeth
        da = 2 * math.pi / teeth
        for f, rr in ((0.0, r_mm - depth_mm), (0.18, r_mm), (0.5, r_mm), (0.68, r_mm - depth_mm)):
            pts.append((rr * math.cos(a + f * da), rr * math.sin(a + f * da)))
    return pts


def ring_pts(r_mm, n=32, plane='XZ', c=(0, 0, 0)):
    out = []
    for i in range(n + 1):
        a = 2 * math.pi * i / n
        u, v = r_mm * math.cos(a), r_mm * math.sin(a)
        out.append({'XZ': (c[0] + u, c[1], c[2] + v), 'YZ': (c[0], c[1] + u, c[2] + v), 'XY': (c[0] + u, c[1] + v, c[2])}[plane])
    return out


# Camera ---------------------------------------------------------------------------------------------

def _hermite(keys, t, idx):
    """C1 cubic through (time, vector) keys with zero velocity at both ends."""
    ts = [k[0] for k in keys]
    P = [Vector(k[idx]) for k in keys]
    n = len(keys)
    M = []
    for i in range(n):
        if i == 0 or i == n - 1:
            M.append(Vector((0, 0, 0)))
        else:
            M.append((P[i + 1] - P[i - 1]) / (ts[i + 1] - ts[i - 1]))
    if t <= ts[0]:
        return P[0].copy()
    if t >= ts[-1]:
        return P[-1].copy()
    i = max(j for j in range(n - 1) if ts[j] <= t)
    h = ts[i + 1] - ts[i]
    u = (t - ts[i]) / h
    h00, h10, h01, h11 = 2 * u ** 3 - 3 * u ** 2 + 1, u ** 3 - 2 * u ** 2 + u, -2 * u ** 3 + 3 * u ** 2, u ** 3 - u ** 2
    return P[i] * h00 + M[i] * (h * h10) + P[i + 1] * h01 + M[i + 1] * (h * h11)


def look(pos, target, up):
    f = (Vector(target) - Vector(pos)).normalized()
    r = f.cross(Vector(up)).normalized()
    u = r.cross(f)
    return Matrix((r, u, -f)).transposed().to_quaternion()


def end_pose(center, normal, up, h_mm, overfill=1.0):
    """Camera square to a face of height h_mm: (position, target, up)."""
    d = mm(h_mm) / 2 / TAN / overfill
    c = Vector(center)
    return c + Vector(normal).normalized() * d, c, Vector(up).normalized()


def camera(root, keys, dur_ms):
    """keys: [(t_s, pos, target, up)], first must be the room-entry pose. Baked per frame as a quaternion."""
    cd = bpy.data.cameras.new('CAM')
    cd.sensor_fit = 'VERTICAL'
    cd.angle_y = VFOV
    cd.clip_start, cd.clip_end = 0.03, 60.0
    cam = bpy.data.objects.new('CAM', cd)
    K.link(cam, root)
    cam.rotation_mode = 'QUATERNION'
    nfr = int(round(dur_ms * 30 / 1000))
    poses, prev = [], None
    for fr in range(nfr + 1):
        t = fr / 30
        p, tg, up = _hermite(keys, t, 1), _hermite(keys, t, 2), _hermite(keys, t, 3)
        q = look(p, tg, up)
        if prev is not None and prev.dot(q) < 0:
            q.negate()
        prev = q
        poses.append((p, q))
    idx = lambda ms: min(nfr, int(round(ms * 30 / 1000)))
    K.track('gate', cam, 'location', lambda ms: tuple(poses[idx(ms)][0]), dur_ms)
    K.track('gate', cam, 'rotation_quaternion', lambda ms: tuple(poses[idx(ms)][1]), dur_ms)
    cam.location, cam.rotation_quaternion = poses[0]
    return cam


# Animation helpers ------------------------------------------------------------------------------------

def anim(target, path, fn, dur_ms, index=None, bone=None):
    """fn(t_seconds) -> value."""
    K.track('gate', target, path, lambda ms: fn(ms / 1000), dur_ms, index=index, bone=bone)


def ramp(t, t0, t1, kind='inout'):
    if t1 <= t0:
        return 1.0 if t >= t1 else 0.0
    return K.ease((t - t0) / (t1 - t0), kind)


def toggle(target, t_on, dur_ms, appear=True, flicker=()):
    """Visibility by scale (glTF has no visibility track): 1e-4 before t_on and 1 after, or the reverse."""
    s0 = target.scale.copy()

    def f(t):
        on = t >= t_on
        for a, b in flicker:
            if a <= t < b:
                on = not on
        v = on if appear else not on
        return tuple(s0 * (1.0 if v else 1e-4))
    anim(target, 'scale', f, dur_ms)


# Verification -----------------------------------------------------------------------------------------

def _mesh_points(o, dg):
    ev = o.evaluated_get(dg)
    me = ev.to_mesh()
    n = len(me.vertices)
    co = np.empty(n * 3, np.float32)
    me.vertices.foreach_get('co', co)
    ev.to_mesh_clear()
    co = co.reshape(-1, 3)
    mw = np.array(o.matrix_world)
    return co @ mw[:3, :3].T + mw[:3, 3]


def verify(cam, win, nfr, root, step=1):
    sc = bpy.context.scene
    problems = []
    meshes = [o for o in root.children_recursive if o.type == 'MESH']
    tanv = TAN
    tanh = TAN * 16 / 9
    worst = (9, None, None)
    win_mats = []
    rolls = []
    for fr in range(0, nfr + 1, step):
        sc.frame_set(fr)
        dg = bpy.context.evaluated_depsgraph_get()
        cm = cam.matrix_world.copy()
        r = cm.col[0].xyz
        rolls.append(abs(math.degrees(math.asin(max(-1, min(1, r.z))))))
        inv = np.array(cm.inverted())
        for o in meshes:
            pts = _mesh_points(o, dg)
            c = pts @ inv[:3, :3].T + inv[:3, 3]
            depth = -c[:, 2]
            m = (depth > -0.005) & (depth < 0.045) & (np.abs(c[:, 0]) < np.maximum(depth, 0.031) * tanh + 0.004) & (np.abs(c[:, 1]) < np.maximum(depth, 0.031) * tanv + 0.004)
            if m.any():
                dmin = float(depth[m].min())
                if dmin < worst[0]:
                    worst = (dmin, o.name, fr)
        if fr >= nfr * 0.75 - 1e-6:
            win_mats.append(win.matrix_world.copy())
    if worst[1]:
        problems.append(f'geometry within 4.5 cm of the lens inside the frustum: {worst[1]} at frame {worst[2]} depth {worst[0]:.3f}')
    if max(rolls) > 4:
        problems.append(f'roll {max(rolls):.1f} deg')
    if any((m - win_mats[0]).to_quaternion().angle > 1e-4 or (m.translation - win_mats[0].translation).length > 1e-5 for m in win_mats):
        flat_ = max(max(abs(a - b) for a, b in zip(r1, r2)) for m in win_mats for r1, r2 in zip(m, win_mats[0]))
        if flat_ > 1e-5:
            problems.append('WINDOW moves in the last 25 percent')
    sc.frame_set(nfr)
    dg = bpy.context.evaluated_depsgraph_get()
    cm = cam.matrix_world
    pos = cm.translation
    me = win.data
    wm = win.matrix_world
    corners = {}
    uvl = me.uv_layers.active.data
    for p in me.polygons:
        for li, vi in zip(p.loop_indices, p.vertices):
            corners[tuple(round(x) for x in uvl[li].uv)] = wm @ me.vertices[vi].co
    ctr = sum(corners.values(), Vector()) / len(corners)
    hits = []
    for key, c in list(corners.items()) + [('c', ctr)]:
        tgt = c.lerp(ctr, 0.03) if key != 'c' else c
        d = (tgt - pos)
        ok, loc, nrm, idx, ob, mat = sc.ray_cast(dg, pos, d.normalized(), distance=d.length + 0.01)
        hits.append(ob.name if ok else None)
    if any(h != 'WINDOW' for h in hits):
        problems.append(f'final ray casts hit {hits}')
    inv = cm.inverted()
    c00 = inv @ corners[(0, 0)]
    c11 = inv @ corners[(1, 1)]
    if not (c00.x < 0 and c00.y < 0 and c11.x > 0 and c11.y > 0):
        problems.append('WINDOW UV orientation wrong in the last frame')
    ndc = []
    for c in corners.values():
        v = inv @ c
        ndc.append((v.x / (-v.z * TAN * 16 / 9), v.y / (-v.z * TAN)))
    fill = (min(x for x, _ in ndc), max(x for x, _ in ndc), min(y for _, y in ndc), max(y for _, y in ndc))
    dist = (pos - ctr).length
    print(f'VERIFY max roll {max(rolls):.2f} deg, nearest lens geometry {worst}, final distance {dist:.3f} m, '
          f'WINDOW ndc x {fill[0]:.3f}..{fill[1]:.3f} y {fill[2]:.3f}..{fill[3]:.3f}, rays {hits}')
    if fill[0] > -0.97 or fill[1] < 0.97 or fill[2] > -0.97 or fill[3] < 0.97:
        problems.append('WINDOW does not fill the final frame')
    sc.frame_set(0)
    return problems, dist


# Export ------------------------------------------------------------------------------------------------

def breakdown(path):
    buf = open(path, 'rb').read()
    jl = struct.unpack('<I', buf[12:16])[0]
    js = json.loads(buf[20:20 + jl])
    bv = js['bufferViews']
    img = sum(bv[i['bufferView']]['byteLength'] for i in js.get('images', []))
    anim_acc = set()
    for a in js.get('animations', []):
        for s in a['samplers']:
            anim_acc.update((s['input'], s['output']))
    anim_bv = {js['accessors'][i]['bufferView'] for i in anim_acc}
    an = sum(bv[i]['byteLength'] for i in anim_bv)
    total = len(buf)
    return {'KB': total // 1024, 'imagesKB': img // 1024, 'animKB': an // 1024, 'geomKB': (total - img - an) // 1024,
            'meshes': len(js['meshes']), 'nodes': len(js['nodes']), 'images': [(i.get('name'), bv[i['bufferView']]['byteLength'] // 1024) for i in js.get('images', [])]}


def finish(code, root, cam, win, dur_ms, reveal, motion, podium=True, stills=None):
    sc = bpy.context.scene
    nfr = int(round(dur_ms * 30 / 1000))
    sc.frame_start, sc.frame_end = 0, nfr
    root['gate'] = json.dumps({'code': code, 'duration': round(dur_ms / 1000, 3), 'reveal': [round(reveal[0], 3), round(reveal[1], 3)],
                               'windowAspect': window_aspect(win), 'motion': motion}, ensure_ascii=False)
    K.bake_clips()
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    seen, rep = set(), []
    for o in K.S['coll'].objects:
        if o.type == 'MESH' and o.data.name not in seen:
            seen.add(o.data.name)
            ev = o.evaluated_get(dg).to_mesh()
            rep.append((len(ev.loops), sum(len(p.vertices) - 2 for p in ev.polygons), o.name))
            o.evaluated_get(dg).to_mesh_clear()
    rep.sort(reverse=True)
    print('MESHES loops/tris', sum(r[0] for r in rep), sum(r[1] for r in rep), rep[:14])
    problems, dist = verify(cam, win, nfr, root)
    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, f'{code}.glb')
    for o in list(bpy.context.selected_objects):
        o.select_set(False)
    for o in K.S['coll'].objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
        export_animations=True, export_animation_mode='NLA_TRACKS', export_merge_animation='NLA_TRACK',
        export_force_sampling=True, export_frame_range=True, export_optimize_animation_size=True,
        export_optimize_animation_keep_anim_armature=False, export_optimize_animation_keep_anim_object=False,
        export_anim_slide_to_zero=False, export_lights=False, export_cameras=True, export_extras=True,
        export_def_bones=True, export_image_format='AUTO', export_draco_mesh_compression_enable=False,
        export_tangents=False)
    print('EXPORTED', out, json.dumps(breakdown(out)))
    print('PROBLEMS', problems if problems else 'none')
    blend = os.path.join(BL, 'smki', f'{code}.blend')
    bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
    if '--no-review' not in sys.argv:
        frames = stills or [0, int(round((reveal[0] + reveal[1]) / 2 * 30)), nfr]
        review(code, frames, podium)
    return problems


def window_aspect(win):
    me = win.data
    vs = [win.matrix_world.to_3x3() @ v.co for v in me.vertices]
    uvl = me.uv_layers.active.data
    c = {}
    for p in me.polygons:
        for li, vi in zip(p.loop_indices, p.vertices):
            c[tuple(round(x) for x in uvl[li].uv)] = me.vertices[vi].co
    w = (c[(1, 0)] - c[(0, 0)]).length
    h = (c[(0, 1)] - c[(0, 0)]).length
    return round(w / h, 3)


# Review stills -----------------------------------------------------------------------------------------

def _room(podium):
    coll = bpy.data.collections.new('REVIEW')
    bpy.context.scene.collection.children.link(coll)

    def add(o):
        coll.objects.link(o)
        return o

    def boxm(name, size, loc, col, rough=0.8, metal=0.0, emit=None):
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.scale(bm, vec=size, verts=bm.verts)
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value = (*col, 1)
        b.inputs['Roughness'].default_value = rough
        b.inputs['Metallic'].default_value = metal
        if emit:
            b.inputs['Emission Color'].default_value = (*emit, 1)
            b.inputs['Emission Strength'].default_value = 1.0
        me.materials.append(m)
        o = bpy.data.objects.new(name, me)
        o.location = loc
        return add(o)
    dark = (0.018, 0.016, 0.014)
    if podium:
        boxm('floor', (5.3, 6.76, 0.02), (0, -0.26, -0.01), (0.03, 0.028, 0.026), 0.35)
        boxm('ceil', (5.3, 6.76, 0.02), (0, -0.26, 4.11), dark)
        for sx in (-1, 1):
            boxm(f'wall{sx}', (0.05, 6.76, 4.1), (sx * 2.675, -0.26, 2.05), (0.04, 0.03, 0.022), 0.7)
            for i in range(9):
                boxm(f'shelf{sx}{i}', (0.3, 6.6, 0.025), (sx * 2.5, -0.26, 0.35 + i * 0.42), (0.06, 0.045, 0.03), 0.6)
        boxm('back', (5.3, 0.05, 4.1), (0, 3.145, 2.05), (0.03, 0.026, 0.022), 0.7)
        for x, z, w, h in ((0, 3.985, 2.95, 0.05), (0, 0.115, 2.95, 0.05), (-1.45, 2.05, 0.05, 3.87), (1.45, 2.05, 0.05, 3.87)):
            boxm('frame', (w, 0.03, h), (x, 3.11, z), (0.55, 0.38, 0.17), 0.35, 1.0)
        bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.94, depth=1.2, location=(0, 0, 0.6))
        pod = bpy.context.object
        bpy.context.scene.collection.objects.unlink(pod)
        add(pod)
        m = bpy.data.materials.new('pod'); m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value = (0.06, 0.055, 0.05, 1); b.inputs['Roughness'].default_value = 0.5
        pod.data.materials.append(m)
        bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.916, depth=0.036, location=(0, 0, 1.218))
        cap = bpy.context.object
        bpy.context.scene.collection.objects.unlink(cap)
        add(cap)
        m2 = bpy.data.materials.new('cap'); m2.use_nodes = True
        b = next(n for n in m2.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value = (0.008, 0.008, 0.008, 1); b.inputs['Roughness'].default_value = 0.3
        cap.data.materials.append(m2)
    else:
        boxm('floor', (4.0, 9.0, 0.02), (0, 0, -0.01), (0.05, 0.04, 0.032), 0.4)
        for sx in (-1, 1):
            boxm(f'wall{sx}', (0.05, 9.0, 4.0), (sx * 2.0, 0, 2.0), (0.06, 0.045, 0.03), 0.7)
        boxm('ceil', (4.0, 9.0, 0.02), (0, 0, 4.0), dark)
        boxm('end', (4.0, 0.05, 4.0), (0, 4.0, 2.0), (0.05, 0.04, 0.032), 0.7)
    return coll


def review(code, frames, podium=True):
    sc = bpy.context.scene
    coll = _room(podium)
    for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
        try:
            sc.render.engine = eng
            break
        except TypeError:
            continue
    try:
        sc.eevee.taa_render_samples = 48
        sc.eevee.use_raytracing = True
        sc.eevee.use_shadows = True
    except Exception:
        pass
    sc.render.resolution_x, sc.render.resolution_y = 1280, 720
    sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = 'PNG'
    sc.view_settings.view_transform = 'AgX'
    w = sc.world or bpy.data.worlds.new('W')
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value = (0.20, 0.17, 0.13, 1)
    bg.inputs['Strength'].default_value = 0.35

    def light(name, kind, loc, rot, energy, color, size=0.2, parent=None):
        ld = bpy.data.lights.new(name, kind)
        ld.energy = energy
        ld.color = color
        if kind == 'AREA':
            ld.shape = 'DISK'
            ld.size = size
        elif kind != 'SUN':
            ld.shadow_soft_size = size
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = rot
        coll.objects.link(lo)
        if parent:
            lo.parent = parent
        return lo
    light('sun', 'SUN', (0, -2, 6), (math.radians(35), 0, 0), 2.2, (1.0, 0.96, 0.9))
    light('ceil', 'AREA', (0, 0, 3.98), (0, 0, 0), 260, (1.0, 0.88, 0.72), 2.4)
    cam = bpy.data.objects['CAM']
    light('camlight', 'POINT', (0.15, 0.25, 0.1), (0, 0, 0), 18, (1.0, 0.85, 0.65), 0.1, parent=cam)
    sc.camera = cam
    os.makedirs(REVIEW, exist_ok=True)
    extra = [int(a) for a in sys.argv[sys.argv.index('--extra') + 1].split(',')] if '--extra' in sys.argv else []
    camlight = bpy.data.objects['camlight']
    win = bpy.data.objects['WINDOW']
    for i, fr in enumerate(frames + extra):
        sc.frame_set(fr)
        # a fixed-power camera fill blows out the page once the camera is a hand's width from it
        d = (cam.matrix_world.translation - win.matrix_world.translation).length
        camlight.data.energy = 18 * min(1.0, d / 0.9) ** 2
        sc.render.filepath = os.path.join(REVIEW, f'{code}_{i}.png') if i < len(frames) else \
            os.path.join('/private/tmp/claude-501/s/936940330508/scratchpad', f'{code}_f{fr}.png')
        bpy.ops.render.render(write_still=True)
        print('STILL', sc.render.filepath, 'frame', fr)
