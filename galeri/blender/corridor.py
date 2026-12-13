"""Corridor rebuild: one door facade module and one room interior, exported as GLB.

/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python galeri/blender/corridor.py -- facade salon

Authored in the arsitek.py facade-local frame (metres): x along the facade, y toward the room (corridor at
negative y), z up. Numbers come from galeri/arsitek.py lines 95-178 (copied, never imported: importing it rewrites
ruang.json). Run corridor_tex.py first; it bakes the tileable sets this script projects onto the parts.

Pipeline: parts are bevelled bmesh primitives collected per (node, material, priority) -> one mesh per key with a
metric 'detail' UV and per-face 'kind'/'rnd' attributes -> Smart UV atlas per texture group -> Cycles bakes the
projected tileable textures (EMIT), ambient occlusion (AO) and the tileable normal maps (NORMAL) into the atlas ->
albedo = texture x AO -> export materials -> join per node -> GLB -> image bytes and colour factors checked.
"""
import bpy, bmesh, json, math, os, random, sys
import numpy as np
from math import cos, sin, pi
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import corridor_lib as L

R = random.Random(1717)
G = {}  # (node, mat, prio) -> accumulated geometry

# kind tables: index = per-face 'kind' attribute
KINDS = {'PRIMARY': ['paint'], 'ACCENT': ['paint'], 'WOOD': ['walnut', 'teak', 'oak'], 'STONE': ['limestone', 'travertine'],
         'DARK': ['basalt', 'lacquer'], 'METAL': ['bronze', 'brass', 'brass'], 'FLOOR': ['floor', 'tile']}
WALNUT, TEAK, OAK = 0, 1, 2
BRONZE, BRASS, GOLD = 0, 1, 2
BASALT, LACQUER = 0, 1
GOLD_TINT = tuple(float(x) for x in np.array(L.hexl('dfb578')) / np.array(L.hexl('b28349')))
EXPORT = {  # roughness, metallic, ambient-occlusion strength
    'PRIMARY': (.42, 0, .9), 'ACCENT': (.42, 0, .9), 'WOOD': (.46, 0, .85), 'STONE': (.72, 0, .8), 'DARK': (.46, 0, .75),
    'METAL': (.32, .85, .7), 'FLOOR': (.3, 0, .85), 'LIGHT': (.5, 0, 0), 'BOOKS': (.62, 0, 0)}
FACTOR = {'PRIMARY': L.hexl('144a45'), 'ACCENT': L.hexl('237065')}


class Acc:
    def __init__(self):
        self.v, self.f, self.uv, self.kind, self.rnd = [], [], [], [], []


def emit(node, mat, bm, kind=0, grain=2, uvfun=None, prio=1.0, rnd=None):
    a = G.setdefault((node, mat, prio), Acc())
    r = R.random() if rnd is None else rnd
    bm.verts.index_update()
    bm.normal_update()
    base = len(a.v)
    a.v.extend(tuple(v.co) for v in bm.verts)
    for f in bm.faces:
        a.f.append([base + v.index for v in f.verts])
        a.uv.append(uvfun(f) if uvfun else boxuv(f, grain))
        a.kind.append(kind)
        a.rnd.append(r)
    bm.free()


def boxuv(f, grain):
    n = f.normal
    ax = max(range(3), key=lambda i: abs(n[i]))
    plane = [i for i in range(3) if i != ax]
    if grain in plane:
        U, V = [i for i in plane if i != grain][0], grain
    else:
        U, V = plane
    return [(l.vert.co[U], l.vert.co[V]) for l in f.loops]


DIRS = {'+x': (0, 1), '-x': (0, -1), '+y': (1, 1), '-y': (1, -1), '+z': (2, 1), '-z': (2, -1)}


def box(node, mat, c, s, kind=0, bev=.004, segs=2, drop='', grain=2, rot=(0, 0, 0), prio=1.0, rnd=None, keep=''):
    """drop: faces removed (never seen); keep: faces kept but left unbevelled (cut flush at the module edge)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=s, verts=bm.verts)
    bm.normal_update()
    tag = bm.faces.layers.int.new('drop')
    dl = [DIRS[d] for d in drop.split()]
    kl = [DIRS[d] for d in keep.split()]
    for f in bm.faces:
        f[tag] = 1 if any(f.normal[a] * sg > .9 for a, sg in dl) else 2 if any(f.normal[a] * sg > .9 for a, sg in kl) else 0
    b = min(bev, .45 * min(s))
    if b > 1e-5:
        edges = [e for e in bm.edges if not any(f[tag] for f in e.link_faces)]
        bmesh.ops.bevel(bm, geom=edges, offset=b, segments=segs, profile=.5, affect='EDGES', clamp_overlap=True)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[tag] == 1], context='FACES')
    if any(rot):
        m = Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')
        bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    bmesh.ops.translate(bm, vec=c, verts=bm.verts)
    emit(node, mat, bm, kind, grain, prio=prio, rnd=rnd)


def boxr(node, mat, x0, x1, y0, y1, z0, z1, **kw):
    box(node, mat, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (abs(x1 - x0), abs(y1 - y0), abs(z1 - z0)), **kw)


def cyl(node, mat, c, r, h, axis='z', segs=24, kind=0, bev=.003, prio=1.0, caps=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=segs, radius1=r, radius2=r, depth=h)
    bm.normal_update()
    if bev > 0 and caps:
        edges = [e for e in bm.edges if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < .5]
        bmesh.ops.bevel(bm, geom=edges, offset=min(bev, r * .4, h * .4), segments=2, profile=.5, affect='EDGES', clamp_overlap=True)
    rot = {'z': Matrix(), 'x': Matrix.Rotation(pi / 2, 4, 'Y'), 'y': Matrix.Rotation(pi / 2, 4, 'X')}[axis]
    bmesh.ops.transform(bm, matrix=rot, verts=bm.verts)
    bmesh.ops.translate(bm, vec=c, verts=bm.verts)
    emit(node, mat, bm, kind, {'x': 0, 'y': 1, 'z': 2}[axis], prio=prio)


def _orient(bm, faces, expected):
    for f, e in zip(faces, expected):
        f.normal_update()
        if f.normal.dot(e) < 0:
            f.normal_flip()


def sweep(node, mat, path, N, prof, closed=False, kind=0, caps=True, fill=None, prio=1.0):
    """Profile (s, t) swept along a polyline. s: in-plane offset along cross(T, N) (outward for a path running
    counter-clockwise seen from +N), t: offset along N. Corners are mitred. Normals point away from the profile
    centroid. fill='first'/'last' closes that profile ring with one face (a raised field)."""
    P = [Vector(p) for p in path]
    N = Vector(N).normalized()
    n = len(P)
    segT = [(P[(i + 1) % n] - P[i]).normalized() for i in range(n if closed else n - 1)]
    S = []
    for i in range(n):
        t0 = segT[i - 1] if closed or i > 0 else segT[0]
        t1 = segT[i] if closed or i < n - 1 else segT[-1]
        s0, s1 = t0.cross(N).normalized(), t1.cross(N).normalized()
        m = (s0 + s1).normalized()
        S.append(m / max(m.dot(s0), .25))
    cs = sum(p[0] for p in prof) / len(prof)
    ct = sum(p[1] for p in prof) / len(prof)
    bm = bmesh.new()
    ring = [[bm.verts.new(P[i] + S[i] * s + N * t) for s, t in prof] for i in range(n)]
    plen = [0.0]
    for a, b in zip(prof, prof[1:]):
        plen.append(plen[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    alen = [0.0]
    for i in range(1, n + (1 if closed else 0)):
        alen.append(alen[-1] + (P[i % n] - P[i - 1]).length)
    faces, exp, uvs = [], [], {}
    for i in range(n if closed else n - 1):
        k = (i + 1) % n
        for j in range(len(prof) - 1):
            f = bm.faces.new((ring[i][j], ring[i][j + 1], ring[k][j + 1], ring[k][j]))
            ds, dt = prof[j + 1][0] - prof[j][0], prof[j + 1][1] - prof[j][1]
            ms, mt = (prof[j][0] + prof[j + 1][0]) / 2 - cs, (prof[j][1] + prof[j + 1][1]) / 2 - ct
            ns, nt = -dt, ds
            if ns * ms + nt * mt < 0:
                ns, nt = -ns, -nt
            faces.append(f)
            exp.append((S[i] + S[k]).normalized() * ns + N * nt)
            uvs[f] = [(plen[j], alen[i]), (plen[j + 1], alen[i]), (plen[j + 1], alen[i + 1]), (plen[j], alen[i + 1])]
    if not closed and caps:
        for i, sg in ((0, -1), (n - 1, 1)):
            f = bm.faces.new(ring[i])
            faces.append(f)
            exp.append(segT[0 if i == 0 else -1] * sg)
    if fill:
        j = 0 if fill == 'first' else len(prof) - 1
        f = bm.faces.new([ring[i][j] for i in range(n)])
        faces.append(f)
        exp.append(N)
    _orient(bm, faces, exp)
    emit(node, mat, bm, kind, uvfun=lambda f: uvs.get(f) or boxuv(f, 2), prio=prio)


def rect(x0, x1, z0, z1, y):
    """Counter-clockwise seen from the corridor (looking +y): right edge up, top leftward."""
    return [(x1, y, z0), (x1, y, z1), (x0, y, z1), (x0, y, z0)]


def lathe(node, mat, cx, cy, prof, segs=64, kind=0, prio=1.0):
    """Profile (r, z) revolved about the vertical through (cx, cy). Walk it with the solid on the left:
    outer-bottom, up, then inward over the top. r = 0 points collapse to the axis."""
    bm = bmesh.new()
    rings, ang = [], [2 * pi * i / segs for i in range(segs)]
    for r, z in prof:
        if r < 1e-6:
            rings.append([bm.verts.new((cx, cy, z))] * segs)
        else:
            rings.append([bm.verts.new((cx + r * cos(a), cy + r * sin(a), z)) for a in ang])
    faces, exp, uvs = [], [], {}
    plen = [0.0]
    for a, b in zip(prof, prof[1:]):
        plen.append(plen[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    for j in range(len(prof) - 1):
        (r0, z0), (r1, z1) = prof[j], prof[j + 1]
        nr, nz = z1 - z0, -(r1 - r0)
        rm = max((r0 + r1) / 2, .05)
        for i in range(segs):
            k = (i + 1) % segs
            vs = [rings[j][i], rings[j][k], rings[j + 1][k], rings[j + 1][i]]
            uq = [(rm * ang[i], plen[j]), (rm * (ang[i] + 2 * pi / segs), plen[j]), (rm * (ang[i] + 2 * pi / segs), plen[j + 1]),
                  (rm * ang[i], plen[j + 1])]
            keep = [q for q in range(4) if vs[q] not in vs[:q]]
            if len(keep) < 3:
                continue
            f = bm.faces.new([vs[q] for q in keep])
            am = ang[i] + pi / segs
            faces.append(f)
            exp.append(Vector((cos(am) * nr, sin(am) * nr, nz)))
            uvs[f] = [uq[q] for q in keep]
    _orient(bm, faces, exp)
    emit(node, mat, bm, kind, uvfun=lambda f: uvs[f], prio=prio)


def prism(node, mat, pts, y0, y1, kind=0, bev=.003, prio=1.0):
    """Outline in x-z extruded from y0 (back) to y1 (front, smaller y)."""
    bm = bmesh.new()
    back = [bm.verts.new((x, y0, z)) for x, z in pts]
    front = [bm.verts.new((x, y1, z)) for x, z in pts]
    faces, exp = [bm.faces.new(front), bm.faces.new(back)], [Vector((0, -1, 0)), Vector((0, 1, 0))]
    cx, cz = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
    n = len(pts)
    for i in range(n):
        k = (i + 1) % n
        faces.append(bm.faces.new((front[i], front[k], back[k], back[i])))
        mx, mz = (pts[i][0] + pts[k][0]) / 2 - cx, (pts[i][1] + pts[k][1]) / 2 - cz
        exp.append(Vector((mx, 0, mz)))
    _orient(bm, faces, exp)
    if bev:
        edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.link_faces[0].normal.dot(e.link_faces[1].normal) < .8]
        bmesh.ops.bevel(bm, geom=edges, offset=bev, segments=2, profile=.5, affect='EDGES', clamp_overlap=True)
    emit(node, mat, bm, kind, prio=prio)


# Facade ------------------------------------------------------------------------------------------

BOLECTION = [(-.053, 0), (-.053, .062), (-.049, .078), (-.041, .090), (-.030, .098), (-.016, .102), (-.006, .096),
             (0, .082), (0, 0)]


def leaf(D, cx):
    """One door leaf (arsitek Door.*.j), centre x = cx. Everything stays inside the arsitek envelope
    (y from -0.282 to 0.154) so the leaf hides in the wall pocket when slid by 1.119 m."""
    P = 2.2
    inner = cx + (.5575 if cx < 0 else -.5575)  # meeting edge
    outer = cx - (.5575 if cx < 0 else -.5575)
    sgn = 1 if cx < 0 else -1  # +x points toward the meeting edge
    box(D, 'PRIMARY', (cx, .071, 1.46), (1.115, .166, 2.91), bev=.006, prio=P)
    for zc, h in [(.546, .761), (1.773, 1.451), (2.674, .206)]:
        hw, z0, z1 = .467, zc - h / 2, zc + h / 2
        sweep(D, 'METAL', rect(cx - hw, cx + hw, z0, z1, -.008), (0, -1, 0), BOLECTION, closed=True, kind=BRONZE, prio=P)
        ow, oz0, oz1 = hw - .053, z0 + .053, z1 - .053
        opening = rect(cx - ow, cx + ow, oz0, oz1, -.008)
        sweep(D, 'METAL', opening, (0, -1, 0), [(0, .041), (-.0045, .0425), (-.0078, .0465), (-.009, .05),
                                               (-.0078, .0535), (-.0045, .0575), (0, .059)], closed=True, kind=GOLD, prio=P)
        if h < 1:
            k = .9 if h > .5 else .42
            # flat field, small ovolo, 45 degree raise, flat margin against the frame
            prof = [(-.074 * k, .036), (-.069 * k, .0355), (-.065 * k, .033), (-.062 * k, .029), (-.038 * k, .008),
                    (-.034 * k, .006), (0, .006), (0, -.004)]
            sweep(D, 'ACCENT', rect(cx - ow, cx + ow, oz0, oz1, -.012), (0, -1, 0), prof, closed=True, fill='first', prio=P)
        else:
            boxr(D, 'ACCENT', cx - ow + .002, cx + ow - .002, -.038, -.010, oz0 + .002, oz1 - .002, bev=.003, prio=P)
            for k in range(9):
                box(D, 'PRIMARY', (cx - .339 + .085 * k, -.055, zc), (.035, .049, h - .18), bev=.014, segs=3, drop='+y', prio=P)
    # push plate with four screws on the meeting stile
    px = inner - sgn * .05
    boxr(D, 'METAL', px - .036, px + .036, -.016, -.0115, 1.05, 1.61, kind=BRASS, bev=.0015, segs=1, prio=P)
    for dx in (-.024, .024):
        for z in (1.08, 1.58):
            cyl(D, 'METAL', (px + dx, -.0175, z), .0045, .004, axis='y', segs=10, kind=GOLD, bev=.0012, prio=P)
    # pull bar on round standoffs with rosettes
    hx, hy = (-.127 if cx < 0 else .127), -.248
    lathe(D, 'METAL', hx, hy, [(0, .947), (.012, .948), (.02, .952), (.024, .96), (.026, .975), (.026, 1.685),
                                (.024, 1.70), (.02, 1.708), (.012, 1.712), (0, 1.713)], segs=24, kind=GOLD, prio=P)
    for z in (.98, 1.68):
        base = -.11 if 1.0475 < z < 2.4985 else -.012
        cyl(D, 'METAL', (hx, (base + hy) / 2, z), .013, base - hy, axis='y', segs=14, kind=BRASS, bev=.002, prio=P)
        cyl(D, 'METAL', (hx, base - .004, z), .027, .008, axis='y', segs=20, kind=BRASS, bev=.003, prio=P)
    # kick plate with screws
    boxr(D, 'METAL', cx - .54, cx + .54, -.0165, -.0115, .02, .16, kind=BRASS, bev=.0015, segs=1, prio=P)
    for dx in (-.51, -.17, .17, .51):
        for z in (.04, .14):
            cyl(D, 'METAL', (cx + dx, -.018, z), .0045, .004, axis='y', segs=10, kind=GOLD, bev=.0012, prio=P)
    # hinges on the outer stile
    for z in (.35, 1.46, 2.57):
        cyl(D, 'METAL', (outer + sgn * .004, -.009, z), .011, .1, segs=14, kind=BRASS, bev=.002, prio=P)
        for dz in (-.055, .055):
            cyl(D, 'METAL', (outer + sgn * .004, -.009, z + dz), .0075, .012, segs=12, kind=GOLD, bev=.002, prio=P)
        boxr(D, 'METAL', outer + sgn * .012, outer + sgn * .045, -.0145, -.0115, z - .045, z + .045, kind=BRASS, bev=.001, segs=1, prio=P)


def facade():
    F = 'FACADE'
    # basalt backing (room side of the wall and the passage reveals); cut flush at the module edges x = +-2.8
    box(F, 'DARK', (0, .235, 4.41), (5.6, .49, 3.02), kind=BASALT, drop='-y', keep='+x -x', prio=.35)
    for j in (-1, 1):
        box(F, 'DARK', (j * 1.9875, .24, 1.48), (1.625, .48, 2.96), kind=BASALT, drop='-y -z', keep='+x' if j > 0 else '-x', prio=.35)
    # ashlar cladding, staggered joints in the visible upper courses
    for k in range(10):
        z, kind = k * .56 + .28, (0 if k % 3 else 1)
        for j in (-1, 1):
            pieces = [(1.23, 2.79)] if k < 5 else ([(1.23, 1.99), (1.99, 2.79)] if k % 2 else [(1.23, 1.61), (1.61, 2.79)])
            for a, b in pieces:
                box(F, 'STONE', (j * (a + b) / 2, -.012, z), (b - a - .008, .105, .549), kind=kind, bev=.008, drop='+y',
                    prio=1 if k >= 5 else .4)
        if k >= 6:
            xs = [-1.22, -.4, .42, 1.22] if k % 2 else [-1.22, -.42, .4, 1.22]
            for a, b in zip(xs, xs[1:]):
                box(F, 'STONE', ((a + b) / 2, -.006, z), (b - a - .008, .09, .55), kind=0, bev=.008, drop='+y')
    # pilasters, clipped at the module edge (the neighbour supplies the other half)
    for j in (-1, 1):
        x0, cut = j * 2.62, ('+x' if j > 0 else '-x')
        box(F, 'WOOD', (j * 2.615, -.13, 2.63), (.37, .32, 5.26), kind=WALNUT, bev=.006, drop='+y', keep=cut)
        for k in range(8):
            box(F, 'WOOD', (x0 + (k - 3.5) * .044, -.313, 1.77), (.031, .071, 2.19), kind=OAK if k % 2 else TEAK, bev=.012, segs=3, drop='+y')
        for h, w, d, z, m, kind in [(.16, .59, .46, .08, 'DARK', BASALT), (.48, .49, .41, .40, 'METAL', BRONZE),
                                    (.2, .58, .51, 3.07, 'WOOD', WALNUT)]:
            xi, xo = 2.62 - w / 2, min(2.8, 2.62 + w / 2)
            box(F, m, (j * (xi + xo) / 2, -.18, z), (xo - xi, d, h), kind=kind, bev=.012 if m != 'METAL' else .008, drop='+y', keep=cut)

        def ring(z, w, d, prof, mat, kind):
            xi, yf, yb = 2.62 - w / 2, -.18 - d / 2, -.04
            path = [(xi, yb, z), (xi, yf, z), (2.8, yf, z)] if j > 0 else [(-2.8, yf, z), (-xi, yf, z), (-xi, yb, z)]
            sweep(F, mat, path, (0, 0, 1), prof, kind=kind)
        u = [(2.8, -.386, .58), (2.43, -.386, .58), (2.43, -.386, .22), (2.8, -.386, .22)]
        sweep(F, 'METAL', u if j > 0 else [(-x, y, z) for x, y, z in u[::-1]], (0, -1, 0),
              [(-.012, 0), (-.012, .008), (-.008, .012), (-.003, .012), (0, .008), (0, 0)], kind=GOLD)
        ring(.16, .49, .41, [(0, .03), (.012, .028), (.022, .018), (.026, .008), (.024, 0), (0, 0)], 'METAL', GOLD)
        ring(.64, .49, .41, [(0, .04), (.02, .04), (.035, .032), (.042, .02), (.035, .008), (.02, 0), (0, 0)], 'METAL', GOLD)
        ring(2.86, .37, .32, [(0, .12), (.07, .12), (.075, .115), (.075, .095), (.06, .08), (.04, .06), (.02, .03),
                              (.008, .01), (0, 0)], 'METAL', BRASS)
        ring(3.17, .58, .51, [(0, .06), (.03, .06), (.035, .055), (.035, .04), (.02, .025), (.008, .01), (0, 0)], 'METAL', GOLD)
    # code plate (left) and sconce (right) bays
    for j in (-1, 1):
        x0 = j * 1.815
        box(F, 'WOOD', (x0, -.12, 1.48), (1.12, .12, 2.92), kind=WALNUT, bev=.004, drop='+y')
        for k in range(19):
            box(F, 'WOOD', (x0 - .507 + k * .0563, -.207, 1.69), (.027, .069, 2.327), kind=TEAK if k % 3 else OAK, bev=.009, segs=3, drop='+y')
        box(F, 'DARK', (x0, -.221, .239), (1.17, .215, .478), kind=BASALT, bev=.01, drop='-z +y')
        boxr(F, 'DARK', x0 - .47, x0 + .47, -.3315, -.3285, .085, .385, kind=LACQUER, bev=.001, segs=1)
        sweep(F, 'METAL', rect(x0 - .475, x0 + .475, .075, .395, -.326), (0, -1, 0),
              [(-.018, 0), (-.018, .006), (-.012, .012), (-.004, .012), (0, .006), (0, 0)], closed=True, kind=BRONZE)
        for k in range(9):
            box(F, 'METAL', (x0, -.338, .11 + .031 * k), (.91, .024, .008), kind=BRASS, bev=.002, segs=1, rot=(-.5, 0, 0))
        for k in range(6):
            cyl(F, 'DARK', (x0 - .4 + .16 * k, -.352, .235), .0045, .3, segs=8, kind=LACQUER, bev=.001)
        box(F, 'METAL', (x0, -.243, 1.747), (.992, .074, 1.535), kind=BRONZE, bev=.012, segs=3, drop='+y', prio=1.3)
        box(F, 'PRIMARY', (x0, -.288, 1.75), (.902, .04, 1.44), bev=.004, drop='+y', prio=1.3)
        sweep(F, 'METAL', rect(x0 - .4275, x0 + .4275, 1.055, 2.445, -.306), (0, -1, 0),
              [(-.012, 0), (-.012, .012), (-.009, .019), (-.006, .0215), (-.003, .019), (0, .012), (0, 0)], closed=True, kind=GOLD)
        for e in (-1, 1):
            for t in (-1, 1):
                box(F, 'METAL', (x0 + e * .386, -.322, 1.75 + t * .648), (.031, .023, .031), kind=GOLD, bev=.006, rot=(0, .785, 0))
        if j < 0:
            for k in range(7):
                box('PIP_%d' % (k + 1), 'METAL', (x0 + (k - 3) * .093, -.33, 1.27), (.065, .02, .06), kind=BRONZE, bev=.006, prio=1.5)
        else:
            box(F, 'DARK', (x0, -.34, 1.82), (.262, .088, .776), kind=LACQUER, bev=.012, segs=3, drop='+y', prio=1.3)
            cyl(F, 'LIGHT', (x0, -.48, 1.83), .077, .76, segs=32, bev=.004)
            lathe(F, 'METAL', x0, -.48, [(0, 1.352), (.01, 1.354), (.016, 1.362), (.02, 1.376), (.04, 1.388), (.09, 1.396),
                                         (.105, 1.401), (.109, 1.41), (.109, 1.45), (.104, 1.459), (.07, 1.459)], segs=32, kind=GOLD)
            lathe(F, 'METAL', x0, -.48, [(.07, 2.201), (.104, 2.201), (.109, 2.21), (.109, 2.25), (.105, 2.259), (.09, 2.264),
                                         (.04, 2.272), (.02, 2.284), (.016, 2.298), (.01, 2.306), (0, 2.308)], segs=32, kind=GOLD)
            for k in (-1, 1):
                box(F, 'METAL', (x0, -.385, 1.83 + k * .403), (.089, .22, .034), kind=BRASS, bev=.008)
                cyl(F, 'METAL', (x0 + k * .044, -.555, 1.83), .005, .762, segs=8, kind=BRASS, bev=.001)
    # door surround: stepped black / brass / gold architrave
    for j in (-1, 1):
        box(F, 'DARK', (j * 1.17, -.111, 1.463), (.103, .3, 2.926), kind=LACQUER, bev=.005, drop='-z +y', prio=1.3)
        box(F, 'METAL', (j * 1.248, -.111, 1.463), (.063, .33, 2.926), kind=BRASS, bev=.005, drop='-z +y')
        box(F, 'METAL', (j * 1.313, -.111, 1.463), (.04, .36, 2.926), kind=GOLD, bev=.006, drop='-z +y')
    box(F, 'METAL', (0, -.163, 2.97), (2.70, .35, .135), kind=BRONZE, bev=.01, segs=3, drop='+y')
    box(F, 'LIGHT', (0, -.349, 2.995), (2.26, .019, .027), bev=.006)
    # fanlight: black field, brass and gold spokes, concentric arcs, hub and keystone
    box(F, 'DARK', (0, -.137, 3.627), (2.555, .19, 1.222), kind=LACQUER, bev=.008, drop='+y')
    for k in range(25):
        a, rm = k * pi / 24, (.32 + 1.17) / 2
        gold = k % 3 == 0
        box(F, 'METAL', (rm * cos(a), -.258, 3.06 + rm * sin(a)), (1.17 - .32, .047, .044 if gold else .018),
            kind=GOLD if gold else BRASS, bev=.006 if gold else .004, rot=(0, -a, 0))

    def arc(r, w, prof, mat, kind):
        path = [(r * cos(pi * i / 48), -.151, 3.055 + r * sin(pi * i / 48)) for i in range(49)]
        sweep(F, mat, path, (0, -1, 0), prof, kind=kind)
    arc(1.255, .143, [(-.0715, 0), (-.0715, .13), (-.06, .15), (-.045, .165), (-.03, .18), (.03, .18), (.045, .165),
                      (.06, .15), (.0715, .13), (.0715, 0)], 'WOOD', WALNUT)
    for r, w, kind in [(1.189, .027, GOLD), (.96, .026, BRASS), (.66, .021, BRASS), (.32, .035, GOLD)]:
        arc(r, w, [(-w / 2, 0), (-w / 2, .16), (-w / 3, .172), (-w / 6, .178), (w / 6, .178), (w / 3, .172), (w / 2, .16),
                   (w / 2, 0)], 'METAL', kind)
    hub = [(.30 * cos(pi * i / 24), 3.055 + .30 * sin(pi * i / 24)) for i in range(25)]
    prism(F, 'METAL', hub, -.2, -.296, kind=BRONZE, bev=.006)
    prism(F, 'METAL', [(.1, 4.44), (-.1, 4.44), (-.07, 4.24), (.07, 4.24)], -.15, -.365, kind=BRONZE, bev=.008)
    # chapter board: flat black field, bronze moulded frame, corner screws
    box(F, 'DARK', (0, -.342, 3.31), (2.325, .081, .42), kind=LACQUER, bev=.006, drop='+y', prio=1.3)
    sweep(F, 'METAL', rect(-1.165, 1.165, 3.0995, 3.5205, -.378), (0, -1, 0),
          [(-.022, 0), (-.022, .018), (-.017, .026), (-.01, .031), (-.004, .032), (0, .028), (0, 0)], closed=True, kind=BRONZE)
    for x in (-1.154, 1.154):
        for z in (3.111, 3.509):
            cyl(F, 'METAL', (x, -.411, z), .0055, .004, axis='y', segs=10, kind=GOLD, bev=.0015)
    # cornice: walnut cyma, gold bead, bronze fascia, light line, teak frieze with brass fins
    for z0, prof, mat, kind in [
            (4.45, [(0, .14), (.29, .14), (.31, .13), (.32, .11), (.32, .03), (.31, .01), (.30, 0), (0, 0)], 'WOOD', WALNUT),
            (4.5975, [(0, .045), (.30, .045), (.315, .035), (.322, .0225), (.315, .01), (.30, 0), (0, 0)], 'METAL', GOLD),
            (4.66, [(0, .16), (.31, .16), (.32, .15), (.32, .01), (.31, 0), (0, 0)], 'METAL', BRONZE),
            (4.829, [(0, .028), (.312, .028), (.312, 0), (0, 0)], 'LIGHT', 0),
            (4.89, [(0, .38), (.31, .38), (.32, .37), (.32, .01), (.31, 0), (0, 0)], 'WOOD', TEAK)]:
        sweep(F, mat, [(-2.8, .009, z0), (2.8, .009, z0)], (0, 0, 1), prof, kind=kind)
    for k in range(67):
        box(F, 'METAL', (k * .083 - 2.73, -.34, 5.08), (.024, .087, .319), kind=BRASS, bev=.008, drop='+y', prio=.7)
    leaf('DOOR_L', -.56)


# Salon -------------------------------------------------------------------------------------------

SHELF = [.15, .69, 1.23, 1.77, 2.31, 2.85, 3.39]
PAL = ['284638', '702e22', '252c34', '977f50', '553632', '404342', '1f3a5a', '7a1f1f', '2f4a2a', 'b08a4a', '3b2a22', '5b6b70',
       '8c3b2e', '1c1c1e', '6b4a2a', '4a2f4f', 'c9b48a', '2d5e57', '5a1d2b', '77703b', '334455', '8a6a3a', '2b2b3b', '9b4a3a']
BOOKS = Acc()


def book_atlas(path):
    rng = np.random.default_rng(5)
    H = W = 1024
    img = np.zeros((H, W, 3))
    # pages strip (rows 0..119): cream with page lines that vary across the book thickness (v)
    v = np.arange(120)[:, None]
    pages = .9 + .05 * np.sin(v * 2.3) * np.sin(v * .37) + rng.normal(0, .015, (120, W))
    img[:120] = np.array(L.s2l(L.hexs('e9dcc0'))) * pages[..., None]
    img[120:124] = L.s2l(L.hexs('6b5a40'))
    gold = np.array(L.s2l(L.hexs('d6ab68')))
    for idx in range(24):
        c, r = idx % 8, idx // 8
        x0, y0 = c * 128, 124 + r * 300
        base = np.array(L.s2l(L.hexs(PAL[idx])))
        cell = np.ones((300, 128, 1)) * base
        cloth = rng.normal(0, .035, (300, 128))
        cloth = (cloth + np.roll(cloth, 1, 0) + np.roll(cloth, 1, 1)) / 3
        cell *= (1 + cloth)[..., None]
        xs = np.arange(112)
        cell[:, :112] *= (.72 + .28 * np.sin(pi * (xs + .5) / 112))[None, :, None]
        style = idx % 4
        def band(a, b, col=gold):
            cell[a:b, 4:108] = col * (.85 + .15 * np.sin(pi * (np.arange(4, 108) - 4) / 104))[None, :, None]
        if style in (0, 2):
            for a in (14, 24, 270, 280):
                band(a, a + 5)
        if style in (1, 2):
            lab = base * .45 if idx % 3 else np.array(L.s2l(L.hexs('1a1a1a')))
            cell[180:236, 8:104] = lab
            band(178, 181)
            band(235, 238)
            for k, yy in enumerate((222, 210, 198)):
                n = rng.integers(30, 80)
                cell[yy:yy + 4, 56 - n // 2:56 + n // 2] = gold * .9
        if style == 3:
            cell[40:70, 4:108] = np.array(L.s2l(L.hexs(PAL[(idx * 7) % 24]))) * .9
            band(36, 39)
            band(71, 74)
            for yy in (200, 214, 228):
                n = rng.integers(20, 70)
                cell[yy:yy + 4, 56 - n // 2:56 + n // 2] = gold * .85
        cell[:6] *= .6
        cell[-6:] *= .6
        cell[:, 112:] = base * .92 * (1 + cloth[:, 112:, None] * .5)
        img[y0:y0 + 300, x0:x0 + 128] = cell
    L.write_jpg(path, L.l2s(np.clip(img, 0, 1)), 88)


def cell_uv(idx):
    c, r = idx % 8, idx // 8
    u0, v0 = c * 128 / 1024, (124 + r * 300) / 1024
    return u0, v0, 300 / 1024


def book(W, det, a, z0, t, h, d, idx, lean=0.0, lying=False):
    """Book with a rounded spine at depth p = 0 (front), covers to depth d, top cap textured as pages.
    W maps local (a along the shelf, p into the wall, z) to world; det < 0 means W mirrors."""
    sec = [(-t / 2, .025), (0, .02), (t / 2, .025), (t / 2, d + .02), (-t / 2, d + .02)]
    if lying:
        det = -det  # lying swaps two local axes
    u0, v0, vh = cell_uv(idx)
    su = [u0 + .004, u0 + 56 / 1024, u0 + 108 / 1024]
    cu = (u0 + 114 / 1024, u0 + 126 / 1024)

    def P(al, p, zl):
        if lying:
            ax, zz = a + (zl - h / 2), z0 + al + t / 2
        else:
            ax, zz = a + al, z0 + zl
            if lean:
                pa = a + (t / 2 if lean > 0 else -t / 2)
                dx, dz = ax - pa, zz - z0
                ax, zz = pa + dx * cos(lean) - dz * sin(lean), z0 + dx * sin(lean) + dz * cos(lean)
        return W(ax, p, zz)
    b = len(BOOKS.v)
    for zl in (0, h):
        for al, p in sec:
            BOOKS.v.append(P(al, p, zl))
    B = lambda i: b + i
    T = lambda i: b + 5 + i
    faces = [([B(0), B(1), T(1), T(0)], [(su[0], v0), (su[1], v0), (su[1], v0 + vh), (su[0], v0 + vh)]),
             ([B(1), B(2), T(2), T(1)], [(su[1], v0), (su[2], v0), (su[2], v0 + vh), (su[1], v0 + vh)]),
             ([B(2), B(3), T(3), T(2)], [(cu[0], v0 + .3 * vh), (cu[1], v0 + .3 * vh), (cu[1], v0 + .7 * vh), (cu[0], v0 + .7 * vh)]),
             ([B(4), B(0), T(0), T(4)], [(cu[0], v0 + .3 * vh), (cu[1], v0 + .3 * vh), (cu[1], v0 + .7 * vh), (cu[0], v0 + .7 * vh)])]
    pu = lambda al, p: (.02 + .96 * (p - .02) / d * .3 + (idx % 3) * .3, .01 + (al / t + .5) * .095)
    faces.append(([T(i) for i in range(5)], [pu(*sec[i]) for i in range(5)]))
    if lying:
        faces.append(([B(4 - i) for i in range(5)], [pu(*sec[4 - i]) for i in range(5)]))
    for fv, fuv in faces:
        if det < 0:
            fv, fuv = fv[::-1], fuv[::-1]
        BOOKS.f.append(fv)
        BOOKS.uv.append(fuv)


def fill_shelf(W, det, a0, a1, z0, depth, sparse=False):
    a = a0 + R.uniform(.005, .03)
    while a < a1 - .03:
        roll = R.random()
        if roll < (.4 if sparse else .1):
            a += R.uniform(.05, .2)
            continue
        if roll < (.3 if sparse else .14):  # a short lying stack
            h = R.uniform(.2, .3)
            if a + h > a1 - .01:
                break
            zz = z0
            for _ in range(R.randint(2, 5)):
                t = R.uniform(.025, .05)
                book(W, det, a + h / 2, zz, t, h * R.uniform(.88, 1), R.uniform(.15, .21), R.randrange(24), lying=True)
                zz += t
            a += h + .01
            continue
        n = R.randint(3, 9)
        hset, idx = R.uniform(.22, .36), R.randrange(24)
        for _ in range(n):
            t = R.uniform(.03, .072)
            if a + t > a1 - .005:
                break
            h = min(.47, hset * R.uniform(.92, 1.06))
            book(W, det, a + t / 2, z0, t, h, min(depth, R.uniform(.15, .23)), idx if R.random() < .6 else R.randrange(24))
            a += t + R.uniform(0, .002)
        if R.random() < .12 and a < a1 - .08:
            t = R.uniform(.025, .045)
            book(W, det, a + t / 2 + .01, z0, t, R.uniform(.22, .32), .18, R.randrange(24), lean=-R.uniform(.12, .22))
            a += .07


def bookcase(S, W, det, a0, a1, depth, bays, wallmat_drop):
    """Carcass in local (a, p, z): a along the wall, p from the case front (0) to the wall (depth)."""
    def B(mat, al0, al1, p0, p1, z0, z1, **kw):
        x0, y0, zz0 = W(al0, p0, z0)
        x1, y1, zz1 = W(al1, p1, z1)
        boxr(S, mat, min(x0, x1), max(x0, x1), min(y0, y1), max(y0, y1), z0, z1, **kw)
    B('WOOD', a0, a1, .014, depth, 0, .12, kind=WALNUT, bev=.004, drop=wallmat_drop + ' -z', prio=.6)
    B('METAL', a0 + .002, a1 - .002, .008, .016, .025, .085, kind=BRONZE, bev=.002, prio=.6)
    B('ACCENT', a0, a1, depth - .02, depth, .12, 3.9, bev=.002, drop=wallmat_drop, prio=.7)
    t = .04
    pos = [a0 + i * (a1 - a0 - t) / bays for i in range(bays + 1)]
    for p in pos:
        B('WOOD', p, p + t, 0, depth - .02, .12, 3.9, kind=OAK, bev=.005, drop=wallmat_drop, grain=2, prio=.8)
    B('WOOD', a0, a1, 0, depth, 3.88, 3.93, kind=OAK, bev=.004, drop=wallmat_drop, prio=.6)
    for i in range(bays):
        s0, s1 = pos[i] + t, pos[i + 1]
        for k, zt in enumerate(SHELF):
            B('WOOD', s0 + .001, s1 - .001, .016, depth - .02, zt - .028, zt, kind=OAK, bev=.003, drop=wallmat_drop, prio=.6)
            B('METAL', s0 + .001, s1 - .001, .011, .017, zt - .03, zt + .002, kind=BRONZE, bev=.0015, segs=1, prio=.6)
            fill_shelf(W, det, s0, s1, zt, depth - .05, sparse=k == 6 or R.random() < .3)


def salon():
    S = 'SALON'
    # floor: grout bed, dark central field (arsitek tile inlay 4.72 x 4.37), light perimeter, brass inlays
    box(S, 'FLOOR', (0, 3.45, -.026), (5.6, 6.9, .048), kind=1, bev=0, drop='-z', prio=.3)
    fx0, fx1, fy0, fy1 = -2.36, 2.36, 1.669, 6.039
    for i in range(8):
        for j in range(7):
            w, d = (fx1 - fx0) / 8, (fy1 - fy0) / 7
            box(S, 'FLOOR', (fx0 + (i + .5) * w, fy0 + (j + .5) * d, -.01), (w - .005, d - .005, .02), kind=1, bev=.003, drop='-z')
    cols = [(-2.655 + i * .59, -2.655 + (i + 1) * .59) for i in range(9)]
    for (y0, y1, rows) in [(0, fy0, 2), (fy1, 6.685, 1)]:
        for a, b in cols:
            for r in range(rows):
                ya, yb = y0 + (y1 - y0) * r / rows, y0 + (y1 - y0) * (r + 1) / rows
                boxr(S, 'FLOOR', a + .0025, b - .0025, ya + .0025, yb - .0025, -.02, 0, kind=0, bev=.003, drop='-z')
    for s in (-1, 1):
        for r in range(7):
            ya, yb = fy0 + (fy1 - fy0) * r / 7, fy0 + (fy1 - fy0) * (r + 1) / 7
            boxr(S, 'FLOOR', s * 2.3625, s * 2.655, ya + .0025, yb - .0025, -.02, 0, kind=0, bev=.003, drop='-z', prio=.4)
        box(S, 'METAL', (s * 2.229, 3.84, -.002), (.016, 4.2, .007), kind=BRASS, bev=.002, segs=1, drop='-z')
    lathe(S, 'METAL', 0, 3.64, [(1.13, -.003), (1.13, .0012), (1.127, .0018), (1.113, .0018), (1.11, .0012), (1.11, -.003)], segs=96, kind=BRASS)
    # walls: walnut side walls, inner front wall with a cased opening, PRIMARY back wall
    for s in (-1, 1):
        box(S, 'WOOD', (s * 2.725, 3.5, 2.05), (.15, 6.65, 4.1), kind=WALNUT, drop=('+x' if s > 0 else '-x') + ' -z +z', prio=.5)
        boxr(S, 'WOOD', s * 1.175, s * 2.65, .48, .52, 0, 4.1, kind=WALNUT, bev=.004, drop='-y -z +z', prio=.5)
    boxr(S, 'WOOD', -1.175, 1.175, .48, .52, 2.9, 4.1, kind=WALNUT, bev=.004, drop='-y +z', prio=.5)
    sweep(S, 'WOOD', [(-1.175, .52, 0), (-1.175, .52, 2.9), (1.175, .52, 2.9), (1.175, .52, 0)], (0, 1, 0),
          [(0, 0), (0, .025), (.012, .032), (.075, .035), (.088, .028), (.09, 0)], kind=WALNUT)
    box(S, 'PRIMARY', (0, 6.76, 2.05), (5.6, .15, 4.1), bev=.004, drop='+y -z +z', prio=1.2)
    box(S, 'WOOD', (0, 6.672, .06), (3.1, .026, .12), kind=WALNUT, bev=.004, drop='+y -z')
    sweep(S, 'WOOD', [(-1.56, 6.685, 3.99), (1.56, 6.685, 3.99)], (0, 0, 1),
          [(0, .11), (.05, .11), (.06, .1), (.06, .085), (.04, .06), (.02, .03), (.008, .01), (0, 0)], kind=WALNUT)
    # brass frame on the back wall; the gallery draws the course and chapter lines inside it at y 6.547..6.574
    sweep(S, 'METAL', rect(-1.474, 1.474, .115, 3.985, 6.687), (0, -1, 0),
          [(-.05, 0), (-.05, .03), (-.045, .045), (-.035, .06), (-.03, .08), (-.02, .095), (-.008, .1), (0, .09), (0, 0)],
          closed=True, kind=BRASS, prio=1.3)
    sweep(S, 'METAL', rect(-1.389, 1.389, .2, 3.9, 6.687), (0, -1, 0),
          [(-.006, 0), (-.0042, .0042), (0, .006), (.0042, .0042), (.006, 0)], closed=True, kind=GOLD)
    # bookcases: six bays along each side wall, one in each back corner
    for s in (-1, 1):
        W = (lambda s: (lambda a, p, z: (s * (2.33 + p), a, z)))(s)
        bookcase(S, W, -s, .55, 6.235, .32, 6, '+x' if s > 0 else '-x')
        sweep(S, 'WOOD', [(s * 2.33, 6.235, 3.93), (s * 2.33, .55, 3.93)][::(1 if s > 0 else -1)], (0, 0, 1),
              [(0, .12), (.05, .12), (.06, .11), (.06, .09), (.04, .07), (.02, .04), (.01, .01), (0, 0)], kind=WALNUT)
        Wc = (lambda s: (lambda a, p, z: (a, 6.235 + p, z)))(s)
        a0, a1 = (1.56, 2.33) if s > 0 else (-2.33, -1.56)
        bookcase(S, Wc, 1, a0, a1, .45, 1, '+y')
        sweep(S, 'WOOD', [(a0, 6.235, 3.93), (a1, 6.235, 3.93)], (0, 0, 1),
              [(0, .12), (.05, .12), (.06, .11), (.06, .09), (.04, .07), (.02, .04), (.01, .01), (0, 0)], kind=WALNUT)
    # coffered walnut ceiling, wall-washer slots, round light with brass rim and louvre rings
    box(S, 'WOOD', (0, 3.5, 4.18), (5.6, 6.65, .16), kind=WALNUT, bev=.003, drop='+z', prio=.45)
    for s in (-1, 1):
        boxr(S, 'WOOD', s * 1.67, s * 1.83, .52, 6.685, 3.98, 4.1, kind=WALNUT, bev=.008, drop='+z', grain=1, prio=.6)
        box(S, 'LIGHT', (s * 2.2, 3.4, 4.085), (.05, 5.6, .03), bev=.004)
    for y in (1.25, 6.03):
        boxr(S, 'WOOD', -1.67, 1.67, y - .08, y + .08, 3.98, 4.1, kind=WALNUT, bev=.008, drop='+z', grain=0, prio=.6)
    lathe(S, 'LIGHT', 0, 3.64, [(0, 3.955), (.5, 3.956), (.9, 3.958), (1.15, 3.962), (1.155, 3.975), (1.155, 4.0)], segs=96)
    lathe(S, 'METAL', 0, 3.64, [(1.14, 3.948), (1.2, 3.948), (1.21, 3.956), (1.215, 3.975), (1.21, 3.995), (1.2, 4.005),
                                (1.14, 4.005), (1.14, 3.948)], segs=96, kind=BRASS)
    for r in (.42, .8):
        lathe(S, 'METAL', 0, 3.64, [(r - .004, 3.944), (r + .004, 3.944), (r + .004, 3.956), (r - .004, 3.956), (r - .004, 3.944)],
              segs=64, kind=BRASS)
    lathe(S, 'WOOD', 0, 3.64, [(1.2, 4.05), (1.3, 4.05), (1.33, 4.065), (1.345, 4.085), (1.35, 4.1)], segs=96, kind=WALNUT)
    # podium (exact arsitek radii and heights; top surface at z = 1.236)
    P, pc = 'PODIUM', 3.64
    lathe(P, 'DARK', 0, pc, [(.94, 0), (.94, .13), (.935, .145), (.925, .157), (.91, .165), (.89, .168), (.80, .168)], segs=128, prio=2.5)
    lathe(P, 'METAL', 0, pc, [(.80, .168), (.85, .168), (.86, .175), (.866, .19), (.866, .22), (.86, .235), (.85, .2405),
                              (.74, .2405)], segs=128, kind=BRASS, prio=2.5)
    lathe(P, 'WOOD', 0, pc, [(.742, .2405), (.742, 1.113)], segs=98, kind=WALNUT, prio=2.5)
    for j in range(49):
        a = j * 2 * pi / 49
        cyl(P, 'WOOD', (.742 * cos(a), pc + .742 * sin(a), .675), .026, .839, segs=12, kind=TEAK, bev=.012, prio=2.5)
    lathe(P, 'METAL', 0, pc, [(.72, 1.113), (.92, 1.113), (.932, 1.118), (.94, 1.13), (.94, 1.19), (.932, 1.202), (.92, 1.207),
                              (.912, 1.207)], segs=128, kind=BRASS, prio=2.5)
    lathe(P, 'DARK', 0, pc, [(.916, 1.188), (.916, 1.226), (.913, 1.232), (.906, 1.236), (0, 1.236)], segs=128, kind=LACQUER, prio=2.5)


# Blender objects, atlas, bake --------------------------------------------------------------------

def build_objects():
    objs = {}
    for key, a in G.items():
        node, mat, prio = key
        me = bpy.data.meshes.new('%s.%s' % (node, mat))
        me.from_pydata(a.v, [], a.f)
        uvd = me.uv_layers.new(name='detail')
        me.uv_layers.new(name='atlas')
        uvd.data.foreach_set('uv', np.array([c for f in a.uv for uv in f for c in uv], np.float32))
        me.attributes.new('kind', 'FLOAT', 'FACE').data.foreach_set('value', np.array(a.kind, np.float32))
        me.attributes.new('rnd', 'FLOAT', 'FACE').data.foreach_set('value', np.array(a.rnd, np.float32))
        me.validate()
        me.shade_smooth()
        me.set_sharp_from_angle(angle=math.radians(50))
        me.materials.append(bpy.data.materials.get('bake_' + mat) or bake_material(mat))
        o = bpy.data.objects.new(me.name, me)
        o['node'], o['mat'], o['prio'] = node, mat, prio
        bpy.context.scene.collection.objects.link(o)
        wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
        wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        objs[key] = o
    return objs


SMALL = {}


def small_image(tname, kind):
    """Tileable map box-filtered toward the atlas texel size, so projection does not alias."""
    key = (tname, kind)
    if key in SMALL:
        return SMALL[key]
    src = os.path.join(L.TEX if os.path.exists(os.path.join(L.TEX, '%s_%s.jpg' % (tname, kind))) else L.CACHE, '%s_%s.jpg' % (tname, kind))
    a = L.read_jpg(src)
    size = 256 if L.SCALE[tname] <= .7 else 512
    while a.shape[0] > size:
        a = L.down2(a)
    if kind == 'albedo':
        a = L.s2l(a)
    img = L.float_image('src_%s_%s' % (tname, kind), a.shape[1], a.shape[0])
    img.pixels.foreach_set(np.concatenate([a, np.ones(a.shape[:2] + (1,))], -1).astype(np.float32).ravel())
    SMALL[key] = img
    return img


def bake_material(name):
    m = bpy.data.materials.new('bake_' + name)
    g = L.NG(m)
    for n in list(g.nodes):
        g.nodes.remove(n)
    out = g.n('ShaderNodeOutputMaterial')
    bsdf = g.n('ShaderNodeBsdfPrincipled')
    target = g.n('ShaderNodeTexImage')
    g.nodes.active = target
    m['nodes'] = 1
    if name in ('LIGHT', 'BOOKS'):
        em = g.emission((1, 1, 1))
        g.links.new(em, out.inputs['Surface'])
        BAKE[name] = dict(out=out, em=em, bsdf=bsdf.outputs[0], target=target)
        return m
    uvn = g.n('ShaderNodeUVMap', uv_map='detail')
    att = lambda n: g.n('ShaderNodeAttribute', attribute_type='GEOMETRY', attribute_name=n).outputs['Fac']
    kind, rnd = att('kind'), att('rnd')
    off = g.n('ShaderNodeVectorMath', operation='ADD')
    g.links.new(uvn.outputs[0], off.inputs[0])
    g.links.new(g.xyz(g.mul(rnd, 7.31), g.mul(rnd, 3.17), 0), off.inputs[1])
    col = nrm = None
    for k, tname in enumerate(KINDS[name]):
        sc = g.n('ShaderNodeVectorMath', operation='SCALE')
        g.links.new(off.outputs[0], sc.inputs[0])
        sc.inputs['Scale'].default_value = 1 / L.SCALE[tname]
        ia = g.n('ShaderNodeTexImage', interpolation='Linear')
        ia.image = small_image(tname, 'albedo')
        inn = g.n('ShaderNodeTexImage', interpolation='Linear')
        inn.image = small_image(tname, 'normal')
        g.links.new(sc.outputs[0], ia.inputs[0])
        g.links.new(sc.outputs[0], inn.inputs[0])
        c = ia.outputs['Color']
        if name == 'METAL' and k == GOLD:
            c = g.mix(1, c, GOLD_TINT, blend='MULTIPLY')
        if col is None:
            col, nrm = c, inn.outputs['Color']
        else:
            w = g.math('COMPARE', kind, k, .5)
            col = g.mix(w, col, c)
            nrm = g.mix(w, nrm, inn.outputs['Color'])
    nm = g.n('ShaderNodeNormalMap', space='TANGENT', uv_map='detail')
    nm.inputs['Strength'].default_value = {'DARK': .45, 'FLOOR': .6, 'STONE': .8}.get(name, 1.0)
    g.links.new(nrm, nm.inputs['Color'])
    g.links.new(nm.outputs[0], bsdf.inputs['Normal'])
    em = g.emission(col)
    BAKE[name] = dict(out=out, em=em, bsdf=bsdf.outputs[0], target=target)
    return m


BAKE = {}


def select(objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]


def unwrap(objs):
    select(objs)
    for o in objs:
        o.data.uv_layers.active = o.data.uv_layers['atlas']
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.0, area_weight=0.0, correct_aspect=True,
                             scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs:
        uv = o.data.uv_layers['atlas'].data
        a = np.empty(len(uv) * 2, np.float32)
        uv.foreach_get('uv', a)
        uv.foreach_set('uv', a * o['prio'])
    bpy.context.scene.tool_settings.use_uv_select_sync = True
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=0.004, shape_method='CONCAVE')
    bpy.ops.object.mode_set(mode='OBJECT')


def bake_atlas(tag, objs, mats, res, ao_dist):
    sc = bpy.context.scene
    big = L.float_image('bake_' + tag, res * 2)
    for m in mats:
        BAKE[m]['target'].image = big
    select(objs)
    res_maps = {}
    sc.world.light_settings.distance = ao_dist
    for kind, samples in (('EMIT', 1), ('AO', 48), ('NORMAL', 2)):
        for m in mats:
            b = BAKE[m]
            bpy.data.materials['bake_' + m].node_tree.links.new(b['bsdf'] if kind == 'NORMAL' else b['em'], b['out'].inputs['Surface'])
        sc.cycles.samples = samples
        bpy.ops.object.bake(type=kind, margin=8, margin_type='EXTEND', use_clear=True, normal_space='TANGENT', uv_layer='atlas',
                            target='IMAGE_TEXTURES')
        res_maps[kind] = L.down2(L.pixels(big)[..., :3])
    return res_maps


def compose(tag, maps, mats, ao_k):
    col, ao, nrm = maps['EMIT'], maps['AO'][..., :1], maps['NORMAL']
    ao = np.clip(ao, 0, 1) ** 1.1
    alb = col * (1 - ao_k + ao_k * ao)
    pa = os.path.join(L.CACHE, tag + '_albedo.jpg')
    pn = os.path.join(L.CACHE, tag + '_normal.jpg')
    qa = L.write_jpg(pa, L.l2s(alb), 86)
    nrm = nrm * 2 - 1
    nrm /= np.maximum(np.linalg.norm(nrm, axis=-1, keepdims=True), 1e-6)
    qn = L.write_jpg(pn, L.encode_normal(nrm), 84, sample444=True)
    print('ATLAS', tag, 'albedo', qa, 'normal', qn)
    return pa, pn


def export_material(name, albedo=None, normal=None):
    m = bpy.data.materials.new(name)
    g = L.NG(m)
    bsdf = next(n for n in g.nodes if n.type == 'BSDF_PRINCIPLED')
    rough, metal, _ = EXPORT[name]
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    if name == 'LIGHT':
        c = L.hexl('ffdda0')
        bsdf.inputs['Base Color'].default_value = (*c, 1)
        bsdf.inputs['Emission Color'].default_value = (*c, 1)
        bsdf.inputs['Emission Strength'].default_value = 3.0
        return m
    uvn = g.n('ShaderNodeUVMap', uv_map='atlas')
    ia = g.n('ShaderNodeTexImage')
    ia.image = albedo
    g.links.new(uvn.outputs[0], ia.inputs[0])
    # PRIMARY/ACCENT colour factors are written into the GLB by postprocess()
    g.links.new(ia.outputs['Color'], bsdf.inputs['Base Color'])
    if normal is not None:
        inn = g.n('ShaderNodeTexImage')
        inn.image = normal
        g.links.new(uvn.outputs[0], inn.inputs[0])
        nm = g.n('ShaderNodeNormalMap', space='TANGENT', uv_map='atlas')
        g.links.new(inn.outputs['Color'], nm.inputs['Color'])
        g.links.new(nm.outputs[0], bsdf.inputs['Normal'])
    return m


def load_jpg(path, non_color=False):
    img = bpy.data.images.load(path, check_existing=False)
    img.name = os.path.splitext(os.path.basename(path))[0]
    if non_color:
        img.colorspace_settings.name = 'Non-Color'
    return img


def mirror_door(objs):
    out = {}
    for (node, mat, prio), o in list(objs.items()):
        if node != 'DOOR_L':
            continue
        me = o.data.copy()
        me.name = 'DOOR_R.' + mat
        me.transform(Matrix.Scale(-1, 4, (1, 0, 0)))
        me.flip_normals()
        r = bpy.data.objects.new(me.name, me)
        r['node'], r['mat'], r['prio'] = 'DOOR_R', mat, prio
        bpy.context.scene.collection.objects.link(r)
        wn = r.modifiers.new('wn', 'WEIGHTED_NORMAL')
        wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        out[('DOOR_R', mat, prio)] = r
    objs.update(out)


def finish_nodes(objs, origins, final_mats):
    """Swap in export materials, apply normals, join per node, set origins, drop bake-only data."""
    nodes = {}
    for o in objs.values():
        nodes.setdefault(o['node'], []).append(o)
    result = {}
    for node, group in nodes.items():
        for o in group:
            o.data.materials[0] = final_mats[o['mat']]
            with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o]):
                for md in list(o.modifiers):
                    bpy.ops.object.modifier_apply(modifier=md.name)
        if len(group) > 1:
            with bpy.context.temp_override(active_object=group[0], object=group[0], selected_objects=group,
                                           selected_editable_objects=group):
                bpy.ops.object.join()
        o = group[0]
        o.name = node
        o.data.name = node
        me = o.data
        for n in ('kind', 'rnd'):
            if n in me.attributes:
                me.attributes.remove(me.attributes[n])
        if 'detail' in me.uv_layers:
            me.uv_layers.remove(me.uv_layers['detail'])
        org = Vector(origins.get(node, (0, 0, 0)))
        me.transform(Matrix.Translation(-org))
        o.location = org
        result[node] = o
    return result


def check_clear(regions, depth):
    """Nothing may sit in front of the planes the gallery draws text on."""
    bad = []
    for (node, mat, _), a in G.items():
        v = np.array(a.v)
        for name, (x0, x1, z0, z1, yplane) in regions.items():
            # 'in front' = between the plane and a viewer standing up to `depth` metres before it
            m = (v[:, 0] > x0) & (v[:, 0] < x1) & (v[:, 2] > z0) & (v[:, 2] < z1) & (v[:, 1] < yplane + .004) & (v[:, 1] > yplane - depth)
            if m.any():
                bad.append((name, node, mat, int(m.sum()), float(v[m][:, 1].min())))
    print('CLEARANCE', 'ok' if not bad else bad)
    return not bad


def export_glb(path, objs, extra=()):
    select(list(objs) + list(extra))
    kw = dict(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=False, export_texcoords=True,
              export_normals=True, export_tangents=False, export_materials='EXPORT', export_image_format='AUTO',
              export_cameras=False, export_lights=False, export_extras=False, export_animations=False, export_vertex_color='NONE')
    props = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
    bpy.ops.export_scene.gltf(**{k: v for k, v in kw.items() if k in props})


def postprocess(path, jpgs):
    js, binc = L.glb_read(path)
    js, binc = L.glb_replace_images(js, binc, {os.path.splitext(os.path.basename(p))[0]: p for p in jpgs})
    for m in js['materials']:
        if m['name'] in FACTOR:
            pbr = m.setdefault('pbrMetallicRoughness', {})
            pbr['baseColorFactor'] = [*FACTOR[m['name']], 1.0]
    L.glb_write(path, js, binc)
    print('GLB', path, os.path.getsize(path), 'images', [(i.get('name'), i.get('mimeType')) for i in js.get('images', [])])


def run(which):
    L.clean_scene()
    R.seed(1717)
    G.clear()
    BAKE.clear()
    SMALL.clear()
    BOOKS.__init__()
    sc = L.cycles(samples=1, threads=3)
    sc.world = bpy.data.worlds.new('w')
    if which == 'facade':
        facade()
        ok = check_clear({'code': (-1.815 - .364, -1.815 + .364, 1.614, 2.266, -.336),
                          'label': (-1.815 - .31, -1.815 + .31, 1.4355, 1.5965, -.336),
                          'title': (-1.047, 1.047, 3.1705, 3.4535, -.418)}, 3.0)
        atlases = [('PA', ['PRIMARY', 'ACCENT'], 1024), ('W', ['WOOD'], 1024), ('SD', ['STONE', 'DARK'], 1024), ('M', ['METAL'], 1024)]
        origins = {'DOOR_L': (-.56, .071, 1.46), 'DOOR_R': (.56, .071, 1.46)}
        origins.update({'PIP_%d' % (k + 1): (-1.815 + (k - 3) * .093, -.33, 1.27) for k in range(7)})
        ao_dist = .35
    else:
        salon()
        ok = check_clear({'course': (-.85, .85, 3.26, 3.49, 6.574), 'chapter': (-1.29, 1.29, 2.80, 3.20, 6.547)}, 5.0)
        atlases = [('PA', ['PRIMARY', 'ACCENT'], 1024), ('W', ['WOOD'], 1024), ('F', ['FLOOR'], 1024), ('DM', ['DARK', 'METAL'], 1024)]
        origins = {'PODIUM': (0, 3.64, 0)}
        ao_dist = .55
    objs = build_objects()
    # a corridor floor so the facade bakes its contact shadow
    if which == 'facade':
        fl = bpy.data.meshes.new('aofloor')
        fl.from_pydata([(-3, -3.3, 0), (3, -3.3, 0), (3, 0, 0), (-3, 0, 0)], [], [(0, 1, 2, 3)])
        fo = bpy.data.objects.new('aofloor', fl)
        sc.collection.objects.link(fo)
    extra, pb, bo = [], None, None
    if which == 'salon':
        pb = os.path.join(L.CACHE, 'salon_books_albedo.jpg')
        book_atlas(pb)
        me = bpy.data.meshes.new('BOOKS')
        me.from_pydata(BOOKS.v, [], BOOKS.f)
        uv = me.uv_layers.new(name='atlas')
        uv.data.foreach_set('uv', np.array([c for f in BOOKS.uv for p in f for c in p], np.float32))
        me.validate()
        me.shade_smooth()
        me.set_sharp_from_angle(angle=math.radians(50))
        bo = bpy.data.objects.new('BOOKS', me)
        sc.collection.objects.link(bo)
        print('BOOKS', len(me.polygons), 'faces', len(me.vertices), 'verts')
        top = bpy.data.objects.new('PODIUM_TOP', None)
        top.location = (0, 3.64, 1.236)
        sc.collection.objects.link(top)
    jpgs, final = [], {}
    for tag, mats, res in atlases:
        group = [o for k, o in objs.items() if k[1] in mats and k[0] != 'DOOR_R']
        unwrap(group)
    if which == 'facade':
        mirror_door(objs)
    for tag, mats, res in atlases:
        group = [o for k, o in objs.items() if k[1] in mats and k[0] != 'DOOR_R']
        maps = bake_atlas(which + '_' + tag, group, mats, res, ao_dist)
        pa, pn = compose(which + '_' + tag, maps, mats, EXPORT[mats[0]][2])
        jpgs += [pa, pn]
        ia, inn = load_jpg(pa), load_jpg(pn, True)
        for m in mats:
            final[m] = export_material(m, ia, inn)
    final['LIGHT'] = export_material('LIGHT')
    if which == 'facade':
        bpy.data.objects.remove(fo)
    else:
        jpgs.append(pb)
        final['BOOKS'] = export_material('BOOKS', load_jpg(pb))
        bo.data.materials.append(final['BOOKS'])
        extra = [bo, top]
    nodes = finish_nodes(objs, origins, final)
    out = os.path.join(L.OUT, which + '.glb')
    export_glb(out, nodes.values(), extra)
    postprocess(out, jpgs)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(L.CACHE, which + '.blend'))
    return ok


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['facade', 'salon']
    for w in args:
        run(w)
