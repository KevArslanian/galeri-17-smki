"""E04 Kekayaan Intelektual: a rolled copyright certificate tied with a red ribbon and a wax seal, standing on a
walnut display board with a ledge.

The seal splits and its halves drop onto the ledge, the ribbon slips off the roll and lands on the ledge, then the
roll travels to the right and the sheet unrolls sideways (a skinned strip, one bone per 12 mm, wound as a loose
spiral with the print inside). WINDOW is the 640 x 360 mm centre of the unrolled sheet; it waits behind the board and
moves in front of the identical print once the sheet lies flat.
Run: Blender -b --factory-startup -t 4 --python e04.py [-- --render]
"""
import math, os, sys
import bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E04', 3.0
D_MS = DUR * 1000
SL, SH = 780.0, 540.0           # sheet
X0 = -390.0                     # left edge of the sheet (at the left rod)
ZS = 520.0                      # sheet centre height
WW, WH = 640.0, 360.0           # WINDOW, centred on the sheet
BONE = 12.0
NB = int(SL / BONE)
R0, PITCH = 13.5, 1.5           # innermost wrap radius and winding pitch (mm)
U0 = 30.0                       # flat tail between the left rod and the roll at the start
LEDGE = 230.0
T_UN0, T_UN1 = 1050.0, 2200.0
T_SNAP = 2250.0
REVEAL = [2.35, 2.9]

root = L.start(CODE, DUR)
base = K.empty('E04_Base', root, (0, 0, L.TOP))

walnut = L.tiled(K.mat('E04_Walnut', tex='etika_walnut.jpg', normal='etika_walnut_n.jpg', normal_strength=0.6, rough=0.4,
                       clearcoat=0.4, clearcoat_rough=0.15), 0.5)
brass = L.tiled(K.mat('E04_Brass', color=K.srgb('#B4904F'), rough=0.28, metal=1.0, normal='etika_brushed_n.jpg',
                      normal_strength=0.25), 4)
sheet_f = K.mat('E04_SheetPrint', tex='etika_e04_sheet.jpg', rough=0.75, double=False)
sheet_b = L.tiled(K.mat('E04_SheetBack', color=K.srgb('#EADFC4'), rough=0.8, normal='etika_paper_n.jpg', normal_strength=0.4), 6)
ribbon = K.mat('E04_Ribbon', color=K.srgb('#8E1A1C'), rough=0.32, specular=0.6)
wax = K.mat('E04_Wax', tex='etika_e04_seal.jpg', normal='etika_e04_seal_n.jpg', normal_strength=1.0, rough=0.35)
cert = L.window_mat('etika_e04_window.jpg', rough=0.75)

# Display board --------------------------------------------------------------------------------------
bp = []
bp.append(L.wbox('E04_Plinth', (960, 280, 70), (0, 10, 35), [walnut, walnut], base, bevel=3.0, segs=2))
bp.append(L.wbox('E04_Board', (960, 26, 760), (0, 21, 70 + 380), [walnut, walnut], base, bevel=3.0, segs=2))
bp.append(L.wbox('E04_Cap', (990, 56, 26), (0, 18, 843), [walnut, walnut], base, bevel=4.0, segs=2))
bp.append(L.wbox('E04_Ledge', (960, 96, 18), (0, -40, LEDGE - 9), [walnut, walnut], base, bevel=2.5, segs=2))
bp.append(K.cyl('E04_LedgeRail', 3.5, 940, (0, -90, LEDGE - 4), axis='X', mat=brass, parent=base, segs=12, bevel=0.5))
for x in (-440, 440):
    bp.append(L.wbox(f'E04_Bracket{x}', (22, 70, 60), (x, -27, LEDGE - 48), [walnut, walnut], base, bevel=2.0, segs=1))
# left rod with finials and a top bracket
LR = Vector((-399, -2, 0))
bp.append(K.cyl('E04_LeftRod', 9, 560, (LR.x, LR.y, 520), mat=walnut, parent=base, segs=16, bevel=1.0))
for z, flip in ((LEDGE, 1), (812, -1)):
    prof = [(0.1, 0), (13, 0), (15, 3), (15, 7), (11, 11), (8, 14), (9.5, 17), (0.1, 18)]
    f = L.lathe(f'E04_LFinial{z}', prof, segs=16, mat=brass, parent=base, loc_mm=(LR.x, LR.y, z))
    if flip < 0:
        f.rotation_euler = (math.pi, 0, 0)
    L.sharp(f, 45)
    bp.append(f)
bp.append(K.box('E04_TopBracket', (16, 36, 8), (LR.x, 8, 800), brass, base, bevel=1.0, segs=1))
board = L.merge('E04_Stand', bp)

# Sheet: skinned strip ------------------------------------------------------------------------------
spec = [(f'S{k:02d}', (k * BONE, 0, 0), ((k + 1) * BONE, 0, 0), (0, 0, 1), f'S{k - 1:02d}' if k else None) for k in range(NB)]
arm = K.armature('E04_SheetRig', base, spec, loc_mm=(X0, 0, ZS))
SUB = 3
bm = bmesh.new()
uvl = bm.loops.layers.uv.verify()
cols = []                      # (s, front_bottom, front_top, back_bottom, back_top)
n = NB * SUB
for i in range(n + 1):
    s = SL * i / n
    vs = [bm.verts.new(mm((s, y, z))) for y, z in ((-0.2, -SH / 2), (-0.2, SH / 2), (0.2, -SH / 2), (0.2, SH / 2))]
    cols.append((s, *vs))
for i in range(n):
    s0, a0, b0, c0, d0 = cols[i]
    s1, a1, b1, c1, d1 = cols[i + 1]
    u0, u1 = s0 / SL, s1 / SL
    f = bm.faces.new((a0, a1, b1, b0))
    f.material_index = 0
    for l, uv in zip(f.loops, ((u0, 0), (u1, 0), (u1, 1), (u0, 1))):
        l[uvl].uv = uv
    f = bm.faces.new((c0, d0, d1, c1))
    f.material_index = 1
    for l, uv in zip(f.loops, ((u0, 0), (u0, 1), (u1, 1), (u1, 0))):
        l[uvl].uv = uv
for f in bm.faces:
    f.smooth = True
bm.verts.index_update()
vmeta = {}
for s, *vs in cols:
    for v in vs:
        vmeta[v.index] = s
sheet = K.obj_from_bm('E04_Sheet', bm, [sheet_f, sheet_b], base, (X0, 0, ZS), smooth=True, weighted=False)
for bn, *_ in spec:
    sheet.vertex_groups.new(name=bn)
for vi, s in vmeta.items():
    k = min(NB - 1, int(s / BONE))
    t = (s - k * BONE) / BONE
    if k == 0 or t >= 0.5:
        sheet.vertex_groups[f'S{k:02d}'].add([vi], 1.0, 'REPLACE')
    else:
        sheet.vertex_groups[f'S{k:02d}'].add([vi], 0.5 + t, 'REPLACE')
        sheet.vertex_groups[f'S{k - 1:02d}'].add([vi], 0.5 - t, 'REPLACE')
sheet.parent = arm
sheet.location = (0, 0, 0)
md = sheet.modifiers.new('arm', 'ARMATURE')
md.object = arm


def r_out(W):
    return math.sqrt(R0 ** 2 + W * PITCH / math.pi)


def thetas(U):
    """Absolute bone angles (about Z, 0 = +X, negative curls towards -Y) for unrolled length U."""
    Ro = r_out(SL - U)
    out = []
    for k in range(NB):
        a = max(0.0, k * BONE + BONE / 2 - U)
        R = math.sqrt(max(Ro ** 2 - a * PITCH / math.pi, R0 ** 2 * 0.98))
        out.append(-2 * math.pi * (Ro - R) / PITCH)
    return out


def fk(th):
    x, y = 0.0, 0.0
    for t in th:
        x += BONE * math.cos(t)
        y += BONE * math.sin(t)
    t = th[-1]
    return Vector((X0 + x + R0 * math.sin(t), y - R0 * math.cos(t))), t


FR = int(round(DUR * L.FPS))
U_of = lambda ms: U0 + (SL - U0) * K.ease((ms - T_UN0) / (T_UN1 - T_UN0), 'inout')
TH = [thetas(U_of(fr * 1000 / L.FPS)) for fr in range(FR + 1)]
idx = lambda ms: min(FR, int(round(ms * L.FPS / 1000)))
for k in range(NB):
    K.track('gate', arm, 'rotation_euler', (lambda kk: lambda ms: TH[idx(ms)][kk] - (TH[idx(ms)][kk - 1] if kk else 0.0))(k),
            D_MS, index=2, bone=f'S{k:02d}')

# Roll core with finials ----------------------------------------------------------------------------
core = K.empty('E04_Core', base, (0, 0, 0))
cp = [K.cyl('E04_CoreRod', 11.5, 560, (0, 0, ZS), mat=walnut, parent=core, segs=16, bevel=1.0)]
for z, flip in ((LEDGE, 1), (812, -1)):
    prof = [(0.1, 0), (17, 0), (20, 3), (20, 8), (15, 12), (11, 15), (13, 18), (0.1, 19)]
    f = L.lathe(f'E04_CFinial{z}', prof, segs=20, mat=brass, parent=core, loc_mm=(0, 0, z))
    if flip < 0:
        f.rotation_euler = (math.pi, 0, 0)
    L.sharp(f, 45)
    cp.append(f)
L.merge('E04_CorePart', cp)
CORE = [fk(th) for th in TH]
K.track('gate', core, 'location', lambda ms: (mm(CORE[idx(ms)][0].x), mm(CORE[idx(ms)][0].y), 0.0), D_MS)
K.track('gate', core, 'rotation_euler', lambda ms: CORE[idx(ms)][1], D_MS, index=2)

# Ribbon and seal -----------------------------------------------------------------------------------
C0 = CORE[0][0]
RR = r_out(SL - U0) + 1.2
rib = K.empty('E04_RibbonTie', base, (C0.x, C0.y, ZS))
rp = []
bm = bmesh.new()
prof = [(RR, -12), (RR + 1.0, -12), (RR + 1.0, 12), (RR, 12)]
vs = [bm.verts.new(mm((r, 0, z))) for r, z in prof]
es = [bm.edges.new((vs[i], vs[(i + 1) % 4])) for i in range(4)]
bm.faces.new(vs)
import mathutils
bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=mathutils.Matrix.Rotation(math.radians(15), 3, 'Z'))
bmesh.ops.spin(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), cent=(0, 0, 0), axis=(0, 0, 1),
               angle=math.radians(-210), steps=28, use_duplicate=False)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
K.box_uv(bm)
band = K.obj_from_bm('E04_Band', bm, ribbon, rib, (0, 0, 0))
rp.append(band)
rp.append(K.box('E04_Knot', (24, 9, 28), (0, -RR - 4, 0), ribbon, rib, bevel=3.0, segs=2))
for s in (-1, 1):
    pts = [(-11, 0), (11, 0), (11, -78), (0, -66), (-11, -78)]
    tail = K.prism(f'E04_Tail{s}', pts, 0.8, plane='XZ', loc_mm=(s * 6, -RR - 8.5, -6), mat=ribbon, parent=rib, bevel=0.2, segs=1)
    tail.rotation_euler = (0, math.radians(s * 14), 0)
    rp.append(tail)
L.merge('E04_Ribbon', rp)
halves = []
for s in (-1, 1):
    pv = K.empty(f'E04_SealPivot{s}', base, (C0.x + s * 0.8, C0.y - RR - 9 - 4, ZS))
    pts = [(s * 0.0, -22)] + [(s * 22 * math.sin(math.pi * i / 16) * (1 + 0.04 * math.sin(i * 2.3)),
                                -22 * math.cos(math.pi * i / 16)) for i in range(1, 16)] + [(0, 22)]
    h = K.prism(f'E04_SealHalf{s}', pts, 7, plane='XZ', loc_mm=(0, 0, 0), mat=wax, parent=pv, bevel=1.2, segs=2)
    L.uv_xform(h, lambda u, v: (0.5, 0.5))
    me = h.data
    uvd = me.uv_layers.active.data
    for p in me.polygons:
        for li in p.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co / K.S['F']
            uvd[li].uv = (0.5 + (co.x + s * 0.8) / 48, 0.5 + co.z / 48)
    halves.append(pv)

# Motion: seal splits and drops, ribbon slips forward and falls onto the ledge -----------------------------
for s, pv in zip((-1, 1), halves):
    y0, z0 = pv.location.y, pv.location.z
    K.track('gate', pv, 'rotation_euler', K.segs((250, 520, 0.0, math.radians(s * -32), 'out')), D_MS, index=2)
    K.track('gate', pv, 'rotation_euler', K.segs((520, 860, 0.0, math.radians(-90), 'in')), D_MS, index=0)
    K.track('gate', pv, 'location', K.segs((250, 520, pv.location.x, pv.location.x + mm(s * 14), 'out'),
                                           (520, 860, pv.location.x + mm(s * 14), pv.location.x + mm(s * 34), 'linear')),
            D_MS, index=0)
    K.track('gate', pv, 'location', K.segs((420, 860, y0, mm(-62), 'linear')), D_MS, index=1)
    K.track('gate', pv, 'location', K.segs((480, 860, z0, mm(LEDGE + 3.6), 'in'), (860, 960, mm(LEDGE + 3.6), mm(LEDGE + 3.6), 'linear')),
            D_MS, index=2)
ry0, rz0 = rib.location.y, rib.location.z
K.track('gate', rib, 'location', K.segs((560, 820, ry0, ry0 - mm(42), 'inout')), D_MS, index=1)
K.track('gate', rib, 'location', K.segs((700, 1050, rz0, mm(LEDGE + 12.5), 'in')), D_MS, index=2)
K.track('gate', rib, 'rotation_euler', K.segs((700, 1050, 0.0, math.radians(8), 'in')), D_MS, index=2)

# WINDOW: waits behind the board, then sits in front of the flat print --------------------------------
win = L.window(WW, WH, cert, parent=base, loc_mm=(0, 40, ZS))
snap = int(T_SNAP * L.FPS / 1000)
K.track('gate', win, 'location', lambda ms: mm(40.0) if ms < snap * 1000 / L.FPS else mm(-0.5), D_MS, index=1)

wc = Vector((0, -0.0005, (L.TOP + ZS) / 1000))
d = L.fit_distance(WW / 1000, WH / 1000)
pos = L.hermite([(0, L.ENTRY), (1000, Vector((-0.16, -1.38, 1.88))), (2100, Vector((0.03, -0.78, 1.78))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (1000, Vector((-0.30, 0.0, 1.70))), (2100, wc + Vector((0, 0.1, 0))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(WW / WH, 3),
          'motion': 'The wax seal on the rolled certificate splits and falls, the ribbon slips off onto the ledge, and '
                    'the roll travels sideways so the copyright certificate unrolls flat in front of the visitor.'}
L.export(CODE, extras)
L.check(DUR, skip_bounds=())
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        fr = [int(a) for a in L.ARGS[L.ARGS.index('--mid') + 1].split(',')]
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
