"""S03 Annex A dan SoA: a black linen lever-arch binder on a walnut reading stand.

The binder starts closed. Its spine and front board swing open over two hinges, then five sheets turn over the two
nickel arch rings (the title page and the tab dividers A.5 Organisasi, A.6 Orang, A.7 Fisik, A.8 Teknologi). Each sheet
is a skinned strip: the root bone turns around the ring centre, so the punched holes ride the rings, and the outer bones
lag and straighten, so the sheet curls while it turns. The binder settles on the page Pernyataan Keberlakuan (SoA),
whose figure box is the WINDOW.
Run: Blender --background --factory-startup --python galeri/blender/smki/s03.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S03', 3600
Z0 = TOP / 0.001
BOOK = (0.0, 20.0, Z0 + 380.0)     # stand surface centre
TILT = math.radians(20)
XC, RR = 77.5, 37.5                 # ring centre x and radius (book space)
PX0, PW, PH = 100.0, 560.0, 390.0   # page spine edge, width, height
SEG, NX = 6, 24
T_COVER = (0.2, 0.85)
T_PAGE0, T_STEP, T_TURN = 0.8, 0.2, 0.62
WIN_W, WIN_H = 480.0, 270.0
WIN_C = (PX0 + 300.0, PH / 2 - 199.0)
BLOCK, HP = 20.0, 24.0             # paper block height, height of the straight ring posts
TAB_Y = [145.0, 55.0, -35.0, -125.0]
B_TAB_TOP, B_TAB_H = 700 / 1024, 76.8 / 1024


def slot(i):
    """Atlas slot i (2 columns x 3 rows of 512 x 341 px) as a UV rect."""
    c, r = i % 2, i // 2
    return (c * 0.5, 1 - (r + 1) * 341 / 1024, (c + 1) * 0.5, 1 - r * 341 / 1024)


def page(name, book, k, mats, front_rect, back_rect, back_slot, tab=None):
    """Skinned sheet. k is the turn order (0 turns first and lies on top). mats = [front, back]."""
    zr, zl = BLOCK + 1.0 + (4 - k) * 0.6, 3.5 + k * 0.6
    zp, h = (zr + zl) / 2, (zr - zl) / 2
    x0 = PX0 - XC
    seg = PW / SEG
    bones = [(f'{name}_0', (0, 0, 0), (x0, 0, h), (0, 0, 1), None)]
    for i in range(SEG):
        bones.append((f'{name}_{i + 1}', (x0 + i * seg, 0, h), (x0 + (i + 1) * seg, 0, h), (0, 0, 1), f'{name}_{i}'))
    arm = K.armature(name + '_Rig', book, bones, (XC, 0, zp))
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    t2 = 0.12

    def strip(s0, s1, n, y0, y1, uvf, slot_f, slot_b):
        top = [[bm.verts.new(mm((x0 + s0 + (s1 - s0) * i / n, y, h + t2))) for y in (y0, y1)] for i in range(n + 1)]
        bot = [[bm.verts.new(mm((x0 + s0 + (s1 - s0) * i / n, y, h - t2))) for y in (y0, y1)] for i in range(n + 1)]
        for i in range(n):
            s_a, s_b = s0 + (s1 - s0) * i / n, s0 + (s1 - s0) * (i + 1) / n
            f = bm.faces.new((top[i][0], top[i + 1][0], top[i + 1][1], top[i][1]))
            f.material_index = slot_f
            for l, (s, y) in zip(f.loops, ((s_a, y0), (s_b, y0), (s_b, y1), (s_a, y1))):
                l[uv].uv = uvf(s, y, False)
            g = bm.faces.new((bot[i][1], bot[i + 1][1], bot[i + 1][0], bot[i][0]))
            g.material_index = slot_b
            for l, (s, y) in zip(g.loops, ((s_a, y1), (s_b, y1), (s_b, y0), (s_a, y0))):
                l[uv].uv = uvf(s, y, True)

    def page_uv(s, y, back):
        r = back_rect if back else front_rect
        u = (1 - s / PW) if back else s / PW
        v = (y + PH / 2) / PH
        return (r[0] + (r[2] - r[0]) * u, r[1] + (r[3] - r[1]) * v)
    strip(0, PW, NX, -PH / 2, PH / 2, page_uv, 0, 1)
    if tab is not None:
        yc, ti = tab

        def tab_uv(s, y, back):
            # label text runs along the page edge; the back is mirrored so it reads correctly once the sheet lies left
            u = (y - (yc - 45)) / 90
            u = 1 - u if back else u
            return ((ti * 100 + u * 96) / 400, 1 - B_TAB_TOP - (s - PW) / 30 * B_TAB_H)
        strip(PW, PW + 30, 2, yc - 45, yc + 45, tab_uv, back_slot, back_slot)
    o = K.obj_from_bm(name, bm, mats, arm, (0, 0, 0), smooth=True, weighted=False)

    def weights(co):
        s = co.x - x0
        b = 1 + min(SEG - 1, max(0, int(s // seg)))
        t = (s - (b - 1) * seg) / seg
        if t < 0.25 and b > 1:
            w = 0.5 + t / 0.5
            return {f'{name}_{b}': w, f'{name}_{b - 1}': 1 - w}
        if t > 0.75 and b < SEG:
            w = 0.5 + (1 - t) / 0.5
            return {f'{name}_{b}': w, f'{name}_{b + 1}': 1 - w}
        return {f'{name}_{b}': 1.0}
    K.skin(o, arm, weights)
    return arm, [b[0] for b in bones]


def build(root):
    walnut = C.walnut('S03_Walnut', rough=0.4)
    brass = C.brass('S03_Brass', rough=0.3)
    nickel = C.flat('S03_Nickel', '#C9CCCC', rough=0.22, metal=1.0)
    linen = K.mat('S03_Linen', color=K.srgb('#1D1E21'), rough=0.85, normal=C.T('smki_paper_n.jpg'), normal_strength=0.8)
    C.mapping(linen, 2.0)
    pages_m = C.printed('S03_Pages', 'smki_s03_pages.jpg', rough=0.8)
    backs_m = C.printed('S03_Backs', 'smki_s03_backs.jpg', rough=0.8)
    soa_m = C.printed('S03_SoA', 'smki_s03_soa.jpg', rough=0.8)
    paper = C.flat('S03_PaperEdge', '#ECE9E0', rough=0.85)
    win_m = C.printed('WINDOW', 'smki_s03_window.jpg', rough=0.8)

    # walnut reading stand
    stand = K.empty('Stand', root, (0, 0, 0))
    K.box('StandBase', (980, 420, 50), (0, 40, Z0 + 25), walnut, stand, bevel=6, segs=2)
    under = lambda y: BOOK[2] + (y - BOOK[1]) * math.tan(TILT) - 28 / math.cos(TILT)
    for sx in (-1, 1):
        K.prism(f'Cheek{sx}', [(-130, Z0 + 50), (220, Z0 + 50), (220, under(220)), (-130, under(-130))], 40, 'YZ', (sx * 420, 0, 0), walnut, stand, bevel=4, segs=1)
    K.tube('Stretcher', [(-420, 30, Z0 + 140), (420, 30, Z0 + 140)], 9, brass, stand, segs=12)
    book = K.empty('Book', root, BOOK, (TILT, 0, 0))
    K.box('Desk', (1500, 480, 24), (0, 0, -16), walnut, book, bevel=5, segs=2)
    K.box('Ledge', (1500, 26, 26), (0, -253, -2), brass, book, bevel=4, segs=1)
    C.merge('StandBody', C.kids(stand) + [o for o in C.kids(book)])

    # back board, page block, SoA page, WINDOW, arch mechanism
    K.box('BackBoard', (680, 420, 4), (380, 0, -2), linen, book, bevel=1.2, segs=1)
    K.box('Block', (PW, PH, BLOCK), (PX0 + PW / 2, 0, BLOCK / 2), paper, book, bevel=0.8, segs=1)
    soa = C.sheet_xy('SoAPage', PW, PH, 0.25, [soa_m, paper, paper], book, (PX0 + PW / 2, 0, BLOCK + 0.2))
    win = C.window(WIN_W, WIN_H, win_m, book, (WIN_C[0], WIN_C[1], BLOCK + 0.5), (math.radians(-90), 0, 0))
    K.box('MechPlate', (54, 300, 3), (72, 0, 1.5), nickel, book, bevel=1, segs=1)
    for y in (-70, 70):
        arc = [(XC + RR, y, 3)] + [(XC + RR * math.cos(math.pi * i / 16), y, HP + RR * math.sin(math.pi * i / 16)) for i in range(17)] + [(XC - RR, y, 3)]
        K.tube(f'Ring{y}', arc, 3.0, nickel, book, segs=8)
    K.box('Lever', (12, 190, 6), (56, 0, 8), nickel, book, bevel=2, segs=1)
    K.cyl('LeverPivot', 7, 14, (56, 104, 8), 'Y', nickel, book, segs=12, bevel=1)
    K.box('LeverTab', (40, 30, 4), (36, -96, 14), nickel, book, bevel=1.5, segs=1)
    for y in (-150, 150):
        K.cyl(f'Rivet{y}', 5, 2, (72, y, 3.5), 'Z', nickel, book, segs=10, bevel=0.8)
    C.merge('BinderBack', [bpy.data.objects[n] for n in ('BackBoard', 'Block', 'MechPlate', 'Ring-70', 'Ring70', 'Lever', 'LeverPivot', 'LeverTab', 'Rivet-150', 'Rivet150')])

    # spine and front board on two hinges (closed at the start)
    spine = K.empty('Spine', book, (40, 0, 0))
    K.box('SpineBoard', (4, 420, 80), (-2, 0, 40), linen, spine, bevel=1.2, segs=1)
    front = K.empty('FrontHinge', spine, (0, 0, 80))
    K.box('FrontBoard', (680, 420, 4), (340, 0, 2), linen, front, bevel=1.2, segs=1)
    for y in (-206, 206):
        K.box(f'Edge{y}', (676, 3, 3), (340, y, 4.2), nickel, front, bevel=1, segs=1)
    cl = C.sheet_xy('CoverLabel', 250, 70, 0.4, [backs_m, paper, paper], front, (360, 60, 4.4))
    C.quad_uv(cl, (0, 1 - (700 + 110 * 2.56) / 1024, 250 / 400, 1 - (700 + 40 * 2.56) / 1024), [p.index for p in cl.data.polygons if p.material_index == 0])
    C.merge('FrontBody', C.kids(front))

    # five turning sheets: title page and four dividers
    sheets = [page('Title', book, 0, [pages_m, pages_m], slot(0), slot(1), 0)]
    for i in range(4):
        sheets.append(page(f'Div{i}', book, i + 1, [pages_m, backs_m], slot(2 + i), slot(i), 1, tab=(TAB_Y[i], i)))
    return win, spine, front, sheets


def animate(spine, front, sheets):
    C.anim(spine, 'rotation_euler', lambda t: -math.pi / 2 * C.ramp(t, *T_COVER), DUR, index=1)
    C.anim(front, 'rotation_euler', lambda t: -math.pi / 2 * C.ramp(t, T_COVER[0] + 0.05, T_COVER[1]), DUR, index=1)
    for k, (arm, names) in enumerate(sheets):
        t0 = T_PAGE0 + k * T_STEP
        C.anim(arm, 'rotation_euler', lambda t, t0=t0: math.pi * C.ramp(t, t0, t0 + T_TURN), DUR, index=0, bone=names[0])
        for j, bn in enumerate(names[1:]):
            beta = 0.16 * (0.6 + 0.4 * j / (SEG - 1))
            C.anim(arm, 'rotation_euler', lambda t, t0=t0, beta=beta: -beta * math.sin(math.pi * min(1, max(0, (t - t0) / T_TURN))) ** 1.3,
                   DUR, index=0, bone=bn)


def main():
    root = C.setup(CODE)
    win, spine, front, sheets = build(root)
    animate(spine, front, sheets)
    Mb = Matrix.Translation(mm(BOOK)) @ Matrix.Rotation(TILT, 4, 'X')
    wc = Mb @ mm(Vector((WIN_C[0], WIN_C[1], BLOCK + 0.5)))
    n = (Mb.to_3x3() @ Vector((0, 0, 1))).normalized()
    up = (Mb.to_3x3() @ Vector((0, 1, 0))).normalized()
    p_end, t_end, up_end = C.end_pose(wc, n, up, WIN_H)
    mid = Mb @ mm(Vector((0, 0, 0)))
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.1, (0.08, -1.38, 1.98), tuple(mid), (0, 0, 1)),
        (2.2, (0.37, -0.80, 2.02), tuple(wc), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.4, 2.95),
             'The lever-arch binder opens, the title page and the tab dividers A.5 to A.8 turn over the arch rings one '
             'after another with a curl, and the camera settles on the figure of the page Pernyataan Keberlakuan (SoA).')


main()
