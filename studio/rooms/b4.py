"""Room B4 · Rencana audit. An audit planning desk, UDN case, all objects on the desk plane z = 0 (Blender Z up, front -Y).

B41 UnrollPlan (GLB 900 ms): A3 plan roll (420 x 297 mm), ruler, steel weight. The sheet is a skinned strip wound as a
   loose spiral on a cardboard core; every bone flattens as the contact point passes it, the core rolls with it
   (forward kinematics below), the weight lands last.
B42 separatePlan (RT): three A4 sheets TUJUAN, LINGKUP, KRITERIA in a stack.
B43 setSession (RT): desk clock, hour and minute hand on separate pivots.
B44 layoutAgenda (RT): day-path strip 08:00 to 15:30 and eight slider blocks.
B45 OpenFolder (GLB 540 ms): three hard folders PROGRAM, PROSEDUR, RENCANA, spine hinge at the back, sample sheet slides out.
"""
import math
import bmesh
import bpy
from mathutils import Vector, Matrix
import smki as K

F = 0.002                      # units per mm: the desk is about 3.3 units wide
PX0 = -720.0                   # x of the plan's free end
PL, PW, PT = 420.0, 297.0, 0.2  # A3 landscape, paper thickness
TAIL = 60.0                    # flat tail of the roll before the contact point
CORE_R, CORE_IN = 14.0, 11.5
PITCH = 1.7                    # loose hand-rolled spiral: wraps stay 1.5 mm apart
STEP_DEG = 10.0                # one bone per 10 degrees of winding
SLIDE = 40.0                   # mm the sample sheet leaves its folder; about 24 mm hangs past the front edge
WX, WY0, WY1, WUP = 372.0, 190.0, 98.0, 34.0   # weight, B41-local mm: rests behind the plan, lands beside the core end
T_ROLL = 760.0                 # ms, the roll comes to rest; the weight lands at 900
CLIP_UNROLL, CLIP_FOLDER = 900, 540

# Folder row, stack, clock and strip placement (mm).
FW, FD, FG = 226.0, 318.0, 34.0
FX = [-127.0 + i * (FW + FG) for i in range(3)]
BX = 678.0
CX, CY = -510.0, 250.0
SX0, SY = -90.0, -300.0


# Geometry helpers --------------------------------------------------------------------------------

def fillet(pts, radii, n=4, closed=False):
    """2D polyline with circular fillets of the given radii at the vertices."""
    P = [Vector(p) for p in pts]
    m = len(P)
    out = []
    if not closed:
        out.append(tuple(P[0]))
    for i in (range(m) if closed else range(1, m - 1)):
        p0, p1, p2 = P[i - 1], P[i], P[(i + 1) % m]
        r = radii[i]
        d1, d2 = (p0 - p1), (p2 - p1)
        l1, l2 = d1.length, d2.length
        d1.normalize(); d2.normalize()
        ang = d1.angle(d2)
        if r <= 0 or ang > math.pi - 1e-3 or ang < 1e-3:
            out.append(tuple(p1))
            continue
        t = min(r / math.tan(ang / 2), l1 * 0.49, l2 * 0.49)
        re = t * math.tan(ang / 2)
        a, b = p1 + d1 * t, p1 + d2 * t
        c = p1 + (d1 + d2).normalized() * (re / math.sin(ang / 2))
        va, vb = a - c, b - c
        sweep = va.angle(vb)
        sg = 1 if (va.x * vb.y - va.y * vb.x) > 0 else -1
        for j in range(n + 1):
            th = sg * sweep * j / n
            ca, sa = math.cos(th), math.sin(th)
            out.append((c.x + va.x * ca - va.y * sa, c.y + va.x * sa + va.y * ca))
    if not closed:
        out.append(tuple(P[-1]))
    return out


def lathe(name, prof_mm, axis='Z', segs=64, mat=None, parent=None, loc_mm=(0, 0, 0), uv='cyl', uvr=1.0, closed=False):
    """Surface of revolution. prof_mm: (r, a) pairs; a runs along the axis. uv 'cyl': u around, v along (a / uvr);
    'disc': planar over a disc of diameter uvr (12 o'clock at +Z for axis 'Y')."""
    bm = bmesh.new()
    vs = [bm.verts.new(K.mm((r, 0, a))) for r, a in prof_mm]
    es = [bm.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    if closed:
        es.append(bm.edges.new((vs[-1], vs[0])))
    bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=segs, use_merge=True, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=K.mm(0.0005))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uvl = bm.loops.layers.uv.verify()
    for f in bm.faces:
        if uv == 'disc':
            for l in f.loops:
                co = l.vert.co / K.S['F']
                l[uvl].uv = (co.x / uvr + 0.5, 0.5 - co.y / uvr)
        else:
            ang = [math.atan2(l.vert.co.y, l.vert.co.x) for l in f.loops]
            if max(ang) - min(ang) > math.pi:
                ang = [a + 2 * math.pi if a < 0 else a for a in ang]
            for l, a in zip(f.loops, ang):
                l[uvl].uv = (a / (2 * math.pi), l.vert.co.z / K.S['F'] / uvr + 0.5)
    if axis == 'Y':
        bmesh.ops.transform(bm, matrix=Matrix.Rotation(-math.pi / 2, 4, 'X'), verts=bm.verts)
    elif axis == 'X':
        bmesh.ops.transform(bm, matrix=Matrix.Rotation(math.pi / 2, 4, 'Y'), verts=bm.verts)
    return K.obj_from_bm(name, bm, mat, parent, loc_mm)


def plate(name, outline_mm, t_mm, holes_mm=(), loc_mm=(0, 0, 0), mat=None, parent=None, uv_box=None, bevel=0.3):
    """Flat plate in XY, z from 0 to t, optional through-holes, one material, planar UVs over uv_box on top and bottom."""
    bm = bmesh.new()
    edges = []
    for lp in [outline_mm] + list(holes_mm):
        vs = [bm.verts.new(K.mm((a, b, 0))) for a, b in lp]
        edges += [bm.edges.new((vs[i], vs[(i + 1) % len(vs)])) for i in range(len(vs))]
    fill = bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=edges)
    faces = [f for f in fill['geom'] if isinstance(f, bmesh.types.BMFace)]
    for f in faces:
        if f.normal.z > 0:
            f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=faces)
    bmesh.ops.translate(bm, vec=(0, 0, K.mm(t_mm)), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    K._bevel(bm, bevel, 2, [e for e in bm.edges if K._is_cap_edge(e)])
    uvl = bm.loops.layers.uv.verify()
    x0, y0, x1, y1 = uv_box
    for f in bm.faces:
        for l in f.loops:
            co = l.vert.co / K.S['F']
            l[uvl].uv = ((co.x - x0) / (x1 - x0), (co.y - y0) / (y1 - y0))
    return K.obj_from_bm(name, bm, mat, parent, loc_mm)


def circle(r, n=40, cx=0.0, cy=0.0):
    return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def paper_solid(name, w, d, t, nx, ny, mat, parent=None, loc_mm=(0, 0, 0), curl=None):
    """A sheet with thickness. x in [-w/2, w/2], y in [0, d] (origin on the front-edge centre), z from 0 to t plus
    curl(x, y) >= 0. Top UV 0..1 (v up the sheet), bottom mirrored. Walls are separate vertices so they shade flat."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    cz = (lambda x, y: curl(x, y)) if curl else (lambda x, y: 0.0)
    xs = [-w / 2 + w * i / nx for i in range(nx + 1)]
    ys = [d * j / ny for j in range(ny + 1)]
    top = [[bm.verts.new(K.mm((x, y, cz(x, y) + t))) for x in xs] for y in ys]
    bot = [[bm.verts.new(K.mm((x, y, cz(x, y)))) for x in xs] for y in ys]

    def quad(vs, uvs):
        f = bm.faces.new(vs)
        for l, u in zip(f.loops, uvs):
            l[uv].uv = u
        return f
    U = lambda i: xs[i] / w + 0.5
    V = lambda j: ys[j] / d
    for j in range(ny):
        for i in range(nx):
            quad((top[j][i], top[j][i + 1], top[j + 1][i + 1], top[j + 1][i]), [(U(i), V(j)), (U(i + 1), V(j)), (U(i + 1), V(j + 1)), (U(i), V(j + 1))])
            quad((bot[j][i], bot[j + 1][i], bot[j + 1][i + 1], bot[j][i + 1]), [(1 - U(i), V(j)), (1 - U(i), V(j + 1)), (1 - U(i + 1), V(j + 1)), (1 - U(i + 1), V(j))])

    def wall(pts_b, pts_t, flip):
        wb = [bm.verts.new(p.co.copy()) for p in pts_b]
        wt = [bm.verts.new(p.co.copy()) for p in pts_t]
        for k in range(len(wb) - 1):
            vs = (wb[k], wb[k + 1], wt[k + 1], wt[k]) if not flip else (wb[k + 1], wb[k], wt[k], wt[k + 1])
            quad(vs, [(0.5, 0.5)] * 4)
    wall([bot[0][i] for i in range(nx + 1)], [top[0][i] for i in range(nx + 1)], False)           # front, -y
    wall([bot[ny][i] for i in range(nx + 1)], [top[ny][i] for i in range(nx + 1)], True)          # back, +y
    wall([bot[j][nx] for j in range(ny + 1)], [top[j][nx] for j in range(ny + 1)], False)         # right, +x
    wall([bot[j][0] for j in range(ny + 1)], [top[j][0] for j in range(ny + 1)], True)            # left, -x
    return K.obj_from_bm(name, bm, mat, parent, loc_mm, smooth=True, weighted=False)


def a4_curl(w, d, amp=0.8):
    return lambda x, y: amp * (0.7 * (2 * x / w) ** 2 + 0.5 * (y / d) ** 3)


# Materials ---------------------------------------------------------------------------------------

def tile_normal(m, sx, sy):
    """Repeat the paper-fibre normal map sx by sy times over the UV square (exported as KHR_texture_transform)."""
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type == 'TEX_IMAGE' and n.image and n.image.name.startswith('b4_paper_n'):
            tc, mp = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeMapping')
            mp.inputs['Scale'].default_value = (sx, sy, 1)
            nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
            nt.links.new(mp.outputs['Vector'], n.inputs['Vector'])
    return m


def paper_mat(name, tiles=(7, 10), strength=0.35, **kw):
    return tile_normal(K.mat(name, normal='b4_paper_n.jpg', normal_strength=strength, **kw), *tiles)


def mats():
    return dict(
        steel=K.mat('B4_Steel', color=K.srgb('#8B9496'), rough=0.3, metal=1.0, aniso=0.5),
        felt=K.mat('B4_Felt', color=K.srgb('#161514'), rough=0.95),
        ink=K.mat('B4_Seg', color=K.srgb('#2E2B28'), rough=0.45, metal=0.8, aniso=0.2),
        heat=K.mat('B4_Heat', color=K.srgb('#FF5638'), rough=0.5),
        hand=K.mat('B4_Hand', color=K.srgb('#151514'), rough=0.42, metal=0.6),
        glass=K.mat('B4_Crystal', color=K.srgb('#DCE8E3'), rough=0.03, transmission=1.0, ior=1.5),
        dial=K.mat('B4_Dial', tex='b4_dial.png', rough=0.55),
        strip=K.mat('B4_Strip', tex='b4_strip.png', rough=0.38, specular=0.7),
        ruler=K.mat('B4_Ruler', tex='b4_ruler_color.jpg', mr='b4_ruler_mr.png', rough=0.35, metal=1.0, aniso=0.4),
        core=K.mat('B4_Core', tex='b4_core.jpg', rough=0.9),
        plan=paper_mat('B4_Plan', tiles=(14, 10), strength=0.3, tex='b4_plan.jpg', rough=0.8),
        planback=paper_mat('B4_PlanBack', tiles=(14, 10), strength=0.3, color=K.srgb('#EDEAE0'), rough=0.82),
        kraft=paper_mat('B4_Kraft', tiles=(5, 7), strength=0.5, color=K.srgb('#C2B9A5'), rough=0.88),
        boardink=paper_mat('B4_BoardInk', tiles=(5, 7), strength=0.5, color=K.srgb('#2A2724'), rough=0.82),
        boardgrey=paper_mat('B4_BoardGrey', tiles=(5, 7), strength=0.6, color=K.srgb('#7C8587'), rough=0.9),
        paper=paper_mat('B4_Paper', tiles=(3.3, 3.3), strength=0.3, color=K.srgb('#F1EFE8'), rough=0.85),
        label=paper_mat('B4_Label', tiles=(1, 1), strength=0.25, tex='label_folders.png', rough=0.7),
        tujuan=paper_mat('B4_Tujuan', tex='b4_sheet_tujuan.jpg', rough=0.82),
        lingkup=paper_mat('B4_Lingkup', tex='b4_sheet_lingkup.jpg', rough=0.82),
        kriteria=paper_mat('B4_Kriteria', tex='b4_sheet_kriteria.jpg', rough=0.82),
        sample=[paper_mat(f'B4_Sample{i}', tex=f'b4_folder_{k}.jpg', rough=0.82) for i, k in enumerate(('program', 'prosedur', 'rencana'))],
    )


# B41: plan roll ----------------------------------------------------------------------------------

class Roll:
    """Wound sheet as a bone chain in the XZ plane (mm, local to B41). Bone 0 is the flat tail, bones 1..n the spiral.
    s is the unrolled length: bone k flattens while s passes its head."""

    def __init__(self):
        S = PL - TAIL
        r_in = CORE_R + PT / 2 + 0.05
        r0 = math.sqrt(r_in ** 2 + S * PITCH / math.pi)
        self.n = n = math.ceil(2 * math.pi * (r0 - r_in) / PITCH / math.radians(STEP_DEG))

        def spiral(r_out):
            end = 2 * math.pi * (r_out - r_in) / PITCH
            pts = []
            for i in range(n + 1):
                ph = end * i / n
                R = r_out - PITCH * ph / (2 * math.pi)
                a = -math.pi / 2 + ph
                pts.append((TAIL + R * math.cos(a), PT / 2 + r_out + R * math.sin(a)))
            return pts

        def arc(pts):
            return sum(math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) for i in range(len(pts) - 1))
        lo, hi = r_in + 0.1, r0 * 1.4
        for _ in range(80):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if arc(spiral(mid)) < S else (lo, mid)
        self.r_out = (lo + hi) / 2
        sp = spiral(self.r_out)
        self.P = [(0.0, PT / 2), (TAIL, PT / 2)] + sp[1:]
        self.center = (TAIL, PT / 2 + self.r_out)
        P = self.P
        self.nb = len(P) - 1
        self.len = [math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]) for k in range(self.nb)]
        self.th0 = []
        for k in range(self.nb):
            raw = math.atan2(P[k + 1][1] - P[k][1], P[k + 1][0] - P[k][0])
            if k:
                d = (raw - self.th0[-1] + math.pi) % (2 * math.pi) - math.pi
                raw = self.th0[-1] + d
            self.th0.append(raw)
        self.rel = [0.0] + [self.th0[k] - self.th0[k - 1] for k in range(1, self.nb)]
        self.S = [0.0]
        for k in range(self.nb):
            self.S.append(self.S[-1] + self.len[k])
        self.win = [max(1.6 * l, 1e-6) for l in self.len]
        self.s0 = self.S[1]
        self.s1 = self.S[self.nb - 1] + self.win[self.nb - 1]
        last = self.nb - 1
        c = Vector(self.center) - Vector(P[last])
        a = -self.th0[last]
        self.q = (c.x * math.cos(a) - c.y * math.sin(a), c.x * math.sin(a) + c.y * math.cos(a))

    def s_of(self, ms):
        return self.s0 + (self.s1 - self.s0) * K.ease(ms / T_ROLL, 'inout')

    def fracs(self, s):
        return [0.0] + [min(1.0, max(0.0, (s - self.S[k]) / self.win[k])) for k in range(1, self.nb)]

    def fk(self, f):
        """Posed head of every bone, absolute angle of the last bone, and the core centre."""
        th, x, z = 0.0, self.P[0][0], self.P[0][1]
        heads = []
        for k in range(self.nb):
            th += self.rel[k] * (1 - f[k]) if k else 0.0
            heads.append((x, z, th))
            x += self.len[k] * math.cos(th)
            z += self.len[k] * math.sin(th)
        hx, hz, ht = heads[-1]
        cx = hx + self.q[0] * math.cos(ht) - self.q[1] * math.sin(ht)
        cz = hz + self.q[0] * math.sin(ht) + self.q[1] * math.cos(ht)
        return heads, (cx, cz), self.th0[-1] - ht

    def core_x(self, ms):
        return K.mm(self.fk(self.fracs(self.s_of(ms)))[1][0])

    def core_z(self, ms):
        return K.mm(self.fk(self.fracs(self.s_of(ms)))[1][1])

    def core_rot(self, ms):
        return self.fk(self.fracs(self.s_of(ms)))[2]


def roll_mesh(roll, parent, bone_names, mats_):
    """Closed paper strip along the chain: top face (print) on the concave side, bottom and edges plain paper."""
    P, nb = roll.P, roll.nb
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    rows = []   # (centre x, z, normal x, z, arc u, bone, tt)
    arc = 0.0
    nrm = lambda k: (-math.sin(roll.th0[k]), math.cos(roll.th0[k]))
    for k in range(nb):
        for tt in (0.0, 0.5):
            px = P[k][0] + (P[k + 1][0] - P[k][0]) * tt
            pz = P[k][1] + (P[k + 1][1] - P[k][1]) * tt
            if tt == 0.0 and k:
                a, b = nrm(k - 1), nrm(k)
                nx_, nz_ = a[0] + b[0], a[1] + b[1]
                ln = math.hypot(nx_, nz_) or 1
                n = (nx_ / ln, nz_ / ln)
            else:
                n = nrm(k)
            rows.append((px, pz, n[0], n[1], (roll.S[k] + roll.len[k] * tt) / PL, k, tt))
    n = nrm(nb - 1)
    rows.append((P[-1][0], P[-1][1], n[0], n[1], 1.0, nb - 1, 1.0))
    h = PT / 2
    groups = {}     # vertex index -> (bone, tt)

    def V(px, pz, nx_, nz_, side, y, key):
        v = bm.verts.new(K.mm((px + nx_ * h * side, y, pz + nz_ * h * side)))
        groups[v] = key
        return v
    yl, yr = -PW / 2, PW / 2
    T, B = [], []
    for (px, pz, nx_, nz_, u, k, tt) in rows:
        T.append((V(px, pz, nx_, nz_, 1, yl, (k, tt)), V(px, pz, nx_, nz_, 1, yr, (k, tt))))
        B.append((V(px, pz, nx_, nz_, -1, yl, (k, tt)), V(px, pz, nx_, nz_, -1, yr, (k, tt))))
    Lw, Rw = [], []
    for (px, pz, nx_, nz_, u, k, tt) in rows:
        Lw.append((V(px, pz, nx_, nz_, 1, yl, (k, tt)), V(px, pz, nx_, nz_, -1, yl, (k, tt))))
        Rw.append((V(px, pz, nx_, nz_, 1, yr, (k, tt)), V(px, pz, nx_, nz_, -1, yr, (k, tt))))

    def quad(vs, uvs, slot):
        f = bm.faces.new(vs)
        f.material_index = slot
        f.smooth = True
        for l, c in zip(f.loops, uvs):
            l[uv].uv = c
    m = len(rows)
    for i in range(m - 1):
        u0, u1 = rows[i][4], rows[i + 1][4]
        quad((T[i][0], T[i + 1][0], T[i + 1][1], T[i][1]), [(u0, 0), (u1, 0), (u1, 1), (u0, 1)], 0)
        quad((B[i][0], B[i][1], B[i + 1][1], B[i + 1][0]), [(u0, 0), (u0, 1), (u1, 1), (u1, 0)], 1)
        e = PT / PW
        quad((Lw[i][1], Lw[i + 1][1], Lw[i + 1][0], Lw[i][0]), [(u0, 0), (u1, 0), (u1, e), (u0, e)], 1)
        quad((Rw[i][0], Rw[i + 1][0], Rw[i + 1][1], Rw[i][1]), [(u0, e), (u1, e), (u1, 0), (u0, 0)], 1)
    # end caps
    c0 = [bm.verts.new(v.co.copy()) for v in (T[0][0], T[0][1], B[0][1], B[0][0])]
    c1 = [bm.verts.new(v.co.copy()) for v in (T[-1][0], T[-1][1], B[-1][1], B[-1][0])]
    for cap, key in ((c0, rows[0][5:7]), (c1, rows[-1][5:7])):
        for v in cap:
            groups[v] = tuple(key)
    quad(tuple(c0), [(0, 0)] * 4, 1)
    quad((c1[0], c1[3], c1[2], c1[1]), [(1, 0)] * 4, 1)
    bm.verts.index_update()
    gmap = {v.index: g for v, g in groups.items()}
    o = K.obj_from_bm('B41_SheetMesh', bm, mats_, parent, smooth=True, weighted=False)
    for bn in bone_names:
        o.vertex_groups.new(name=bn)
    for vi, (k, tt) in gmap.items():
        if k == 0 or tt >= 0.5:
            o.vertex_groups[bone_names[k]].add([vi], 1.0, 'REPLACE')
        else:
            o.vertex_groups[bone_names[k]].add([vi], 0.5 + tt, 'REPLACE')
            o.vertex_groups[bone_names[k - 1]].add([vi], 0.5 - tt, 'REPLACE')
    md = o.modifiers.new('arm', 'ARMATURE')
    return o, md


def build_b41(root, M):
    b41 = K.empty('B41', root, (PX0, 0, 0))
    roll = Roll()
    names = [f'B41_Sheet_b{k:02d}' for k in range(roll.nb)]
    spec = []
    w = Vector((0, -1, 0))
    for k in range(roll.nb):
        d = Vector((math.cos(roll.th0[k]), 0, math.sin(roll.th0[k])))
        head = (roll.P[k][0], 0, roll.P[k][1])
        tail = (roll.P[k + 1][0], 0, roll.P[k + 1][1])
        spec.append((names[k], head, tail, tuple(w.cross(d)), names[k - 1] if k else None))
    rig = K.armature('B41_Sheet', b41, spec)
    mesh, md = roll_mesh(roll, rig, names, [M['plan'], M['planback']])
    md.object = rig
    # core: hollow cardboard tube, a little longer than the sheet is wide
    hl = (PW + 16) / 2
    prof = fillet([(CORE_IN, -hl), (CORE_R, -hl), (CORE_R, hl), (CORE_IN, hl)], [0.5, 0.5, 0.5, 0.5], 3, closed=True)
    core = lathe('B41_Roll', prof, 'Y', 72, M['core'], b41, (roll.center[0], 0, roll.center[1]), 'cyl', 2 * hl, closed=True)
    # weight: turned steel body on a felt pad
    wpts = fillet([(0, 0.8), (23, 0.8), (23, 14), (19, 17.5), (19, 19), (7, 19), (4.2, 21.5), (4.2, 25), (8.5, 27), (8.5, 31), (0, 31.8)],
                  [0, 0.9, 1.0, 1.5, 0.6, 1.0, 1.2, 1.2, 1.2, 1.8, 0], 4)
    wt = K.empty('B41_Weight', b41, (WX, WY0, 0))
    lathe('B41_WeightBody', wpts, 'Z', 64, M['steel'], wt)
    K.cyl('B41_WeightPad', 22.6, 0.8, (0, 0, 0), 'Z', M['felt'], wt, segs=64, bevel=0.2, pivot_base=True)
    K.join('B41_WeightMesh', [bpy.data.objects['B41_WeightBody'], bpy.data.objects['B41_WeightPad']])
    # ruler: 300 mm, rounded corners, hanging hole, 0 to 30 h scale (10 mm per hour)
    ruler = plate('B41_Ruler', K.rounded_rect(300, 36, 2.4, 5), 1.6, [circle(3.0, 24, -137, 0)], (PX0 + 140, -190, 0), M['ruler'], root, (-150, -18, 150, 18), 0.35)
    return b41, roll, rig, mesh, core, wt, names, ruler


def guard_roll(roll, rig, mesh, names, core_obj):
    """Numeric check: the skinned sheet never dips below the desk and the FK head matches Blender's bone head."""
    worst = 0.0
    for ms in (0, 60, 150, 300, 450, 600, 750, 900):
        f = roll.fracs(roll.s_of(ms))
        for k, bn in enumerate(names):
            rig.pose.bones[bn].rotation_euler[0] = -roll.rel[k] * f[k]
        bpy.context.view_layer.update()
        ev = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        me = ev.to_mesh()
        pts = [ev.matrix_world @ v.co / F for v in me.vertices]
        ev.to_mesh_clear()
        z = min(q.z for q in pts)
        if ms == 900:   # paper under the landed weight must be flat, or the weight would hover or sink
            under = [q.z for q in pts if abs(q.x - PX0 - WX) < 28.0]   # the strip is straight across its width
            print(f'GUARD paper under the weight at 900 ms: z {min(under):.2f} to {max(under):.2f} mm')
            assert max(under) < PT + 0.4, 'paper is not flat under the weight'
        heads, c, rot = roll.fk(f)
        last = rig.pose.bones[names[-1]]
        hw = (rig.matrix_world @ last.head) / F
        err = math.hypot(hw.x - PX0 - heads[-1][0], hw.z - heads[-1][1])
        worst = min(worst, z)
        print(f'GUARD t={ms:4d} min z = {z:+.3f} mm, FK head error = {err:.4f} mm, core ({c[0]:.1f}, {c[1]:.1f}) rot {math.degrees(rot):.0f} deg')
        assert err < 0.05, 'FK does not match the armature'
    for bn in names:
        rig.pose.bones[bn].rotation_euler[0] = 0.0
    bpy.context.view_layer.update()
    assert worst > -0.6, f'sheet sinks {worst:.2f} mm into the desk'


def clips_b41(roll, rig, names, core, wt):
    D = CLIP_UNROLL
    for k in range(1, roll.nb):
        K.track('UnrollPlan', rig, 'rotation_euler', (lambda kk: lambda ms: -roll.rel[kk] * roll.fracs(roll.s_of(min(ms, T_ROLL)))[kk])(k), D, index=0, bone=names[k])
    K.track('UnrollPlan', core, 'location', lambda ms: roll.core_x(min(ms, T_ROLL)), D, index=0)
    K.track('UnrollPlan', core, 'location', lambda ms: roll.core_z(min(ms, T_ROLL)), D, index=2)
    K.track('UnrollPlan', core, 'rotation_euler', lambda ms: roll.core_rot(min(ms, T_ROLL)), D, index=1)
    wy, wz = weight_path()
    K.track('UnrollPlan', wt, 'location', wy, D, index=1)
    K.track('UnrollPlan', wt, 'location', wz, D, index=2)


def weight_path():
    """The weight lifts at 560 ms, clears the passing core, and lands on the paper at 900 ms with no bounce (Blender units)."""
    wy = K.segs((560, 900, K.mm(WY0), K.mm(WY1), 'inout'))
    wz = K.segs((560, 690, 0.0, K.mm(WUP), 'out'), (690, 900, K.mm(WUP), K.mm(PT), 'in'))
    return wy, wz


def guard_weight(roll):
    """The weight never touches the roll that passes under it, and it lands clear of the core on flat paper."""
    hl, rr, wr = (PW + 16) / 2, CORE_R + 4.0, 23.0
    wy, wz = weight_path()
    margin = 1e9
    for ms in range(500, 901, 10):
        xc, zc = roll.fk(roll.fracs(roll.s_of(min(ms, T_ROLL))))[1]
        if wy(ms) / F - wr < hl and wz(ms) / F < zc + rr:
            margin = min(margin, abs(WX - xc) - wr - rr)
    xc = roll.fk(roll.fracs(roll.s_of(T_ROLL)))[1][0]
    print(f'GUARD weight: min clearance to the roll while below its top {margin:.1f} mm, landing edge to roll edge {xc - rr - (WX + wr):.1f} mm')
    assert margin > 1.0 and xc - rr - (WX + wr) > 2.0, 'weight collides with the roll'


# B42: stack of three sheets ----------------------------------------------------------------------

def build_b42(root, M, hw):
    st = K.empty('B42', root)
    stack = K.empty('B42_Stack', st, (BX, 0, 0))
    K.box('B42_Board', (236, 330, 2.4), (0, 0, 1.2), M['kraft'], stack, bevel=0.7)
    for sx in (-1, 1):   # steel corner holders at the back corners
        hw.append(K.box(f'b42_cornerA{sx}', (26, 2.2, 5), (BX + sx * 95, 152.1, 4.9), M['steel'], root, bevel=0.5))
        hw.append(K.box(f'b42_cornerB{sx}', (2.2, 26, 5), (BX + sx * 109.1, 140.1, 4.9), M['steel'], root, bevel=0.5))
    sheets = []
    for i, (key, off, zb) in enumerate((('tujuan', (0.0, 0.0), 3.7), ('lingkup', (-1.6, 1.1), 3.15), ('kriteria', (1.3, -0.9), 2.6))):
        loc = (off[0], -148.5 + off[1], zb)
        sheets.append(paper_solid(f'B42_Sheet{i}', 210, 297, 0.22, 8, 10, M[key], stack, loc, a4_curl(210, 297)))
    return st, stack, sheets


# B43: desk clock ---------------------------------------------------------------------------------

def build_b43(root, M, hw):
    g = K.empty('B43', root, (CX, CY, 0))
    zc = 72.0
    # case: drum, bezel step, glass seat, recess. profile (r, a) with a along Y, the face looks towards -Y.
    case = fillet([(0, 12), (51, 12), (51, -9), (54, -9), (54, -15.5), (46.5, -15.5), (46.5, -13.6), (45.3, -13.6), (45.3, -7.3), (0, -7.3)],
                  [0, 2.0, 0.8, 0.8, 2.2, 0.8, 0.5, 0.0, 0.4, 0], 4)
    hw.append(lathe('b43_case', case, 'Y', 96, M['steel'], root, (CX, CY, zc), 'cyl', 60))
    foot = plate('b43_foot', K.rounded_rect(76, 50, 7, 6), 4.0, loc_mm=(CX, CY, 0), mat=M['steel'], parent=root, uv_box=(-38, -25, 38, 25), bevel=1.2)
    hw.append(foot)
    hw.append(K.box('b43_stem', (26, 14, 20), (CX, CY, 12), M['steel'], root, bevel=1.5, segs=3))
    cap = fillet([(0, -10.0), (2.4, -10.0), (2.4, -11.9), (1.5, -12.9), (0, -13.0)], [0, 0.2, 0.3, 0.9, 0], 3)
    hw.append(lathe('b43_cap', cap, 'Y', 32, M['steel'], root, (CX, CY, zc), 'cyl', 10))
    dial = lathe('B43_Clock', [(0, -8.0), (45.0, -8.0), (45.0, -7.4), (0, -7.4)], 'Y', 96, M['dial'], g, (0, 0, zc), 'disc', 90.0)
    # glass crystal: shallow dome, 1.6 mm thick, absorbs a little green
    Rc = 413.0
    sag = lambda r: Rc - math.sqrt(Rc * Rc - r * r)
    inner = [(r, -16.2 + sag(r)) for r in (0, 12, 24, 34, 41, 45.4)]
    outer = [(r, -17.8 + sag(r)) for r in (45.4, 41, 34, 24, 12, 0)]
    gl = fillet(inner + outer, [0] * 5 + [0.5, 0.5] + [0] * 5, 3)
    lathe('B43_Crystal', gl, 'Y', 96, M['glass'], g, (0, 0, zc), 'cyl', 60, closed=True)
    # hands, each pointing at 12 in its pivot frame; minute hand over hour hand
    hour = K.empty('B43_HourPivot', g, (0, -9.3, zc), (0, math.radians(240), 0))
    mint = K.empty('B43_MinutePivot', g, (0, -10.8, zc), (0, 0, 0))
    hp = [(-2.1, -6.5), (2.1, -6.5), (2.6, 0.0), (1.5, 22.0), (0.0, 26.0), (-1.5, 22.0), (-2.6, 0.0)]
    mp = [(-1.5, -9.5), (1.5, -9.5), (1.7, 0.0), (0.9, 38.0), (0.0, 41.0), (-0.9, 38.0), (-1.7, 0.0)]
    K.prism('B43_HourHand', hp, 1.0, 'XZ', (0, 0, 0), M['hand'], hour, bevel=0.3, segs=1)
    K.prism('B43_MinuteHand', mp, 1.0, 'XZ', (0, 0, 0), M['heat'], mint, bevel=0.3, segs=1)
    return g, dial, hour, mint


# B44: day-path strip ----------------------------------------------------------------------------

def build_b44(root, M, hw):
    g = K.empty('B44', root, (SX0, SY, 0))
    outline = K.rounded_rect(466, 44, 2.0, 4)
    outline = [(x + 225, y) for x, y in outline]                  # shift: x from -8 to 458
    strip = plate('B44_Strip', outline, 3.5, loc_mm=(0, 0, 0), mat=M['strip'], parent=g, uv_box=(-8, -22, 458, 22), bevel=0.8)
    for x in (-5.2, 455.2):
        hw.append(K.box(f'b44_stop{x}', (2.4, 44, 8), (SX0 + x, SY, 4), M['steel'], root, bevel=0.5))
    segs = []
    w8 = 450.0 / 8
    for i in range(8):
        sg = K.box(f'B44_Seg{i}', (w8 - 1.5, 20, 6), (i * w8 + (w8 - 1.5) / 2, 7, 3.5 + 3), M['ink'], g, bevel=0.6, pivot=(-1, 0, -1))
        segs.append(sg)
    return g, strip, segs


# B45: three folders -------------------------------------------------------------------------------

def build_b45(root, M, stacks):
    folders = []
    spec = [('PROGRAM', 'boardink', 0), ('PROSEDUR', 'kraft', 1), ('RENCANA', 'boardgrey', 2)]
    for i, (label, bk, row) in enumerate(spec):
        gx = FX[i]
        f = K.empty(f'B45_Folder{i}', root, (gx, 0, 0))
        body = [K.box(f'f{i}_back', (FW, FD, 2.4), (0, 0, 1.2), M[bk], f, bevel=0.7),
                K.box(f'f{i}_spine', (FW, 5.2, 12.0), (0, 156.8, 6.0), M[bk], f, bevel=1.4, segs=3)]
        K.join(f'B45_Body{i}', body)
        stacks.append(K.box(f'f{i}_stack', (210, 296, 7.4), (gx, 2, 6.1), M['paper'], root, bevel=0.3))
        pv = K.empty(f'B45_Cover{i}', f, (0, 153.0, 11.8))
        cov = [K.box(f'f{i}_cov', (FW, 312, 2.4), (0, -156.0, 0), M[bk], pv, bevel=0.7),
               K.cyl(f'f{i}_hinge', 1.25, FW, (0, 0, 0), 'X', M[bk], pv, segs=20, bevel=0.2)]
        K.join(f'B45_CoverBody{i}', cov)
        lab = K.grid_sheet(f'B45_Label{i}', 160, 40, 1, 1, 'XY', (0, -278, 1.28), M['label'], pv)
        for lp in lab.data.uv_layers.active.data:
            lp.uv = (lp.uv[0], 1 - (row + 1) / 4 + lp.uv[1] / 4)
        K.join(f'B45_CoverBody{i}', [bpy.data.objects[f'B45_CoverBody{i}'], lab])
        smp = paper_solid(f'B45_Sample{i}', 205, 290, 0.2, 6, 8, M['sample'][i], f, (0, -143, 9.85), a4_curl(205, 290, 0.25))
        folders.append((f, pv, smp))
    return folders


def clips_b45(folders):
    OPEN = math.radians(105)
    for i, (f, pv, smp) in enumerate(folders):
        t0 = 60 * i
        K.track('OpenFolder', pv, 'rotation_euler', K.segs((t0, t0 + 330, 0.0, -OPEN, 'out')), CLIP_FOLDER, index=0)
        K.track('OpenFolder', smp, 'location', K.segs((t0 + 90, t0 + 420, K.mm(-143), K.mm(-143 - SLIDE), 'inout')), CLIP_FOLDER, index=1)


# Camera shots ------------------------------------------------------------------------------------
# world/atrium.js reads CAM_x and CAM_x_t, takes the framing radius from their distance at a 55 degree vertical FOV and
# keeps world up, so no shot looks straight down: each leans 4 to 10 degrees toward the front edge (more would add
# keystone at these close distances) and the print reads upright.

TAN = math.tan(math.radians(55) / 2)
SHOTS = {}


def shot(name, parent, target_mm, tilt_deg, h_mm, w_mm=0.0, beats=''):
    """Camera and target empties in parent-local mm. The view leans tilt_deg from the parent's +Z toward its -Y (the
    front); the distance shows h_mm by w_mm across the view on a 16:9 frame."""
    a = math.radians(tilt_deg)
    dist = max(h_mm / (2 * TAN), w_mm / (2 * TAN * 16 / 9))
    t = Vector(target_mm)
    K.empty(name + '_t', parent, tuple(t))
    K.empty(name, parent, tuple(t + Vector((0.0, -math.sin(a), math.cos(a))) * dist))
    SHOTS[name] = {'parent': parent.name, 'distance_mm': round(dist, 1), 'frame_mm': [round(max(w_mm, h_mm * 16 / 9)), round(max(h_mm, w_mm * 9 / 16))], 'paragraphs': beats}


def cameras(root, sheets):
    """Print coordinates are mm from the top-left corner of each texture (top = far edge of the paper)."""
    sp = lambda xi, yi: (xi - 105.0, 297.0 - yi, 0.6)                     # B42 sheet, sheet-local: follows the runtime pull
    pp = lambda xi, yi: (PX0 + xi, PW / 2 - yi, PT)                       # B41 plan at the end of UnrollPlan
    fp = lambda i, xi, yi: (FX[i] + xi - 102.5, 290.0 - SLIDE - 143.0 - yi, 10.05)   # B45 sample at the end of OpenFolder
    shot('CAM_B41_s01', root, pp(74.5, 142.5), 6, 182, beats='0.2 studi kasus UDN')
    shot('CAM_B41_s02', root, pp(209, 145), 6, 186, beats='5.0 metode dan teknik sampling')
    shot('CAM_B41_s03', root, pp(339.5, 135), 6, 104, beats='5.1 sampel 30 akun dan 12 pegawai')
    # h = 128 everywhere: the runtime crops to about 1.45 width per height, and 1.45 x 128 mm holds the 178 mm print
    for k, (i, yc, h, why) in enumerate(((0, 57, 128, '2.0 tujuan dan contoh'), (0, 143, 128, '2.1 kurang tepat dan lebih tepat'),
                                         (1, 50, 128, '3.0 isi ruang lingkup'), (1, 169, 128, '3.1 ruang lingkup SIA'),
                                         (2, 60, 128, '4.0 sumber kriteria'), (2, 170, 128, '4.1 kriteria per area'))):
        shot(f'CAM_B42_s{k + 1:02d}', sheets[i], sp(105, yc), 4, h, 190, beats=why)
    shot('CAM_B43_s01', root, (CX, CY - 12.0, 64.0), 78, 145, beats='5.2 jadwal, jam 08.00')
    shot('CAM_B45_s01', root, fp(0, 102.5, 92), 10, 160, 200, beats='1.0 program audit')
    mid = (fp(1, 102.5, 87)[0] + fp(2, 102.5, 87)[0]) / 2
    shot('CAM_B45_s02', root, (mid, fp(1, 0, 87)[1], 10.05), 10, 0, 500, beats='1.1 prosedur dan rencana audit')


# Build ---------------------------------------------------------------------------------------------

def build():
    root = K.setup('B4', F)
    M = mats()
    hw = []
    b41, roll, rig, mesh, core, wt, names, ruler = build_b41(root, M)
    st, stack, sheets = build_b42(root, M, hw)
    g43, dial, hour, mint = build_b43(root, M, hw)
    g44, strip, segs = build_b44(root, M, hw)
    stacks = []
    folders = build_b45(root, M, stacks)
    bpy.context.view_layer.update()
    K.join('B4_Hardware', hw)
    K.join('B45_Stacks', stacks)
    guard_roll(roll, rig, mesh, names, core)
    guard_weight(roll)
    clips_b41(roll, rig, names, core, wt)
    clips_b45(folders)
    cameras(root, sheets)
    bpy.context.view_layer.update()
    register(roll, names, rig, core, wt, ruler, stack, sheets, g43, dial, hour, mint, g44, strip, segs, folders)
    K.export('B4')


def register(roll, names, rig, core, wt, ruler, stack, sheets, g43, dial, hour, mint, g44, strip, segs, folders):
    w = K.world_pivot
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z (the viewer looks from +Z toward -Z). Everything rests on the desk plane y = 0. Plan roll at -X, agenda strip in front (+Z), folders centre, B42 board at +X.',
        'scale': 'Real millimetres times 0.002 (A3 plan 420 x 297 mm, A4 sheets, 300 mm ruler, 90 mm clock face).',
        'camera': {'rest': {'target': [0.0, 0.0, 0.0], 'dir_to_camera': [0.0, 0.6, 0.8], 'lens_mm_equiv': 35, 'note': 'whole desk; fit by bounding box'},
                   'unroll_end': {'target': [round(F * (PX0 + PL / 2), 4), 0.0, 0.0], 'dir_to_camera': [0.0, 1.0, 0.0], 'up': [0, 0, -1], 'lens_mm_equiv': 50,
                                  'note': 'B41 end: perpendicular to the desk, plan centre, plan title reads upright when screen-up is glTF -Z'}},
        'B43_time': 'Hands point at 12 in their pivot frames. For h:mm set B43_HourPivot to rotation about local +Z of -(30*(h%12) + 0.5*mm) deg and B43_MinutePivot to -(6*mm) deg (negative = clockwise seen from the front). Rest = 08:00 (hour -240 deg, minute 0).',
        'B44_scale': 'Strip local x: 0 mm = 08:00, 60 mm per hour (1 mm per minute), 450 mm = 15:30. Seg i rests at x = 56.25 i mm, 54.75 mm wide (1.5 mm gap). Scale a seg on X only; its origin is its left end.',
        'B42_pose': 'Sheets rest flat in a stack on B42_Board (Sheet0 top at z0 = TUJUAN, Sheet1 LINGKUP, Sheet2 KRITERIA below). Origin of each sheet = middle of its front (+Z) bottom edge, so rotate about X to tilt and translate Y/Z to pull.',
        'shots': SHOTS,
        'shots_note': 'CAM_x is the camera, CAM_x_t the look target; vertical FOV 55 deg, world up. CAM_B42_* are children of their sheet and follow the runtime pull and tilt; they are framed for sheet = i + 1. CAM_B41_* assume UnrollPlan at its end, CAM_B45_* OpenFolder at its end, CAM_B43_s01 any session.',
    }
    K.register('B41', engine='GLB', clip='UnrollPlan', durationMs=CLIP_UNROLL, targetNode='B41_Roll',
               nodes={'B41_Roll': {'pivot': w(core), 'motion': 'core tube travels +X from 60 to 418 mm (from the plan free end) while spinning 3.4 turns about Z, 0-760 ms'},
                      'B41_Sheet': {'pivot': w(rig), 'bones': names, 'motion': 'wound strip flattens bone by bone as the roll passes, 0-760 ms; end = flat A3 plan 0.2 mm thick'},
                      'B41_Weight': {'pivot': w(wt), 'motion': 'lifts at 560 ms, peaks 34 mm up, moves +92 mm glTF Z (toward the viewer) and lands at 372 mm from the free end, 98 mm behind the centre line, 24 mm left of the rolled end, at 900 ms; at rest it sits behind the plan'},
                      'B41_Ruler': {'pivot': w(ruler), 'motion': 'static, 0-24 JAM scale, 300 mm'}},
               note='Last frame (900 ms) = plan lies open, weight on its free end, roll core beside the right edge.')
    K.register('B42', engine='RT', track='separatePlan', nodes={f'B42_Sheet{i}': {'pivot': w(s), 'axis': [1, 0, 0]} for i, s in enumerate(sheets)} | {'B42_Stack': {'pivot': w(stack)}},
               note='Runtime pulls one sheet forward (+Z), lifts and tilts it about X.')
    K.register('B43', engine='RT', track='setSession', nodes={'B43_HourPivot': {'pivot': w(hour), 'axis': [0, 0, 1]}, 'B43_MinutePivot': {'pivot': w(mint), 'axis': [0, 0, 1]}, 'B43_Clock': {'pivot': w(dial)}},
               note='See notes.B43_time. Rest = 08:00.')
    K.register('B44', engine='RT', track='layoutAgenda', nodes={'B44_Strip': {'pivot': w(strip)}} | {f'B44_Seg{i}': {'pivot': w(s), 'axis': [1, 0, 0]} for i, s in enumerate(segs)},
               note='See notes.B44_scale.')
    K.register('B45', engine='GLB', clip='OpenFolder', durationMs=CLIP_FOLDER, targetNode='B45_Cover0',
               nodes={f'B45_Cover{i}': {'pivot': w(p), 'axis': [1, 0, 0], 'motion': f'cover opens 105 deg about the spine hinge, {60 * i}-{60 * i + 330} ms'} for i, (_, p, _) in enumerate(folders)}
               | {f'B45_Sample{i}': {'pivot': w(m), 'motion': f'sample sheet slides {SLIDE:.0f} mm toward the front, {60 * i + 90}-{60 * i + 420} ms'} for i, (_, _, m) in enumerate(folders)},
               note='Covers are staggered 60 ms; the 3 folders are PROGRAM, PROSEDUR, RENCANA from -X to +X.')


if __name__ == '__main__':
    build()
