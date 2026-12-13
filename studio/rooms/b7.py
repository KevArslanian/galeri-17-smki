"""Room B7 · UCD, the fictional campus. A relief map folded in four panels on a mount board (B71), eight
miniature buildings that rise on their printed plots once the sheet is flat (B71, Z01 to Z08), a document rack
(B72), an interview transcript (B73), a bound workpaper with index tabs (B74) and a pin strip (B75).

Authoring is in millimetres, 1 mm = F units. Blender Z up, front -Y (glTF: Y up, front +Z). Desk plane z = 0.
Scene origin = centre of the map. Site, road and relief data are shared with studio/tex_b7.py.
All static building parts use one atlas material (b7_atlas*) so that every moving node costs one draw call."""
import math
import random
import sys
import numpy as np
import bpy
import bmesh
from mathutils import Vector, Matrix
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b7 as T  # noqa: E402

F = 0.003
BOARD_T = 7.0
TH = 0.35                                   # printed sheet thickness
Z0 = BOARD_T + 0.2 + TH / 2                 # sheet mid-plane when flat
ZB = Z0 + TH / 2                            # building base level (relief is 0 on the plots)
THETA = math.radians(64)                    # panel elevation of the folded map
CA = 1.6                                    # length of each of the three bones that round a crease
ENT = 4.5                                   # canopies and aprons stay inside the 6 mm gap before the printed number disc
RAD = math.radians


# Geometry accumulator -------------------------------------------------------------------------------

class G:
    """One mesh built from chamfered boxes, quads and cylinders with atlas UVs. Coordinates are building
    coordinates in mm; origin is the node origin (subtracted when the object is made)."""

    def __init__(self, origin=(0, 0, 0)):
        self.o = Vector(origin)
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()

    def _p(self, p):
        return K.mm(Vector(p) - self.o)

    def _assign(self, faces, cen, half, cell, mode, top, sub, mmc, only, alt):
        f_ = K.S['F']
        for f in faces:
            n = f.normal
            ax = max(range(3), key=lambda i: abs(n[i]))
            s = 1 if n[ax] >= 0 else -1
            cl, md = cell, mode
            if only is not None and only != ('x', 'y', 'z')[ax] + ('+' if s > 0 else '-'):
                cl, md = alt, 'solid'
            elif top and ax == 2 and s > 0:
                cl, md = top, 'planar'
            u0, v0, u1, v1 = uvr(cl)
            f.material_index = 1 if cl.startswith('p:') else 0
            ha, hb = ((half[1], half[2]), (half[0], half[2]), (half[0], half[1]))[ax]
            s0, t0, s1, t1 = sub if md == 'full' else (0, 0, 1, 1)
            for l in f.loops:
                co = Vector(l.vert.co) / f_ + self.o
                rel = co - Vector(cen)
                if md == 'solid':
                    p = q = 0.5
                elif md == 'full':
                    a, b = ((rel.y * s, rel.z), (-rel.x * s, rel.z), (rel.x, rel.y * s))[ax]
                    p, q = (a + ha) / (2 * ha), (b + hb) / (2 * hb)
                else:
                    a, b = ((co.y * s, co.z), (-co.x * s, co.z), (co.x, co.y * s))[ax]
                    p, q = a / mmc + 0.5, b / mmc + (0.12 if ax < 2 else 0.5)
                p, q = min(max(p, 0.012), 0.988), min(max(q, 0.012), 0.988)
                l[self.uv].uv = (u0 + (u1 - u0) * (s0 + p * (s1 - s0)), v0 + (v1 - v0) * (t0 + q * (t1 - t0)))

    def box(self, c, h, cell='wall_plaster', mode='planar', top=None, ch=0.25, sub=(0, 0, 1, 1), mmc=64.0, only=None,
            alt='ink', smooth=True):
        """Chamfered box, centre c, half sizes h. only='y-' restricts cell and mode to that face (others use alt)."""
        cx, cy, cz = c
        hx, hy, hz = h
        if min(h) >= 0.35:
            ch = max(ch, 0.3)   # edge break of at least 0.3 mm on every solid part; printed sheets thinner than 0.7 mm keep a proportional one
        ch = min(ch, hx * 0.48, hy * 0.48, hz * 0.48)
        V = {}
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    inner = (sx * (hx - ch), sy * (hy - ch), sz * (hz - ch))
                    for a in range(3):
                        p = list(inner)
                        p[a] = (sx, sy, sz)[a] * (hx, hy, hz)[a]
                        V[(sx, sy, sz, a)] = self.bm.verts.new(self._p((cx + p[0], cy + p[1], cz + p[2])))
        faces = []
        new = lambda *vs: faces.append(self.bm.faces.new(vs))
        for a in range(3):
            b, cc = [i for i in range(3) if i != a]
            for s in (-1, 1):
                vs = []
                for sb, sc in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    k = [0, 0, 0]
                    k[a], k[b], k[cc] = s, sb, sc
                    vs.append(V[(*k, a)])
                new(*vs)
        for a, b in ((0, 1), (0, 2), (1, 2)):
            cc = 3 - a - b
            for sa in (-1, 1):
                for sb in (-1, 1):
                    k0, k1 = [0, 0, 0], [0, 0, 0]
                    k0[a], k0[b], k0[cc] = sa, sb, -1
                    k1[a], k1[b], k1[cc] = sa, sb, 1
                    new(V[(*k0, a)], V[(*k0, b)], V[(*k1, b)], V[(*k1, a)])
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    new(V[(sx, sy, sz, 0)], V[(sx, sy, sz, 1)], V[(sx, sy, sz, 2)])
        bmesh.ops.recalc_face_normals(self.bm, faces=faces)
        self._assign(faces, c, h, cell, mode, top, sub, mmc, only, alt)
        for f in faces:
            f.smooth = smooth
        return faces

    def quad(self, face, c, ha, hb, cell='glass', sub=(0, 0, 1, 1)):
        """Flat quad facing F (-y), B (+y), L (-x), R (+x) or T (+z); ha is half width, hb half height (T: depth)."""
        cx, cy, cz = c
        pts = {'F': [(-ha, 0, -hb), (ha, 0, -hb), (ha, 0, hb), (-ha, 0, hb)],
               'B': [(ha, 0, -hb), (-ha, 0, -hb), (-ha, 0, hb), (ha, 0, hb)],
               'R': [(0, -ha, -hb), (0, ha, -hb), (0, ha, hb), (0, -ha, hb)],
               'L': [(0, ha, -hb), (0, -ha, -hb), (0, -ha, hb), (0, ha, hb)],
               'T': [(-ha, -hb, 0), (ha, -hb, 0), (ha, hb, 0), (-ha, hb, 0)]}[face]
        vs = [self.bm.verts.new(self._p((cx + x, cy + y, cz + z))) for x, y, z in pts]
        f = self.bm.faces.new(vs)
        u0, v0, u1, v1 = uvr(cell)
        f.material_index = 1 if cell.startswith('p:') else 0
        s0, t0, s1, t1 = sub
        for l, (p, q) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
            l[self.uv].uv = (u0 + (u1 - u0) * (s0 + p * (s1 - s0)), v0 + (v1 - v0) * (t0 + q * (t1 - t0)))
        f.smooth = False
        return f

    def cyl(self, c, r, h, cell='steel', axis='z', segs=12, r2=None, mode='planar', smooth=False, mmc=64.0, wrap=None):
        rot = {'z': Matrix(), 'x': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'y': Matrix.Rotation(math.pi / 2, 4, 'X')}[axis]
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=segs, radius1=K.mm(r),
                                    radius2=K.mm(r if r2 is None else r2), depth=K.mm(h),
                                    matrix=Matrix.Translation(self._p(c)) @ rot)
        faces = list({f for v in res['verts'] for f in v.link_faces})
        self._assign(faces, c, (r, r, h / 2), cell, mode, None, (0, 0, 1, 1), mmc, None, 'ink')
        if wrap:
            # Printed cell wrapped once around the barrel: u runs around the axis, v along it.
            u0, v0, u1, v1 = T.uv_rect(wrap)
            inv = rot.to_3x3().inverted()
            for f in faces:
                if abs((inv @ f.normal).z) > 0.5:
                    continue
                uu = []
                for l in f.loops:
                    q = inv @ (Vector(l.vert.co) / K.S['F'] + self.o - Vector(c))
                    uu.append((math.atan2(q.y, q.x) / (2 * math.pi) % 1.0, q.z / h + 0.5))
                seam = max(a for a, _ in uu) - min(a for a, _ in uu) > 0.5
                for l, (a, b) in zip(f.loops, uu):
                    if seam and a < 0.25:
                        a = 1.0
                    l[self.uv].uv = (u0 + (u1 - u0) * a, v0 + (v1 - v0) * b)
        for f in faces:
            f.smooth = smooth
        return faces

    def finish(self, name, parent, loc_mm, mat, mat2=None):
        """mat2 is the print material for faces built from 'p:' cells; a mesh made only of those uses it alone."""
        used = {f.material_index for f in self.bm.faces}
        assert mat2 or used == {0}, name
        if used == {1}:
            for f in self.bm.faces:
                f.material_index = 0
        me = bpy.data.meshes.new(name)
        self.bm.normal_update()
        self.bm.to_mesh(me)
        self.bm.free()
        o = bpy.data.objects.new(name, me)
        o.location = K.mm(loc_mm)
        K.link(o, parent)
        for m_ in ([mat2] if used == {1} else [mat, mat2] if 1 in used else [mat]):
            me.materials.append(m_)
        m = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
        m.mode, m.weight, m.keep_sharp = 'FACE_AREA', 50, True
        return o


def sub_cell(k, n):
    return (k / n, 0, (k + 1) / n, 1)


def uvr(cell):
    """Atlas rectangle of a cell; 'p:' cells live in the readable print texture (material slot 1)."""
    return T.uv_print(cell[2:]) if cell.startswith('p:') else T.uv_rect(cell)


# Building parts -------------------------------------------------------------------------------------

def shell(g, w, d, H, t, cell, deck, front=None, base='wall_dark'):
    """Hollow block: plinth, interior fill up to deck, four walls (the front may have an opening
    (x0, x1, zbot, ztop)). Walls stop at z = H; roof or lid is added by the caller."""
    hw, hd = w / 2, d / 2
    g.box((0, 0, 0.525), (hw + 0.6, hd + 0.6, 0.675), base, ch=0.25, top='wall_grey')
    g.box((0, 0, deck / 2), (hw - t, hd - t, deck / 2), 'wall_grey', ch=0.1)
    g.box((0, hd - t / 2, H / 2), (hw, t / 2, H / 2), cell, ch=0.3)
    g.box((-hw + t / 2, 0, H / 2), (t / 2, hd - t, H / 2), cell, ch=0.3)
    g.box((hw - t / 2, 0, H / 2), (t / 2, hd - t, H / 2), cell, ch=0.3)
    fy = -hd + t / 2
    if front is None:
        g.box((0, fy, H / 2), (hw, t / 2, H / 2), cell, ch=0.3)
        return
    x0, x1, zb, zt = front
    g.box(((-hw + x0) / 2, fy, H / 2), ((x0 + hw) / 2, t / 2, H / 2), cell, ch=0.3)
    g.box(((x1 + hw) / 2, fy, H / 2), ((hw - x1) / 2, t / 2, H / 2), cell, ch=0.3)
    g.box(((x0 + x1) / 2, fy, (zt + H) / 2), ((x1 - x0) / 2, t / 2, (H - zt) / 2), cell, ch=0.3)


def roof_slab(g, w, d, z, cell='wall_dark', par=1.2, pcell='wall_grey', t=1.6):
    """Roof plate with parapet; its underside sits at z."""
    hw, hd = w / 2, d / 2
    g.box((0, 0, z + t / 2), (hw - 0.05, hd - 0.05, t / 2), cell, top='roof', ch=0.3)
    zz = z + t + par / 2
    g.box((0, hd - 0.7, zz), (hw - 0.05, 0.5, par / 2), pcell, ch=0.2)
    g.box((-hw + 0.75, 0, zz), (0.5, hd - 1.3, par / 2), pcell, ch=0.2)
    g.box((hw - 0.75, 0, zz), (0.5, hd - 1.3, par / 2), pcell, ch=0.2)
    g.box((0, -hd + 0.75, zz), (hw - 0.05, 0.5, par / 2), pcell, ch=0.2)


def win(g, face, a, z, ww, wh, W, D, cell='steel'):
    """Window with frame and glass on one wall; a is the position along the wall."""
    hw, hd = W / 2, D / 2
    if face in 'FB':
        s = -1 if face == 'F' else 1
        g.box((a, s * (hd + 0.3), z), (ww / 2, 0.35, wh / 2), cell, ch=0.18)
        g.quad(face, (a, s * (hd + 0.66), z), ww / 2 - 0.5, wh / 2 - 0.5)
    else:
        s = -1 if face == 'L' else 1
        g.box((s * (hw + 0.3), a, z), (0.35, ww / 2, wh / 2), cell, ch=0.18)
        g.quad(face, (s * (hw + 0.66), a, z), ww / 2 - 0.5, wh / 2 - 0.5)


def wgrid(g, face, along, zs, ww, wh, W, D, cell='steel'):
    for a in along:
        for z in zs:
            win(g, face, a, z, ww, wh, W, D, cell)


def plates(g, i, x, z, D, half=3.0):
    """Zone number plate and course code plate side by side, flat on the front wall."""
    y = -D / 2 - 0.35
    g.box((x - half - 0.4, y, z), (half, 0.35, half), 'strip_nums', 'full', sub=sub_cell(i, 8), ch=0.12, only='y-')
    g.box((x + half + 0.4, y, z), (half, 0.35, half), 'strip_zones', 'full', sub=sub_cell(i, 8), ch=0.12, only='y-')


def trees(g, i, n, seed, w, d, extra=()):
    """Low-poly trees on the printed margin; part of the building mesh so they rise with it."""
    _, cx, cy, W, D = T.SITES[i]
    rnd = random.Random(seed)
    placed, tries = [], 0
    while len(placed) < n and tries < 800:
        tries += 1
        x, y = rnd.uniform(-w / 2 - 17, w / 2 + 17), rnd.uniform(-d / 2 - 2, d / 2 + 17)
        X, Y = cx + x, cy + y
        if abs(x) < w / 2 + 5 and abs(y) < d / 2 + 5:
            continue
        if abs(X) > 286 or abs(Y) > 188 or min(abs(X - c) for c in T.CREASES) < 8:
            continue
        if float(T.road_dist(np.array(X), np.array(Y))) < 4.5 or float(T.plot_dist(np.array(X), np.array(Y))) < 4.5:
            continue
        if any((x - px) ** 2 + (y - py) ** 2 < 64 for px, py in placed) or any((x - ex) ** 2 + (y - ey) ** 2 < er ** 2 for ex, ey, er in extra):
            continue
        placed.append((x, y))
        z0 = float(T.relief(np.array(X), np.array(Y))) - 0.35
        h = rnd.uniform(7.0, 11.5)
        g.cyl((x, y, z0 + 1.6), 0.55, 3.2, 'wall_dark', segs=6)
        if rnd.random() < 0.5:
            g.cyl((x, y, z0 + 3.4 + h * 0.3), 3.3, h * 0.62, 'tree', segs=7, r2=0.35)
            g.cyl((x, y, z0 + 3.4 + h * 0.6), 2.4, h * 0.5, 'tree', segs=7, r2=0.3)
        else:
            res = bmesh.ops.create_icosphere(g.bm, subdivisions=1, radius=K.mm(3.0 + rnd.random()),
                                             matrix=Matrix.Translation(g._p((x, y, z0 + 3.4 + h * 0.45))))
            fs = list({f for v in res['verts'] for f in v.link_faces})
            g._assign(fs, (x, y, 0), (3, 3, 3), 'tree', 'solid', None, (0, 0, 1, 1), 64, None, 'tree')
            for f in fs:
                f.smooth = False


# Materials ------------------------------------------------------------------------------------------

def materials():
    return {
        'atlas': K.mat('B7_Atlas', tex='b7_atlas.jpg', mr='b7_atlas_mr.png', normal='b7_atlas_n.png', normal_strength=0.8),
        'map': K.mat('B7_Map', tex='b7_map.jpg', rough=0.8),
        'wp': K.mat('B7_Workpaper', tex='b7_workpaper.png', rough=0.85),
        'print': K.mat('B7_Print', tex='b7_print.png', rough=0.85),
    }


# Map: board and folded relief sheet ------------------------------------------------------------------

def fold_chain():
    """Rest elevation of the right chain, bone by bone: (name, s0, s1, alpha). The last panel is solved so that
    its free end comes down to the board again."""
    a, th = CA, THETA
    seg = [('R1', 0.8, 0.8 + a, 2 * th / 3), ('R2', 0.8 + a, 150 - 1.5 * a, th), ('R3', 150 - 1.5 * a, 150 - 0.5 * a, 2 * th / 3),
           ('R4', 150 - 0.5 * a, 150 + 0.5 * a, 0.0), ('R5', 150 + 0.5 * a, 150 + 1.5 * a, -2 * th / 3)]
    rise = sum((s1 - s0) * math.sin(al) for _, s0, s1, al in seg)
    seg.append(('R6', 150 + 1.5 * a, 300.0, -math.asin((rise - 0.35) / (300.0 - (150 + 1.5 * a)))))
    return seg


def build_map(parent, mats):
    right = fold_chain()
    pts = [(0.8, Z0)]
    for _, s0, s1, al in right:
        x, z = pts[-1]
        pts.append((x + (s1 - s0) * math.cos(al), z + (s1 - s0) * math.sin(al)))
    segs = []                              # left to right: (bone, s0, s1, a(x,z), b(x,z), side, k)
    for k in range(len(right) - 1, -1, -1):
        _, s0, s1, al = right[k]
        (xa, za), (xb, zb) = pts[k], pts[k + 1]
        segs.append(('B71_FoldL_%02d' % (k + 1), -s1, -s0, (-xb, zb), (-xa, za), 'L', k))
    segs.append(('B71_Fold_00', -0.8, 0.8, (-0.8, Z0), (0.8, Z0), 'C', -1))
    for k, (_, s0, s1, al) in enumerate(right):
        segs.append(('B71_FoldR_%02d' % (k + 1), s0, s1, pts[k], pts[k + 1], 'R', k))

    def tan(sg):
        dx, dz = sg[4][0] - sg[3][0], sg[4][1] - sg[3][1]
        L = math.hypot(dx, dz)
        return dx / L, dz / L

    rows = []
    for i, sg in enumerate(segs):
        n = max(1, int(math.ceil((sg[2] - sg[1]) / 9.5)))
        for j in range(n + (1 if i == len(segs) - 1 else 0)):
            t = j / n
            p = (sg[3][0] + (sg[4][0] - sg[3][0]) * t, sg[3][1] + (sg[4][1] - sg[3][1]) * t)
            tx, tz = tan(sg)
            wt = {sg[0]: 1.0}
            if j == 0 and i > 0:
                px, pz = tan(segs[i - 1])
                tx, tz = tx + px, tz + pz
                L = math.hypot(tx, tz)
                tx, tz = tx / L, tz / L
                wt = {segs[i - 1][0]: 0.5, sg[0]: 0.5}
            rows.append((sg[1] + (sg[2] - sg[1]) * t, p, (-tz, tx), wt))
    ny = 40
    ys = np.linspace(-200, 200, ny + 1)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    top, bot, weights, meta = [], [], {}, {}
    for s, p, n, wt in rows:
        h = T.relief(np.full(ny + 1, s), ys)
        rt, rb = [], []
        for y, hv in zip(ys, h):
            vt = bm.verts.new(K.mm((p[0] + n[0] * (TH / 2 + hv), y, p[1] + n[1] * (TH / 2 + hv))))
            vb = bm.verts.new(K.mm((p[0] + n[0] * (-TH / 2 + hv), y, p[1] + n[1] * (-TH / 2 + hv))))
            weights[vt] = weights[vb] = wt
            meta[vt], meta[vb] = (s, y, True), (s, y, False)
            rt.append(vt)
            rb.append(vb)
        top.append(rt)
        bot.append(rb)
    R = len(rows)
    for j in range(R - 1):
        for i in range(ny):
            bm.faces.new((top[j][i], top[j + 1][i], top[j + 1][i + 1], top[j][i + 1]))
            bm.faces.new((bot[j][i], bot[j][i + 1], bot[j + 1][i + 1], bot[j + 1][i]))
        bm.faces.new((top[j][0], bot[j][0], bot[j + 1][0], top[j + 1][0]))
        bm.faces.new((top[j][ny], top[j + 1][ny], bot[j + 1][ny], bot[j][ny]))
    for i in range(ny):
        bm.faces.new((top[0][i], top[0][i + 1], bot[0][i + 1], bot[0][i]))
        bm.faces.new((top[R - 1][i], bot[R - 1][i], bot[R - 1][i + 1], top[R - 1][i + 1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    vfrac = T.MAP_PX_H / (T.MAP_PX_H + T.MAP_BACK)
    for f in bm.faces:
        on_top = all(meta[v][2] for v in f.verts)
        for l in f.loops:
            s, y, tp = meta[l.vert]
            l[uv].uv = ((s + 300) / 600, 1 - (200 - y) / 400 * vfrac) if on_top else ((s + 300) / 600, 0.03)
        f.smooth = True
    bm.verts.index_update()
    widx = {v.index: w for v, w in weights.items()}
    sheet = K.obj_from_bm('B71_Sheet', bm, mats['map'], None, (0, 0, 0), smooth=True, weighted=False)
    order = ['B71_Fold_00'] + ['B71_FoldR_%02d' % (k + 1) for k in range(6)] + ['B71_FoldL_%02d' % (k + 1) for k in range(6)]
    by = {sg[0]: sg for sg in segs}
    spec = []
    for bn in order:
        _, _, _, a_, b_, side, k = by[bn]
        w_ = Vector((0, 1, 0)) if side == 'L' else Vector((0, -1, 0))
        d_ = Vector((b_[0] - a_[0], 0, b_[1] - a_[1])).normalized()
        head, tail = a_, b_
        if side == 'L':
            d_, head, tail = -d_, b_, a_
        par = None if side == 'C' else ('B71_Fold_00' if k == 0 else ('B71_FoldR_%02d' if side == 'R' else 'B71_FoldL_%02d') % k)
        spec.append((bn, (head[0], 0, head[1]), (tail[0], 0, tail[1]), tuple(w_.cross(d_)), par))
    arm = K.armature('B71_Fold_Rig', parent, spec)
    for bn in order:
        sheet.vertex_groups.new(name=bn)
    for vi, wt in widx.items():
        for bn, w in wt.items():
            sheet.vertex_groups[bn].add([vi], w, 'REPLACE')
    bpy.context.view_layer.update()
    sheet.parent = arm
    md = sheet.modifiers.new('arm', 'ARMATURE')
    md.object = arm
    return arm, sheet, right


def unfold_tracks(arm, right):
    """Panels flatten about the fixed centre crease. The outer panel leads the inner one so the free ends
    never dip below the board (checked on the evaluated mesh in the review script)."""
    u_in = lambda ms: K.ease((ms - 60) / 430.0, 'inout')
    u_out = lambda ms: K.ease(ms / 360.0, 'inout')
    mix = {0: 0.0, 1: 0.0, 2: 1 / 6, 3: 0.5, 4: 5 / 6, 5: 1.0}
    for side in ('R', 'L'):
        pa, pu = 0.0, (lambda ms: 0.0)
        for k, (_, _, _, al) in enumerate(right):
            uk = (lambda ms, f=mix[k]: u_in(ms) + (u_out(ms) - u_in(ms)) * f)
            K.track('UnfoldCampus', arm, 'rotation_euler',
                    (lambda ms, al=al, uk=uk, pa=pa, pu=pu: -al * uk(ms) + pa * pu(ms)), 950, index=0,
                    bone='B71_Fold%s_%02d' % (side, k + 1))
            pa, pu = al, uk


def mount_board(parent, mats):
    g = G()
    g.box((0, 0, 2.5), (320, 220, 2.5), 'ink', 'solid', ch=0.6)
    g.box((0, 0, 6.0), (319, 219, 1.0), 'board', 'planar', ch=0.4, mmc=300.0)
    return g.finish('B71_Board', parent, (0, 0, 0), mats['atlas'])


# Buildings ------------------------------------------------------------------------------------------

class Ctx:
    def __init__(self, i, root, mats):
        self.i, self.root, self.mats = i, root, mats
        self.zid, self.cx, self.cy, self.w, self.d = T.SITES[i]
        self.body = None
        self.org = {}

    def mk(self, name, g, parent=None):
        """Child node at the geometry origin of g; location is relative to the parent node."""
        par = parent or self.body
        po = self.org.get(par.name, Vector((0, 0, 0)))
        o = g.finish(name, par, g.o - po, self.mats['atlas'])
        self.org[name] = Vector(g.o)
        return o


def z01(c):
    w, d, H, t = 58, 40, 30, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_plaster', 3.0, front=(-13, 13, 3.0, 21.0))
    roof_slab(g, w, d, H)
    g.box((0, 0, H + 3.4), (8, 6, 1.4), 'glass', 'solid', top='glass', ch=0.3)
    wgrid(g, 'F', (-21, 21), (13.5,), 7.5, 15, w, d)
    wgrid(g, 'L', (-11, 0, 11), (17,), 6, 9, w, d)
    wgrid(g, 'R', (-11, 0, 11), (17,), 6, 9, w, d)
    wgrid(g, 'B', (-21, -7, 7, 21), (17,), 6, 9, w, d)
    g.box((0, -hd - ENT / 2, 23), (19, ENT / 2, 0.7), 'steel', ch=0.3)
    for sx in (-17, 17):
        g.cyl((sx, -hd - ENT + 0.8, 12.6), 0.8, 19.2, 'steel', segs=10)
    g.box((0, -hd - ENT / 2, 1.5), (17, ENT / 2, 1.5), 'wall_grey', ch=0.3, top='wall_grey')
    g.box((-15, 6, 5.0), (6, 3, 2.0), 'wall_dark', ch=0.3)
    plates(g, 0, 0, 27, d, 2.8)
    for sx in (-17, 17):
        g.cyl((sx, 9, H + 3.5), 3.2, 2.4, 'steel', segs=14, smooth=True)
    trees(g, 0, 6, 11, w, d)
    c.body = g.finish('Z01_Body', c.root, (0, 0, 0), c.mats['atlas'])
    p = G((0, -hd - 1.6, 12.0))
    p.box((0, -hd - 1.6, 12.0), (13.4, 0.5, 9.1), 'steel', ch=0.25)
    p.quad('F', (0, -hd - 2.13, 12.0), 12.2, 8.0, 'glass')
    p.box((10, -hd - 2.3, 12.0), (0.5, 0.35, 3.0), 'ink', 'solid', ch=0.1)
    panel = c.mk('Z01_Panel', p)
    o = (0, -hd + 8.5, 3.0)
    dt = G(o)
    dt.box((0, -hd + 8.5, 3.4), (10, 6, 0.4), 'steel', ch=0.2)
    dt.box((0, -hd + 9.5, 7.8), (2, 1.5, 4.0), 'wall_dark', ch=0.2)
    dt.box((0, -hd + 7.7, 12.6), (5.5, 1.1, 6.2), 'reader', 'full', ch=0.3, only='y-', alt='ink')
    dt.box((-5.2, -hd + 6.5, 4.0), (4.2, 3, 0.45), 'req', 'full', ch=0.1, only='z+', alt='paper')
    dt.box((5.4, -hd + 6.5, 3.95), (4.2, 3, 0.4), 'status_panel', 'full', ch=0.1, only='z+', alt='paper')
    detail = c.mk('Z01_Detail', dt)
    return {'Z01_Panel': panel, 'Z01_Detail': detail}


def z02(c):
    w, d, H, t = 62, 36, 22, 1.6
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_ribs', 13.0)
    for sx in (-15, 15):
        g.box((sx, -hd - 0.45, 7.2), (7.4, 0.45, 6.4), 'wall_dark', ch=0.2)
        g.box((sx, -hd - 0.95, 7.0), (6.4, 0.3, 5.4), 'steel', ch=0.15)
        for k in range(5):
            g.box((sx, -hd - 1.25, 2.6 + k * 2.1), (6.2, 0.1, 0.12), 'ink', 'solid', ch=0.05)
    g.box((0, -hd - ENT / 2, 15.6), (24, ENT / 2, 0.6), 'steel', ch=0.25)
    for sx in (-22, 22):
        g.cyl((sx, -hd - ENT + 0.8, 7.8), 0.8, 15.6, 'steel', segs=10)
    g.box((0, -hd - ENT / 2, 0.9), (24, ENT / 2, 0.9), 'wall_grey', ch=0.25)
    for k in range(5):
        win(g, 'L', -13 + k * 6.5, 17.5, 4.8, 2.6, w, d)
        win(g, 'R', -13 + k * 6.5, 17.5, 4.8, 2.6, w, d)
    plates(g, 1, -22, 18.5, d, 2.8)
    g.box((-2, hd + 0.3, 3.2), (14, 0.3, 3.2), 'wall_dark', ch=0.1)
    g.box((19.5, -6, 13.8), (8.2, 7.4, 0.8), 'wall_dark', ch=0.2)
    g.box((19.5, -6, 14.65), (7.2, 5.1, 0.05), 'loanlog', 'full', ch=0.02, only='z+', alt='paper')
    trees(g, 1, 6, 22, w, d)
    c.body = g.finish('Z02_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.2, 'wall_grey')
    for sx in (-16, 16):
        r.box((sx, 3, H + 3.2), (7, 3, 1.2), 'wall_dark', ch=0.3)
    for sx in (-4, 5, 14):
        r.cyl((sx, -9, H + 2.8), 2.2, 1.6, 'steel', segs=14, smooth=True)
    for sx in (-22, 22):
        r.cyl((sx, hd - 0.3, H + 0.8), 0.8, 7, 'steel', 'x', segs=10)
    roof = c.mk('Z02_Roof', r)
    rail = G((-1, 5, 13.0))
    rail.box((-1, 5, 13.5), (28, 3.4, 0.5), 'steel', ch=0.2)
    for sx in (-27, 25):
        rail.box((sx, 5, 17.0), (1.1, 1.1, 3.5), 'steel', ch=0.25)
    rail.cyl((-1, 5, 20.6), 0.7, 53, 'steel', 'x', segs=10, smooth=True)
    det = c.mk('Z02_Detail', rail)
    tg = G((-10, 5, 20.6))
    for k in range(5):
        x = -18 + k * 4.0
        tg.box((x, 5, 17.4), (1.7, 0.4, 2.7), 'tag', 'full', ch=0.12, only='y-', alt='paper')
        tg.box((x, 5, 20.3), (0.4, 0.4, 0.4), 'steel', 'solid', ch=0.1)
    tags = c.mk('Z02_Tags', tg, det)
    return {'Z02_Roof': roof, 'Z02_Detail': det, 'Z02_Tags': tags}


def z03(c):
    w, d, H, t = 48, 40, 38, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_plaster', 28.0)
    wgrid(g, 'F', (-15, -5, 5, 15), (16, 22, 28), 6.2, 4.4, w, d)
    wgrid(g, 'F', (-15, 15), (7.0,), 6.2, 5.0, w, d)
    wgrid(g, 'L', (-13, 0, 13), (9, 15, 21, 27, 33), 6, 4.2, w, d)
    wgrid(g, 'R', (-13, 0, 13), (9, 15, 21, 27, 33), 6, 4.2, w, d)
    wgrid(g, 'B', (-15, -5, 5, 15), (9, 15, 21, 27, 33), 6.2, 4.2, w, d)
    g.box((0, -hd - 0.35, 5.2), (4.6, 0.4, 5.0), 'steel', ch=0.2)
    g.quad('F', (0, -hd - 0.76, 5.0), 3.7, 4.0, 'glass')
    g.box((0, -hd - ENT / 2, 11.4), (8, ENT / 2, 0.6), 'steel', ch=0.25)
    for sx in (-7.4, 7.4):
        g.cyl((sx, -hd - ENT + 0.8, 5.7), 0.7, 11.4, 'steel', segs=8)
    g.box((0, -hd - ENT / 2, 0.9), (9, ENT / 2, 0.9), 'wall_grey', ch=0.25)
    plates(g, 2, 0, 34.2, d, 2.9)
    trees(g, 2, 7, 33, w, d)
    c.body = g.finish('Z03_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.4, 'wall_plaster')
    r.box((-12, -6, H + 4.6), (5.5, 5.5, 3.0), 'wall_grey', ch=0.3, top='roof')
    for sx in (6, 15):
        r.cyl((sx, 6, H + 3.0), 2.4, 2.4, 'steel', segs=14, smooth=True)
    r.box((10, -9, H + 3.2), (5, 3, 1.4), 'wall_dark', ch=0.3)
    roof = c.mk('Z03_Roof', r)
    z = 28.0
    b = G((0, 0, z))
    b.box((0, 0, z + 0.4), (13.0, 16.5, 0.4), 'cloth', ch=0.15)
    b.box((-13.4, 0, z + 2.6), (1.3, 16.5, 2.6), 'cloth', ch=0.3)
    for sy in (-10, 0, 10):
        b.cyl((-13.4, sy, z + 5.3), 0.8, 1.0, 'steel', segs=10)
    b.box((0, 0, z + 2.6), (11.0, 15.6, 1.9), 'pages_edge', 'planar', ch=0.1, mmc=20)
    b.box((0, 0, z + 4.55), (11.0, 15.6, 0.05), 'hr_incomplete', 'full', ch=0.02, only='z+', alt='paper')
    det = c.mk('Z03_Detail', b)
    dv = G((-11, 0, z + 4.78))
    dv.box((0, 0, z + 4.78), (11.0, 15.6, 0.18), 'hr_divider', 'full', ch=0.05, only='z+', alt='board')
    div = c.mk('Z03_Divider', dv, det)
    return {'Z03_Roof': roof, 'Z03_Detail': det, 'Z03_Divider': div}


def z04(c):
    w, d, H, t = 44, 38, 26, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_dark', 3.0, front=(-8, 8, 3.0, 21.0), base='wall_grey')
    roof_slab(g, w, d, H, 'wall_grey', 1.0, 'wall_dark')
    for sx in (-15, -5, 5):
        g.cyl((sx, 6, H + 3.4), 4.2, 2.8, 'steel', segs=18, smooth=True)
        g.cyl((sx, 6, H + 4.85), 3.6, 0.3, 'ink', segs=18)
    g.box((14, -8, H + 3.0), (5, 4, 1.2), 'wall_grey', ch=0.3)
    for sx in (-16, 16):
        win(g, 'F', sx, 16, 2.2, 8, w, d)
    for yy in (-8, 8):
        win(g, 'L', yy, 16, 2.2, 8, w, d)
        win(g, 'R', yy, 16, 2.2, 8, w, d)
    g.box((0, -hd - ENT / 2, 1.5), (12, ENT / 2, 1.5), 'wall_grey', ch=0.3, top='wall_grey')
    for k, sx in enumerate((-12, 0, 12)):
        g.box((sx, 11, 12.0), (5.0, 5.8, 9.0), 'wall_dark', ch=0.3)
        g.box((sx, 5.0, 12.0), (4.3, 0.1, 8.2), 'wall_ribs', 'planar', ch=0.02, only='y-', alt='ink')
        for r_ in range(4):
            g.box((sx - 2.5, 4.9, 7.5 + r_ * 3.6), (0.5, 0.1, 0.3), 'heat' if (r_ + k) % 3 == 0 else 'steel', 'solid', ch=0.03)
    g.box((-16.8, -hd - 0.35, 23.5), (2.5, 0.35, 2.5), 'strip_nums', 'full', sub=sub_cell(3, 8), ch=0.1, only='y-')
    g.box((-11.5, -hd - 0.35, 23.5), (2.5, 0.35, 2.5), 'strip_zones', 'full', sub=sub_cell(3, 8), ch=0.1, only='y-')
    trees(g, 3, 6, 44, w, d)
    c.body = g.finish('Z04_Body', c.root, (0, 0, 0), c.mats['atlas'])
    hx = 8.0
    p = G((hx, -hd + 0.9, 12.0))
    p.box((0.05, -hd + 0.9, 12.0), (7.9, 0.8, 9.0), 'steel', ch=0.3)
    p.box((0.05, -hd - 0.05, 12.0), (6.8, 0.15, 7.9), 'wall_ribs', 'planar', ch=0.03, mmc=24)
    p.box((-5.2, -hd - 0.45, 12.0), (1.4, 0.3, 2.0), 'reader', 'full', ch=0.1, only='y-', alt='ink')
    p.box((-5.2, -hd - 0.9, 8.4), (0.35, 0.6, 0.35), 'steel', 'solid', ch=0.08)
    panel = c.mk('Z04_Panel', p)
    o = (0, -hd + 8.5, 3.0)
    bk = G(o)
    yb = -hd + 8.5
    bk.box((0, yb, 3.4), (7.0, 7.5, 0.4), 'steel', ch=0.15)
    bk.box((0, yb, 4.5), (4.5, 6.4, 0.7), 'pages_edge', 'planar', ch=0.1, mmc=20)
    bk.box((0, yb, 5.22), (4.4, 6.3, 0.05), 'visit_r', 'full', ch=0.02, only='z+', alt='paper')
    det = c.mk('Z04_Detail', bk)
    cv = G((0, yb + 6.8, 5.45))
    cv.box((0, yb, 5.45), (4.9, 6.8, 0.2), 'visit_l', 'full', ch=0.05, only='z-', alt='cloth')
    cover = c.mk('Z04_Cover', cv, det)
    return {'Z04_Panel': panel, 'Z04_Detail': det, 'Z04_Cover': cover}


def z05(c):
    w, d, H, t = 56, 36, 24, 1.6
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_grey', 16.0)
    win(g, 'F', -13, 14, 22, 5.4, w, d)
    win(g, 'F', 17, 14, 14, 5.4, w, d)
    win(g, 'L', 0, 14, 28, 5.4, w, d)
    win(g, 'R', 0, 14, 28, 5.4, w, d)
    win(g, 'B', 0, 14, 44, 5.4, w, d)
    g.box((11.5, -hd - 0.4, 6.0), (4.2, 0.4, 5.2), 'steel', ch=0.2)
    g.box((11.5, -hd - ENT / 2, 12.6), (7, ENT / 2, 0.5), 'steel', ch=0.2)
    g.box((11.5, -hd - ENT / 2, 0.9), (7, ENT / 2, 0.9), 'wall_grey', ch=0.25)
    g.box((-14, -hd - 0.35, 5.6), (2.6, 0.35, 2.6), 'strip_nums', 'full', sub=sub_cell(4, 8), ch=0.1, only='y-')
    g.box((-8.4, -hd - 0.35, 5.6), (2.6, 0.35, 2.6), 'strip_zones', 'full', sub=sub_cell(4, 8), ch=0.1, only='y-')
    trees(g, 4, 6, 55, w, d)
    c.body = g.finish('Z05_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.2, 'wall_grey')
    r.cyl((-18, 2, H + 11.0), 0.55, 18, 'steel', segs=8)
    for k, z in enumerate((H + 7, H + 10.5, H + 14)):
        r.box((-18, 2, z), (3.4 - k * 0.7, 0.3, 0.3), 'steel', ch=0.08)
    for sx, sy in ((6, 4), (18, -4)):
        r.cyl((sx, sy, H + 4.4), 0.7, 5, 'steel', segs=8)
        r.cyl((sx, sy, H + 7.2), 4.6, 1.4, 'wall_grey', segs=18, r2=0.8, smooth=True)
    r.box((0, -6, H + 3.0), (6, 3.5, 1.2), 'wall_dark', ch=0.3)
    roof = c.mk('Z05_Roof', r)
    oy = 5.0
    tm = G((0, oy - 10, 16.5))
    tm.box((0, oy, 17.45), (14, 10, 0.95), 'wall_dark', ch=0.35)
    tm.box((0, oy + 1.5, 18.43), (12.6, 7.4, 0.04), 'term_screen', 'full', ch=0.02, only='z+', alt='ink')
    tm.box((0, oy - 9.6, 17.45), (14, 0.4, 0.6), 'steel', ch=0.15)
    for sx in (-12.5, 12.5):
        tm.box((sx, oy - 8, 16.75), (0.8, 0.8, 0.25), 'ink', 'solid', ch=0.1)
        tm.box((sx, oy + 8, 16.75), (0.8, 0.8, 0.25), 'ink', 'solid', ch=0.1)
    det = c.mk('Z05_Detail', tm)
    st = G((6, oy, 16.25))
    st.box((6, oy, 16.25), (4.5, 3.0, 0.15), 'status_panel', 'full', ch=0.04, only='z+', alt='steel')
    status = c.mk('Z05_Status', st)
    return {'Z05_Roof': roof, 'Z05_Detail': det, 'Z05_Status': status}


def z06(c):
    w, d, H, t = 46, 40, 34, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_plaster', 23.0)
    wgrid(g, 'F', (-14, -5, 4, 13), (18,), 4.0, 17, w, d)
    wgrid(g, 'L', (-12, -4, 4, 12), (18,), 4.0, 17, w, d)
    wgrid(g, 'R', (-12, -4, 4, 12), (18,), 4.0, 17, w, d)
    wgrid(g, 'B', (-14, -5, 4, 13), (18,), 4.0, 17, w, d)
    g.cyl((-hw - 2.5, hd - 6, 18.0), 5.0, 36, 'wall_grey', segs=18, smooth=True)
    g.cyl((-hw - 2.5, hd - 6, 36.5), 5.6, 1.0, 'wall_dark', segs=18, smooth=True)
    g.box((0, -hd - ENT / 2, 0.9), (9, ENT / 2, 0.9), 'wall_grey', ch=0.25)
    g.box((0, -hd - 0.35, 5.5), (3.4, 0.4, 5.0), 'steel', ch=0.2)
    g.box((-8, -hd - 0.35, 29.0), (3.0, 0.35, 3.0), 'strip_nums', 'full', sub=sub_cell(5, 8), ch=0.1, only='y-')
    g.box((-1.8, -hd - 0.35, 29.0), (3.0, 0.35, 3.0), 'strip_zones', 'full', sub=sub_cell(5, 8), ch=0.1, only='y-')
    g.box((0, -9, 23.09), (18, 3.0, 0.06), 'chron', 'full', ch=0.02, only='z+', alt='paper')
    for sx in (-17.5, 17.5):
        g.box((sx, 4, 25.3), (1.0, 3.0, 2.3), 'steel', ch=0.2)
    trees(g, 5, 6, 66, w, d, extra=((-hw - 2.5, hd - 6, 9.0),))
    c.body = g.finish('Z06_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.2, 'wall_plaster')
    r.box((6, 0, H + 3.4), (10, 7, 1.0), 'glass', 'solid', top='glass', ch=0.3)
    r.cyl((-14, 8, H + 3.8), 2.6, 3.0, 'steel', segs=14, smooth=True)
    r.box((-12, -9, H + 3.0), (5, 3, 1.4), 'wall_dark', ch=0.3)
    roof = c.mk('Z06_Roof', r)
    rl = G((0, 4, 28.0))
    rl.cyl((0, 4, 28.0), 4.4, 30, 'paper', 'x', segs=24, smooth=True, wrap='chron')
    for sx in (-15.4, 15.4):
        rl.cyl((sx, 4, 28.0), 5.0, 0.8, 'steel', 'x', segs=24, smooth=True)
    det = c.mk('Z06_Detail', rl)
    rb = G((-12, -9, 23.5))
    for (cx_, cy_, hx_, hy_) in ((0, 3.3, 3.6, 0.45), (0, -3.3, 3.6, 0.45), (-3.15, 0, 0.45, 2.85), (3.15, 0, 0.45, 2.85)):
        rb.box((-12 + cx_, -9 + cy_, 23.5), (hx_, hy_, 0.35), 'heat', 'solid', ch=0.1)
    ribbon = c.mk('Z06_Ribbon', rb)
    return {'Z06_Roof': roof, 'Z06_Detail': det, 'Z06_Ribbon': ribbon}


def z07(c):
    w, d, H, t = 58, 38, 24, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    hw_, hd_ = hw - t, hd - t
    deck = 14.0
    g.box((0, 0, 0.525), (hw + 0.6, hd + 0.6, 0.675), 'wall_dark', ch=0.25)
    for (cx_, cy_, hx_, hy_) in ((0, (-13.4 - hd_) / 2, hw_, (hd_ - 13.4) / 2), (0, (-12.6 + hd_) / 2, hw_, (hd_ + 12.6) / 2),
                                 ((-7.3 - hw_) / 2, -13.0, (hw_ - 7.3) / 2, 0.4), ((7.3 + hw_) / 2, -13.0, (hw_ - 7.3) / 2, 0.4)):
        g.box((cx_, cy_, 1.2 + (deck - 1.2) / 2), (hx_, hy_, (deck - 1.2) / 2), 'wall_grey', ch=0.1)
    g.box((0, hd - t / 2, H / 2), (hw, t / 2, H / 2), 'wall_ribs', ch=0.3)
    g.box((-hw + t / 2, 0, H / 2), (t / 2, hd - t, H / 2), 'wall_ribs', ch=0.3)
    g.box((hw - t / 2, 0, H / 2), (t / 2, hd - t, H / 2), 'wall_ribs', ch=0.3)
    g.box((0, -hd + t / 2, H / 2), (hw, t / 2, H / 2), 'wall_ribs', ch=0.3)
    for sx in (-5.3, 5.3):
        g.box((sx, -hd - 0.45, 8.0), (5.1, 0.45, 7.2), 'wall_dark', ch=0.2)
        g.box((sx, -hd - 0.95, 8.0), (4.5, 0.3, 6.6), 'steel', ch=0.15)
    for sx in (-1.8, 1.8):
        g.cyl((sx, -hd - 1.5, 8.0), 0.9, 0.7, 'steel', 'y', segs=10)
    g.box((0, -hd - ENT / 2, 0.9), (9.5, ENT / 2, 0.9), 'wall_grey', ch=0.25)
    g.box((-20, -hd - 0.35, 18.0), (3.2, 0.35, 3.2), 'strip_nums', 'full', sub=sub_cell(6, 8), ch=0.1, only='y-')
    g.box((-13.2, -hd - 0.35, 18.0), (3.2, 0.35, 3.2), 'strip_zones', 'full', sub=sub_cell(6, 8), ch=0.1, only='y-')
    for k in range(4):
        win(g, 'L', -12 + k * 8, 18, 4.6, 2.6, w, d)
        win(g, 'R', -12 + k * 8, 18, 4.6, 2.6, w, d)
    trees(g, 6, 6, 77, w, d)
    c.body = g.finish('Z07_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.0, 'wall_grey')
    for sx in (-14, 14):
        r.box((sx, 4, H + 3.0), (8, 4, 1.2), 'wall_dark', ch=0.3)
        r.box((sx, 4, H + 4.25), (7, 3, 0.05), 'wall_ribs', ch=0.02)
    r.cyl((0, -9, H + 2.8), 2.4, 1.6, 'steel', segs=14, smooth=True)
    roof = c.mk('Z07_Roof', r)

    def container(name, cx_):
        cg = G((cx_, 2, deck))
        cg.box((cx_, 2, deck + 3.0), (8.7, 12, 3.0), 'wall_dark', ch=0.35)
        cg.box((cx_, 2, deck + 6.2), (8.9, 12.2, 0.5), 'steel', ch=0.25)
        cg.box((cx_, -10.17, deck + 3.2), (3.8, 0.12, 1.5), 'cont_label', 'full', ch=0.02, only='y-', alt='ink')
        cg.box((cx_, -10.5, deck + 5.4), (2.6, 0.4, 0.5), 'steel', ch=0.15)
        return c.mk(name, cg)
    det = container('Z07_Detail', -9.8)
    detb = container('Z07_DetailB', 9.8)
    sg = G((0, -13, deck - 0.3 - 6.1))
    sg.box((0, -13, deck - 0.3 - 6.1), (4.3, 0.2, 6.1), 'restore', 'full', ch=0.05, only='y-', alt='paper')
    sheet = c.mk('Z07_Sheet', sg)
    return {'Z07_Roof': roof, 'Z07_Detail': det, 'Z07_DetailB': detb, 'Z07_Sheet': sheet}


def z08(c):
    w, d, H, t = 40, 40, 42, 1.8
    hw, hd = w / 2, d / 2
    g = G()
    shell(g, w, d, H, t, 'wall_grey', 32.0)
    for face in 'FLRB':
        wgrid(g, face, (-8, 8) if face in 'FB' else (-9, 9), (12, 18, 24, 30, 36), 5, 3.6, w, d, 'wall_dark')
    g.box((0, -hd - 0.35, 4.4), (3.6, 0.4, 3.8), 'steel', ch=0.2)
    g.box((0, -hd - 2.4, 9.2), (6, 2.4, 0.5), 'steel', ch=0.2)
    g.box((0, -hd - ENT / 2, 0.8), (7, ENT / 2, 0.8), 'wall_grey', ch=0.25)
    # Plates kept 2.4 mm clear of the door canopy (x = -6), which hid the code plate in the building shot.
    g.box((-16.0, -hd - 0.35, 5.2), (2.4, 0.35, 2.4), 'strip_nums', 'full', sub=sub_cell(7, 8), ch=0.1, only='y-')
    g.box((-10.8, -hd - 0.35, 5.2), (2.4, 0.35, 2.4), 'strip_zones', 'full', sub=sub_cell(7, 8), ch=0.1, only='y-')
    g.box((-16.4, -6, 32.05), (4.2, 5.8, 0.05), 'changes', 'full', ch=0.02, only='z+', alt='paper')
    trees(g, 7, 5, 88, w, d)
    c.body = g.finish('Z08_Body', c.root, (0, 0, 0), c.mats['atlas'])
    r = G((0, hd - 0.2, H + 0.8))
    roof_slab(r, w, d, H, 'wall_dark', 1.2, 'wall_grey')
    r.cyl((0, 0, H + 12.0), 0.7, 22, 'steel', segs=8)
    for z, L in ((H + 7, 7.0), (H + 12, 5.0), (H + 17, 3.2)):
        r.box((0, 0, z), (L, 0.4, 0.4), 'steel', ch=0.1)
    r.cyl((0, 0, H + 3.0), 3.0, 2.0, 'wall_grey', segs=14, smooth=True)
    r.box((11, -9, H + 3.0), (5, 3, 1.2), 'wall_dark', ch=0.3)
    roof = c.mk('Z08_Roof', r)
    parts = {}
    for k, name in enumerate(('Z08_Detail', 'Z08_DetailB', 'Z08_DetailC')):
        z = 32.5 + k * 0.55
        sh = G((0, 0, z))
        sh.box((0, 0, z), (11.0, 7.8, 0.18), 'diag%d' % (k + 1), 'full', ch=0.05, only='z+', alt='paper')
        parts[name] = c.mk(name, sh)
    sl = G((3, -7, 32.2))
    sl.box((3, -7, 32.2), (5.0, 3.0, 0.12), 'slip', 'full', ch=0.03, only='z+', alt='paper')
    slip = c.mk('Z08_Slip', sl)
    return {'Z08_Roof': roof, 'Z08_Slip': slip, **parts}


# Document rack, transcript, workpaper, pin strip ---------------------------------------------------------

def build_b72(root, mats):
    b72 = K.empty('B72', root, (-470, 40, 0))
    g = G()
    g.box((0, 0, 3), (130, 54, 3), 'steel', ch=0.8, mmc=40.0)
    g.box((0, 50, 13), (130, 4, 7), 'wall_dark', ch=0.8)
    for sx in (-127, 127):
        g.box((sx, 0, 8), (3, 54, 2), 'wall_dark', ch=0.6)
    for sx in (-60, 0, 60):
        g.box((sx, -10, 7.0), (1.0, 44, 1.0), 'wall_dark', ch=0.3)
    g.finish('B72_Rack', b72, (0, 0, 0), mats['atlas'])
    slots = []
    dw, dl = T.DOC_MM
    for i in range(4):
        x = (i - 1.5) * 60
        s = G((x, -46, 6))
        s.box((x, -6, 6.8), (26, 40, 0.8), 'p:tray', 'solid', ch=0.35)
        for sx in (-25.2, 25.2):
            s.box((x + sx, -6, 9.5), (0.8, 40, 2.7), 'p:tray', 'solid', ch=0.3)
        s.box((x, 33.2, 9.5), (24.4, 0.8, 2.7), 'p:tray', 'solid', ch=0.3)
        s.box((x, -45.2, 7.8), (24.4, 0.8, 1.0), 'p:tray', 'solid', ch=0.3)
        s.box((x, -6, 7.85), (dw / 2, dl / 2, 0.2), 'p:doc%d' % i, 'full', ch=0.06, only='z+', alt='p:paper')
        slots.append(s.finish('B72_Slot%d' % i, b72, (x, -46, 6), mats['atlas'], mats['print']))
    return b72, slots


def build_b73(root, mats):
    b73 = K.empty('B73', root, (0, -310, 0))
    g = G()
    g.box((0, 0, 0.8), (110, 75, 0.8), 'board', ch=0.4, mmc=300.0)
    g.box((0, 0, 1.85), (105, 70, 0.25), 'p:trans', 'full', ch=0.08, only='z+', alt='paper')
    g.box((0, -86, 1.2), (100, 3, 1.2), 'steel', ch=0.4, mmc=40.0)
    for sx in (-101.5, 101.5):
        g.box((sx, -86, 2.2), (1.4, 3, 2.2), 'steel', ch=0.3)
    tr = g.finish('B73_Transcript', b73, (0, 0, 0), mats['atlas'], mats['print'])
    rg = G((-95, -86, 2.4))
    rg.box((-80, -86, 3.2), (15, 2.6, 0.8), 'heat', 'solid', ch=0.3)
    rg.box((-80, -86, 4.35), (2.0, 2.0, 0.35), 'ink', 'solid', ch=0.2)
    rib = rg.finish('B73_Ribbon', b73, (-95, -86, 2.4), mats['atlas'])
    tabs = []
    for k in range(4):
        y = 45 - k * 28
        tg = G((-111.5, y, 1.8))
        tg.box((-111.5, y, 1.8), (7, 7, 0.25), 'spk%d' % k, 'full', ch=0.3, only='z+', alt='paper')
        tabs.append(tg.finish('B73_Tab%d' % k, b73, (-111.5, y, 1.8), mats['atlas']))
    return b73, tr, rib, tabs


def build_b74(root, mats):
    b74 = K.empty('B74', root, (480, 70, 0))
    paper = K.empty('B74_Paper', b74)
    g = G()
    g.box((0, 0, 0.6), (98, 137.5, 0.6), 'cloth', ch=0.35, mmc=100.0)
    g.box((-97.5, 0, 4.6), (2.4, 137.5, 4.6), 'cloth', ch=0.6, mmc=100.0)
    for sy in (-100, 0, 100):
        g.cyl((-97.5, sy, 9.3), 1.5, 0.9, 'steel', segs=10)
    g.box((-1, 0, 4.6), (94.5, 133.5, 3.4), 'pages_edge', 'planar', ch=0.2, mmc=60.0)
    g.box((-1, 0, 8.05), (94.4, 133.4, 0.06), 'sh_plain', 'full', ch=0.02, only='z+', alt='paper')
    block = g.finish('B74_Block', paper, (0, 0, 0), mats['atlas'])
    pts = [(-92 + 23.25 * k, 0, 8.3) for k in range(9)]
    arm, page, bones, rel = K.chain_sheet('B74_Page', paper, pts, 267, (0, -1, 0), [mats['wp']], thick_mm=0.25, sub=3, prefix='B74_Page')
    uvl = page.data.uv_layers.active.data
    for p in page.data.polygons:
        # The down-facing side samples the blank lower margin so no mirrored text shows in the curl.
        under = p.normal.z < 0
        p.material_index = 0
        for li in p.loop_indices:
            co = page.data.vertices[page.data.loops[li].vertex_index].co
            uvl[li].uv = (0.004, 0.004) if under else ((co.x / F + 92.0) / 186.0, (co.y / F + 133.5) / 267.0)
    # Step-index tabs along the front edge, E1 at the left: the labels read upright from the front and fit one shot.
    tabs = []
    tw, tl = T.TAB_MM
    for k in range(7):
        x, y, z = -80.0 + 26.2 * k, -133.5 - tl / 2, 4.0 + 0.5 * k
        tg = G((x, y, z))
        tg.box((x, -129.5, z), (tw / 2, 4.0, 0.4), 'paper', 'solid', ch=0.3)
        tg.box((x, y, z), (tw / 2, tl / 2, 0.4), 'tab%d' % k, 'full', ch=0.3, only='z+', alt='paper')
        tabs.append(tg.finish('B74_Tab%d' % k, paper, (x, y, z), mats['atlas']))
    return b74, paper, arm, page, bones, tabs


def build_b75(root, mats):
    b75 = K.empty('B75', root, (470, -150, 0))
    g = G()
    g.box((0, 0, 3), (110, 8, 3), 'wall_dark', ch=0.8)
    for k in range(6):
        x = -90 + k * 36
        g.cyl((x, 0, 8.2), 1.5, 4.4, 'heat' if k == 0 else 'steel', segs=14, smooth=True)
        g.cyl((x, 0, 6.4), 2.4, 0.8, 'steel', segs=14, smooth=True)
    g.finish('B75_Strip', b75, (0, 0, 0), mats['atlas'])
    anchor = K.empty('B75_Anchor', b75, (-90, 0, 10.6))
    return b75, anchor


# Camera empties -----------------------------------------------------------------------------------------
# js/rig.js keeps only the direction and the distance of a shot (radius = distance x sin 27.5 deg) and frames it again
# 1.06 to 1.16 times farther, with world Y up. So each shot is fitted to its subject at a 55 deg vertical field,
# width capped at 1.5 x height (the free area beside the reading drawer), never straight down, always from the front.
TAN = math.tan(math.radians(27.5))
SHOTS = {}


def shot(name, parent, pts, elev, azim=0.0, margin=1.06, aspect=1.5, serves=''):
    """Empties name (camera) and name_t (target) in parent space. elev/azim in degrees, azim 0 = from the front (-Y),
    negative = from the left. The distance is the smallest that keeps every subject point (mm) in frame."""
    pts = [Vector(p) for p in pts]
    e, a = RAD(elev), RAD(azim)
    back = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    f = -back
    r = f.cross(Vector((0, 0, 1))).normalized()
    u = r.cross(f)
    tgt = sum(pts, Vector()) / len(pts)

    def fit(t):
        return max(max(abs((p - t).dot(u)) * margin / TAN, abs((p - t).dot(r)) * margin / (TAN * aspect)) - (p - t).dot(f) for p in pts)
    for _ in range(4):
        d = fit(tgt)
        cam = tgt + back * d
        xs = [(p - cam).dot(r) / (p - cam).dot(f) for p in pts]
        ys = [(p - cam).dot(u) / (p - cam).dot(f) for p in pts]
        tgt = tgt + r * ((max(xs) + min(xs)) / 2 * d) + u * ((max(ys) + min(ys)) / 2 * d)
    d = fit(tgt)
    K.empty(name, parent, tuple(tgt + back * d))
    K.empty(name + '_t', parent, tuple(tgt))
    SHOTS[name] = {'parent': parent.name, 'distance_mm': round(d, 1), 'elevation_deg': elev, 'azimuth_deg': azim, 'serves': serves}


def box_pts(x0, x1, y0, y1, z0, z1):
    return [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]


# Wall height H (mm, from z01 to z08), elevation and azimuth of each building shot. Z01 and Z04 open at the front,
# so they are seen lower; the others open through the roof.
ZSHOT = {'Z01': (30, 36), 'Z02': (22, 55), 'Z03': (38, 58), 'Z04': (26, 40), 'Z05': (24, 55), 'Z06': (34, 55), 'Z07': (24, 55),
         'Z08': (42, 52)}
ZTRACK = {'Z01': 'InspectAccess', 'Z02': 'InspectAsset', 'Z03': 'InspectHR', 'Z04': 'InspectRoom', 'Z05': 'InspectEndpoint',
          'Z06': 'InspectLog', 'Z07': 'InspectBackup', 'Z08': 'InspectNetwork'}


def cameras(b71, ctxs, b72, slots, b73, b74):
    pts = box_pts(-320, 320, -220, 220, 0, BOARD_T)
    for _, cx, cy, w, d in T.SITES:
        pts += box_pts(cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, ZB, ZB + 45)
    shot('CAM_B71_s01', b71, pts, 50, serves='0.0 whole campus, UnfoldCampus end')
    shot('CAM_B72_s01', b72, box_pts(-130, 130, -54, 54, 0, 20), 62, serves='1.0 the four documents of packet 1')
    dw, dl = T.DOC_MM
    tilt = Matrix.Rotation(0.34, 3, 'X')
    for i, sl in enumerate(slots):
        # Framed on the lifted pose of js/rig.js (+0.05 units up, +0.34 rad about the slot X axis, back edge up), so the
        # tilted paper faces the camera; parented to the rack, not the slot, so the tilt is not cancelled.
        o = Vector(((i - 1.5) * 60, -46, 6 + 0.05 / F))
        pts = [o + tilt @ Vector((x, y, 2.05)) for x in (-dw / 2, dw / 2) for y in (40 - dl / 2, 40 + dl / 2)]
        shot('CAM_B72_s%02d' % (i + 2), b72, pts, 64, margin=1.05,
             serves=('2.0 ' if i == 0 else '') + f'doc {i}: {T.ucd()["paket"][0]["dokumen"][i]["kode"]} lifted')
    shot('CAM_B73_s01', b73, box_pts(-118.5, 105, -89, 70, 2.1, 4.7), 60, serves='0.1 whole transcript with speaker tabs and ribbon')
    shot('CAM_B73_s02', b73, box_pts(-118.5, 1.5, -42, 56, 2.1, 2.1), 66, serves='2.1 first three turns and the auditor reminder')
    shot('CAM_B74_s01', b74, box_pts(-95, 95, -152, 12, 4.0, 8.4), 64, serves='3.0 E4 block, NC guidance and tabs E1 to E7')
    shot('CAM_B74_s02', b74, box_pts(-93, 95, 15, 101, 8.3, 8.3), 66, serves='E3 Audit Evidence Log (spare)')
    shot('CAM_B74_s03', b74, box_pts(-92, 89.2, -152, -129, 3.6, 8.4), 62, serves='4.0 the seven tabs alone (order of use)')
    for i, c in enumerate(ctxs):
        H, elev = ZSHOT[c.zid]
        shot(f'CAM_{c.zid}_s01', c.root, box_pts(-c.w / 2 - 1, c.w / 2 + 1, -c.d / 2 - ENT - 1, c.d / 2 + 1, 0, H + 3), elev, -12,
             serves=('4.1, ' if i == 0 else '') + f'part {i}: {ZTRACK[c.zid]} end')


# Clip helpers -----------------------------------------------------------------------------------------

def lin(clip, node, path, idx, v0, v1, t0, t1, dur, kind='inout'):
    K.track(clip, node, path, K.segs((t0, t1, v0, v1, kind)), dur, index=idx)


def slide(clip, node, idx, dmm, t0, t1, dur, kind='inout'):
    v0 = node.location[idx]
    lin(clip, node, 'location', idx, v0, v0 + K.mm(dmm), t0, t1, dur, kind)


def turn(clip, node, idx, deg, t0, t1, dur, kind='inout'):
    lin(clip, node, 'rotation_euler', idx, 0.0, RAD(deg), t0, t1, dur, kind)


def build():
    root = K.setup('B7', F)
    mats = materials()
    b71 = K.empty('B71', root)
    mount_board(b71, mats)
    arm, sheet, right = build_map(b71, mats)
    unfold_tracks(arm, right)

    zfun = [z01, z02, z03, z04, z05, z06, z07, z08]
    ctxs, nodes = [], {}
    for i, fn in enumerate(zfun):
        zid, cx, cy, w, d = T.SITES[i]
        zr = K.empty(zid, b71, (cx, cy, ZB))
        c = Ctx(i, zr, mats)
        nodes[zid] = fn(c)
        ctxs.append(c)
    b72, slots = build_b72(root, mats)
    b73, transcript, ribbon, tabs73 = build_b73(root, mats)
    b74, paper, arm74, page, bones74, tabs74 = build_b74(root, mats)
    b75, anchor = build_b75(root, mats)
    cameras(b71, ctxs, b72, slots, b73, b74)

    # Z clips: the roof lid (or door) first, then the interior detail; every clip ends on a moving channel.
    LID = -105.0
    n = nodes['Z01']
    slide('InspectAccess', n['Z01_Panel'], 0, -24, 0, 300, 450)
    slide('InspectAccess', n['Z01_Detail'], 1, -10, 150, 450, 450, 'out')
    n = nodes['Z02']
    turn('InspectAsset', n['Z02_Roof'], 0, LID, 0, 260, 420)
    slide('InspectAsset', n['Z02_Detail'], 1, -6, 60, 260, 420)
    slide('InspectAsset', n['Z02_Tags'], 0, 22, 120, 420, 420)
    n = nodes['Z03']
    turn('InspectHR', n['Z03_Roof'], 0, LID, 0, 300, 470)
    slide('InspectHR', n['Z03_Detail'], 2, 4, 200, 400, 470)
    turn('InspectHR', n['Z03_Divider'], 1, -100, 230, 470, 470, 'out')
    n = nodes['Z04']
    turn('InspectRoom', n['Z04_Panel'], 2, 95, 0, 300, 530)
    slide('InspectRoom', n['Z04_Detail'], 1, -12, 160, 420, 530)
    turn('InspectRoom', n['Z04_Cover'], 0, -100, 330, 530, 530, 'out')
    n = nodes['Z05']
    turn('InspectEndpoint', n['Z05_Roof'], 0, LID, 0, 280, 460)
    turn('InspectEndpoint', n['Z05_Detail'], 0, 50, 180, 400, 460)
    slide('InspectEndpoint', n['Z05_Status'], 0, 13, 300, 460, 460, 'out')
    n = nodes['Z06']
    turn('InspectLog', n['Z06_Roof'], 0, LID, 0, 300, 620)
    turn('InspectLog', n['Z06_Detail'], 0, -540, 120, 560, 620)
    slide('InspectLog', n['Z06_Ribbon'], 0, 19.4, 260, 620, 620, 'out')
    n = nodes['Z07']
    turn('InspectBackup', n['Z07_Roof'], 0, LID, 0, 280, 540)
    slide('InspectBackup', n['Z07_Detail'], 0, -7.2, 180, 440, 540)
    slide('InspectBackup', n['Z07_DetailB'], 0, 7.2, 180, 440, 540)
    slide('InspectBackup', n['Z07_Sheet'], 2, 12, 320, 540, 540, 'out')
    n = nodes['Z08']
    turn('InspectNetwork', n['Z08_Roof'], 0, LID, 0, 300, 580)
    rest = [(-2.0, 3.0, 10.0, 7.0), (3.0, -2.0, -6.0, 0.0), (0.0, 1.0, 4.0, -7.0)]
    for nm, (dx, dy, rz, ey) in zip(('Z08_Detail', 'Z08_DetailB', 'Z08_DetailC'), rest):
        node = n[nm]
        node.location[0] += K.mm(dx)
        node.location[1] += K.mm(dy)
        node.rotation_euler[2] = RAD(rz)
        lin('InspectNetwork', node, 'location', 0, node.location[0], 0.0, 150, 560, 580)
        lin('InspectNetwork', node, 'location', 1, node.location[1], K.mm(ey), 150, 560, 580)
        lin('InspectNetwork', node, 'rotation_euler', 2, RAD(rz), 0.0, 150, 560, 580)
    slide('InspectNetwork', n['Z08_Slip'], 0, 10, 300, 580, 580, 'out')   # 12 mm pushed the slip end through the right wall

    # TurnWorkpaper: a curl wave runs from the spine to the free edge and the page settles flat again.
    bump = lambda x: math.sin(math.pi * min(1.0, max(0.0, x))) ** 2
    for k, bn in enumerate(bones74):
        t0 = k * 18
        amp = RAD(7 if k else 18)
        K.track('TurnWorkpaper', arm74, 'rotation_euler', (lambda ms, t0=t0, amp=amp: amp * bump((ms - t0) / (450.0 - t0))), 450, index=0, bone=bn)

    # Buildings rise only after the sheet is flat (about 490 ms), staggered by 20 ms, last one lands at 950 ms.
    bodies = []
    for i, c in enumerate(ctxs):
        end = 950 - (7 - i) * 20
        st = end - 260
        for idx, (a, b) in enumerate(((st, st + 130), (st, st + 130), (st + 40, end))):
            lin('UnfoldCampus', c.body, 'scale', idx, 0.001, 1.0, a, b, 950, 'out')
        bodies.append(c.body)

    bpy.context.view_layer.update()
    w = K.world_pivot
    reg = {}
    zdesc = {
        'Z01': ('InspectAccess', 450, 'Z01_Panel', {'Z01_Panel': ('x', 'door leaf slides 24 mm to -X (glTF X), 0-300 ms'), 'Z01_Detail': ('z', 'reader tray slides 10 mm toward the viewer, 150-450 ms')}),
        'Z02': ('InspectAsset', 420, 'Z02_Roof', {'Z02_Roof': ('x', 'lid hinges up 105 deg about X, 0-260 ms'), 'Z02_Detail': ('z', 'rail slides 6 mm forward, 60-260 ms'), 'Z02_Tags': ('x', 'inventory tags slide 22 mm along the rail toward the borrower log, 120-420 ms')}),
        'Z03': ('InspectHR', 470, 'Z03_Divider', {'Z03_Roof': ('x', 'lid hinges up 105 deg, 0-300 ms'), 'Z03_Detail': ('y', 'binder lifts 4 mm, 200-400 ms'), 'Z03_Divider': ('z', 'attendance divider opens 100 deg about its spine edge, 230-470 ms')}),
        'Z04': ('InspectRoom', 530, 'Z04_Panel', {'Z04_Panel': ('y', 'door swings out 95 deg about its right hinge, 0-300 ms'), 'Z04_Detail': ('z', 'visitor book tray slides 12 mm out, 160-420 ms'), 'Z04_Cover': ('x', 'book cover lifts 100 deg about its back edge, 330-530 ms')}),
        'Z05': ('InspectEndpoint', 460, 'Z05_Detail', {'Z05_Roof': ('x', 'lid hinges up 105 deg, 0-280 ms'), 'Z05_Detail': ('x', 'terminal tilts up 50 deg about its front edge, screen toward the viewer, 180-400 ms'), 'Z05_Status': ('x', 'status field panel slides 13 mm out from under the terminal, 300-460 ms')}),
        'Z06': ('InspectLog', 620, 'Z06_Ribbon', {'Z06_Roof': ('x', 'lid hinges up 105 deg, 0-300 ms'), 'Z06_Detail': ('x', 'chronology roll turns 1.5 revolutions, 120-560 ms'), 'Z06_Ribbon': ('x', 'ribbon slides 19.4 mm to the marked period, 260-620 ms')}),
        'Z07': ('InspectBackup', 540, 'Z07_Sheet', {'Z07_Roof': ('x', 'lid hinges up 105 deg, 0-280 ms'), 'Z07_Detail': ('x', 'left container moves 7.2 mm to -X, 180-440 ms'), 'Z07_DetailB': ('x', 'right container moves 7.2 mm to +X, 180-440 ms'), 'Z07_Sheet': ('y', 'recovery-test sheet rises 12 mm out of its slot, 320-540 ms')}),
        'Z08': ('InspectNetwork', 580, 'Z08_Slip', {'Z08_Roof': ('x', 'lid hinges up 105 deg, 0-300 ms'), 'Z08_Detail': ('y', 'sheet v1 aligns to the cascade, 150-560 ms'), 'Z08_DetailB': ('y', 'sheet v2 aligns, 150-560 ms'), 'Z08_DetailC': ('y', 'sheet v3 aligns, 150-560 ms'), 'Z08_Slip': ('x', 'approval slip slides 10 mm out, 300-580 ms')}),
    }
    for zid, (clip, ms, target, items) in zdesc.items():
        K.register(zid, engine='GLB', clip=clip, durationMs=ms, targetNode=target,
                   nodes={nm: {'pivot': w(bpy.data.objects[nm]), 'motion': mo} for nm, (_, mo) in items.items()} |
                         {zid: {'pivot': w(bpy.data.objects[zid]), 'note': 'building root on the printed plot; Z_Body scales in during UnfoldCampus'}},
                   note=f'Plays with UnfoldCampus held at its end (buildings standing). {zid}_Detail is the interior item.')
    K.register('B71', engine='GLB', clip='UnfoldCampus', durationMs=950, targetNode='B71_FoldR_02',
               nodes={'B71_Fold_Rig': {'bones': [b.name for b in arm.data.bones], 'motion': 'panels flatten about the centre crease, 0-490 ms; outer panels lead'},
                      **{f'{c.zid}_Body': {'pivot': w(c.body), 'motion': 'scale 0.001 to 1 at the footprint, ease-out, 550-950 ms (x then 20 ms stagger per building)'} for c in ctxs}},
               note='Rest pose = folded concertina with hidden buildings; end pose = flat sheet with all eight buildings standing. Skinned sheet: set frustumCulled = false in the runtime.')
    K.register('B72', engine='RT', track='placeDocument',
               nodes={'B72_Rack': {'pivot': w(bpy.data.objects['B72_Rack'])}} |
                     {f'B72_Slot{i}': {'pivot': w(s), 'axis': [1, 0, 0], 'note': 'origin at bottom-front edge centre; rest = in rack; js/rig.js lifts it +0.05 glTF units in Y and tilts it +0.34 rad about X (back edge up)'} for i, s in enumerate(slots)},
               note='Four evidence slots per group.')
    K.register('B73', engine='RT', track='stepInterview',
               nodes={'B73_Transcript': {'pivot': w(transcript)}, 'B73_Ribbon': {'pivot': w(ribbon), 'note': 'origin at its left end; rest = left end of the rail; translate along +X by 0 to 0.495 glTF units (165 mm) to stay on the rail'}} |
                     {f'B73_Tab{k}': {'pivot': w(t)} for k, t in enumerate(tabs73)},
               note='Ribbon steps along the rail, one step per interview answer.')
    K.register('B74', engine='GLB', clip='TurnWorkpaper', durationMs=450, targetNode='B74_Page_03',
               nodes={'B74_Paper': {'pivot': w(paper)}, 'B74_Page_Rig': {'bones': bones74, 'motion': 'curl wave from the spine, bones staggered 18 ms, page settles flat at 450 ms'},
                      **{f'B74_Tab{k}': {'pivot': w(t)} for k, t in enumerate(tabs74)}},
               note='Replayable: rest = end = flat. Tabs E1 to E7 are static nodes the runtime may nudge.')
    K.register('B75', engine='RT', track='linkEvidence', nodes={'B75_Anchor': {'pivot': w(anchor)}},
               note='Runtime draws a short line from the anchor.')

    for c in ctxs:
        c.body.scale = (0.001, 0.001, 0.001)

    K.S['notes'] = {
        'shots': {n: v | {'target': n + '_t'} for n, v in SHOTS.items()},
        'orientation': 'glTF +Y up, front +Z (viewer looks toward -Z). Desk at y = 0. Map centred on x = z = 0; rack to the left (-X), workpaper to the right (+X), transcript in front (+Z).',
        'scale': 'Real millimetres times 0.003. Mount board 640 x 440 x 7 mm, printed sheet 600 x 400 mm, buildings 40 to 62 mm wide and 22 to 42 mm high.',
        'lights': 'Raking key from the front left (-0.5, 0.8, 0.5) to bring out the relief and fold creases; soft fill from the right.',
        'camera': {'map': {'target': [0, 0.03, 0], 'dir_to_camera': [0.0, 0.62, 0.78], 'lens_mm_equiv': 50, 'note': 'above and in front of the map'}},
    }
    K.export('B7')


if __name__ == '__main__':
    build()
