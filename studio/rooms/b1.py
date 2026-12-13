"""Room B1 · Rekam akademik. A room-height archive rack whose five levels show the five forms of information
(Week 1 hlm. 4) with the academic-record tray on telescopic slides (B11), and a service counter carrying the three
C/I/A stations: privacy glass with a swing polarising filter (B12), a light table with a revision film (B13), an
archive reader with its queue stop (B14) and recovery path (B15). The PDCA index wheel (B16, runtime) sits on the
counter front. Camera empties CAM_* serve the paragraphs of data/lesson/1.json (see design/beats/1.json).

Authoring is in room millimetres, Blender Z up, front -Y (glTF front +Z), floor z = 0, 1 mm = F units.
Printed text and practice data live in studio/tex_b1.py; design numbers in design/prompts/B11.md to B16.md.
"""
import math
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b1 as T  # noqa: E402

F = 0.0015
RAD = math.radians
ATLAS, DOCS, OVER, GLASS, SMOKE, FILM, HILITE, LIGHT = range(8)

# Rack (B11) and counter.
RX0, RX1, RY0, RY1, RH = -1340.0, -340.0, -225.0, 225.0, 1900.0
RCX = (RX0 + RX1) / 2
LEVELS = [(1600.0, 0), (1300.0, 1), (700.0, 2), (400.0, 3), (100.0, 4), (1900.0, None)]   # shelf top, label index
TRAY_Z, TRAY_OUT, RAIL_OUT = 950.0, 240.0, 120.0
CX0, CX1, CY0, CY1, CTOP = -260.0, 1340.0, -400.0, 250.0, 750.0
# B12: copy centre and filter pivot (copy-local layout in tex_b1).
COPY_C = Vector((-58.5, 56.5, 908.0))
PIVOT = Vector((COPY_C.x + T.COPY_PIVOT[0], 44.0, COPY_C.z + T.COPY_PIVOT[1]))
# B13: light table, reference sheet and film.
LT_C = Vector((420.0, -30.0, 750.0))
REF_C = Vector((400.0, -30.0, 795.6))
FILM_Z = 796.5      # 0.2 mm over the sheet clips
GUIDE_LEN = 360.0
SLIDE = 45.0
GUIDE_PARK_Y = REF_C.y + T.REF_H / 2 + 13.0
GUIDE_Z = 801.5      # clears the 800 mm stop bar
# Seen from CAM_B13_s01 (62 deg) a bar 5.8 mm above the sheet appears 3.1 mm further back, so it stops that much short.
GUIDE_TRAVEL = (REF_C.y + T.REF_ROW3_Y - (GUIDE_Z - 795.7) / math.tan(math.radians(62))) - GUIDE_PARK_Y
# B14/B15: reader origin = hood centre on the rail surface; sheet leading edge at +20 at rest.
RD = Vector((978.0, -40.0, 788.0))
ROLL_R = 11.0
SHEET_Z = 0.6
ROLL_LIFT = SHEET_Z + 0.13
STALL_MM = 39.5
FEED_MM, DROP_MM = 305.0, 5.0
STOP_LIFT = 34.0
# B16 wheel on the counter front panel (front face y = -380).
WH = Vector((540.0, -380.0, 400.0))
SEG_OPEN_MM = 14.0
TAB_Z = [146.0, 104.0, 62.0, 20.0]
TAB_W = 130.0

CLIPS = {'ExtendTray': 560, 'RotateFilter': 480, 'AlignRecords': 580, 'StallReader': 900, 'RestoreFeed': 680}
POS = {}


# Geometry accumulator ------------------------------------------------------------------------------------

def cell_uv(cell):
    if cell is None:
        return 0.0, 0.0, 1.0, 1.0
    if cell.startswith('doc:'):
        return T.uv_rect(cell[4:], docs=True)
    return T.uv_rect(cell)


KEYMAP = {   # viewer convention per face: (a, b) from the local offset, half sizes index
    '-y': (lambda r: (r.x, r.z), (0, 2)), '+y': (lambda r: (-r.x, r.z), (0, 2)),
    '+x': (lambda r: (r.y, r.z), (1, 2)), '-x': (lambda r: (-r.y, r.z), (1, 2)),
    '+z': (lambda r: (r.x, r.y), (0, 1)), '-z': (lambda r: (r.x, -r.y), (0, 1)),
}


def face_key(n):
    ax = max(range(3), key=lambda i: abs(n[i]))
    return ('+' if n[ax] >= 0 else '-') + 'xyz'[ax], abs(n[ax])


class G:
    """One mesh from chamfered boxes, cylinders, prisms and quads; coordinates in room mm, origin at self.o."""

    def __init__(self, origin=(0, 0, 0)):
        self.o = Vector(origin)
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()

    def _v(self, p):
        return self.bm.verts.new(K.mm(Vector(p) - self.o))

    def _room(self, v):
        return Vector(v.co) / K.S['F'] + self.o

    def _solid(self, f, cell, m):
        u0, v0, u1, v1 = cell_uv(cell if cell and not cell.startswith('doc:') else 'paper')
        for l in f.loops:
            l[self.uv].uv = ((u0 + u1) / 2, (v0 + v1) / 2)
        f.material_index = m

    def _full(self, f, cell, centre, half, R_inv, key, sub=(0, 0, 1, 1), m=None):
        fn, (ia, ib) = KEYMAP[key]
        ha, hb = half[ia], half[ib]
        u0, v0, u1, v1 = cell_uv(cell)
        s0, t0, s1, t1 = sub
        for l in f.loops:
            a, b = fn(R_inv @ (self._room(l.vert) - centre))
            p = min(max((a + ha) / (2 * ha), 0.0015), 0.9985)
            q = min(max((b + hb) / (2 * hb), 0.0015), 0.9985)
            l[self.uv].uv = (u0 + (u1 - u0) * (s0 + p * (s1 - s0)), v0 + (v1 - v0) * (t0 + q * (t1 - t0)))
        f.material_index = m if m is not None else (DOCS if cell and cell.startswith('doc:') else ATLAS)

    def box(self, c, size, cell='steel', faces=None, ch=0.6, R=None, m=ATLAS, smooth=True):
        c = Vector(c)
        hx, hy, hz = size[0] / 2, size[1] / 2, size[2] / 2
        ch = max(1e-3, min(ch, hx * 0.48, hy * 0.48, hz * 0.48))
        R = R or Matrix.Identity(3)
        V = {}
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    inner = (sx * (hx - ch), sy * (hy - ch), sz * (hz - ch))
                    for a in range(3):
                        p = list(inner)
                        p[a] = (sx, sy, sz)[a] * (hx, hy, hz)[a]
                        V[(sx, sy, sz, a)] = self._v(c + R @ Vector(p))
        fs = []
        for a in range(3):
            b, cc = [i for i in range(3) if i != a]
            for s in (-1, 1):
                vs = []
                for sb, sc in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    k = [0, 0, 0]
                    k[a], k[b], k[cc] = s, sb, sc
                    vs.append(V[(*k, a)])
                fs.append(self.bm.faces.new(vs))
        for a, b in ((0, 1), (0, 2), (1, 2)):
            cc = 3 - a - b
            for sa in (-1, 1):
                for sb in (-1, 1):
                    k0, k1 = [0, 0, 0], [0, 0, 0]
                    k0[a], k0[b], k0[cc] = sa, sb, -1
                    k1[a], k1[b], k1[cc] = sa, sb, 1
                    fs.append(self.bm.faces.new((V[(*k0, a)], V[(*k0, b)], V[(*k1, b)], V[(*k1, a)])))
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    fs.append(self.bm.faces.new((V[(sx, sy, sz, 0)], V[(sx, sy, sz, 1)], V[(sx, sy, sz, 2)])))
        bmesh.ops.recalc_face_normals(self.bm, faces=fs)
        R_inv = R.inverted()
        for f in fs:
            f.normal_update()
            key, dot = face_key(R_inv @ f.normal)
            spec = (faces or {}).get(key)
            if spec and dot > 0.99:
                cl, sub = (spec, (0, 0, 1, 1)) if isinstance(spec, str) else spec
                self._full(f, cl, c, (hx, hy, hz), R_inv, key, sub)
            else:
                self._solid(f, cell, m)
            f.smooth = smooth
        return fs

    def cyl(self, c, r, h, axis='z', cell='steel', segs=24, cap=None, cap_key=None, sub=(0, 0, 1, 1), m=ATLAS, smooth=True):
        rot = {'z': Matrix.Identity(3), 'x': Matrix.Rotation(math.pi / 2, 3, 'Y'), 'y': Matrix.Rotation(-math.pi / 2, 3, 'X')}[axis]
        ax = Vector({'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}[axis])
        c = Vector(c)
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=segs, radius1=K.mm(r), radius2=K.mm(r),
                                    depth=K.mm(h), matrix=Matrix.Translation(K.mm(c - self.o)) @ rot.to_4x4())
        fs = list({f for v in res['verts'] for f in v.link_faces})
        for f in fs:
            f.normal_update()
            is_cap = abs(f.normal.dot(ax)) > 0.99
            key, _ = face_key(f.normal)
            if cap and is_cap and key == cap_key:
                self._full(f, cap, c, (r, r, r), Matrix.Identity(3), key, sub)
            else:
                self._solid(f, cell, m)
            f.smooth = smooth and not is_cap
        return fs

    def prism(self, pts, plane, lo, hi, cell='steel', cap=None, cap_key=None, cap_box=None, m=ATLAS, smooth=False):
        """Extrude a 2D outline: 'XZ' points (x, z) along y, 'YZ' points (y, z) along x, 'XY' points (x, y) along z."""
        return self.loft([(pts, lo), (pts, hi)], plane, cell, cap, cap_key, cap_box, m, smooth)

    def loft(self, rings, plane, cell='steel', cap=None, cap_key=None, cap_box=None, m=ATLAS, smooth=False):
        """Join outlines of equal point count placed at successive depths; the first and last rings are capped."""
        to3 = {'XZ': lambda a, b, d: (a, d, b), 'YZ': lambda a, b, d: (d, a, b), 'XY': lambda a, b, d: (a, b, d)}[plane]
        vr = [[self._v(to3(a, b, dep)) for a, b in pts] for pts, dep in rings]
        f0 = self.bm.faces.new(vr[0])
        f1 = self.bm.faces.new(list(reversed(vr[-1])))
        n = len(vr[0])
        sides = [self.bm.faces.new((r0[i], r0[(i + 1) % n], r1[(i + 1) % n], r1[i])) for r0, r1 in zip(vr[:-1], vr[1:]) for i in range(n)]
        bmesh.ops.recalc_face_normals(self.bm, faces=[f0, f1] + sides)
        tri = bmesh.ops.triangulate(self.bm, faces=[f0, f1], quad_method='BEAUTY', ngon_method='EAR_CLIP')
        fs = tri['faces'] + sides
        for f in fs:
            f.normal_update()
            key, dot = face_key(f.normal)
            if cap and dot > 0.99 and key == cap_key:
                a0, b0, a1, b1 = cap_box
                fn, _ = KEYMAP[key]
                u0, v0, u1, v1 = cell_uv(cap)
                for l in f.loops:
                    a, b = fn(self._room(l.vert))
                    p, q = (a - a0) / (a1 - a0), (b - b0) / (b1 - b0)
                    l[self.uv].uv = (u0 + (u1 - u0) * p, v0 + (v1 - v0) * q)
                f.material_index = ATLAS
            else:
                self._solid(f, cell, m)
            f.smooth = smooth and dot < 0.99
        return fs

    def quad(self, pts, cell=None, m=ATLAS):
        vs = [self._v(p) for p in pts]
        f = self.bm.faces.new(vs)
        u0, v0, u1, v1 = cell_uv(cell)
        for l, (p, q) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
            l[self.uv].uv = (u0 + (u1 - u0) * p, v0 + (v1 - v0) * q)
        f.material_index = m if cell is None or not cell.startswith('doc:') else DOCS
        f.smooth = False
        return f

    def sheet(self, c, w, d, t, doc, nx=1, ny=1, lift=None):
        """Lying paper: printed top (docs cell), plain bottom and edges. lift(x, y) in mm, sheet-local."""
        c = Vector(c)
        lift = lift or (lambda x, y: 0.0)
        xs = [-w / 2 + w * i / nx for i in range(nx + 1)]
        ys = [-d / 2 + d * j / ny for j in range(ny + 1)]
        top = [[self._v(c + Vector((x, y, t / 2 + lift(x, y)))) for x in xs] for y in ys]
        bot = [[self._v(c + Vector((x, y, -t / 2 + lift(x, y)))) for x in xs] for y in ys]
        u0, v0, u1, v1 = cell_uv('doc:' + doc)
        for j in range(ny):
            for i in range(nx):
                f = self.bm.faces.new((top[j][i], top[j][i + 1], top[j + 1][i + 1], top[j + 1][i]))
                for l, (di, dj) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
                    l[self.uv].uv = (u0 + (u1 - u0) * (i + di) / nx, v0 + (v1 - v0) * (j + dj) / ny)
                f.material_index = DOCS
                f.smooth = True
                g = self.bm.faces.new((bot[j][i], bot[j + 1][i], bot[j + 1][i + 1], bot[j][i + 1]))
                self._solid(g, 'paper', ATLAS)
        rims = [([top[0][i] for i in range(nx + 1)], [bot[0][i] for i in range(nx + 1)]),
                ([bot[ny][i] for i in range(nx + 1)], [top[ny][i] for i in range(nx + 1)]),
                ([bot[j][0] for j in range(ny + 1)], [top[j][0] for j in range(ny + 1)]),
                ([top[j][nx] for j in range(ny + 1)], [bot[j][nx] for j in range(ny + 1)])]
        for a, b in rims:
            for k in range(len(a) - 1):
                self._solid(self.bm.faces.new((a[k], a[k + 1], b[k + 1], b[k])), 'paper', ATLAS)

    def finish(self, name, parent, mats, smooth_wn=True):
        me = bpy.data.meshes.new(name)
        self.bm.normal_update()
        used = sorted({f.material_index for f in self.bm.faces})
        remap = {m: i for i, m in enumerate(used)}
        for f in self.bm.faces:
            f.material_index = remap[f.material_index]
        self.bm.to_mesh(me)
        self.bm.free()
        for m in used:
            me.materials.append(mats[m])
        o = bpy.data.objects.new(name, me)
        o.location = K.mm(self.o - POS[parent.name])
        K.link(o, parent)
        POS[name] = Vector(self.o)
        if smooth_wn:
            wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
            wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        return o


def node(name, parent, pos, rot=(0, 0, 0)):
    pos = Vector(pos)
    e = K.empty(name, parent, (0, 0, 0), rot)
    e.location = K.mm(pos - (POS[parent.name] if parent else Vector()))
    POS[name] = pos
    return e


def solid_uv(o, cell):
    me = o.data
    if not me.uv_layers:
        me.uv_layers.new(name='UVMap')
    u0, v0, u1, v1 = T.uv_rect(cell)
    for d in me.uv_layers.active.data:
        d.uv = ((u0 + u1) / 2, (v0 + v1) / 2)
    return o


def plinth(g, x0, x1, yf, yb, z0, ztop, run, cell='plinth'):
    """Station base with a 45 degree front strip of slant length run * sqrt(2)."""
    pts = [(yf, z0), (yb, z0), (yb, ztop), (yf + run, ztop), (yf, ztop - run)]
    g.prism(pts, 'YZ', x0, x1, cell)
    return (yf, ztop - run), (yf + run, ztop)


def slope_plate(g, cx, w, p_lo, p_hi, cell, off=0.6):
    """Label plate lying on a 45 degree front strip between the strip points p_lo (y, z) and p_hi."""
    n = Vector((0, -1, 1)).normalized() * off
    a = Vector((0, p_lo[0], p_lo[1])) + n
    b = Vector((0, p_hi[0], p_hi[1])) + n
    mid_lo, mid_hi = (a + b) / 2 - (b - a).normalized() * 15.0, (a + b) / 2 + (b - a).normalized() * 15.0
    pts = [Vector((cx - w / 2, mid_lo.y, mid_lo.z)), Vector((cx + w / 2, mid_lo.y, mid_lo.z)),
           Vector((cx + w / 2, mid_hi.y, mid_hi.z)), Vector((cx - w / 2, mid_hi.y, mid_hi.z))]
    g.quad(pts, cell)


# Materials -----------------------------------------------------------------------------------------------

def materials():
    return [
        K.mat('B1_Atlas', tex='b1_atlas.jpg', mr='b1_atlas_mr.png'),
        K.mat('B1_Docs', tex='b1_docs.jpg', rough=0.85),
        K.mat('B1_Overlay', tex='b1_overlay.png', rough=0.2, tex_alpha=True, double=True),
        K.mat('B1_Glass', color=K.srgb('#E8EEEC'), rough=0.05, alpha=0.08),
        K.mat('B1_Smoke', color=K.srgb('#0B0E10'), rough=0.1, alpha=0.99),
        K.mat('B1_Film', color=K.srgb('#3B3F3E'), rough=0.15, alpha=0.16),
        K.mat('B1_Highlight', color=K.srgb('#FF5638'), rough=0.2, alpha=0.38),
        K.mat('B1_Light', color=K.srgb('#F4F2EA'), rough=0.4, emission=K.srgb('#FFF6E4'), emission_strength=1.5),
    ]


# B11: rack, contents, tray -------------------------------------------------------------------------------

def rack(g, tubes, mats, root):
    # Slotted angle uprights, cut in 300 mm pieces so the keyhole print keeps its pitch.
    cuts = [20.0, 320.0, 620.0, 920.0, 1220.0, 1520.0, 1820.0, RH]
    for x0, xs in ((RX0, 1), (RX1, -1)):
        for y0, ys in ((RY0, 1), (RY1, -1)):
            front_key, side_key = ('-y' if ys > 0 else '+y'), ('-x' if xs > 0 else '+x')
            for z0, z1 in zip(cuts[:-1], cuts[1:]):
                sub = (0, 0, 1, (z1 - z0) / 300.0)
                g.box((x0 + xs * 20, y0 + ys * 1, (z0 + z1) / 2), (40, 2, z1 - z0), 'paint_rack', {front_key: ('angle', sub)}, ch=0.5)
                g.box((x0 + xs * 1, y0 + ys * 21, (z0 + z1) / 2), (2, 38, z1 - z0), 'paint_rack', {side_key: ('angle', sub)}, ch=0.5)
            g.cyl((x0 + xs * 20, y0 + ys * 20, 10), 15, 20, 'z', 'plastic', 20)
            g.cyl((x0 + xs * 20, y0 + ys * 20, 1.5), 17, 3, 'z', 'rubber', 20)
    for zt, li in LEVELS:
        zb = zt - 28.0
        g.box((RCX, RY0 + 2 + 12.5, zb), (996, 25, 50), 'paint_rack', ch=1.2)
        g.box((RCX, RY1 - 2 - 12.5, zb), (996, 25, 50), 'paint_rack', ch=1.2)
        for x in (RX0 + 2 + 12.5, RX1 - 2 - 12.5):
            g.box((x, 0, zt - 18), (25, 396, 30), 'paint_rack', ch=1.0)
        g.box((RCX, 0, zt - 1.5), (992, 446, 3), 'paint_rack', ch=0.8)
        for x0, s in ((RX0, 1), (RX1, -1)):    # corner gusset with two bolts at each front beam joint
            tri = [(x0 + s * 4, zb + 22), (x0 + s * 46, zb + 22), (x0 + s * 4, zb - 38)]
            g.prism(tri if s > 0 else tri[::-1], 'XZ', RY0 - 2, RY0, 'paint_rack')
            for dz in (12, -16):
                g.cyl((x0 + s * 14, RY0 - 2.9, zb + dz), 4.5, 1.8, 'y', 'steel', 12)
        if li is not None:
            g.box((RCX, RY0 + 2 - 1.5, zb), (880, 3, 48), 'clear_edge', {'-y': f'shelf{li}'}, ch=0.6)
    # Tray bay: side plates on standoff brackets, outer slide members.
    for side in (-1, 1):
        xp = RCX + side * 472.0
        g.box((xp, 0, 1000), (2, 430, 140), 'paint_rack', ch=0.5)
        for y in (RY0 + 30, RY1 - 30):
            g.box((RCX + side * 485.5, y, 1000), (25, 30, 140), 'paint_rack', ch=0.6)
        g.box((RCX + side * 465.0, -23, 1000), (12, 400, 35), 'steel', ch=0.8)

    # Level 1600: archive boxes (Printed or written on paper).
    for i in range(8):
        x = RX0 + 30 + i * 112 + 50
        yf = -205.0 - (12.0 if i == 3 else 0.0)
        g.box((x, yf + 170, 1600 + 120), (100, 340, 240), 'kraft', {'-y': f'box{i}'}, ch=1.5)
        g.box((x, yf + 170, 1600 + 241.5), (98, 336, 3), 'kraft_dark', ch=0.8)            # lid lip
    # Level 1300: NAS, hard disks, tablet on its stand, closed laptop (Stored electronically).
    g.box((-1240, -80, 1380), (120, 220, 160), 'plastic', {'-y': 'nas_front'}, ch=3)
    g.box((-1095, -110, 1309), (82, 118, 18), 'plastic', ch=3)
    g.box((-1092, -106, 1327), (82, 118, 18), 'plastic', {'+z': 'hdd'}, ch=3)
    Rt = Matrix.Rotation(RAD(-16), 3, 'X')
    g.box((-900, -52, 1300 + 6 + 82), (240, 8, 170), 'plastic', {'-y': 'tablet_screen'}, ch=3, R=Rt)
    g.box((-900, -30, 1310), (120, 70, 20), 'alu', ch=2)
    g.box((-900, -86, 1309), (200, 14, 18), 'alu', ch=2)
    g.box((-560, -60, 1309), (320, 220, 18), 'alu', {'+z': 'laptop_lid'}, ch=4)
    # Level 700: letter trays with envelopes, network switch and patch cables (Transmitted by post ...).
    for k in range(3):
        z0 = 700 + k * 66
        g.box((-1150, -30, z0 + 1.5), (260, 340, 3), 'plastic', ch=1)
        for sx in (-1, 1):
            g.box((-1150 + sx * 128.5, -30, z0 + 26), (3, 340, 50), 'plastic', ch=1)
        g.box((-1150, 138.5, z0 + 26), (260, 3, 50), 'plastic', ch=1)
        for e in range(2):
            g.box((-1150 + (e - 0.5) * 9, -36 + e * 7, z0 + 4.5 + e * 2.6), (229, 324, 2.5), 'kraft_dark', {'+z': 'envelope'} if e == 1 else None, ch=0.6)
    g.box((-780, -80, 722), (330, 210, 44), 'plastic', {'-y': 'switch_front'}, ch=2)
    # Patch cables drop from the front ports and curl back on the shelf, clear of the level label.
    for j, (dx, col, run) in enumerate(((-58, 'cable_blue', 0), (-31, 'cable_grey', 22), (-4, 'cable_blue', 44))):
        x = -780 + dx
        g.box((x, -188, 723), (12, 14, 9), col, ch=1)
        t = K.tube(f'b1_cable{j}', [(x, -195, 723), (x - 1, -204, 716), (x - 2, -209, 706), (x + 6, -210, 703),
                                    (x + 40 + run, -205, 703), (x + 90 + run, -190, 703)], 2.6, mats[ATLAS], None, 8)
        tubes.append(solid_uv(t, col))
    # Level 400: film cans, microfilm boxes, video cassettes (Shown on corporate audio/videos/images/microfilm).
    for k in range(3):
        g.cyl((-1195 + k * 3, -40 - k * 2, 400 + 12.5 + 25.5 * k), 100, 25, 'z', 'film_can', 40, 'film_lab' if k == 2 else None, '+z')
    for sx, base in ((-1010, 'grey_board'), (-895, 'kraft_dark')):
        for k in range(4):
            g.box((sx + (k % 2) * 3, -70, 400 + 17.5 + 35 * k), (100, 100, 35), base if k % 2 else 'kraft', ch=1.2)
    for k in range(4):
        x = -720 + k * 30
        g.box((x, -110, 400 + 52), (25, 188, 104), 'plastic', ch=1.5)
        g.box((x, -204.4, 400 + 58), (19, 1, 70), 'white', ch=0.3)
    g.box((-520, -60, 400 + 60), (150, 110, 120), 'kraft', ch=2)
    # Level 100: desk telephone, conference speakerphone, voice recorder in a cradle (Verbal - spoken in conversations).
    g.box((-1150, -60, 100 + 22), (190, 210, 44), 'plastic', ch=6)
    g.box((-1150, -95, 100 + 50), (140, 140, 8), 'plastic', {'+z': 'phone_top'}, ch=2, R=Matrix.Rotation(RAD(9), 3, 'X'))
    g.box((-1150, 20, 100 + 66), (205, 52, 34), 'plastic', ch=9)
    for sx in (-1, 1):
        g.box((-1150 + sx * 84, 20, 100 + 82), (42, 56, 16), 'plastic', ch=6)
    t = K.tube('b1_cord', [(-1248, 20, 166), (-1262, 10, 150), (-1258, -10, 128), (-1246, -30, 118)], 2.2, mats[ATLAS], None, 8)
    tubes.append(solid_uv(t, 'plastic'))
    g.cyl((-900, -60, 100 + 22.5), 110, 45, 'z', 'plastic', 48, 'speaker_top', '+z')
    g.box((-640, -105, 100 + 10), (70, 44, 20), 'black_steel', ch=2)
    g.box((-640, -112, 100 + 69), (54, 18, 108), 'plastic', {'-y': 'recorder'}, ch=4)


def counter(g):
    cx = (CX0 + CX1) / 2
    g.box((cx, (CY0 + CY1) / 2, CTOP - 15), (CX1 - CX0, CY1 - CY0, 30), 'lino', ch=2)
    g.box((cx, CY0 - 1.5, CTOP - 15), (CX1 - CX0 + 6, 3, 32), 'paint_dark', ch=0.8)
    for x in (CX0 + 20, CX1 - 20):
        g.box((x, (CY0 + 20 + CY1 - 10) / 2, (CTOP - 30) / 2), (20, CY1 - CY0 - 30, CTOP - 30), 'paint_dark', ch=1.5)
    g.box((cx, CY1 - 20, (CTOP - 30) / 2), (CX1 - CX0 - 60, 20, CTOP - 30), 'paint_dark', ch=1)
    g.box((cx, -370, 100 + (CTOP - 30 - 100) / 2), (CX1 - CX0 - 60, 20, CTOP - 30 - 100), 'paint_dark', ch=1.5)
    g.box((cx, -330, 50), (CX1 - CX0 - 60, 20, 100), 'plinth', ch=1.5)


def tray(rail_parent, mats):
    """B11_Rail (middle slide members) and B11_Tray (inner members, tray and its contents)."""
    rg = G((RCX, -23.0, 1000.0))
    balls = ('tray_side', (0, 0.39, 1, 0.69))     # bearing-ball row printed along the middle member
    for side in (-1, 1):
        rg.box((RCX + side * 454.5, -23, 1000), (9, 400, 30), 'steel', {'+x' if side < 0 else '-x': balls}, ch=0.6)
    rail = rg.finish('B11_Rail', rail_parent, mats)
    tg = G((RCX, -5.0, 990.0))
    for side in (-1, 1):
        tg.box((RCX + side * 447.0, -23, 1000), (6, 400, 24), 'steel', ch=0.5)
        tg.box((RCX + side * 439.0, -5, TRAY_Z + 35), (2, 420, 70), 'steel', ch=0.6)
    tg.box((RCX, -5, TRAY_Z + 1), (880, 420, 2), 'steel', ch=0.6)
    tg.box((RCX, 204, TRAY_Z + 35), (876, 2, 70), 'steel', ch=0.6)
    tg.box((RCX, -224, 1000), (916, 18, 120), 'paint_dark', ch=2.5)
    tg.box((RCX - 90, -233.8, 1035), (680, 1.6, 34), 'clear_edge', {'-y': 'life'}, ch=0.4)
    tg.box((RCX + 357, -233.8, 1035), (181, 1.6, 34), 'clear_edge', {'-y': 'stored_card'}, ch=0.4)
    tg.box((RCX, -250, 968), (300, 12, 16), 'alu', ch=4)
    for sx in (-1, 1):
        tg.box((RCX + sx * 135, -240, 968), (12, 14, 12), 'alu', ch=2)
    tg.box((-1060, -40, TRAY_Z + 3.5), (240, 320, 3), 'pressboard', ch=1)
    tg.sheet((-1058, -46, TRAY_Z + 5.7), 210, 297, 0.2, 'record', 4, 6, lambda x, y: 1.5 * max(0, (x - 60) / 45) * max(0, (-y - 100) / 48.5))
    tg.box((-640, -40, TRAY_Z + 3.5), (250, 330, 3), 'kraft', ch=1)
    tg.box((-636, -44, TRAY_Z + 6.5), (240, 320, 3), 'grey_board', ch=1)
    tg.box((-636, -60, TRAY_Z + 8.6), (100, 25, 0.2), 'paper', {'+z': 'folder_tab'}, ch=0.05)
    tr = tg.finish('B11_Tray', rail, mats)
    return rail, tr


# B12: privacy glass ----------------------------------------------------------------------------------------

def b12(g, root, mats):
    r = node('B12', root, (-20, 40, CTOP))
    lo, hi = plinth(g, -200, 160, -45, 125, CTOP, CTOP + 30, 21.2)
    slope_plate(g, -20, 202, lo, hi, 'plate_C')
    for sx in (-1, 1):
        g.cyl((-20 + sx * 164, 60, 780 + 127), 6, 254, 'z', 'steel', 20)
        for z in (870, 1010):
            g.box((-20 + sx * 160, 60, z), (16, 14, 20), 'steel', ch=1.5)
    g.box((-20, 60, 925), (313, 6, 210), 'board', ch=1.5)
    g.box(COPY_C, (210, 0.2, 148), 'paper', {'-y': 'doc:copy'}, ch=0.05)
    for sx in (-1, 1):
        g.box((COPY_C.x + sx * 92, 55.2, COPY_C.z + 71), (14, 2.4, 12), 'steel', ch=0.6)
    g.box((-20, 49, 925), (323, 4, 220), 'glass_dark', m=GLASS, ch=0.8)
    sx0, sz0, sx1, sz1 = T.COPY_S
    fc = Vector((COPY_C.x + (sx0 + sx1) / 2, 51.15, COPY_C.z + (sz0 + sz1) / 2))
    g.box(fc, (sx1 - sx0, 0.3, sz1 - sz0), 'glass_dark', m=FILM, ch=0.05)
    for dz in (-1, 1):
        g.box((fc.x, 51.15, fc.z + dz * ((sz1 - sz0) / 2 - 0.5)), (sx1 - sx0, 0.32, 1.0), 'ink', ch=0.05)
    for dx in (-1, 1):
        g.box((fc.x + dx * ((sx1 - sx0) / 2 - 0.5), 51.15, fc.z), (1.0, 0.32, sz1 - sz0), 'ink', ch=0.05)
    for sx in (-1, 1):
        for sz in (-1, 1):
            g.cyl((-20 + sx * 150, 51, 925 + sz * 100), 5, 12, 'y', 'steel', 16)
    # Swing filter, authored in its end (active) pose around the pivot, then turned +90 deg about Y into the parked pose.
    f = G(PIVOT)
    P = PIVOT
    w, h = sx1 - sx0, sz1 - sz0
    cxl = (sx0 - T.COPY_PIVOT[0]) + w / 2          # pane centre, pivot-local x
    f.box(P + Vector((cxl, 0, h / 2)), (w, 3, h), 'glass_dark', m=SMOKE, ch=0.4)
    f.box(P + Vector((cxl, 0, h + 1.5)), (w + 6, 4, 3), 'steel', ch=0.6)
    f.box(P + Vector((cxl, 0, -1.5)), (w + 6, 4, 3), 'steel', ch=0.6)
    f.box(P + Vector((cxl - w / 2 - 1.5, 0, h / 2)), (3, 4, h), 'steel', ch=0.6)
    f.box(P + Vector((cxl + w / 2 + 1.5, 0, h / 2)), (3, 4, h), 'steel', ch=0.6)
    f.box(P + Vector((-4, 0, 2)), (10, 4, 8), 'steel', ch=0.8)
    f.cyl(P + Vector((0, 0.5, 0)), 8, 6, 'y', 'steel', 24)
    f.cyl(P + Vector((0, -3.5, 0)), 5, 3, 'y', 'black_steel', 20)
    f.box(P + Vector((cxl - w / 2 - 8, 0, h / 2)), (12, 6, 20), 'orange', ch=2)
    f.box(P + Vector((cxl, -1.75, h / 2)), (84, 0.4, 10.5), 'ink', {'-y': 'role'}, ch=0.1)
    bmesh.ops.rotate(f.bm, verts=f.bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(RAD(90), 3, 'Y'))
    filt = f.finish('B12_Filter', r, mats)
    return r, filt


# B13: light table ------------------------------------------------------------------------------------------

def b13(g, root, mats):
    r = node('B13', root, LT_C)
    lo, hi = plinth(g, LT_C.x - 200, LT_C.x + 200, -200, 120, CTOP + 4, 792, 29.2, 'anod')
    slope_plate(g, LT_C.x, 202, lo, hi, 'plate_I')
    for sx in (-1, 1):
        for y in (-185.0, 105.0):
            g.cyl((LT_C.x + sx * 185, y, CTOP + 2), 9, 4, 'z', 'rubber', 16)
    g.box((LT_C.x, LT_C.y, 793.5), (340, 270, 3), 'white', m=LIGHT, ch=0.5)
    g.box((LT_C.x - 185, -25.4, 794), (30, 291.2, 4), 'anod', ch=1)
    g.box((LT_C.x + 185, -25.4, 794), (30, 291.2, 4), 'anod', ch=1)
    g.box((LT_C.x, 112.5, 794), (340, 15, 4), 'anod', ch=1)
    g.box((LT_C.x, -168, 794), (340, 5.8, 4), 'anod', ch=1)
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.cyl((LT_C.x + sx * 193, LT_C.y + sy * 132, 796.2), 3, 0.8, 'z', 'steel', 12)
        g.box((LT_C.x + sx * 185, -25, 797.5), (4, 280, 3), 'steel', ch=0.5)     # guide rails on the frame bars
    g.sheet(REF_C, T.REF_W, T.REF_H, 0.2, 'ref', 2, 3)
    for sx in (-1, 1):
        g.box((REF_C.x + sx * 40, REF_C.y + 101, REF_C.z + 0.4), (14, 10, 0.6), 'steel', ch=0.2)     # clear of the register mark at (64, 97)
    stop_x = REF_C.x + T.REF_W / 2 + 4
    g.box((stop_x, REF_C.y, 797.5), (8, 230, 5), 'steel', ch=0.6)
    hinge = Vector((stop_x + 10, REF_C.y - T.REF_H / 2 + 4, FILM_Z + 3.6))
    g.box((stop_x + 7, hinge.y, 798.0), (6, 14, 6), 'steel', ch=0.6)
    # Revision film (B13_Sheet), corner latch (B13_Latch), line guide (B13_Guide).
    fo = Vector((REF_C.x - SLIDE, REF_C.y, FILM_Z))
    s = G(fo)
    s.quad([fo + Vector((-74, -105, 0)), fo + Vector((74, -105, 0)), fo + Vector((74, 105, 0)), fo + Vector((-74, 105, 0))], None, OVER)
    s.box(fo + Vector((-79, 0, 0.3)), (20, 30, 0.6), 'white', ch=0.2)
    sheet = s.finish('B13_Sheet', r, mats)
    l = G(hinge)
    l.cyl(hinge, 2.5, 12, 'y', 'steel', 16)
    l.box(hinge + Vector((-17, 0, 0)), (34, 12, 2.5), 'steel', ch=0.6)
    l.box(hinge + Vector((-28, 0, -2.4)), (8, 10, 2.2), 'rubber', ch=0.6)
    latch = l.finish('B13_Latch', r, mats)
    latch.rotation_euler[1] = RAD(60)
    go = Vector((LT_C.x, GUIDE_PARK_Y, GUIDE_Z))
    gd = G(go)
    gd.box(go, (GUIDE_LEN, 12, 2), 'orange', m=HILITE, ch=0.4)
    for sx in (-1, 1):
        gd.box(go + Vector((sx * 185, 0, 0.5)), (10, 16, 6), 'alu', ch=1.2)
    guide = gd.finish('B13_Guide', r, mats)
    return r, sheet, latch, guide


# B14 / B15: archive reader -------------------------------------------------------------------------------

def b14(g, root, mats):
    O = RD
    L = lambda x, y, z: O + Vector((x, y, z))
    r14 = node('B14', root, O)
    r15 = node('B15', root, O)
    lo, hi = plinth(g, O.x - 318, O.x + 362, O.y - 90, O.y + 90, CTOP, CTOP + 30, 21.2)
    slope_plate(g, O.x + 22, 202, lo, hi, 'plate_A')
    g.box(L(-99, 0, -4), (418, 136, 8), 'steel', ch=0.8)
    for sy in (-1, 1):
        g.box(L(-99, sy * 66.5, 2), (418, 3, 4), 'steel', ch=0.6)
    # Hood with glass top and the timer dial.
    g.box(L(-10, -68, 35), (124, 4, 70), 'paint_dark', {'-y': 'hood_front'}, ch=1.2)
    g.box(L(-10, 68, 35), (124, 4, 70), 'paint_dark', ch=1.2)
    for x in (-70, 50):
        g.box(L(x, 0, 46), (4, 132, 48), 'paint_dark', ch=1)
    g.box(L(-10, 0, 68.5), (116, 132, 3), 'glass_dark', m=GLASS, ch=0.5)
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.cyl(L(-10 + sx * 54, sy * 62, 70.3), 2, 1, 'z', 'steel', 10)
    g.cyl(L(-40, -71, 36), 27, 2, 'y', 'paint_dark', 48, 'dial', '-y')
    for x in (-84, 126):
        for sy in (-1, 1):
            g.box(L(x, sy * 74, 13), (16, 10, 26), 'black_steel', ch=1.2)
    # Lower rollers sit in slots cut through the rail; only their crowns reach the sheet path.
    for x in (-84, 40, 126):
        if x < 110:
            g.box(L(x, 0, 0.1), (18, 118, 0.2), 'black_steel', ch=0.05)
        g.cyl(L(x, 0, -7.7), 8, 116, 'y', 'rubber', 20)
    for sy in (-1, 1):
        g.cyl(L(126, sy * 74, -10), 2.2, 14, 'z', 'steel', 8)      # pinch-roller springs
    # Queue lane with two waiting sheets and its sign.
    g.sheet(L(-200, 2, 0.6), T.REQ_W, T.REQ_H, 0.2, 'req_q1')
    g.sheet(L(-204, -2, 1.3), T.REQ_W, T.REQ_H, 0.2, 'req_q2')
    g.box(L(-200, 76, 4), (4, 4, 8), 'steel', ch=0.5)
    g.box(L(-200, 76, 16), (64, 2, 16), 'white', {'-y': 'antrean'}, ch=0.4)
    # Queue stop frame.
    for sy in (-1, 1):
        g.box(L(100, sy * 76, 30), (8, 8, 60), 'steel', ch=0.8)
    for dx in (-2.85, 2.85):     # crossbar split by the slot the blade rises through
        g.box(L(100 + dx, 0, 55), (2.3, 152, 10), 'steel', ch=0.5)
    # Output tray.
    g.box(L(243.5, 0, -6.5), (203, 128, 3), 'steel', ch=0.6)
    g.box(L(243.5, 65, -2), (203, 2, 6), 'steel', ch=0.5)
    g.box(L(243.5, -65, 2), (203, 2, 14), 'steel', ch=0.5)
    g.box(L(346, 0, 2), (2, 132, 14), 'steel', ch=0.5)
    g.box(L(243.5, -66.3, 2), (52, 0.6, 13), 'white', {'-y': 'baki'}, ch=0.1)
    for x in (160, 327):
        g.cyl(L(x, -66.4, 5.5), 1.6, 0.8, 'y', 'steel', 10)

    feed = node('B14_Feed', r14, O)
    sh = G(O)
    sh.sheet(L(20 - T.REQ_W / 2, 0, SHEET_Z), T.REQ_W, T.REQ_H, 0.25, 'req', 6, 4,
             lambda x, y: 1.0 * max(0, (x - 54) / 20) * max(0, (-y - 32) / 20.5))
    sheet = sh.finish('B15_Sheet', feed, mats)
    rollers, spins = [], []
    for nm, x in (('A', -84.0), ('B', 40.0)):
        rr = node(f'B14_Roller{nm}', r14, L(x, 0, ROLL_R + ROLL_LIFT))
        rg = G(L(x, 0, ROLL_R + ROLL_LIFT))
        c = L(x, 0, ROLL_R + ROLL_LIFT)
        rg.cyl(c, ROLL_R, 116, 'y', 'rubber', 24)
        rg.cyl(c, 3, 140 if nm == 'A' else 132, 'y', 'steel', 12)
        rg.box(c + Vector((0, 0, ROLL_R - 0.2)), (4, 116, 0.8), 'orange', ch=0.2)
        spins.append(rg.finish(f'B14_Roller{nm}_Spin', rr, mats))
        rollers.append(rr)
    tm = G(L(-40, -73, 36))
    tm.box(L(-40, -73, 36 + 9), (2.4, 1, 20), 'orange', ch=0.3)
    tm.cyl(L(-40, -73, 36), 3, 1.5, 'y', 'black_steel', 16)
    timer = tm.finish('B14_Timer', r14, mats)
    st = G(L(100, 0, 0))
    st.box(L(100, 0, 23.5), (3, 126, 46), 'steel', ch=0.6)
    stop = st.finish('B14_Stop', r14, mats)
    rc = L(126, 0, ROLL_R + ROLL_LIFT)
    rv = G(rc)
    rv.cyl(rc, ROLL_R, 116, 'y', 'rubber', 24)
    rv.cyl(rc, 3, 140, 'y', 'steel', 12)
    for sy in (-1, 1):
        rv.cyl(rc + Vector((0, sy * 60, 0)), 11.5, 4, 'y', 'orange', 24)
    rv.box(rc + Vector((0, 0, ROLL_R - 0.2)), (4, 112, 0.8), 'white', ch=0.2)
    recov = rv.finish('B15_Roller', r15, mats)
    return r14, r15, feed, sheet, rollers, spins, timer, stop, recov


# B16: PDCA wheel -----------------------------------------------------------------------------------------

def seg_outline(i, inset=0.0):
    a0, a1 = T.seg_quadrant(i)
    sx, sz = [-1, 1, 1, -1][i], [1, 1, -1, -1][i]
    gap = T.SEG_GAP / 2 + inset

    def arc(rad, n):
        # Angles where the arc meets the two offset gap lines.
        out = []
        lo = math.atan2(gap, math.sqrt(rad * rad - gap * gap))
        for k in range(n + 1):
            t = RAD(a0) + lo + (RAD(a1) - RAD(a0) - 2 * lo) * k / n
            out.append((rad * math.cos(t), rad * math.sin(t)))
        return out
    pts = arc(T.SEG_R1 - inset, 24) + list(reversed(arc(T.SEG_R0 + inset, 10)))
    for x, z in pts:
        assert x * sx > 0 and z * sz > 0
    return pts


def b16(g, root, mats):
    r = node('B16', root, WH)
    yb = WH.y
    g.cyl((WH.x, yb - 3, WH.z), T.WHEEL_R, 6, 'y', 'black_steel', 64)
    box = (WH.x - T.WHEEL_R, WH.z - T.WHEEL_R, WH.x + T.WHEEL_R, WH.z + T.WHEEL_R)
    hs = (T.WHEEL_R - T.HUB_R) / (2 * T.WHEEL_R)
    g.cyl((WH.x, yb - 13, WH.z), T.HUB_R, 14, 'y', 'black_steel', 48, 'wheel', '-y', (hs, hs, 1 - hs, 1 - hs))
    for sx in (-1, 1):
        for sz in (-1, 1):
            g.cyl((WH.x + sx * 122, yb - 6.5, WH.z + sz * 122), 3, 1, 'y', 'steel', 12)
    segs = []
    for i in range(4):
        a0, a1 = T.seg_quadrant(i)
        mid = RAD((a0 + a1) / 2)
        origin = Vector((WH.x + T.SEG_R1 * math.cos(mid), yb - 6, WH.z + T.SEG_R1 * math.sin(mid)))
        s = G(origin)
        ring = lambda inset: [(WH.x + x, WH.z + z) for x, z in seg_outline(i, inset)]
        # 1 mm chamfer on the front edge: outline steps in by 1 mm over the last 1 mm of depth.
        s.loft([(ring(0), yb - 6), (ring(0), yb - 17), (ring(1), yb - 18)], 'XZ', 'enamel_side', 'wheel', '-y', box)
        if i == 0:   # context tabs 4.1 to 4.4; the right end runs 8 mm under the segment rim
            for k, zc in enumerate(TAB_Z):
                rim = lambda z: -math.sqrt(T.SEG_R1 ** 2 - z * z)
                left = rim(zc - 19) - TAB_W           # printed face stays clear of the arc
                right = rim(zc + 19) + 8
                xc = WH.x + left + TAB_W / 2
                pts = [(xc + x, WH.z + zc + z) for x, z in K.rounded_rect(TAB_W, 38, 3, 4)]
                s.prism(pts, 'XZ', yb - 14, yb - 12, 'white', f'tab{k}', '-y',
                        (WH.x + left, WH.z + zc - 19, WH.x + left + TAB_W, WH.z + zc + 19))
                s.box((WH.x + (left + TAB_W - 3 + right) / 2, yb - 13, WH.z + zc), (right - left - TAB_W + 3, 1.6, 38), 'white', ch=0.4)
        segs.append(s.finish(f'B16_Seg{i}', r, mats))
    return r, segs


# Cameras -------------------------------------------------------------------------------------------------

SHOTS = {   # name: (target mm, frame height mm, yaw deg (+ = camera to the right), elevation deg, paragraphs)
    'CAM_B11_s01': ((RCX, RY0, 960.0), 1930.0, 14.0, 6.0, '1.1'),
    'CAM_B11_s02': ((RCX, -330.0, 985.0), 720.0, 0.0, 38.0, '1.2'),
    'CAM_B1_s01': ((570.0, -40.0, 840.0), 960.0, 0.0, 30.0, '2.1, 6.1, 6.2'),
    'CAM_B1_s02': ((0.0, -100.0, 950.0), 2150.0, 0.0, 12.0, 'room overview, review only'),
    'CAM_B16_s01': ((WH.x - 60, WH.y - 18, WH.z), 385.0, 0.0, 4.0, '2.2'),
    'CAM_B12_s01': ((-20.0, 57.0, 925.0), 231.0, 0.0, 6.0, '3.1'),
    'CAM_B13_s01': ((REF_C.x + 36, REF_C.y + T.REF_ROW3_Y, REF_C.z), 130.0, 0.0, 62.0, '4.1'),
    'CAM_B14_s01': ((RD.x - 30, RD.y - 30, RD.z + 20), 280.0, -20.0, 38.0, '5.1'),
    'CAM_B15_s01': ((RD.x + 235, RD.y, RD.z), 186.0, 15.0, 40.0, 'tour step Uji pemulihan'),
}


def cameras(root):
    out = {}
    for name, (tgt, fh, yaw, el, para) in SHOTS.items():
        t = Vector(tgt)
        d = 0.5 * fh / math.tan(RAD(27.5))
        dirv = Vector((math.sin(RAD(yaw)) * math.cos(RAD(el)), -math.cos(RAD(yaw)) * math.cos(RAD(el)), math.sin(RAD(el))))
        p = t + dirv * d
        node(name, root, p)
        node(name + '_t', root, t)
        out[name] = {'pos': K.gl(K.mm(p)), 'target': K.gl(K.mm(t)), 'distanceMm': round(d, 1), 'frameHeightMm': fh, 'paragraphs': para}
    return out


# Motion --------------------------------------------------------------------------------------------------

def stall_mm(ms):
    if ms <= 480:
        return 30.0 * K.ease(ms / 480, 'inout')
    if ms <= 560:
        return 30.0 + 6.0 * K.ease((ms - 480) / 80, 'out')
    if ms <= 640:
        return 36.0
    return 36.0 + (STALL_MM - 36.0) * K.ease((ms - 640) / 80, 'out')


def feed_mm(ms):
    return FEED_MM * K.ease((ms - 160) / 480, 'inout')


def clips(rail, tr, filt, sheet13, latch, guide, feed, sheet15, rollers, spins, timer, stop, recov):
    D = CLIPS
    ry, ty = rail.location.y, tr.location.y
    K.track('ExtendTray', rail, 'location', lambda ms: ry + K.mm(-RAIL_OUT) * K.ease(ms / 400, 'out'), D['ExtendTray'], index=1)
    K.track('ExtendTray', tr, 'location', lambda ms: ty + K.mm(-(TRAY_OUT - RAIL_OUT)) * K.ease((ms - 160) / 400, 'inout'), D['ExtendTray'], index=1)
    K.track('RotateFilter', filt, 'rotation_euler', lambda ms: -math.pi / 2 * K.ease(ms / 480, 'inout'), D['RotateFilter'], index=1)
    sx, gy = sheet13.location.x, guide.location.y
    K.track('AlignRecords', sheet13, 'location', lambda ms: sx + K.mm(SLIDE) * K.ease(ms / 360, 'out'), D['AlignRecords'], index=0)
    K.track('AlignRecords', latch, 'rotation_euler', lambda ms: RAD(60) * (1 - K.ease((ms - 300) / 140, 'in')), D['AlignRecords'], index=1)
    K.track('AlignRecords', guide, 'location', lambda ms: gy + K.mm(GUIDE_TRAVEL) * K.ease((ms - 400) / 180, 'inout'), D['AlignRecords'], index=1)
    fx = feed.location.x
    K.track('StallReader', feed, 'location', lambda ms: fx + K.mm(stall_mm(ms)), D['StallReader'], index=0)
    for rr in rollers:
        K.track('StallReader', rr, 'rotation_euler', lambda ms: -stall_mm(ms) / ROLL_R, D['StallReader'], index=1)
    K.track('StallReader', timer, 'rotation_euler', lambda ms: RAD(120) * ms / D['StallReader'], D['StallReader'], index=1)
    sz, s15x, s15z = stop.location.z, sheet15.location.x, sheet15.location.z
    K.track('RestoreFeed', stop, 'location', lambda ms: sz + K.mm(STOP_LIFT) * K.ease(ms / 180, 'out'), D['RestoreFeed'], index=2)
    K.track('RestoreFeed', sheet15, 'location', lambda ms: s15x + K.mm(feed_mm(ms)), D['RestoreFeed'], index=0)
    K.track('RestoreFeed', sheet15, 'location', lambda ms: s15z - K.mm(DROP_MM) * K.ease((ms - 600) / 80, 'inout'), D['RestoreFeed'], index=2)
    K.track('RestoreFeed', recov, 'rotation_euler', lambda ms: -feed_mm(ms) / ROLL_R, D['RestoreFeed'], index=1)
    K.track('RestoreFeed', spins[0], 'rotation_euler', lambda ms: -min(feed_mm(ms), 44.0) / ROLL_R, D['RestoreFeed'], index=1)
    K.track('RestoreFeed', spins[1], 'rotation_euler', lambda ms: -min(max(feed_mm(ms) - 20.0, 0.0), 148.0) / ROLL_R, D['RestoreFeed'], index=1)


def guards(filt, sheet15):
    """Numeric checks of the designed poses before export."""
    # Parked filter stays right of the copy; active filter covers exactly the names and grades.
    me = filt.data
    pts = [Vector(v.co) / F + POS['B12_Filter'] for v in me.vertices]
    s_right = COPY_C.x + T.COPY_S[2]
    print(f'GUARD B12 parked filter min x {min(p.x for p in pts):.1f} mm (hub), printed area ends at {s_right:.1f} mm')
    assert min(p.x for p in pts) >= s_right
    Ra = Matrix.Rotation(RAD(-90), 3, 'Y')
    act = [POS['B12_Filter'] + Ra @ (p - POS['B12_Filter']) for p in pts]
    sx0, sz0, sx1, sz1 = T.COPY_S
    print(f'GUARD B12 active filter x {min(p.x for p in act) - COPY_C.x:.1f}..{max(p.x for p in act) - COPY_C.x:.1f}, '
          f'z {min(p.z for p in act) - COPY_C.z:.1f}..{max(p.z for p in act) - COPY_C.z:.1f} (copy-local)')
    # Restore end: the sheet lies inside the tray.
    lead = 20 + FEED_MM
    print(f'GUARD B15 sheet end x {lead - T.REQ_W:.1f}..{lead:.1f} mm in a tray from 142 to 345 mm')
    assert 142 < lead - T.REQ_W and lead < 345
    trail_at_drop = 20 - T.REQ_W + feed_mm(600)
    print(f'GUARD B15 trailing edge at the drop {trail_at_drop:.1f} mm')
    assert trail_at_drop > 142
    print(f'GUARD B14 stall leading edge {20 + STALL_MM:.1f} mm, stop blade face at {98.5:.1f} mm')
    assert 20 + STALL_MM < 98.5


# Build ---------------------------------------------------------------------------------------------------

def build():
    root = K.setup('B1', F)
    POS['B1'] = Vector()
    mats = materials()
    b11 = node('B11', root, (RCX, 0, 0))
    g = G((0, 0, 0))
    tubes = []
    rack(g, tubes, mats, root)
    counter(g)
    rail, tr = tray(b11, mats)
    r12, filt = b12(g, root, mats)
    r13, sheet13, latch, guide = b13(g, root, mats)
    r14, r15, feed, sheet15, rollers, spins, timer, stop, recov = b14(g, root, mats)
    r16, segs = b16(g, root, mats)
    static = g.finish('B1_Static', root, mats)
    bpy.context.view_layer.update()
    K.join('B1_Static', [static] + tubes)
    shots = cameras(root)
    bpy.context.view_layer.update()
    guards(filt, sheet15)
    clips(rail, tr, filt, sheet13, latch, guide, feed, sheet15, rollers, spins, timer, stop, recov)
    register(rail, tr, filt, sheet13, latch, guide, feed, sheet15, rollers, spins, timer, stop, recov, segs, shots)
    K.export('B1')


def register(rail, tr, filt, sheet13, latch, guide, feed, sheet15, rollers, spins, timer, stop, recov, segs, shots):
    bpy.context.view_layer.update()
    w = K.world_pivot
    u = lambda mm_: round(K.mm(mm_), 5)
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z, floor y = 0. Rack at -X, service counter at +X with B12, B13, B14/B15 on top from left to right and the B16 wheel on its front panel.',
        'scale': 'Real millimetres times 0.0015. Rack 1000 x 450 x 1900 mm, counter 1600 x 650 x 750 mm.',
        'runtime': 'Keep ExtendTray at its end on this desk. RestoreFeed is designed to be played with StallReader at rest (tour part 3); B15_Sheet is a child of B14_Feed.',
        'cameras': shots,
        'B16_cycle': {'parameter': 'cycle', 'range': [0, 4], 'per_segment': 'f_i = clamp(cycle - i, 0, 1) for B16_Seg0 (PLAN), Seg1 (DO), Seg2 (CHECK), Seg3 (ACT)',
                      'motion': f'translate each segment f_i * {SEG_OPEN_MM:.0f} mm = f_i * {u(SEG_OPEN_MM)} model units along its local +Z (glTF, toward the viewer); no rotation',
                      'suggested': {'clause 4-7': 1, 'clause 8': 2, 'clause 9': 3, 'clause 10 or whole cycle': 4}},
    }
    K.register('B11', engine='GLB', clip='ExtendTray', durationMs=CLIPS['ExtendTray'], targetNode='B11_Tray',
               nodes={'B11_Rail': {'pivot': w(rail), 'motion': f'+Z glTF {RAIL_OUT:.0f} mm, 0-400 ms ease-out'},
                      'B11_Tray': {'pivot': w(tr), 'parent': 'B11_Rail', 'motion': f'+Z glTF {TRAY_OUT - RAIL_OUT:.0f} mm relative to the rail, 160-560 ms; tray 240 mm out at the end'}},
               note='Rack levels carry the five forms of information (Week 1 hlm. 4); tray front carries the life-cycle line (hlm. 37).')
    K.register('B12', engine='GLB', clip='RotateFilter', durationMs=CLIPS['RotateFilter'], targetNode='B12_Filter',
               nodes={'B12_Filter': {'pivot': w(filt), 'axis': [0, 0, 1], 'motion': '90 deg counter-clockwise seen from the front (glTF +Z), 0-480 ms; parked beside the copy at rest, covers names and grades at the end'}},
               note='Copy shows fictional students; the smoked pane carries the role sticker "pihak yang tidak berhak".')
    K.register('B13', engine='GLB', clip='AlignRecords', durationMs=CLIPS['AlignRecords'], targetNode='B13_Sheet',
               nodes={'B13_Sheet': {'pivot': w(sheet13), 'motion': f'+X {SLIDE:.0f} mm to the stop, 0-360 ms'},
                      'B13_Latch': {'pivot': w(latch), 'axis': [0, 0, 1], 'motion': 'drops from 60 deg to 0 onto the film corner, 300-440 ms'},
                      'B13_Guide': {'pivot': w(guide), 'motion': f'+Z glTF {-GUIDE_TRAVEL:.1f} mm to row 3 (78 vs 87), 400-580 ms'}})
    K.register('B14', engine='GLB', clip='StallReader', durationMs=CLIPS['StallReader'], targetNode='B14_Feed',
               nodes={'B14_Feed': {'pivot': w(feed), 'motion': f'+X {STALL_MM} mm with two stalls, 0-720 ms, then stopped'},
                      **{r_.name: {'pivot': w(r_), 'axis': [0, 0, 1], 'motion': 'turns with the sheet, radius 11 mm'} for r_ in rollers},
                      'B14_Timer': {'pivot': w(timer), 'axis': [0, 0, 1], 'motion': 'clockwise 0 to 120 deg linear over 900 ms; passes the service-time mark (90 deg) at 675 ms'}})
    K.register('B15', engine='GLB', clip='RestoreFeed', durationMs=CLIPS['RestoreFeed'], targetNode='B15_Sheet',
               nodes={'B14_Stop': {'pivot': w(stop), 'motion': f'+Y {STOP_LIFT:.0f} mm, 0-180 ms'},
                      'B15_Sheet': {'pivot': w(sheet15), 'parent': 'B14_Feed', 'motion': f'+X {FEED_MM:.0f} mm 160-640 ms, then down {DROP_MM:.0f} mm into the tray 600-680 ms'},
                      'B15_Roller': {'pivot': w(recov), 'axis': [0, 0, 1], 'motion': 'turns with the feed'},
                      **{s_.name: {'pivot': w(s_), 'axis': [0, 0, 1], 'motion': 'turns while the sheet passes under the reader roller'} for s_ in spins}})
    K.register('B16', engine='RT', track='traceCycle',
               nodes={s_.name: {'pivot': w(s_), 'axis': [0, 0, 1], 'stage': ['PLAN', 'DO', 'CHECK', 'ACT'][i],
                                'open': f'translate f * {u(SEG_OPEN_MM)} units along local +Z (glTF), f = clamp(cycle - {i}, 0, 1)'} for i, s_ in enumerate(segs)},
               note='Origins at the outer-arc midpoints on the back face; context tabs 4.1-4.4 are part of B16_Seg0.')


if __name__ == '__main__':
    build()
