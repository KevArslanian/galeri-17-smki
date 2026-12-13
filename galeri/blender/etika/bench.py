"""BENCH (garden stage of every Etika door): park bench with cast-iron side frames and bolted wooden slats, three
stacked hardcover books and a thick open book on a low walnut book rest; the spread is WINDOW.

Garden frame, not the room frame: Blender (x, y, z) = three (x, -z, y). The book starts closed; its front cover opens
together with the left half of the page block, three leaves turn (skinned, five bones each, curling as they go), and
the book rests open. WINDOW (790 x 478 mm, flat) waits inside the page block and steps above the pages once the last
leaf has landed; the leaves and blocks carry the same printed pages at lower resolution, so the swap is invisible.
CAM is the garden walk from taman.js: first frame at three (-1.4, 1.46, 8.1) looking at three (0.14, 1.33, 0.18),
around the tree to the bench, ending square to the spread 0.29 m above it.
Run: Blender -b --factory-startup -t 4 --python bench.py [-- --render] [-- --closeup 30,50,70]
"""
import math, os, sys
import bpy, bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'BENCH', 3.4
D_MS = DUR * 1000
SEAT = 641.5                        # seat top (mm)
BX, LEN = -340.0, 2330.0            # bench centre x, slat length
LEGX = (BX - 890.0, BX + 890.0)
STAND = 40.0                        # walnut book rest under the open book
BOOK = Vector((-217.0, -373.0, SEAT + STAND))
PW, PH = 395.0, 478.0               # one page
BOARD, BLOCK = 4.0, 36.0
AXIS = BOARD + BLOCK                # height of the page surface and of the cover hinge
LEAF_Z = AXIS + 0.9
WIN_Z = 723.0 - BOOK.z              # spread at three y = 0.723
T_OPEN0, T_OPEN1 = 1000.0, 1700.0
LEAVES = [(1550.0, 2000.0, 0.6), (1720.0, 2170.0, 0.4), (1890.0, 2340.0, 0.2)]
SNAP_FR = 72                        # WINDOW steps above the pages (2.40 s)
REVEAL = [2.6, 3.25]
NBL, BL = 5, PW / 5


def cell(i):
    """Page atlas cell i (4 x 2): 0 p8, 1 p9, 2 p10, 3 p11, 4 p12, 5 p13, 6 p14 (spread left), 7 p15 (spread right)."""
    c, r = i % 4, i // 4
    return (c * 0.25, 1 - (r + 1) * 0.5, (c + 1) * 0.25, 1 - r * 0.5)


def bsdf(m):
    return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')


def teximg(m, part):
    return next(n for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and part in n.image.name)


root = L.start(CODE, DUR)
g = K.empty('BENCH_Garden', root, (0, 0, 0))

wood = L.tiled(K.mat('BENCH_Wood', tex='etika_bench_wood.jpg', normal='etika_bench_wood_n.jpg', normal_strength=0.9,
                     rough=0.62), 0.6)
worn = L.tiled(K.mat('BENCH_WoodWorn', tex='etika_bench_wood.jpg', normal='etika_bench_wood_n.jpg', normal_strength=0.5,
                     rough=0.8), 0.6)
# texture x factor (MULTIPLY exports as baseColorFactor): faces toned down, worn edges paler and greyer
for m_, f_ in ((wood, '#C7A994'), (worn, '#FAEDE0')):
    mx = m_.node_tree.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'
    mx.inputs['Factor'].default_value = 1.0
    mx.inputs['B'].default_value = (*K.srgb(f_), 1)
    m_.node_tree.links.new(teximg(m_, 'wood.jpg').outputs['Color'], mx.inputs['A'])
    m_.node_tree.links.new(mx.outputs['Result'], bsdf(m_).inputs['Base Color'])
walnut = L.tiled(K.mat('BENCH_Walnut', tex='etika_walnut.jpg', normal='etika_walnut_n.jpg', normal_strength=0.6,
                       rough=0.45), 1.2)
iron = K.mat('BENCH_CastIron', color=K.srgb('#1E201F'), rough=0.6, metal=0.6)
bolt = K.mat('BENCH_Bolt', color=K.srgb('#8C8F8C'), rough=0.42, metal=1.0)
# BOOK_COVER: near-white cloth grain times a base factor; the gallery tints the factor per chapter
cover = L.tiled(K.mat('BOOK_COVER', color=K.srgb('#7A1C18'), tex='etika_bench_cloth.jpg', normal='etika_cloth_n.jpg',
                      normal_strength=0.8, rough=0.72), 5)
cm = cover.node_tree.nodes.new('ShaderNodeMix'); cm.data_type = 'RGBA'; cm.blend_type = 'MULTIPLY'
cm.inputs['Factor'].default_value = 1.0
cm.inputs['B'].default_value = (*K.srgb('#7A1C18'), 1)
cover.node_tree.links.new(teximg(cover, 'cloth.jpg').outputs['Color'], cm.inputs['A'])
cover.node_tree.links.new(cm.outputs['Result'], bsdf(cover).inputs['Base Color'])
gold = K.mat('BENCH_GoldTitle', tex='etika_bench_title.png', rough=0.3, metal=1.0, tex_alpha=True)
rnd = gold.node_tree.nodes.new('ShaderNodeMath'); rnd.operation = 'ROUND'   # glTF alphaMode MASK
gold.node_tree.links.new(teximg(gold, 'title').outputs['Alpha'], rnd.inputs[0])
gold.node_tree.links.new(rnd.outputs[0], bsdf(gold).inputs['Alpha'])
gold.surface_render_method = 'DITHERED'
goldp = K.mat('BENCH_Gold', color=K.srgb('#C99A4C'), rough=0.3, metal=1.0)
pages = K.mat('BENCH_Pages', tex='etika_bench_pages.jpg', rough=0.85)
edge = L.tiled(K.mat('BENCH_PageEdge', tex='etika_bench_pageedge.jpg', rough=0.9), 1, 12)
ribbon = K.mat('BENCH_Ribbon', color=K.srgb('#9E1A16'), rough=0.35, specular=0.6)
stack = K.mat('BENCH_StackBooks', tex='etika_bench_stack.jpg', normal='etika_cloth_n.jpg', normal_strength=0.6, rough=0.72)
spread = L.window_mat('etika_bench_window.jpg', rough=0.85)


def bar(name, pts, width, thick, x):
    """Flat cast bar along a polyline in the YZ plane (y, z in mm), extruded `thick` along X, centred on x."""
    P = [Vector(p) for p in pts]
    left, right = [], []
    for i in range(len(P)):
        d0 = (P[i] - P[i - 1]).normalized() if i else (P[1] - P[0]).normalized()
        d1 = (P[i + 1] - P[i]).normalized() if i < len(P) - 1 else d0
        t = (d0 + d1).normalized()
        n = Vector((-t.y, t.x))
        s = width / 2 / max(0.35, n.dot(Vector((-d0.y, d0.x))))
        left.append(P[i] + n * s)
        right.append(P[i] - n * s)
    outline = [tuple(v) for v in left] + [tuple(v) for v in reversed(right)]
    return K.prism(name, outline, thick, plane='YZ', loc_mm=(x, 0, 0), mat=iron, parent=g, bevel=3.0, segs=1)


# Cast-iron side frames: front leg, seat rail, rear leg rising into the back support, braces, foot pads
fp = []
for k, x in enumerate(LEGX):
    fp.append(bar(f'BENCH_FrontLeg{k}', [(-600, 14), (-612, 140), (-628, 360), (-640, 585)], 52, 34, x))
    fp.append(bar(f'BENCH_Rail{k}', [(-700, 582), (-300, 590), (70, 592)], 36, 30, x))
    fp.append(bar(f'BENCH_RearLeg{k}', [(70, 14), (52, 220), (40, 430), (50, 600), (72, 862), (96, 1011), (118, 1160),
                                         (124, 1225)], 48, 34, x))
    fp.append(bar(f'BENCH_Brace{k}', [(-612, 150), (-300, 255), (48, 170)], 28, 24, x))
    fp.append(bar(f'BENCH_Strut{k}', [(-300, 250), (-300, 578)], 24, 22, x))
    for y in (-600, 70):
        fp.append(K.box(f'BENCH_Pad{k}{y}', (62, 120, 14), (x, y, 7), iron, g, bevel=3.0, segs=1))
    fp.append(L.lathe(f'BENCH_Finial{k}', [(0.1, 0), (22, 0), (26, 6), (20, 16), (9, 24), (0.1, 26)], segs=16, mat=iron,
                      parent=g, loc_mm=(x, 124, 1218)))
frame = L.merge('BENCH_IronFrames', fp)
L.sharp(frame, 40)

# Slats (three positions from taman.js) with worn edges and carriage bolts into the frames
sp = []
for j in range(6):
    y = 25 - 132 * j
    s = L.wbox(f'BENCH_Seat{j}', (LEN, 112, 40), (BX, y, SEAT - 20), [wood, worn], g, bevel=5.0, segs=2)
    L.uv_xform(s, lambda u, v, o=j * 0.37: (u + o, v + o * 1.7))
    sp.append(s)
    for x in LEGX:
        sp.append(L.screw(f'BENCH_SB{j}{x}', (x, y, SEAT), '+Z', r=8, mat=bolt, parent=g, segs=10))
for j in range(3):
    y, z = 32 + 23 * j, 862 + 149 * j
    s = L.wbox(f'BENCH_Back{j}', (LEN, 30, 118), (BX, y, z), [wood, worn], g, bevel=5.0, segs=2)
    s.rotation_euler = (-0.16, 0, 0)
    L.uv_xform(s, lambda u, v, o=j * 0.53 + 0.2: (u + o, v + o * 1.3))
    sp.append(s)
    for x in LEGX:
        sp.append(L.screw(f'BENCH_BB{j}{x}', (x, y - 15.2, z), '-Y', r=8, mat=bolt, parent=g, segs=10))
L.merge('BENCH_Slats', sp)

# Three stacked hardcovers, spines facing the path
SPINE = [(0, 1 - (i + 1) * 74 / 512, 1, 1 - i * 74 / 512) for i in range(3)]
SWATCH = [(i / 3 + 0.02, 0.02, (i + 1) / 3 - 0.02, 1 - 222 / 512 - 0.02) for i in range(3)]
bk = []
z = SEAT
for i, (dx, rot) in enumerate(((0.0, 0.03), (18.0, -0.05), (-12.0, 0.02))):
    e = K.empty(f'BENCH_Stack{i}', g, (-1090 + dx, -265, z))
    e.rotation_euler = (0, 0, rot)
    parts = []
    for zz in (2.0, 70.0):
        c_ = K.box(f'BENCH_SC{i}{zz}', (432, 365, 4), (0, 0, zz), stack, e, bevel=1.2, segs=1)
        L.uv_xform(c_, lambda u, v: (0.5 + u * 0.08, 0.5 + v * 0.08))
        L.atlas(c_, SWATCH[i])
        parts.append(c_)
    parts.append(K.box(f'BENCH_SBlock{i}', (420, 352, 64), (0, -2, 36), edge, e, bevel=2.0, segs=1))
    spn = K.slab(f'BENCH_Spine{i}', [(-216, -36), (216, -36), (216, 36), (-216, 36)], 3, plane='XZ', loc_mm=(0, -183.5, 36),
                 mats=[stack, stack, stack], parent=e, bevel=1.0)
    L.atlas(spn, SPINE[i], slot=0)
    for sl in (1, 2):
        L.uv_xform(spn, lambda u, v, a=SWATCH[i]: ((a[0] + a[2]) / 2, (a[1] + a[3]) / 2), slot=sl)
    parts.append(spn)
    bk.append(L.merge(f'BENCH_StackBook{i}', parts))
    z += 74

# Walnut book rest and the open book -----------------------------------------------------------------------
rest = L.wbox('BENCH_BookRest', (2 * PW + 70, PH + 64, STAND - 6), (BOOK.x, BOOK.y, SEAT + 6 + (STAND - 6) / 2),
              [walnut, walnut], g, bevel=4.0, segs=2)
rp = [rest]
for sx in (-1, 1):
    for sy in (-1, 1):
        rp.append(K.cyl(f'BENCH_RestFoot{sx}{sy}', 16, 6, (BOOK.x + sx * (PW - 10), BOOK.y + sy * (PH / 2 - 10), SEAT + 3),
                        mat=iron, parent=g, segs=12, bevel=1.0))
L.merge('BENCH_Rest', rp)
book = K.empty('BENCH_Book', g, tuple(BOOK))


def block(name, x0, x1, top_cell, parent, z0, z1):
    """Page block: printed top face (atlas cell), striped page-edge sides, soft edges."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=mm((x1 - x0, PH, z1 - z0)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=mm(((x0 + x1) / 2, 0, (z0 + z1) / 2)), verts=bm.verts)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=mm(2.5), segments=2, profile=0.5, affect='EDGES', clamp_overlap=True)
    uvl = bm.loops.layers.uv.verify()
    u0, v0, u1, v1 = top_cell
    for f in bm.faces:
        n = f.normal
        top = n.z > 0.99
        f.material_index = 0 if top else 1
        for l in f.loops:
            co = l.vert.co / K.S['F']
            if top:
                l[uvl].uv = (u0 + (co.x - x0) / (x1 - x0) * (u1 - u0), v0 + (co.y + PH / 2) / PH * (v1 - v0))
            elif abs(n.y) > 0.5:
                l[uvl].uv = (co.x / 100, co.z / 100)
            else:
                l[uvl].uv = (co.y / 100, co.z / 100)
    return L.sharp(K.obj_from_bm(name, bm, [pages, edge], parent, (0, 0, 0), smooth=True, weighted=False), 50)


bp = [K.box('BENCH_BackBoard', (PW + 9, PH + 12, BOARD), (PW / 2 + 2, 0, BOARD / 2), cover, book, bevel=1.2, segs=2)]
bp.append(block('BENCH_RightBlock', 2, PW, cell(7), book, BOARD, AXIS))
# ribbon: from under the leaves, out of the tail, over the book rest and onto the seat
path = [(4, 100, AXIS + 0.15), (4, -PH / 2 + 2, AXIS + 0.15), (4, -PH / 2 - 4, AXIS - 6), (5, -PH / 2 - 8, 18),
        (6, -PH / 2 - 11, 0.8), (7, -PH / 2 - 24, 0.8), (8, -PH / 2 - 30, -2), (9, -PH / 2 - 33, -18),
        (10, -PH / 2 - 35, -STAND + 0.8), (12, -PH / 2 - 75, -STAND + 0.8)]
rb = bmesh.new()
rows = [(rb.verts.new(mm((p[0] - 7, p[1], p[2]))), rb.verts.new(mm((p[0] + 7, p[1], p[2])))) for p in path]
tip = rb.verts.new(mm((path[-1][0], path[-1][1] + 9, path[-1][2])))
for i in range(len(rows) - 1):
    rb.faces.new((rows[i][0], rows[i + 1][0], rows[i + 1][1], rows[i][1]))
rb.faces.new((rows[-1][0], tip, rows[-1][1]))
ext = bmesh.ops.extrude_face_region(rb, geom=list(rb.faces))
bmesh.ops.translate(rb, vec=mm((0, 0, -0.5)), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
bmesh.ops.recalc_face_normals(rb, faces=rb.faces)
K.box_uv(rb)
bp.append(K.obj_from_bm('BENCH_RibbonStrip', rb, ribbon, book, (0, 0, 0), smooth=False))
L.merge('BENCH_BookRight', bp)

# left half (front board, left block, gold title) is built open and hinged on the page surface at the fold
lh = K.empty('BENCH_LeftHalf', book, (0, 0, AXIS))
lp = [K.box('BENCH_FrontBoard', (PW + 9, PH + 12, BOARD), (-(PW / 2 + 2), 0, BOARD / 2 - AXIS), cover, lh, bevel=1.2, segs=2)]
lp.append(block('BENCH_LeftBlock', -PW, -2, cell(0), lh, BOARD - AXIS, 0.0))
title = K.slab('BENCH_Title', [(-PW - 6, -PH / 2 - 6), (-3, -PH / 2 - 6), (-3, PH / 2 + 6), (-PW - 6, PH / 2 + 6)], 0.2,
               plane='XY', loc_mm=(0, 0, -AXIS - 0.2), mats=[gold, gold, gold], parent=lh)
me = title.data
uvd = me.uv_layers.active.data
for p in me.polygons:
    for li in p.loop_indices:
        co = me.vertices[me.loops[li].vertex_index].co / K.S['F']
        uvd[li].uv = ((-co.x - 3) / (PW + 3), (co.y + PH / 2 + 6) / (PH + 12))
lp.append(title)
L.merge('BENCH_BookLeft', lp)
# spine cloth: hinged at the bottom of the fold, turns at half the rate of the cover
spn_e = K.empty('BENCH_SpineHinge', book, (0, 0, 0))
spn = [K.box('BENCH_SpineCloth', (2 * AXIS, PH + 12, 3.0), (-AXIS, 0, -1.6), cover, spn_e, bevel=1.0, segs=1)]
for k in range(4):
    spn.append(K.box(f'BENCH_SpineBand{k}', (2 * AXIS - 8, 6, 1.0), (-AXIS, -150 + k * 100, -3.4), goldp, spn_e, bevel=0.3, segs=1))
L.merge('BENCH_Spine', spn)

# leaves: thin printed sheets skinned to five bones from the fold outwards, rest pose flat on the right
leaf_rigs = []
for i, (t0, t1, dz) in enumerate(LEAVES):
    spec = [(f'L{i}_{k}', (k * BL, 0, 0), ((k + 1) * BL, 0, 0), (0, 1, 0), f'L{i}_{k - 1}' if k else None) for k in range(NBL)]
    arm = K.armature(f'BENCH_Leaf{i}Rig', book, spec, loc_mm=(2, 0, LEAF_Z))
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.verify()
    n = NBL * 4
    xs = [PW * j / n for j in range(n + 1)]
    top = [[bm.verts.new(mm((x, -PH / 2 + PH * a / 4, dz + 0.12))) for x in xs] for a in range(5)]
    bot = [[bm.verts.new(mm((x, -PH / 2 + PH * a / 4, dz - 0.12))) for x in xs] for a in range(5)]
    fc, bc = cell(1 + 2 * i), cell(2 + 2 * i)
    for a in range(4):
        for b in range(n):
            f = bm.faces.new((top[a][b], top[a][b + 1], top[a + 1][b + 1], top[a + 1][b]))
            for l, (ii, jj) in zip(f.loops, ((b, a), (b + 1, a), (b + 1, a + 1), (b, a + 1))):
                l[uvl].uv = (fc[0] + xs[ii] / PW * (fc[2] - fc[0]), fc[1] + jj / 4 * (fc[3] - fc[1]))
            f = bm.faces.new((bot[a][b], bot[a + 1][b], bot[a + 1][b + 1], bot[a][b + 1]))
            for l, (ii, jj) in zip(f.loops, ((b, a), (b, a + 1), (b + 1, a + 1), (b + 1, a))):
                l[uvl].uv = (bc[0] + (1 - xs[ii] / PW) * (bc[2] - bc[0]), bc[1] + jj / 4 * (bc[3] - bc[1]))
    leaf = K.obj_from_bm(f'BENCH_Leaf{i}', bm, pages, book, (2, 0, LEAF_Z), smooth=True, weighted=False)

    def weights(co, i=i):
        k = min(NBL - 1, int(co.x / BL))
        t = (co.x - k * BL) / BL
        if k == 0 or t >= 0.5:
            return {f'L{i}_{k}': 1.0}
        return {f'L{i}_{k}': 0.5 + t, f'L{i}_{k - 1}': 0.5 - t}
    K.skin(leaf, arm, weights)
    leaf_rigs.append((i, arm, t0, t1))

win = L.window(2 * PW, PH, spread, parent=book, loc_mm=(0, 0, WIN_Z), plane='XY')

# Motion ----------------------------------------------------------------------------------------------------
opn = lambda ms: K.ease((ms - T_OPEN0) / (T_OPEN1 - T_OPEN0), 'inout')
K.track('gate', lh, 'rotation_euler', lambda ms: math.pi * (1 - opn(ms)), D_MS, index=1)
K.track('gate', spn_e, 'rotation_euler', lambda ms: math.pi / 2 * (1 - opn(ms)), D_MS, index=1)


def leaf_angle(ms, t0, t1, k):
    """Angle of bone k from +X towards +Z: 0 flat right, pi flat left. Outer bones lag, so the leaf curls as it turns."""
    if k < 0:
        return 0.0
    p = (ms - t0) / (t1 - t0)
    lag = 0.16 * k / (NBL - 1)
    return math.pi * K.ease((p - lag) / (1 - 0.16), 'inout')


for i, arm, t0, t1 in leaf_rigs:
    for k in range(NBL):
        fn = (lambda kk, a, b: lambda ms: -(leaf_angle(ms, a, b, kk) - leaf_angle(ms, a, b, kk - 1)))(k, t0, t1)
        K.track('gate', arm, 'rotation_euler', fn, D_MS, index=2, bone=f'L{i}_{k}')

shown = lambda ms: ms >= SNAP_FR * 1000 / L.FPS - 1
K.track('gate', win, 'scale', lambda ms: (1.0, 1.0, 1.0) if shown(ms) else (0.002, 0.002, 0.002), D_MS)
K.track('gate', win, 'location', lambda ms: mm(WIN_Z) if shown(ms) else mm(20.0), D_MS, index=2)

# Camera: the taman.js garden walk (converted), then down onto the spread -------------------------------------
T2B = lambda x, y, z: Vector((x, -z, y))
P3 = [(-1.4, 1.46, 8.1), (-1.03, 1.62, 7.03), (-.39, 1.65, 5.71), (.22, 1.52, 4.21), (.404, 1.38, 2.73), (.06, 1.251, 1.44),
      (-.194, 1.155, .553)]
A3 = [(.14, 1.33, .18), (.53, 1.7, .01), (.68, 2.02, -.25), (.387, 1.54, -.16), (.014, 1.06, .27), (-.178, .784, .357)]
wc = mm(BOOK) + Vector((0, 0, mm(WIN_Z)))
P = [T2B(*p) for p in P3] + [wc + Vector((0, 0, 0.29))]
A = [T2B(*a) for a in A3] + [wc, wc]
arc = [0.0]
for i in range(1, len(P)):
    arc.append(arc[-1] + (P[i] - P[i - 1]).length)


def inv_ease(s):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if 3 * m * m - 2 * m ** 3 < s else (lo, m)
    return (lo + hi) / 2


ts = [D_MS * inv_ease(a / arc[-1]) for a in arc]
pos = L.hermite(list(zip(ts, P)))
aim = L.hermite(list(zip(ts, A)))


def up(ms):
    f = (aim(ms) - pos(ms)).normalized()
    pitch = math.degrees(math.asin(max(-1.0, min(1.0, f.z))))
    w = K.ease((-pitch - 45) / 40, 'inout')
    return (Vector((0, 0, 1)) * (1 - w) + Vector((0, 1, 0)) * w).normalized()


cam = L.camera(root, pos, aim, D_MS, up_fn=up)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(2 * PW / PH, 3), 'frame': 'garden',
          'motion': 'The camera walks around the tree to the bench while the book on it opens, three pages turn, and it '
                    'ends square above the open spread.'}
L.export(CODE, extras, bench=True)
L.check(DUR, bench=True)
L.window_report()


def garden_set():
    """Render-only stand-ins for the browser garden: ground, the tree, sky and sun."""
    coll = bpy.data.collections.new('ReviewGarden')
    bpy.context.scene.collection.children.link(coll)

    def m(name, col, rough=0.9):
        mt = bpy.data.materials.new(name)
        mt.use_nodes = True
        b = bsdf(mt)
        b.inputs['Base Color'].default_value = (*col, 1)
        b.inputs['Roughness'].default_value = rough
        return mt
    L._cube('rv_ground', (30, 30, 0.02), (0, 0, -0.01), m('rv_grass', K.srgb('#6b5a2a')), coll)
    L._disc('rv_trunk', 0.3, 3.2, (1.26, 0.42, 1.6), m('rv_bark', K.srgb('#3a2a1e')), coll, segs=24)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=2.2)
    me = bpy.data.meshes.new('rv_crown')
    bm.to_mesh(me)
    bm.free()
    crown = bpy.data.objects.new('rv_crown', me)
    crown.location = (1.1, 0.5, 4.3)
    me.materials.append(m('rv_leaves', K.srgb('#c0601e')))
    coll.objects.link(crown)
    sc = bpy.context.scene
    w = sc.world or bpy.data.worlds.new('rv_world')
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value = (0.62, 0.66, 0.70, 1)
    bg.inputs['Strength'].default_value = 0.9
    sun = bpy.data.lights.new('rv_sun', 'SUN')
    sun.energy, sun.color, sun.angle = 3.0, (1, 0.9, 0.78), math.radians(6)
    so = bpy.data.objects.new('rv_sun', sun)
    so.rotation_euler = (math.radians(50), 0, math.radians(-30))
    coll.objects.link(so)


if '--render' in L.ARGS:
    frs = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        frs = [int(a) for a in L.ARGS[L.ARGS.index('--mid') + 1].split(',')]
    L.render_stills(CODE, frs, os.path.join(L.SCRATCH, 'dest_room.png'), room=False, extra_setup=garden_set)
if '--closeup' in L.ARGS:
    garden_set()
    cd = bpy.data.cameras.new('rv_close')
    cd.lens = 35
    co = bpy.data.objects.new('rv_close', cd)
    bpy.context.scene.collection.objects.link(co)
    co.location = mm(BOOK) + Vector((0.35, -1.05, 0.55))
    co.rotation_euler = (mm(BOOK) + Vector((0, 0, 0.05)) - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc = bpy.context.scene
    sc.camera = co
    sc.render.engine = 'BLENDER_EEVEE'
    sc.eevee.taa_render_samples = 32
    sc.render.resolution_x, sc.render.resolution_y = 960, 540
    sc.view_settings.view_transform = 'AgX'
    for fr in [int(a) for a in L.ARGS[L.ARGS.index('--closeup') + 1].split(',')]:
        sc.frame_set(fr)
        sc.render.filepath = os.path.join(L.SCRATCH, f'bench_close_{fr}.png')
        bpy.ops.render.render(write_still=True)
        print('RENDERED', sc.render.filepath)
