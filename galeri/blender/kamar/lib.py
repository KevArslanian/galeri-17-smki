"""Helpers for the Etika study bedroom (Blender 5.2, headless, --factory-startup).

Every part is written in the page's own three.js space (Y up, the numbers of galeri/etika.htm copied as they are) and
turned into Blender space (x, -z, y) only when the meshes are made, so the glTF exporter's +Y-up conversion gives the
page's coordinates back exactly. Parts are collected per (node, material, priority); each material group is unwrapped
into one atlas, Cycles (CPU only: its Metal kernels crash Blender 5.2.2 here) bakes the projected detail textures,
ambient occlusion and detail normals into it, and the JPEGs are written with libjpeg-turbo so no colour management
touches the bytes. The approach follows galeri/blender/corridor.py.
"""
import bpy, bmesh, json, math, os, random, shutil, struct, subprocess, sys, tempfile
import numpy as np
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
BL = os.path.dirname(HERE)
GALERI = os.path.dirname(BL)
SRC = os.path.join(HERE, 'tex')                 # pictures from tex.py
CACHE = os.path.join(HERE, 'cache')             # baked atlases and the .blend
OUT = os.path.join(GALERI, 'models', 'kamar')
GLB = os.path.join(OUT, 'KAMAR.glb')
REVIEW = os.path.join(BL, 'review')
CJPEG = shutil.which('cjpeg') or '/Users/macbookpro/.homebrew/bin/cjpeg'
DJPEG = shutil.which('djpeg') or '/Users/macbookpro/.homebrew/bin/djpeg'
for d in (CACHE, OUT, REVIEW):
    os.makedirs(d, exist_ok=True)

FL, RX, ZB, ZF, RH = -5.4, 12.0, -3.3, 16.0, 19.0
TOP = FL + RH
TB = Matrix.Rotation(math.pi / 2, 4, 'X')        # three (x, y, z) -> Blender (x, -z, y)
R = random.Random(1717)


def s2l(c):
    c = np.asarray(c, dtype=np.float64)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def l2s(c):
    c = np.clip(np.asarray(c, dtype=np.float64), 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def C(h, k=1.0):
    """'#rrggbb' -> linear RGB tuple, optionally scaled (k < 1 darker)."""
    h = h.lstrip('#')
    return tuple(float(x) * k for x in s2l(np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])))


# Kinds of surface detail. The bake multiplies the part colour by 2x the grey tile, so a tile's mean of 0.5 keeps it.
KIND = {'plain': 0, 'wood': 1, 'plaster': 2, 'weave': 3, 'knit': 4, 'cork': 5, 'card': 6, 'nylon': 7, 'clay': 8,
        'leaf': 9, 'fur': 10, 'brushed': 11, 'paint': 12, 'paper': 13, 'rug': 14}
SCALE = json.load(open(os.path.join(SRC, 'scale.json')))


# Geometry collection ---------------------------------------------------------------------------------------

class Acc:
    def __init__(self):
        self.v, self.f, self.uv, self.col, self.kind, self.rnd = [], [], [], [], [], []


G = {}
XF = [Matrix.Identity(4)]


def rot3(rx=0.0, ry=0.0, rz=0.0):
    """three.js Euler order XYZ: the matrix is Rx * Ry * Rz."""
    return Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rz, 4, 'Z')


class group:
    """Nested transform, like a three.Group: position, then XYZ rotation, then scale."""

    def __init__(self, pos=(0, 0, 0), rot=(0, 0, 0), scale=1.0, M=None):
        s = scale if isinstance(scale, (tuple, list)) else (scale, scale, scale)
        S = Matrix.Diagonal((s[0], s[1], s[2], 1.0))
        self.M = Matrix.Translation(pos) @ (M.to_4x4() if M is not None else rot3(*rot)) @ S

    def __enter__(self):
        XF.append(XF[-1] @ self.M)

    def __exit__(self, *a):
        XF.pop()


def boxuv(f, grain=1):
    """Metric box projection in the part's own frame. grain: the axis (0 x, 1 y, 2 z) that runs up the tile."""
    n = f.normal
    ax = max(range(3), key=lambda i: abs(n[i]))
    plane = [i for i in range(3) if i != ax]
    if grain in plane:
        U, V = [i for i in plane if i != grain][0], grain
    else:
        U, V = plane
    return [(l.vert.co[U], l.vert.co[V]) for l in f.loops]


def emit(bm, node, mat, col, kind='plain', grain=1, prio=1.0, rnd=None, uvscale=1.0, away=None):
    """Add a bmesh (in the current group's local frame) to the collection. If the bmesh carries a 'src' UV layer it
    is kept, otherwise a metric box projection is made before the group transform is applied.
    away: a room-space point the faces must turn from. The AO bake shades the side the normals face, so thin cloth
    has to face the room, not the wall or mattress behind it."""
    if away is not None:
        bm.normal_update()
        p = XF[-1].inverted() @ Vector(away)
        if sum(f.calc_area() * f.normal.dot(f.calc_center_median() - p) for f in bm.faces) < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces)
    lay = bm.loops.layers.uv.get('src')
    # parts that arrive with their own unfolding (surfaces, lathes, sweeps) keep it in the atlas
    a = G.setdefault((node, mat, prio, lay is not None), Acc())
    r = R.random() if rnd is None else rnd
    bm.verts.index_update()
    bm.normal_update()
    k = KIND[kind] if isinstance(kind, str) else kind
    uvs = []
    for f in bm.faces:
        if lay is not None:
            uvs.append([tuple(l[lay].uv) for l in f.loops])
        else:
            uvs.append([(u * uvscale, v * uvscale) for u, v in boxuv(f, grain)])
    M = XF[-1]
    base = len(a.v)
    a.v.extend(tuple(M @ v.co) for v in bm.verts)
    flip = M.to_3x3().determinant() < 0
    for f, uv in zip(bm.faces, uvs):
        idx = [base + v.index for v in f.verts]
        if flip:
            idx, uv = idx[::-1], uv[::-1]
        a.f.append(idx)
        a.uv.append(uv)
        a.col.append(col(f) if callable(col) else col)
        a.kind.append(k)
        a.rnd.append(r)
    bm.free()


DIRS = {'+x': (0, 1), '-x': (0, -1), '+y': (1, 1), '-y': (1, -1), '+z': (2, 1), '-z': (2, -1)}


def box_bm(s, bev=0.02, segs=2, drop=''):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=s, verts=bm.verts)
    bm.normal_update()
    dl = [DIRS[d] for d in drop.split()]
    gone = [f for f in bm.faces if any(f.normal[a] * sg > 0.9 for a, sg in dl)]
    b = min(bev, 0.45 * min(s))
    if b > 1e-5:
        edges = [e for e in bm.edges if not any(f in gone for f in e.link_faces)]
        res = bmesh.ops.bevel(bm, geom=edges, offset=b, segments=segs, profile=0.5, affect='EDGES', clamp_overlap=True)
    bm.normal_update()
    gone = [f for f in bm.faces if any(f.normal[a] * sg > 0.999 for a, sg in dl) and f.calc_area() > 1e-9
            and all(abs(v.co[a] * sg - s[a] / 2) < 1e-5 for v in f.verts for a, sg in dl if f.normal[a] * sg > 0.999)]
    if gone:
        bmesh.ops.delete(bm, geom=gone, context='FACES')
    return bm


def box(node, mat, c, s, col, kind='plain', bev=0.02, segs=2, drop='', rot=(0, 0, 0), grain=1, prio=1.0, rnd=None,
        taper=None):
    """Bevelled box centred at c (three space, in the current group). drop: faces never seen ('-y +x' ...).
    taper: (sx, sz) scale of the top face relative to the bottom, for tapered legs and pots."""
    bm = box_bm(s, bev, segs, drop)
    if taper:
        for v in bm.verts:
            t = (v.co.y + s[1] / 2) / s[1]
            v.co.x *= 1 + (taper[0] - 1) * t
            v.co.z *= 1 + (taper[1] - 1) * t
    with group(c, rot):
        emit(bm, node, mat, col, kind, grain, prio, rnd)


def boxr(node, mat, x0, x1, y0, y1, z0, z1, col, kind='plain', **kw):
    box(node, mat, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (abs(x1 - x0), abs(y1 - y0), abs(z1 - z0)), col, kind,
        **kw)


def cyl(node, mat, c, r, h, col, kind='plain', segs=24, r2=None, bev=0.0, rot=(0, 0, 0), caps='both', prio=1.0,
        grain=1, rnd=None):
    """Cylinder along local Y (three up), like THREE.CylinderGeometry(rTop=r, rBottom=r2, h)."""
    r2 = r if r2 is None else r2
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps != 'none', cap_tris=False, segments=segs, radius1=r2, radius2=r, depth=h)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(-math.pi / 2, 3, 'X'), verts=bm.verts)
    bm.normal_update()
    if caps in ('top', 'bottom'):
        sgn = -1 if caps == 'top' else 1
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.y * sgn > 0.99], context='FACES')
    if bev > 0 and caps != 'none':
        edges = [e for e in bm.edges if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < 0.5]
        bmesh.ops.bevel(bm, geom=edges, offset=min(bev, r * 0.4, h * 0.4), segments=2, profile=0.5, affect='EDGES',
                        clamp_overlap=True)
    uv = bm.loops.layers.uv.new('src')
    cu = 2 * math.pi * max(r, r2)
    for f in bm.faces:
        f.normal_update()
        if abs(f.normal.y) > 0.9:
            for l in f.loops:
                l[uv].uv = (l.vert.co.x, l.vert.co.z)
        else:
            ang = [math.atan2(l.vert.co.z, l.vert.co.x) for l in f.loops]
            if max(ang) - min(ang) > math.pi:
                ang = [a + 2 * math.pi if a < 0 else a for a in ang]
            for l, a in zip(f.loops, ang):
                l[uv].uv = (a / (2 * math.pi) * cu, l.vert.co.y)
    with group(c, rot):
        emit(bm, node, mat, col, kind, grain, prio, rnd)


def lathe_bm(prof, segs=24, closed_top=False):
    """Surface of revolution about local Y. prof: (r, y) from bottom to top. src UV: around x height, in units."""
    bm = bmesh.new()
    rings = []
    for i in range(segs):
        a = 2 * math.pi * i / segs
        rings.append([bm.verts.new((r * math.cos(a), y, -r * math.sin(a))) for r, y in prof])
    uv = bm.loops.layers.uv.new('src')
    arc = [0.0]
    for i in range(1, len(prof)):
        arc.append(arc[-1] + math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]))
    rmax = max(p[0] for p in prof)
    for i in range(segs):
        A, B = rings[i], rings[(i + 1) % segs]
        for j in range(len(prof) - 1):
            vs = [A[j], B[j], B[j + 1], A[j + 1]]
            if prof[j][0] < 1e-6:
                vs = [A[j], B[j + 1], A[j + 1]]
            elif prof[j + 1][0] < 1e-6:
                vs = [A[j], B[j], A[j + 1]]
            try:
                f = bm.faces.new(vs)
            except ValueError:
                continue
            for l in f.loops:
                ii = i if l.vert in A else i + 1
                jj = A.index(l.vert) if l.vert in A else B.index(l.vert)
                l[uv].uv = (ii / segs * 2 * math.pi * rmax, arc[jj])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def lathe(node, mat, c, prof, col, kind='plain', segs=24, rot=(0, 0, 0), prio=1.0, rnd=None, scale=1.0):
    bm = lathe_bm(prof, segs)
    with group(c, rot, scale):
        emit(bm, node, mat, col, kind, 1, prio, rnd)


def surface_bm(P, nu, nv, su=1.0, sv=1.0, closed_u=False, flip=False):
    """Parametric grid P(u, v) -> (x, y, z) for u, v in [0, 1]. src UV = (u * su, v * sv) in units."""
    bm = bmesh.new()
    cols = nu if closed_u else nu + 1
    vs = [[bm.verts.new(P(i / nu, j / nv)) for j in range(nv + 1)] for i in range(cols)]
    uv = bm.loops.layers.uv.new('src')
    for i in range(nu):
        i2 = (i + 1) % cols
        for j in range(nv):
            q = [vs[i][j], vs[i2][j], vs[i2][j + 1], vs[i][j + 1]]
            if flip:
                q = q[::-1]
            f = bm.faces.new(q)
            for l in f.loops:
                ii = i if l.vert in (vs[i][j], vs[i][j + 1]) else i + 1
                jj = j if l.vert in (vs[i][j], vs[i2][j]) else j + 1
                l[uv].uv = (ii / nu * su, jj / nv * sv)
    return bm


def surface(node, mat, P, nu, nv, col, kind='plain', su=1.0, sv=1.0, closed_u=False, flip=False, prio=1.0, rnd=None,
            away=None):
    emit(surface_bm(P, nu, nv, su, sv, closed_u, flip), node, mat, col, kind, 1, prio, rnd, away=away)


def sweep_bm(path, prof, up=(0, 1, 0), closed=False, caps=True):
    """Closed 2D profile (s, t) swept along a polyline. s runs along side = up x tangent, t along up.
    Corners are mitred. src UV: u along the path, v around the profile, both in units."""
    bm = bmesh.new()
    path = [Vector(p) for p in path]
    upv = Vector(up)
    n = len(path)
    frames = []
    for i in range(n):
        if closed:
            t0 = (path[i] - path[i - 1]).normalized()
            t1 = (path[(i + 1) % n] - path[i]).normalized()
        else:
            t0 = (path[i] - path[i - 1]).normalized() if i > 0 else (path[1] - path[0]).normalized()
            t1 = (path[i + 1] - path[i]).normalized() if i < n - 1 else t0
        t = (t0 + t1).normalized()
        side = upv.cross(t).normalized()
        u2 = t.cross(side).normalized()
        k = 1.0 / max(0.3, t0.dot(t))   # mitre stretch
        side_m = upv.cross(t0).normalized()
        frames.append((side, u2, k, side_m))
    rings = []
    L = [0.0]
    for i in range(1, n + (1 if closed else 0)):
        L.append(L[-1] + (path[i % n] - path[i - 1]).length)
    for i, p in enumerate(path):
        side, u2, k, _ = frames[i]
        rings.append([bm.verts.new(p + side * s * k + u2 * t) for s, t in prof])
    m = len(prof)
    arc = [0.0]
    for j in range(1, m + 1):
        arc.append(arc[-1] + math.hypot(prof[j % m][0] - prof[j - 1][0], prof[j % m][1] - prof[j - 1][1]))
    uv = bm.loops.layers.uv.new('src')
    segs = n if closed else n - 1
    for i in range(segs):
        A, B = rings[i], rings[(i + 1) % n]
        for j in range(m):
            f = bm.faces.new((A[j], B[j], B[(j + 1) % m], A[(j + 1) % m]))
            for l, (ii, jj) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))):
                l[uv].uv = (L[ii], arc[jj])
    if caps and not closed:
        for ring in (rings[0], rings[-1]):
            f = bm.faces.new(ring)
            for l in f.loops:
                l[uv].uv = (l.vert.co.x, l.vert.co.y)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def sweep(node, mat, path, prof, col, kind='plain', up=(0, 1, 0), closed=False, caps=True, prio=1.0, rnd=None):
    emit(sweep_bm(path, prof, up, closed, caps), node, mat, col, kind, 1, prio, rnd)


def extrude_bm(outline, z0, z1, bev=0.02, segs=2):
    """2D outline (x, y) in the local XY plane, extruded along local Z from z0 to z1, edges bevelled."""
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, z0)) for x, y in outline]
    f = bm.faces.new(vs)
    bm.normal_update()
    if f.normal.z > 0:
        f.normal_flip()
    res = bmesh.ops.extrude_face_region(bm, geom=[f])
    top = [e for e in res['geom'] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=top)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bev > 0:
        edges = [e for e in bm.edges if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < 0.5]
        bmesh.ops.bevel(bm, geom=edges, offset=bev, segments=segs, profile=0.5, affect='EDGES', clamp_overlap=True)
    return bm


def extrude(node, mat, outline, z0, z1, col, kind='plain', bev=0.02, segs=2, grain=1, prio=1.0, rnd=None):
    emit(extrude_bm(outline, z0, z1, bev, segs), node, mat, col, kind, grain, prio, rnd)


def sphere_bm(r=1.0, segs=16, rings=10):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(-math.pi / 2, 3, 'X'), verts=bm.verts)
    return bm


def deform(bm, fn):
    for v in bm.verts:
        v.co = Vector(fn(v.co.copy()))
    bm.normal_update()
    return bm


def quad_uv(node, mat, corners, rect, img_size, col=(1, 1, 1), kind='plain', prio=1.0, inset=0.5):
    """A flat quad (corners: bottom-left, bottom-right, top-right, top-left) showing rect (x, y, w, h in pixels,
    y from the top of the picture) of a direct-mapped picture."""
    bm = bmesh.new()
    vs = [bm.verts.new(c) for c in corners]
    f = bm.faces.new(vs)
    uv = bm.loops.layers.uv.new('src')
    x, y, w, h = rect
    W, H = img_size
    u0, u1 = (x + inset) / W, (x + w - inset) / W
    v0, v1 = 1 - (y + h - inset) / H, 1 - (y + inset) / H
    for l, t in zip(f.loops, ((u0, v0), (u1, v0), (u1, v1), (u0, v1))):
        l[uv].uv = t
    emit(bm, node, mat, col, kind, 1, prio)


def rect_uv(bm, fn):
    """Give every face of a bmesh direct-mapped UVs: fn(face, local_co) -> (u, v)."""
    uv = bm.loops.layers.uv.get('src') or bm.loops.layers.uv.new('src')
    bm.normal_update()
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = fn(f, l.vert.co)
    return bm


def noise3(p, seed=0, freq=1.0):
    """Cheap smooth 3D value noise from summed sines (deterministic, no extra modules)."""
    x, y, z = p[0] * freq, p[1] * freq, p[2] * freq
    s = seed * 1.7
    return (math.sin(x * 1.3 + s) * math.cos(y * 1.7 - s * 0.6) + math.sin(y * 2.1 + z * 0.8 + s * 1.3) * 0.6
            + math.sin(z * 1.9 - x * 0.7 + s * 0.4) * 0.5 + math.sin((x + y + z) * 3.1 + s) * 0.25) / 2.35


# Meshes --------------------------------------------------------------------------------------------------

def clean_scene():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights,
                 bpy.data.node_groups, bpy.data.curves, bpy.data.metaballs):
        for x in list(coll):
            coll.remove(x)


def cycles(samples=1, threads=10):
    """Cycles on the Metal GPU; pass `-- cpu` to bake on the CPU instead (the GPU kernel compile crashed once on
    first run in this project, SIGABRT in MetalKernelPipeline::compile)."""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    if 'cpu' not in sys.argv:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        sc.cycles.device = 'GPU'
        print('CYCLES DEVICE GPU', [d.name for d in prefs.devices])
    sc.cycles.samples = samples
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = threads
    return sc


def build_objects():
    objs = {}
    for key, a in G.items():
        node, mat, prio, given = key
        me = bpy.data.meshes.new('%s.%s.%g.%d' % (node, mat, prio, given))
        me.from_pydata([tuple(TB @ Vector(v)) for v in a.v], [], a.f)
        me.uv_layers.new(name='atlas')
        src = me.uv_layers.new(name='src')
        src.data.foreach_set('uv', np.array([c for f in a.uv for uv in f for c in uv], np.float32))
        me.attributes.new('col', 'FLOAT_COLOR', 'FACE').data.foreach_set(
            'color', np.array([c for col in a.col for c in (*col, 1.0)], np.float32))
        me.attributes.new('kind', 'FLOAT', 'FACE').data.foreach_set('value', np.array(a.kind, np.float32))
        me.attributes.new('rnd', 'FLOAT', 'FACE').data.foreach_set('value', np.array(a.rnd, np.float32))
        me.validate()
        me.shade_smooth()
        me.set_sharp_from_angle(angle=math.radians(40))
        o = bpy.data.objects.new(me.name, me)
        o['node'], o['mat'], o['prio'], o['given'] = node, mat, prio, given
        bpy.context.scene.collection.objects.link(o)
        wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
        wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        objs[key] = o
    return objs


def select(objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]


def uv_area(me, layer):
    uv = np.empty(len(me.loops) * 2, np.float32)
    me.uv_layers[layer].data.foreach_get('uv', uv)
    uv = uv.reshape(-1, 2)
    a3 = a2 = 0.0
    for p in me.polygons:
        a3 += p.area
        li = list(p.loop_indices)
        pts = uv[li]
        x, y = pts[:, 0], pts[:, 1]
        a2 += 0.5 * abs(np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1)))
    return a3, a2


def unwrap(objs, given=()):
    """Atlas UVs: parts whose 'src' UV is already a clean unfolding (cloth, lathe, given) keep it, the rest are smart
    projected. Every object is then scaled to the same texel density times its priority and all are packed together."""
    smart = [o for o in objs if not o['given'] and not o.get('keep_uv')]
    for o in objs:
        if o not in smart:
            o.data.uv_layers['atlas'].data.foreach_set('uv', np.array(
                [c for d in o.data.uv_layers['src'].data for c in d.uv], np.float32))
    if smart:
        select(smart)
        for o in smart:
            o.data.uv_layers.active = o.data.uv_layers['atlas']
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=math.radians(55), island_margin=0.0, area_weight=0.0, correct_aspect=True,
                                 scale_to_bounds=False)
        bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs:
        a3, a2 = uv_area(o.data, 'atlas')
        k = math.sqrt(a3 / max(a2, 1e-12)) * o['prio']
        d = o.data.uv_layers['atlas'].data
        a = np.empty(len(d) * 2, np.float32)
        d.foreach_get('uv', a)
        d.foreach_set('uv', a * k)
    select(objs)
    for o in objs:
        o.data.uv_layers.active = o.data.uv_layers['atlas']
    bpy.context.scene.tool_settings.use_uv_select_sync = True
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=0.005, shape_method='CONCAVE')
    bpy.ops.object.mode_set(mode='OBJECT')


# Pictures ------------------------------------------------------------------------------------------------

def float_image(name, w, h=None):
    h = h or w
    img = bpy.data.images.new(name, w, h, alpha=False, float_buffer=True)
    img.colorspace_settings.name = 'Non-Color'
    return img


def pixels(img):
    w, h = img.size
    a = np.empty(w * h * 4, np.float32)
    img.pixels.foreach_get(a)
    return a.reshape(h, w, 4)  # row 0 is the bottom


def down2(a):
    h, w = a.shape[:2]
    return a.reshape(h // 2, 2, w // 2, 2, *a.shape[2:]).mean(axis=(1, 3))


def load(path, non_color=False, name=None):
    img = bpy.data.images.load(path, check_existing=True)
    if name:
        img.name = name
    if non_color:
        img.colorspace_settings.name = 'Non-Color'
    return img


def write_jpg(path, a, quality=85, sample444=False):
    """a: float 0..1, rows bottom-up, (h, w) or (h, w, 3). Grey arrays become one-channel JPEGs."""
    a = np.clip(np.flipud(a) * 255 + 0.5, 0, 255).astype(np.uint8)
    grey = a.ndim == 2
    h, w = a.shape[:2]
    fd, tmp = tempfile.mkstemp(suffix='.pgm' if grey else '.ppm')
    with os.fdopen(fd, 'wb') as f:
        f.write(b'P5\n' if grey else b'P6\n')
        f.write(b'%d %d\n255\n' % (w, h))
        f.write(a.tobytes())
    cmd = [CJPEG, '-quality', str(quality), '-optimize', '-progressive']
    if sample444 and not grey:
        cmd += ['-sample', '1x1']
    subprocess.run(cmd + ['-outfile', path, tmp], check=True)
    os.remove(tmp)
    return os.path.getsize(path)


def fit_jpg(path, a, max_bytes, qmax=90, qmin=50, sample444=False):
    q = qmax
    while True:
        n = write_jpg(path, a, q, sample444)
        if n <= max_bytes or q <= qmin:
            print('JPG', os.path.basename(path), a.shape[1], 'px q', q, n // 1024, 'KB')
            return n
        q -= 3


def read_png(path):
    """PNG -> float array rows bottom-up, via Blender's loader."""
    img = bpy.data.images.load(path, check_existing=False)
    img.colorspace_settings.name = 'Non-Color'
    a = pixels(img)[..., :3].copy()
    bpy.data.images.remove(img)
    return a


# Shader graph helper --------------------------------------------------------------------------------------

class NG:
    def __init__(self, mat):
        mat.use_nodes = True
        self.nt = mat.node_tree
        self.nodes, self.links = self.nt.nodes, self.nt.links

    def n(self, t, **kw):
        node = self.nodes.new(t)
        for k, v in kw.items():
            setattr(node, k, v)
        return node

    def link(self, a, b):
        self.links.new(a, b)

    def mixc(self, f, a, b, blend='MIX'):
        m = self.n('ShaderNodeMix', data_type='RGBA', blend_type=blend)
        for s, v in ((m.inputs[0], f), (m.inputs[6], a), (m.inputs[7], b)):
            if isinstance(v, bpy.types.NodeSocket):
                self.link(v, s)
            else:
                s.default_value = v if not isinstance(v, tuple) else (*v[:3], 1.0)
        return m.outputs[2]

    def math(self, op, a, b=0.0):
        m = self.n('ShaderNodeMath', operation=op)
        for s, v in ((m.inputs[0], a), (m.inputs[1], b)):
            if isinstance(v, bpy.types.NodeSocket):
                self.link(v, s)
            else:
                s.default_value = v
        return m.outputs[0]


# Bake ----------------------------------------------------------------------------------------------------

BAKE = {}


def detail_img(name, part):
    return load(os.path.join(SRC, 'detail_%s_%s.png' % (name, part)), True, 'd_%s_%s' % (name, part))


def bake_material(group, kinds):
    """Emission = part colour x detail tile (by the per-face kind), for the EMIT pass. A Principled BSDF with the
    detail normal maps, for the NORMAL pass. The active image node is the bake target."""
    m = bpy.data.materials.new('bake_' + group)
    g = NG(m)
    for n in list(g.nodes):
        g.nodes.remove(n)
    out = g.n('ShaderNodeOutputMaterial')
    bsdf = g.n('ShaderNodeBsdfPrincipled')
    target = g.n('ShaderNodeTexImage')
    g.nodes.active = target
    att = lambda name, sock: g.n('ShaderNodeAttribute', attribute_type='GEOMETRY', attribute_name=name).outputs[sock]
    col, kind, rnd = att('col', 'Color'), att('kind', 'Fac'), att('rnd', 'Fac')
    uvn = g.n('ShaderNodeUVMap', uv_map='src')
    off = g.n('ShaderNodeVectorMath', operation='ADD')
    g.link(uvn.outputs[0], off.inputs[0])
    cx = g.n('ShaderNodeCombineXYZ')
    g.link(g.math('MULTIPLY', rnd, 7.31), cx.inputs[0])
    g.link(g.math('MULTIPLY', rnd, 3.17), cx.inputs[1])
    g.link(cx.outputs[0], off.inputs[1])
    colour = col
    nrm = (0.5, 0.5, 1.0, 1.0)
    for name in kinds:
        k = KIND[name]
        w = g.math('COMPARE', kind, float(k))
        g.nodes[-1].inputs[2].default_value = 0.5
        if name == 'plain':
            continue
        if name == 'rug':
            # the rug's UV is in units like every other part (9 x 6); the picture covers it once
            im = g.n('ShaderNodeTexImage', interpolation='Cubic')
            im.image = load(os.path.join(SRC, 'rug.png'), name='src_rug')
            mp = g.n('ShaderNodeMapping')
            mp.inputs['Scale'].default_value = (1 / 9.0, 1 / 6.0, 1)
            g.link(uvn.outputs[0], mp.inputs['Vector'])
            g.link(mp.outputs[0], im.inputs[0])
            colour = g.mixc(w, colour, im.outputs['Color'])
            continue
        sc = g.n('ShaderNodeVectorMath', operation='SCALE')
        g.link(off.outputs[0], sc.inputs[0])
        sc.inputs['Scale'].default_value = 1.0 / SCALE[name]
        ia = g.n('ShaderNodeTexImage', interpolation='Linear')
        ia.image = detail_img(name, 'mod')
        inn = g.n('ShaderNodeTexImage', interpolation='Linear')
        inn.image = detail_img(name, 'nrm')
        g.link(sc.outputs[0], ia.inputs[0])
        g.link(sc.outputs[0], inn.inputs[0])
        modc = g.mixc(1.0, ia.outputs['Color'], (2.0, 2.0, 2.0), 'MULTIPLY')
        tinted = g.mixc(1.0, col, modc, 'MULTIPLY')
        colour = g.mixc(w, colour, tinted)
        nrm = g.mixc(w, nrm, inn.outputs['Color'])
    nm = g.n('ShaderNodeNormalMap', space='TANGENT', uv_map='src')
    if isinstance(nrm, bpy.types.NodeSocket):
        g.link(nrm, nm.inputs['Color'])
    g.link(nm.outputs[0], bsdf.inputs['Normal'])
    em = g.n('ShaderNodeEmission')
    g.link(colour, em.inputs['Color'])
    em.inputs['Strength'].default_value = 1.0
    g.link(em.outputs[0], out.inputs['Surface'])
    BAKE[group] = dict(out=out, em=em.outputs[0], bsdf=bsdf.outputs[0], target=target, mat=m)
    return m


def bake_atlas(group, objs, res, ao_dist, passes=('EMIT', 'AO', 'NORMAL'), ao_samples=48, ss=2):
    sc = bpy.context.scene
    big = float_image('bake_' + group, res * ss)
    BAKE[group]['target'].image = big
    select(objs)
    maps = {}
    sc.world.light_settings.distance = ao_dist
    for kind in passes:
        b = BAKE[group]
        b['mat'].node_tree.links.new(b['bsdf'] if kind == 'NORMAL' else b['em'], b['out'].inputs['Surface'])
        sc.cycles.samples = {'EMIT': 1, 'AO': ao_samples, 'NORMAL': 2}[kind]
        bpy.ops.object.bake(type=kind, margin=6 * ss, margin_type='EXTEND', use_clear=True, normal_space='TANGENT',
                            uv_layer='atlas', target='IMAGE_TEXTURES')
        a = pixels(big)[..., :3].copy()
        maps[kind] = down2(a) if ss == 2 else a
        print('BAKED', group, kind, res)
    return maps


def emission_only(o, group):
    o.data.materials.clear()
    o.data.materials.append(BAKE[group]['mat'])


# Export materials ------------------------------------------------------------------------------------------

def export_material(name, rough, metal=0.0, albedo=None, normal=None, normal_uv=None, emissive=None, color=None,
                    alpha=None, double=False, nstrength=1.0):
    m = bpy.data.materials.new(name)
    g = NG(m)
    bsdf = next(n for n in g.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    m.use_backface_culling = not double
    if color is not None:
        bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    if albedo is not None:
        uvn = g.n('ShaderNodeUVMap', uv_map='atlas')
        ia = g.n('ShaderNodeTexImage')
        ia.image = albedo
        g.link(uvn.outputs[0], ia.inputs[0])
        g.link(ia.outputs['Color'], bsdf.inputs['Base Color'])
    if emissive is not None:
        uvn = g.n('ShaderNodeUVMap', uv_map='atlas')
        ie = g.n('ShaderNodeTexImage')
        ie.image = emissive
        g.link(uvn.outputs[0], ie.inputs[0])
        g.link(ie.outputs['Color'], bsdf.inputs['Emission Color'])
        bsdf.inputs['Emission Strength'].default_value = 1.0
        bsdf.inputs['Base Color'].default_value = (0, 0, 0, 1)
    if normal is not None:
        uvn = g.n('ShaderNodeUVMap', uv_map=normal_uv or 'atlas')
        inn = g.n('ShaderNodeTexImage')
        inn.image = normal
        g.link(uvn.outputs[0], inn.inputs[0])
        nm = g.n('ShaderNodeNormalMap', space='TANGENT', uv_map=normal_uv or 'atlas')
        nm.inputs['Strength'].default_value = nstrength
        g.link(inn.outputs['Color'], nm.inputs['Color'])
        g.link(nm.outputs[0], bsdf.inputs['Normal'])
    if alpha is not None:
        bsdf.inputs['Alpha'].default_value = alpha
        for attr, val in (('surface_render_method', 'BLENDED'), ('blend_method', 'BLEND')):
            try:
                setattr(m, attr, val)
            except (AttributeError, TypeError):
                pass
    return m


# Nodes and export -----------------------------------------------------------------------------------------

def finish_nodes(objs, final, root, origins, parents, keep_src=()):
    """Swap in export materials, apply normals, join per node, move origins, drop bake-only data."""
    nodes = {}
    for o in objs.values():
        nodes.setdefault(o['node'], []).append(o)
    result = {}
    for node, grp in nodes.items():
        for o in grp:
            o.data.materials.clear()
            o.data.materials.append(final[o['mat']])
            with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o]):
                for md in list(o.modifiers):
                    bpy.ops.object.modifier_apply(modifier=md.name)
        if len(grp) > 1:
            with bpy.context.temp_override(active_object=grp[0], object=grp[0], selected_objects=grp,
                                           selected_editable_objects=grp):
                bpy.ops.object.join()
        o = grp[0]
        o.name = node
        o.data.name = node
        me = o.data
        for n in ('kind', 'rnd', 'col'):
            if n in me.attributes:
                me.attributes.remove(me.attributes[n])
        if node not in keep_src and 'src' in me.uv_layers:
            me.uv_layers.remove(me.uv_layers['src'])
        org = TB @ Vector(origins.get(node, (0, 0, 0)))
        me.transform(Matrix.Translation(-org))
        o.location = org
        result[node] = o
    # matrix_world is stale until the depsgraph updates, so parent offsets come from the origins themselves
    org = lambda n: TB @ Vector(origins.get(n, (0, 0, 0)))
    for node, o in result.items():
        pn = parents.get(node)
        o.parent = result.get(pn) or root
        o.matrix_parent_inverse = Matrix.Identity(4)
        o.location = org(node) - (org(pn) if pn in result else Vector())
    return result


def export_glb(path, objs):
    select(objs)
    kw = dict(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=False,
              export_texcoords=True, export_normals=True, export_tangents=False, export_materials='EXPORT',
              export_image_format='AUTO', export_cameras=False, export_lights=False, export_extras=False,
              export_animations=False, export_vertex_color='NONE', export_attributes=False)
    props = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
    bpy.ops.export_scene.gltf(**{k: v for k, v in kw.items() if k in props})


def glb_read(path):
    b = open(path, 'rb').read()
    jl = struct.unpack_from('<I', b, 12)[0]
    js = json.loads(b[20:20 + jl])
    rest = b[20 + jl:]
    binc = rest[8:8 + struct.unpack_from('<I', rest, 0)[0]] if rest else b''
    return js, binc


def glb_write(path, js, binc):
    jb = json.dumps(js, separators=(',', ':')).encode()
    jb += b' ' * (-len(jb) % 4)
    binc = binc + b'\0' * (-len(binc) % 4)
    total = 12 + 8 + len(jb) + 8 + len(binc)
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, total))
        f.write(struct.pack('<II', len(jb), 0x4E4F534A) + jb)
        f.write(struct.pack('<II', len(binc), 0x004E4942) + binc)


def glb_images(js, binc, files, extra=()):
    """Swap embedded image bytes for our JPEG files (by glTF image name), append extra images, rebuild the buffer."""
    views = js['bufferViews']
    swap = {}
    for im in js.get('images', []):
        if im.get('name') in files:
            swap[im['bufferView']] = open(files[im['name']], 'rb').read()
            im['mimeType'] = 'image/jpeg'
    out = bytearray()
    for vi, v in enumerate(views):
        data = swap.get(vi, binc[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])
        out += b'\0' * (-len(out) % 4)
        v['byteOffset'] = len(out)
        v['byteLength'] = len(data)
        out += data
    added = {}
    for name, path in extra:
        data = open(path, 'rb').read()
        out += b'\0' * (-len(out) % 4)
        views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(data)})
        out += data
        js.setdefault('images', []).append({'name': name, 'mimeType': 'image/jpeg', 'bufferView': len(views) - 1})
        js.setdefault('textures', []).append({'source': len(js['images']) - 1})
        added[name] = len(js['textures']) - 1
    js['buffers'][0]['byteLength'] = len(out)
    return js, bytes(out), added
