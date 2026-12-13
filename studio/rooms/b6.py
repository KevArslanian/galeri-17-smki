"""Room B6 · Laporan temuan. A sample tray with ten account cards (B61), a report machine with four element levers
(B62) and a platen, ribbon and report sheet on top (B63), a classification comparator with a note sheet whose margin
folds over (B64), and a follow-up rail with two period prints and the closing-meeting tent card (B65).

Authoring is in millimetres, 1 mm = F units. Blender Z up, front -Y (glTF: Y up, front +Z). Desk plane z = 0.
Every part is built in the local frame of its item root (B61 to B65). Printed faces, their sizes and the shared
layout numbers come from studio/tex_b6.py; three atlases give three materials for the whole room."""
import math
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b6 as T  # noqa: E402

F = 0.002
RAD = math.radians
ATLASES = ('kit', 'pa', 'pb')
ROOTS = {'B61': (-440.0, 70.0, 0.0), 'B62': (0.0, 0.0, 0.0), 'B63': (0.0, 0.0, 0.0), 'B64': (400.0, 95.0, 0.0),
         'B65': (0.0, -285.0, 0.0)}

# B62 machine: deck top runs from (y -104, z 36) to (y -24, z 52); the deck plate is 12 mm thick, so the four key
# wells are 12 mm deep and a pressed cap (8 mm) never meets metal.
DECK_A = math.atan2(16.0, 80.0)
DECK_L = math.hypot(80.0, 16.0)
DECK_M = Matrix.Translation((0.0, -104.0, 36.0)) @ Matrix.Rotation(DECK_A, 4, 'X')
WELL_V = (21.75, 55.75)                      # along the deck slope; the cap centre (y -66) sits at v 38.75
CAP_Y, CAP_Z = -66.0, 58.0
PIVOT = (20.0, 40.0)
LEVER_ROT = 8.0 / math.hypot(CAP_Y - PIVOT[0], CAP_Z - PIVOT[1])     # 8 mm at the cap centre, about +X

# B63 paper path: a plane through (y 37.6, z 104) leaning 12 deg back, 1.66 mm in front of the platen.
AXLE = (0.0, 64.85, 128.0)
PATH0 = (0.0, 37.6, 104.0)
TILT = RAD(12)
PATH_M = Matrix.Translation(PATH0) @ Matrix.Rotation(-TILT, 4, 'X')
SHEET_W, SHEET_H = 148.0, 140.0
RIBBON_TOP = 140.0
S_RIBBON = (RIBBON_TOP - PATH0[2]) / math.cos(TILT)              # path distance of the ribbon top edge
SHEET_S0 = S_RIBBON + T.REPORT_HEAD - SHEET_H                    # sheet bottom at step 0: only the header shows
PLATEN_R = 20.0
ROLL_STEP = -T.REPORT_PITCH / PLATEN_R                           # rad per step, front surface rises with the paper

# B64 board leans 22 deg back from upright; local z runs up the board from its bottom edge, -y faces the reader.
BOARD_M = Matrix.Translation((0.0, -78.0 * math.sin(RAD(22)), 18.0)) @ Matrix.Rotation(RAD(-22), 4, 'X')
CUR_TRAVEL = 123.0
CUR_X0 = (T.CMP_COLS[1] + T.CMP_COLS[2]) / 2 - 105.0 - CUR_TRAVEL   # parked so the end lands on the Nonconformity centre
NOTE_AT = (-40.0, -200.0, 0.0)

# B65 rail: 35 deg front slope; station k at x = -200 + 100 k.
SLOPE_M = lambda x: Matrix.Translation((x, -14.6, 12.0)) @ Matrix.Rotation(RAD(-35), 4, 'X')
TENT_AT, TENT_ROT = (470.0, 55.0, 0.0), RAD(-10)


# Geometry accumulator ---------------------------------------------------------------------------------------------

class G:
    """One mesh from boxes, quads, cylinders, rounded plates and sheets with atlas UVs. Coordinates are mm in the
    item frame; at(M) places the following primitives through matrix M (mm), after their UVs are set."""

    def __init__(self, origin=(0, 0, 0)):
        self.o = Vector(origin)
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()
        self.M = None

    def at(self, M=None):
        self.M = M
        return self

    def _p(self, p):
        return K.mm(Vector(p) - self.o)

    def _start(self):
        # Tag what exists: bmesh may refill freed slots, so new vertices are not always at the end of the sequence.
        for v in self.bm.verts:
            v.tag = True

    def _commit(self):
        new = [v for v in self.bm.verts if not v.tag]
        if self.M is not None:
            for v in new:
                v.co = K.mm(self.M @ (Vector(v.co) / F + self.o) - self.o)
        for v in new:
            v.tag = True

    def _set(self, f, cell, p, q):
        u0, v0, u1, v1 = T.uv_rect(cell)
        f.material_index = ATLASES.index(T.atlas_of(cell))
        return (u0 + (u1 - u0) * p, v0 + (v1 - v0) * q)

    def _assign(self, faces, cen, half, cell, mode, only, alt):
        for f in faces:
            n = f.normal
            ax = max(range(3), key=lambda i: abs(n[i]))
            s = 1 if n[ax] >= 0 else -1
            cl, md = cell, mode
            if only is not None and only != 'xyz'[ax] + ('+' if s > 0 else '-'):
                cl, md = alt, 'solid'
            ha, hb = ((half[1], half[2]), (half[0], half[2]), (half[0], half[1]))[ax]
            for l in f.loops:
                if md == 'solid':
                    p = q = 0.5
                else:
                    rel = Vector(l.vert.co) / F + self.o - Vector(cen)
                    a, b = ((rel.y * s, rel.z), (-rel.x * s, rel.z), (rel.x, rel.y * s))[ax]
                    p, q = min(max((a + ha) / (2 * ha), 0.0), 1.0), min(max((b + hb) / (2 * hb), 0.0), 1.0)
                l[self.uv].uv = self._set(f, cl, p, q)

    def box(self, c, h, cell, mode='solid', only=None, alt='ink', ch=0.4):
        """Chamfered box, centre c, half sizes h. mode 'full' maps the whole cell on each face (only='y-' limits
        that to one face; the others take alt)."""
        self._start()
        cx, cy, cz = c
        hx, hy, hz = h
        ch = max(0.01, min(ch, hx * 0.48, hy * 0.48, hz * 0.48))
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
        self._assign(faces, c, h, cell, mode, only, alt)
        self._commit()
        return faces

    def quad(self, face, c, ha, hb, cell):
        """Flat quad facing F (-y), B (+y), L (-x), R (+x) or T (+z); ha half width, hb half height (T: depth)."""
        self._start()
        cx, cy, cz = c
        pts = {'F': [(-ha, 0, -hb), (ha, 0, -hb), (ha, 0, hb), (-ha, 0, hb)],
               'B': [(ha, 0, -hb), (-ha, 0, -hb), (-ha, 0, hb), (ha, 0, hb)],
               'R': [(0, -ha, -hb), (0, ha, -hb), (0, ha, hb), (0, -ha, hb)],
               'L': [(0, ha, -hb), (0, -ha, -hb), (0, -ha, hb), (0, ha, hb)],
               'T': [(-ha, -hb, 0), (ha, -hb, 0), (ha, hb, 0), (-ha, hb, 0)]}[face]
        f = self.bm.faces.new([self.bm.verts.new(self._p((cx + x, cy + y, cz + z))) for x, y, z in pts])
        for l, (p, q) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
            l[self.uv].uv = self._set(f, cell, p, q)
        self._commit()
        return f

    def cyl(self, c, r, h, cell, axis='z', segs=16, r2=None):
        self._start()
        rot = {'z': Matrix(), 'x': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'y': Matrix.Rotation(math.pi / 2, 4, 'X')}[axis]
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=segs, radius1=K.mm(r),
                                    radius2=K.mm(r if r2 is None else r2), depth=K.mm(h),
                                    matrix=Matrix.Translation(self._p(c)) @ rot)
        faces = list({f for v in res['verts'] for f in v.link_faces})
        self._assign(faces, c, (r, r, h / 2), cell, 'solid', None, cell)
        self._commit()
        return faces

    def knurl(self, xc, yz, length, r_out, r_in, ridges, cell):
        """Knob along X: a ring of alternating radii (ridges) closed by triangle fans."""
        self._start()
        y0, z0 = yz
        rings = []
        for x in (xc - length / 2, xc + length / 2):
            ring = []
            for k in range(2 * ridges):
                a = math.pi * k / ridges
                r = r_out if k % 2 == 0 else r_in
                ring.append(self.bm.verts.new(self._p((x, y0 + r * math.cos(a), z0 + r * math.sin(a)))))
            rings.append(ring)
        cen = [self.bm.verts.new(self._p((x, y0, z0))) for x in (xc - length / 2, xc + length / 2)]
        faces = []
        N = 2 * ridges
        for k in range(N):
            j = (k + 1) % N
            faces.append(self.bm.faces.new((rings[0][k], rings[0][j], rings[1][j], rings[1][k])))
            faces.append(self.bm.faces.new((cen[0], rings[0][j], rings[0][k])))
            faces.append(self.bm.faces.new((cen[1], rings[1][k], rings[1][j])))
        bmesh.ops.recalc_face_normals(self.bm, faces=faces)
        self._assign(faces, (xc, y0, z0), (length / 2, r_out, r_out), cell, 'solid', None, cell)
        self._commit()

    def rplate(self, c, w, d, t, r, top, side, bot=None, n=4, ch=0.0):
        """Plate with rounded corners lying in XY; c is the centre of its bottom face. The top face carries the whole
        cell top (image top = +y), the bottom face bot (solid), the rim side (solid). ch chamfers the top edge."""
        self._start()
        cx, cy, cz = c
        out = K.rounded_rect(w, d, r, n)
        ring = lambda pts, z: [self.bm.verts.new(self._p((cx + a, cy + b, cz + z))) for a, b in pts]
        rb = ring(out, 0.0)
        rm = ring(out, t - ch)
        rt = ring(K.rounded_rect(w - 2 * ch, d - 2 * ch, max(r - ch, 0.2), n), t) if ch > 0 else rm
        N = len(out)
        sides = []
        for i in range(N):
            j = (i + 1) % N
            sides.append(self.bm.faces.new((rb[i], rb[j], rm[j], rm[i])))
            if ch > 0:
                sides.append(self.bm.faces.new((rm[i], rm[j], rt[j], rt[i])))
        ft = self.bm.faces.new(rt)
        fb = self.bm.faces.new(list(reversed(rb)))
        for f in sides:
            for l in f.loops:
                l[self.uv].uv = self._set(f, side, 0.5, 0.5)
        for l in ft.loops:
            co = Vector(l.vert.co) / F + self.o
            l[self.uv].uv = self._set(ft, top, (co.x - cx + w / 2) / w, (co.y - cy + d / 2) / d)
        for l in fb.loops:
            l[self.uv].uv = self._set(fb, bot or side, 0.5, 0.5)
        bmesh.ops.triangulate(self.bm, faces=[ft, fb], quad_method='BEAUTY', ngon_method='BEAUTY')
        self._commit()

    def wall(self, w, d, r, t, z0, z1, side, top):
        """Rounded rectangular wall ring (tray rim) of thickness t from z0 to z1, centred on the origin."""
        self._start()
        o = K.rounded_rect(w, d, r, 4)
        i_ = K.rounded_rect(w - 2 * t, d - 2 * t, max(r - t, 0.5), 4)
        ob = [self.bm.verts.new(self._p((a, b, z0))) for a, b in o]
        ot = [self.bm.verts.new(self._p((a, b, z1))) for a, b in o]
        ib = [self.bm.verts.new(self._p((a, b, z0))) for a, b in i_]
        it = [self.bm.verts.new(self._p((a, b, z1))) for a, b in i_]
        N = len(o)
        for k in range(N):
            j = (k + 1) % N
            for vs, cell in (((ob[k], ob[j], ot[j], ot[k]), side), ((ib[j], ib[k], it[k], it[j]), side),
                             ((ot[k], ot[j], it[j], it[k]), top)):
                f = self.bm.faces.new(vs)
                for l in f.loops:
                    l[self.uv].uv = self._set(f, cell, 0.5, 0.5)
        self._commit()

    def grid(self, plane, c, w, h, nx, front, back, t, off=None):
        """Thin printed sheet. plane 'XZ': standing, origin at the bottom-edge centre, print on the -Y face.
        plane 'XY': lying, origin at the centre, print on the +Z face. off(a, b) bends it (mm, along the normal,
        positive = away from the print)."""
        self._start()
        cx, cy, cz = c
        ny = 1 if plane == 'XZ' else max(1, nx * 2 // 3)
        b0 = 0.0 if plane == 'XZ' else -h / 2
        sgn = 1.0 if plane == 'XZ' else -1.0
        rows = {}
        for side, dt in (('f', -t / 2), ('b', t / 2)):
            for j in range(ny + 1):
                for i in range(nx + 1):
                    a, b = -w / 2 + w * i / nx, b0 + h * j / ny
                    e = sgn * ((off(a, b) if off else 0.0) + dt)
                    p = (cx + a, cy + e, cz + b) if plane == 'XZ' else (cx + a, cy + b, cz + e)
                    rows[(side, i, j)] = self.bm.verts.new(self._p(p))
        for j in range(ny):
            for i in range(nx):
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                # q winds toward the print side (-Y for XZ, +Z for XY); the back face takes the reverse order.
                for side, cell, order in (('f', front, q), ('b', back, q[::-1])):
                    f = self.bm.faces.new([rows[(side, a, b)] for a, b in order])
                    for l, (a, b) in zip(f.loops, order):
                        l[self.uv].uv = self._set(f, cell, a / nx, b / ny) if side == 'f' else self._set(f, cell, 0.5, 0.5)
        self._commit()

    def finish(self, name, parent, loc_mm, M, rot=(0, 0, 0)):
        self.bm.normal_update()
        used = sorted({f.material_index for f in self.bm.faces})
        remap = {m: i for i, m in enumerate(used)}
        cosl = math.cos(RAD(40))
        for f in self.bm.faces:
            f.material_index = remap[f.material_index]
            f.smooth = True
        for e in self.bm.edges:
            lf = e.link_faces
            e.smooth = not (len(lf) == 2 and lf[0].normal.dot(lf[1].normal) < cosl)
        me = bpy.data.meshes.new(name)
        self.bm.to_mesh(me)
        self.bm.free()
        o = bpy.data.objects.new(name, me)
        o.location = K.mm(loc_mm)
        o.rotation_euler = rot
        K.link(o, parent)
        for m in used:
            me.materials.append(M[ATLASES[m]])
        wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
        wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        return o


def solid(o, cell, M):
    """Give a helper-built object (K.prism, K.tube) one atlas swatch so it can be joined into an atlas mesh."""
    me = o.data
    u0, v0, u1, v1 = T.uv_rect(cell)
    if not me.uv_layers:
        me.uv_layers.new()
    for l in me.uv_layers.active.data:
        l.uv = ((u0 + u1) / 2, (v0 + v1) / 2)
    me.materials.clear()
    me.materials.append(M[T.atlas_of(cell)])
    for p in me.polygons:
        p.material_index = 0
    return o


def materials():
    return {'kit': K.mat('B6_Kit', tex='b6_kit.jpg', mr='b6_kit_mr.png'),
            'pa': K.mat('B6_PrintA', tex='b6_print_a.jpg', rough=0.86),
            'pb': K.mat('B6_PrintB', tex='b6_print_b.jpg', rough=0.7)}


# B61 · sample tray ------------------------------------------------------------------------------------------------

FOOT = 1.5            # felt pads under the tray
LINER_TOP = FOOT + 4.0 + 0.3


def build_b61(root, M):
    g = G()
    g.rplate((0, 0, FOOT), 400, 220, 4.0, 6.0, 'board', 'board', 'board', n=4)
    g.wall(400, 220, 6.0, 8.0, FOOT, FOOT + 16.0, 'board', 'board_lt')
    g.box((0, 0, FOOT + 4.15), (191.8, 101.8, 0.15), 'liner', 'full', only='z+', alt='ivory', ch=0.05)
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.cyl((sx * 184, sy * 94, FOOT / 2), 7, FOOT, 'felt', segs=14)
    tray = g.finish('B61_Tray', root, (0, 0, 0), M)
    cards = []
    for i in range(10):
        c = G()
        c.rplate((0, 0, 0), 30, 48, 0.5, 2.0, 'card%d' % i, 'paper_b', 'paper_b', n=3)
        cards.append(c.finish('B61_Sample%d' % i, root, (-157.5 + T.CARD_PITCH * i, T.CARD_Y, LINER_TOP), M))
    g = G()
    g.rplate((0, 0, 0), 110, 70, 0.8, 3.0, 'guide', 'paper_b', 'paper_b', n=3)
    guide = g.finish('B61_Guide', root, (-80, -190, 0), M, rot=(0, 0, RAD(5)))
    return tray, cards, guide


# B62 · report machine and four levers -----------------------------------------------------------------------------

def deck_pt(v, w=0.0, x=0.0):
    return DECK_M @ Vector((x, v, w))


def build_b62(root, M):
    lo = deck_pt(0.0, -12.0)
    zb = lo.z + (-24.0 - lo.y) * math.tan(DECK_A)
    prof = [(-112, 4), (130, 4), (130, 96), (122, 104), (-18, 104), (-24, 98), (-24, zb), (lo.y, lo.z), (-104, lo.z),
            (-104, 30), (-110, 30), (-112, 28)]
    cast = solid(K.prism('B62_Cast', prof, 300, plane='YZ', parent=root, bevel=2.0, segs=2), 'enamel', M)
    g = G()
    g.at(DECK_M)
    db = lambda x0, x1, v0, v1: g.box(((x0 + x1) / 2, (v0 + v1) / 2, -6.0), ((x1 - x0) / 2, (v1 - v0) / 2, 6.0), 'enamel', ch=0.5)
    db(-150, 150, 0.0, WELL_V[0])
    db(-150, 150, WELL_V[1], DECK_L + 3.0)
    for x0, x1 in ((-150, -129), (-69, -63), (-3, 3), (63, 69), (129, 150)):
        db(x0, x1, WELL_V[0], WELL_V[1])
    vc = sum(WELL_V) / 2
    for x in T.LEVER_X:
        g.quad('T', (x, vc, -11.95), 30, 17, 'steel')            # comb plate at the well floor
        g.quad('T', (x, vc, -11.9), 4, 6, 'phenolic')            # 8 mm slot for the key stem
    lv = (WELL_V[1] + DECK_L) / 2
    g.box((0, lv, 0.5), (140, 11, 0.5), 'legend', 'full', only='z+', alt='brass', ch=0.25)
    for sx in (-1, 1):
        for dv in (-7, 7):
            g.cyl((sx * 136, lv + dv, 1.25), 1.5, 0.5, 'brass', segs=10)
            g.box((sx * 136, lv + dv, 1.55), (1.1, 0.18, 0.06), 'ink', ch=0.02)
    g.at(None)
    g.box((0, -112.35, 16), (55, 0.35, 7), 'nameplate', 'full', only='y-', alt='brass', ch=0.2)
    for sx in (-1, 1):
        for y in (-90, 112):
            g.cyl((sx * 128, y, 2), 9, 4, 'rubber', segs=18)
        for k in range(5):
            g.quad('R' if sx > 0 else 'L', (sx * 150.05, 40 + 12 * k, 66), 1.5, 20, 'phenolic')
    body = K.join('B62_Body', [g.finish('B62_Body', root, (0, 0, 0), M), cast])
    levers, presses, keys = [], [], []
    for i, x in enumerate(T.LEVER_X):
        lev = K.empty('B62_Lever%d' % i, root, (x, *PIVOT))
        prs = K.empty('B62_Press%d' % i, lev, (0, 0, 0))
        k = G((x, *PIVOT))
        k.rplate((x, CAP_Y, CAP_Z - 6.0), 56, 28, 12, 3.0, 'cap%d' % i, 'ivory', 'ivory', n=3, ch=1.2)
        k.box((x, CAP_Y, 39.0), (3.0, 2.0, 13.0), 'steel', ch=0.4)
        keys.append(k.finish('B62_Key%d' % i, prs, (0, 0, 0), M))
        levers.append(lev)
        presses.append(prs)
    return body, levers, presses, keys


# B63 · platen, ribbon and report sheet ----------------------------------------------------------------------------

def build_b63(root, M):
    g = G()
    arc = lambda cy, cz, a0, a1: [(cy + 12 * math.cos(RAD(a)), cz + 12 * math.sin(RAD(a))) for a in range(a0, a1 + 1, 15)]
    prof = [(34, 104), (96, 104)] + arc(84, 142, 0, 90) + arc(46, 142, 90, 180)
    frames = [solid(K.prism('B63_Side%d' % k, prof, 8, plane='YZ', loc_mm=(sx * 154, 0, 0), parent=root, bevel=1.0), 'enamel', M)
              for k, sx in enumerate((-1, 1))]
    for sx in (-1, 1):
        g.cyl((sx * 160, AXLE[1], AXLE[2]), 7, 4, 'steel', axis='x', segs=20)
        g.cyl((sx * 118, 15, 115.25), 3, 22.5, 'steel', segs=12)               # spool spindle
        g.box((sx * 84, 38.2, 133.5), (1.2, 0.8, 9.5), 'steel', ch=0.3)        # ribbon guide in front of the ribbon
        g.box((sx * 84, 37.0, 122.0), (2.5, 2.5, 18.0), 'steel', ch=0.4)
        g.box((sx * 100, 35.0, 105.0), (4.0, 2.0, 1.0), 'steel', ch=0.3)       # apron bracket
    g.quad('T', (0, PATH0[1], 104.05), 80, 3.0, 'phenolic')                    # paper slot in the housing top
    g.at(PATH_M)
    g.box((0, -2.6, 12.5), (105, 0.5, 11.0), 'apron', 'full', only='y-', alt='steel', ch=0.3)
    g.at(None)
    wy = lambda s, y: PATH_M @ Vector((0, y, s))
    w0, w1 = wy(60.0, 5.3), wy(40.0, 5.3)
    wire = solid(K.tube('B63_Wire', [(-152, w1.y, w1.z), (-152, w0.y, w0.z), (152, w0.y, w0.z), (152, w1.y, w1.z)], 1.25, parent=root, segs=8), 'steel', M)
    frame = K.join('B63_Frame', [g.finish('B63_Frame', root, (0, 0, 0), M)] + frames + [wire])

    r = G(AXLE)
    r.cyl(AXLE, PLATEN_R, 290, 'rubber', axis='x', segs=48)
    r.cyl(AXLE, 4, 324, 'steel', axis='x', segs=12)
    for sx in (-1, 1):
        r.cyl((sx * 146, AXLE[1], AXLE[2]), 18.5, 2.0, 'steel', axis='x', segs=36)
        r.knurl(sx * 174, AXLE[1:], 24, 17.0, 16.3, 60, 'phenolic')
        r1, r2 = (15.5, 13.0) if sx > 0 else (13.0, 15.5)                      # domed end, narrow side outward
        r.cyl((sx * 187.5, AXLE[1], AXLE[2]), r1, 3.0, 'phenolic', axis='x', segs=36, r2=r2)
    roller = r.finish('B63_Roller', root, AXLE, M)

    spools = []
    for nm, sx in (('B63_SpoolL', -1), ('B63_SpoolR', 1)):
        c = (sx * 118, 15.0, 133.5)
        s = G(c)
        s.cyl((c[0], c[1], 126.6), 27, 0.8, 'brass', segs=36)
        s.cyl((c[0], c[1], 130.25), 25, 6.5, 'ribbon_r', segs=36)
        s.cyl((c[0], c[1], 136.75), 25, 6.5, 'ribbon_k', segs=36)
        s.cyl((c[0], c[1], 140.4), 27, 0.8, 'brass', segs=36)
        s.cyl((c[0], c[1], 141.8), 6, 2.0, 'brass', segs=16)
        for k in range(6):                                                      # six even holes read as a reel flange
            a = RAD(60 * k)
            s.cyl((c[0] + 16 * math.cos(a), c[1] + 16 * math.sin(a), 140.82), 1.9, 0.05, 'phenolic', segs=10)
        s.cyl((c[0], c[1], 142.82), 1.6, 0.05, 'phenolic', segs=10)              # spindle end in the hub
        spools.append(s.finish(nm, root, c, M))
    rb = G((0, 40.0, 133.5))
    rb.box((0, 40.0, 136.75), (118, 0.06, 3.25), 'ribbon_k', ch=0.01)
    rb.box((0, 40.0, 130.25), (118, 0.06, 3.25), 'ribbon_r', ch=0.01)
    ribbon = rb.finish('B63_Ribbon', root, (0, 40.0, 133.5), M)

    path = K.empty('B63_Path', root, PATH0, rot=(-TILT, 0, 0))
    s = G()
    s.grid('XZ', (0, 0, 0), SHEET_W, SHEET_H, 16, 'report', 'paper_a', 0.1, off=lambda a, b: 1.2 * (2 * a / SHEET_W) ** 2)
    sheet = s.finish('B63_Sheet', path, (0, 0, SHEET_S0), M)
    return frame, roller, spools, ribbon, path, sheet


# B64 · classification comparator and note sheet -------------------------------------------------------------------

def build_b64(root, M):
    g = G()
    g.at(BOARD_M)
    g.box((0, 4.0, 78.0), (113, 4.0, 78.0), 'alu', ch=1.0)
    g.box((0, -2.0, 5.0), (113, 2.0, 5.0), 'alu', ch=0.6)                     # card lip, 2 mm over the card edge
    for sx in (-1, 1):
        for z, y in ((152.5, -0.2), (5.0, -4.2)):
            g.cyl((sx * 109.5, y, z), 1.6, 0.8, 'steel', axis='y', segs=10)
        g.box((sx * 108, -1.0, 161.0), (3.0, 5.0, 3.0), 'alu', ch=0.6)          # rod post
    g.cyl(((-157 + 113) / 2, -6.0, 162.0), 2.5, 270, 'steel', axis='x', segs=14)
    g.cyl((-158.0, -6.0, 162.0), 3.2, 2.5, 'plastic', axis='x', segs=14)
    g.cyl((114.0, -6.0, 162.0), 3.2, 2.5, 'plastic', axis='x', segs=14)
    g.at(None)
    g.box((0, -24.0, 2.5), (113, 14.0, 2.5), 'alu', ch=0.6)
    for sx in (-1, 1):
        g.box((sx * 90, -24.0, 10.5), (6.0, 5.0, 5.5), 'alu', ch=0.5)
        g.cyl((sx * 80, 75.0, 1.5), 5.0, 3.0, 'rubber', segs=14)
    top = [BOARD_M @ Vector((sx * 80, 8.0, 112.0)) for sx in (-1, 1)]
    struts = [solid(K.tube('B64_Strut%d' % k, [tuple(top[k]), (top[k].x, 75.0, 3.0)], 2.6, parent=root, segs=8), 'alu', M) for k in range(2)]
    stand = K.join('B64_Stand', [g.finish('B64_Stand', root, (0, 0, 0), M)] + struts)

    c = G()
    c.at(BOARD_M)
    c.box((0, -0.25, 78.0), (105, 0.25, 70.0), 'comparator', 'full', only='y-', alt='paper_b', ch=0.05)
    card = c.finish('B64_Card', root, (0, 0, 0), M)

    o = Vector((CUR_X0, -6.0, 162.0))
    k = G(o)
    k.box((CUR_X0, -8.0, 162.0), (11.0, 6.0, 4.5), 'brass', ch=0.8)
    k.box((CUR_X0, -13.2, 154.0), (2.0, 0.5, 3.5), 'heat', ch=0.2)
    for dx in (-4, 0, 4):
        k.quad('T', (CUR_X0 + dx, -8.0, 166.52), 0.4, 5.0, 'phenolic')
    cursor = k.finish('B64_Cursor', root, BOARD_M @ o, M, rot=(RAD(-22), 0, 0))

    n = G()
    lift = lambda a, b: -0.4 * max(0.0, 1 - math.hypot(a + 60, b + 42.5) / 30.0) ** 2
    n.grid('XY', (0, 0, 0.06), 120, 85, 12, 'note', 'paper_a', 0.12, off=lift)
    note = n.finish('B64_Note', root, NOTE_AT, M)
    pts = [(60, 0, 0.195), (69, 0, 0.06), (78, 0, 0.06), (87, 0, 0.06), (96, 0, 0.06)]
    arm, flap, bones, _ = K.chain_sheet('B64_MarginMesh', note, pts, 85.0, (0, -1, 0), [M['pa'], M['pa']], thick_mm=0.12,
                                        sub=3, prefix='B64_Margin')
    me = flap.data
    uvl = me.uv_layers.active.data
    for p in me.polygons:
        cell = 'flap_top' if p.material_index == 0 else 'flap_in'
        u0, v0, u1, v1 = T.uv_rect(cell)
        for li in p.loop_indices:
            u, v = uvl[li].uv
            u, v = (u, 1 - v) if p.material_index == 0 else (1 - u, v)
            uvl[li].uv = (u0 + (u1 - u0) * u, v0 + (v1 - v0) * v)
        p.material_index = 0
    me.materials.pop(index=1)
    # chain_sheet winds both faces inward; flip them so the printed top shows at rest and the inner side once folded.
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    bm.free()
    return stand, card, cursor, note, arm, flap, bones


# B65 · follow-up rail, prints and agenda --------------------------------------------------------------------------

def build_b65(root, M):
    prof = [(-23, 0), (23, 0), (23, 24), (12.4, 24), (12.4, 20), (15.4, 20), (15.4, 14), (1.4, 14), (1.4, 20), (4.4, 20),
            (4.4, 24), (-23 + 24 * math.tan(RAD(35)), 24)]
    bar = solid(K.prism('B65_Bar', prof, 500, plane='YZ', parent=root, bevel=0.6), 'alu', M)
    caps = [solid(K.prism('B65_End%d' % k, [(-23.6, 0), (23.6, 0), (23.6, 24.6), (-6.4, 24.6)], 6, plane='YZ',
                          loc_mm=(sx * 253, 0, 0), parent=root, bevel=0.8), 'plastic', M) for k, sx in enumerate((-1, 1))]
    g = G()
    for sx in (-1, 1):
        for y in (4.0, 16.0):
            g.cyl((sx * 256.2, y, 12.0), 1.8, 0.6, 'steel', axis='x', segs=10)
    for k in range(5):
        g.at(SLOPE_M(-200 + 100 * k))
        g.box((0, -0.4, 0), (49, 0.4, 13), 'st%d' % k, 'full', only='y-', alt='enamel', ch=0.2)
    g.at(SLOPE_M(0))
    for x in range(-240, 241, 10):
        g.box((x, -0.06, 13.9), (0.25, 0.08, 0.9 if x % 50 else 1.3), 'ink', ch=0.02)
    g.at(None)
    rail = K.join('B65_Rail', [g.finish('B65_Rail', root, (0, 0, 0), M), bar] + caps)

    o = (-200.0, 8.4, 24.0)
    c = G(o)
    c.box((-200, 8.4, 32.0), (20, 15, 8), 'brass', ch=1.0)
    c.box((-200, 8.4, 21.0), (18, 3.6, 3.0), 'brass', ch=0.4)
    c.cyl((-192, 14.0, 41.5), 4.0, 3.0, 'brass', segs=16)
    c.box((-200, -7.1, 25.4), (3.0, 0.6, 1.8), 'heat', ch=0.2)
    c.at(SLOPE_M(-200))
    c.box((0, -1.4, 11.4), (3.0, 0.5, 3.75), 'heat', ch=0.2)
    c.at(None)
    carriage = c.finish('B65_Carriage', root, o, M)

    prints = []
    for k, sx in enumerate((-1, 1)):
        at = (sx * 200.0, 63.0, 0.0)
        p = G(at)
        p.box((at[0], 63.0, 5.5), (28, 8, 4.5), 'brass', ch=1.0)
        p.box((at[0], 63.0, 0.5), (27, 7.5, 0.5), 'felt', ch=0.2)
        p.at(Matrix.Translation((at[0], 63.0, 4.0)) @ Matrix.Rotation(RAD(-18), 4, 'X'))
        p.grid('XZ', (0, 0, 0), 120, 85, 12, 'print%d' % k, 'paper_a', 0.2, off=lambda a, b: 0.8 * (1 - (2 * a / 120) ** 2))
        p.at(None)
        prints.append(p.finish('B65_Print%d' % k, root, at, M))

    t = G()
    half = 85.0 * math.sin(RAD(20))
    t.at(Matrix.Translation((0, -half, 0.15)) @ Matrix.Rotation(RAD(-20), 4, 'X'))
    t.box((0, 0.15, 42.5), (90, 0.15, 42.5), 'tent', 'full', only='y-', alt='paper_b', ch=0.05)
    t.at(Matrix.Translation((0, half, 0.15)) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Rotation(RAD(-20), 4, 'X'))
    t.box((0, 0.15, 42.5), (90, 0.15, 42.5), 'paper_b', ch=0.05)
    t.at(None)
    t.cyl((0, 0, 85.0 * math.cos(RAD(20)) - 0.3), 1.0, 180, 'paper_b', axis='x', segs=8)
    agenda = t.finish('B65_Agenda', root, TENT_AT, M, rot=(0, 0, TENT_ROT))
    return rail, carriage, prints, agenda


# Camera empties ---------------------------------------------------------------------------------------------------
# world/atrium.js keeps the direction and distance of CAM_x -> CAM_x_t, turns the distance into a sphere radius
# (distance x sin 27.5 deg) and frames that sphere 1.06 times farther, world Y up, beside the reading drawer. So each
# shot is the tightest 55 deg / 16:9 fit of its subject, centred, never straight down.

TAN = math.tan(RAD(27.5))
SHOTS = {}


def shot(name, parent, pts, elev, azim=0.0, margin=1.04, aspect=16 / 9, serves=''):
    pts = [Vector(p) for p in pts]
    e, a = RAD(elev), RAD(azim)
    back = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    f = -back
    r = f.cross(Vector((0, 0, 1))).normalized()
    u = r.cross(f)
    tgt = sum(pts, Vector()) / len(pts)

    def fit(t):
        return max(max(abs((p - t).dot(u)) * margin / TAN, abs((p - t).dot(r)) * margin / (TAN * aspect)) - (p - t).dot(f) for p in pts)
    for _ in range(6):
        d = fit(tgt)
        cam = tgt + back * d
        xs = [(p - cam).dot(r) / (p - cam).dot(f) for p in pts]
        ys = [(p - cam).dot(u) / (p - cam).dot(f) for p in pts]
        tgt = tgt + r * ((max(xs) + min(xs)) / 2 * d) + u * ((max(ys) + min(ys)) / 2 * d)
    d = fit(tgt)
    K.empty(name, parent, tuple(tgt + back * d))
    K.empty(name + '_t', parent, tuple(tgt))
    SHOTS[name] = {'parent': parent.name, 'distance_mm': round(d, 1), 'frame_h_mm': round(2 * d * TAN, 1),
                   'elevation_deg': elev, 'azimuth_deg': azim, 'serves': serves}


def corners(xs, ys, zs, Mx=None):
    out = [Vector((x, y, z)) for x in xs for y in ys for z in zs]
    return [Mx @ p for p in out] if Mx is not None else out


def cameras(R):
    gm = Matrix.Translation((-80, -190, 0)) @ Matrix.Rotation(RAD(5), 4, 'Z')
    shot('CAM_B61_s01', R['B61'], corners((-55, 55), (-35, 35), (0.8,), gm), 80, 5,
         serves='2.0 sampling techniques card')
    shot('CAM_B61_s02', R['B61'], corners((-200, 200), (-110, 110), (0, 17.5)), 58,
         serves='2.1 tray at sample = 1: n = 10, three cards out, the boundary sentence')
    shot('CAM_B62_s01', R['B62'], corners((-128, 128), (-80, -52), (52, 64)) + corners((-140, 140), (WELL_V[1] + 2, DECK_L - 2), (1.0,), DECK_M),
         90 - math.degrees(DECK_A), serves='1.0 four levers and the legend plate, lever = 4')
    s4 = SHEET_S0 + 4 * T.REPORT_PITCH
    shot('CAM_B63_s01', R['B63'], corners((-76, 76), (0,), (S_RIBBON - 5, s4 + SHEET_H + 2), PATH_M), 12,
         serves='1.1 report sheet at step = 4, header and four rows')
    tr = corners((-105, 105), (-0.5,), (72, 150), BOARD_M)
    shot('CAM_B64_s01', R['B64'], tr, 22, serves='0.0 top row: conformity, nonconformity, OFI')
    nm = Matrix.Translation(NOTE_AT)
    shot('CAM_B64_s02', R['B64'], corners((-60, 60), (-42.5, 42.5), (0, 0.5), nm), 80,
         serves='0.1 note sheet after FoldMargin: MFA evaluation and the exception check')
    shot('CAM_B64_s03', R['B64'], corners((-105, 105), (-0.5,), (8, 74), BOARD_M), 22,
         serves='0.2 bottom row: major, minor, OFI with examples')
    pm = Matrix.Translation((-200, 63, 4)) @ Matrix.Rotation(RAD(-18), 4, 'X')
    shot('CAM_B65_s01', R['B65'], corners((-60, 60), (0,), (6, 85), pm), 18, serves='3.0 audit conclusion print')
    shot('CAM_B65_s02', R['B65'], corners((-256, 256), (-23, 23), (0, 40)), 35, serves='3.1 rail at follow = 4')
    tm = Matrix.Translation(TENT_AT) @ Matrix.Rotation(TENT_ROT, 4, 'Z') @ Matrix.Translation((0, -85.0 * math.sin(RAD(20)), 0)) @ Matrix.Rotation(RAD(-20), 4, 'X')
    shot('CAM_B65_s03', R['B65'], corners((-90, 90), (0,), (0, 85), tm), 20, math.degrees(TENT_ROT),
         serves='4.0 and 4.1 closing-meeting agenda and points to note')


# Clips ------------------------------------------------------------------------------------------------------------

def press_clip(presses):
    """PressLever, 800 ms: lever i goes down 8 mm in 140 ms from 150 i ms, then settles back in 210 ms."""
    for i, p in enumerate(presses):
        t0 = 150.0 * i

        def fn(ms, t0=t0):
            if ms <= t0:
                return 0.0
            if ms <= t0 + 140:
                return LEVER_ROT * K.ease((ms - t0) / 140.0, 'in')
            return LEVER_ROT * (1 - K.spring((ms - t0 - 140) / 210.0))
        K.track('PressLever', p, 'rotation_euler', fn, 800, index=0)


def fold_clip(cursor, arm, bones):
    x0 = cursor.location[0]
    K.track('FoldMargin', cursor, 'location', K.segs((0, 240, x0, x0 + K.mm(CUR_TRAVEL), 'out')), 460, index=0)
    a0 = lambda ms: math.pi * K.ease((ms - 120) / 340.0, 'inout')
    K.track('FoldMargin', arm, 'rotation_euler', a0, 460, index=0, bone=bones[0])
    # The free part lags by an amount that peaks when the margin stands upright and is zero flat on either side.
    for k, amp in ((1, 22), (2, 16), (3, 10)):
        K.track('FoldMargin', arm, 'rotation_euler', (lambda ms, amp=amp: -RAD(amp) * math.sin(a0(ms))), 460, index=0, bone=bones[k])


# Build ------------------------------------------------------------------------------------------------------------

def build():
    room = K.setup('B6', F)
    M = materials()
    R = {k: K.empty(k, room, v) for k, v in ROOTS.items()}
    tray, cards, guide = build_b61(R['B61'], M)
    body, levers, presses, keys = build_b62(R['B62'], M)
    frame, roller, spools, ribbon, path, sheet = build_b63(R['B63'], M)
    stand, card, cursor, note, arm, flap, bones = build_b64(R['B64'], M)
    rail, carriage, prints, agenda = build_b65(R['B65'], M)
    cameras(R)
    press_clip(presses)
    fold_clip(cursor, arm, bones)
    bpy.context.view_layer.update()
    register(R, tray, cards, guide, body, levers, presses, keys, frame, roller, spools, ribbon, path, sheet, stand, card,
             cursor, note, arm, rail, carriage, prints, agenda)
    K.export('B6')


def register(R, tray, cards, guide, body, levers, presses, keys, frame, roller, spools, ribbon, path, sheet, stand, card,
             cursor, note, arm, rail, carriage, prints, agenda):
    w = K.world_pivot
    u = lambda mm: round(mm * F, 5)
    K.register('B61', engine='RT', track='isolateSample', durationMs=620,
               nodes={'B61': {'pivot': w(R['B61'])}, 'B61_Tray': {'pivot': w(tray)}, 'B61_Guide': {'pivot': w(guide)}} |
                     {c.name: {'pivot': w(c), 'axis': [0, 0, 1],
                               **({'motion': f'translate +Z (toward the viewer) by {u(T.CARD_TRAVEL)} x sample'} if i in T.MARKED else {})}
                      for i, c in enumerate(cards)},
               param={'name': 'sample', 'range': [0, 1], 'absolute': True, 'moves': [f'B61_Sample{i}' for i in T.MARKED],
                      'translate': [0, 0, u(T.CARD_TRAVEL)], 'easing': 'smootherstep', 'durationMs': 620},
               note='Origin of every card is the centre of its underside, on the liner. Sample1, 5 and 8 (cards 02, 06, 09) are '
                    'the three accounts without MFA; the other seven, n = 10 and the red boundary never move. js/rig.js still '
                    'builds its own sample0..9 boxes for desk 6; remove them when these nodes are wired.')
    K.register('B62', engine='GLB', clip='PressLever', durationMs=800, targetNode='B62_Press0',
               nodes={'B62': {'pivot': w(R['B62'])}, 'B62_Body': {'pivot': w(body)}} |
                     {lv.name: {'pivot': w(lv), 'axis': [1, 0, 0], 'rt': f'rotation.x = {LEVER_ROT:.4f} x clamp(lever - {i}, 0, 1) rad (cap down 8 mm)'}
                      for i, lv in enumerate(levers)} |
                     {p.name: {'pivot': w(p), 'axis': [1, 0, 0], 'motion': f'clip only: down {LEVER_ROT:.4f} rad {150 * i}-{150 * i + 140} ms, damped return by {150 * i + 350} ms'}
                      for i, p in enumerate(presses)} | {k.name: {'pivot': w(k)} for k in keys},
               param={'name': 'lever', 'range': [0, 4], 'absolute': True, 'node': 'B62_Lever{i}', 'axis': [1, 0, 0],
                      'radPerLever': round(LEVER_ROT, 4), 'easing': 'easeIn 140 ms down', 'proposal': 'lever = number of matched elements'},
               note='PressLever presses all four levers in turn (0, 150, 300, 450 ms) and ends at rest, so holding it at its end '
                    'is harmless. The held state is RT only: B62_Lever{i}. B62_Press{i} is a child at the same pivot, so clip and '
                    'RT add up: played while lever > 0, the held caps drop 16 mm. Play the clip only with lever = 0, or skip it in '
                    'the tour and let lever carry the state.')
    st = u(T.REPORT_PITCH)
    K.register('B63', engine='RT', track='feedFinding',
               nodes={'B63': {'pivot': w(R['B63'])}, 'B63_Frame': {'pivot': w(frame)}, 'B63_Ribbon': {'pivot': w(ribbon)},
                      **{s.name: {'pivot': w(s)} for s in spools},
                      'B63_Roller': {'pivot': w(roller), 'axis': [1, 0, 0], 'rt': f'rotation.x = {ROLL_STEP:.3f} x step rad'},
                      'B63_Path': {'pivot': w(path), 'note': 'paper plane, leans 12 deg back'},
                      'B63_Sheet': {'pivot': w(sheet), 'axis': 'local +Y of B63_Path (room direction [0, 0.978, -0.208])',
                                    'rt': f'position.y = {u(SHEET_S0):.5f} + {st} x step (parent-local units)'}},
               param={'name': 'step', 'range': [0, 4], 'absolute': True, 'sheetPerStep': st, 'rollerPerStep': round(ROLL_STEP, 3),
                      'durationMsPerStep': 420, 'easing': 'smootherstep', 'proposal': 'step = number of unique elements matched'},
               note='Step 0 shows only the form header above the ribbon; step k shows rows 1..k. Revision may lower step.')
    K.register('B64', engine='GLB', clip='FoldMargin', durationMs=460, targetNode='B64_Cursor',
               nodes={'B64': {'pivot': w(R['B64'])}, 'B64_Stand': {'pivot': w(stand)}, 'B64_Card': {'pivot': w(card)},
                      'B64_Cursor': {'pivot': w(cursor), 'motion': f'+X {CUR_TRAVEL:.0f} mm along the rod, ease-out, 0-240 ms'},
                      'B64_Note': {'pivot': w(note)},
                      'B64_Margin_Rig': {'pivot': w(arm), 'bones': [b.name for b in arm.data.bones],
                                         'motion': 'margin turns 180 deg about the fold line, 120-460 ms; bones 1-3 lag up to 22/16/10 deg'}},
               note='End pose: cursor on Nonconformity, margin folded over the Klasifikasi column with the exception check upright. '
                    'Skinned margin: set frustumCulled = false.')
    K.register('B65', engine='RT', track='followUp',
               nodes={'B65': {'pivot': w(R['B65'])}, 'B65_Rail': {'pivot': w(rail)},
                      'B65_Carriage': {'pivot': w(carriage), 'axis': [1, 0, 0], 'rt': f'position.x += {u(100)} x follow'},
                      **{p.name: {'pivot': w(p)} for p in prints}, 'B65_Agenda': {'pivot': w(agenda)}},
               param={'name': 'follow', 'range': [0, 4], 'absolute': True, 'translate': [u(100), 0, 0], 'durationMsPerStep': 420,
                      'easing': 'smootherstep', 'stations': ['Hasil audit', 'Koreksi', 'Analisis akar penyebab', 'Tindakan korektif', 'Verifikasi']},
               note='Print1 (verification) stays blank at every position: the sources give no retest result.')
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z. Desk at y = 0. Tray left (-X), machine centre, comparator and note sheet right, rail, prints and agenda in front.',
        'scale': 'Real millimetres x 0.002. Tray 400 x 220 mm, machine 300 x 242 x 104 mm (platen axle at 128 mm), comparator card 210 x 140 mm, rail 500 mm.',
        'shots': {k: v | {'target': k + '_t'} for k, v in SHOTS.items()},
        'shots_note': 'Vertical FOV 55 deg, world up. CAM_B62_s01 assumes lever = 4; CAM_B63_s01 step = 4; CAM_B61_s02 sample = 1; '
                      'CAM_B64_s02 FoldMargin at its end; CAM_B65_s02 frames the whole rail at any follow.',
        'runtime': 'Proposed mapping for the tour: lever = s + 1 and step = number of unique steps seen. The sheet step is the 24 mm '
                   'row pitch (0.048 GLB units, about 0.073 after the 3.65 rescale), not the 0.245 of MOTION.md, which belonged to '
                   'the old film scale and would lift the sheet off the platen.',
    }


if __name__ == '__main__':
    build()
