"""S01 Rekam Akademik: a walnut records cabinet in card-catalogue style.

Twelve card drawers above and four side drawers carry brass label holders with printed labels and brass knobs; the
large records drawer in the middle has its own label holder and two cup pulls. The records drawer slides out, a brass
cradle lifts the manila record folder of student P-17 out of it, the front cover swings down toward the camera, and the
camera settles on the figure box printed on the student record form (WINDOW).
Run: Blender --background --factory-startup --python galeri/blender/smki/s01.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S01', 3500
Z0 = TOP / 0.001
ATL = 400.0
PULL, RISE = 120.0, 520.0
T_DRAWER, T_LIFT, T_COVER = (0.25, 0.8), (0.75, 1.65), (1.6, 2.4)
COVER_OPEN = math.radians(115)
FOLDER_Y, FOLD_Z = -225.0, Z0 + 90.0
WIN_W, WIN_H, WIN_X, WIN_Z = 480.0, 270.0, 40.0, 165.0


def arect(x0, y0, x1, y1):
    return (x0 / ATL, 1 - y1 / ATL, x1 / ATL, 1 - y0 / ATL)


def front_faces(o):
    return [p.index for p in o.data.polygons if p.material_index == 0]


def holder(name, w, h, brass, parent, loc):
    return K.slab_holed(name, [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)],
                        [[(-w / 2 + 4, -h / 2 + 4), (w / 2 - 4, -h / 2 + 4), (w / 2 - 4, h / 2 - 3), (-w / 2 + 4, h / 2 - 3)]],
                        2.5, loc, [brass, brass, brass], parent, uv_box=(-w / 2, -h / 2, w / 2, h / 2))


def label(name, w, h, rect, atlas, parent, loc):
    p = C.plate_xz(name, w, h, 0.8, [atlas, atlas, atlas], parent, loc)
    C.quad_uv(p, rect, front_faces(p))
    return p


def build(root):
    walnut = C.walnut('S01_Walnut', rough=0.4)
    brass = C.brass('S01_Brass', rough=0.3)
    atlas = C.printed('S01_Labels', 'smki_s01_atlas.jpg', rough=0.7)
    manila = K.mat('S01_Manila', color=K.srgb('#D9BE86'), rough=0.85, normal=C.T('smki_paper_n.jpg'), normal_strength=0.3)
    sheet_m = C.printed('S01_Sheet', 'smki_s01_sheet.jpg', rough=0.8)
    win_m = C.printed('WINDOW', 'smki_s01_window.jpg', rough=0.8)

    cab = K.empty('Cabinet', root, (0, 0, 0))
    K.box('Plinth', (1180, 540, 60), (0, 0, Z0 + 30), walnut, cab, bevel=6, segs=2)
    foot = C.proto(K.cyl('Foot', 22, 14, (0, 0, 0), 'Z', brass, None, segs=14, bevel=2))
    for sx in (-1, 1):
        for sy in (-1, 1):
            C.inst('Foot', foot, (sx * 560, sy * 240, Z0 + 2), parent=cab)
    for sx in (-1, 1):
        K.box(f'Side{sx}', (30, 520, 840), (sx * 565, 0, Z0 + 480), walnut, cab, bevel=3, segs=1)
        K.box(f'Stile{sx}', (14, 10, 840), (sx * 553, -262, Z0 + 480), brass, cab, bevel=2, segs=1)
    K.box('Back', (1100, 20, 840), (0, 250, Z0 + 480), walnut, cab, bevel=2, segs=1)
    K.box('Top', (1210, 566, 32), (0, 0, Z0 + 916), walnut, cab, bevel=8, segs=2)
    K.box('TopBand', (1180, 540, 10), (0, 0, Z0 + 897), brass, cab, bevel=2, segs=1)
    K.box('Rail', (1100, 520, 16), (0, 0, Z0 + 592), walnut, cab, bevel=2, segs=1)
    K.box('Floor', (1100, 520, 16), (0, 0, Z0 + 68), walnut, cab, bevel=2, segs=1)
    for sx in (-1, 1):
        K.box(f'Divider{sx}', (16, 520, 500), (sx * 378, 0, Z0 + 330), walnut, cab, bevel=2, segs=1)
    knob = C.proto(K.cyl('Knob', 11, 16, (0, 0, 0), 'Y', brass, None, segs=14, bevel=4, r2_mm=8))
    rose = C.proto(K.cyl('Rose', 15, 3, (0, 0, 0), 'Y', brass, None, segs=16, bevel=1))
    hold_s = C.proto(holder('HolderS', 96, 32, brass, None, (0, 0, 0)))
    # twelve card drawers (3 rows x 4 columns) and four side drawers
    k = 0
    for r in range(3):
        z = Z0 + 842 - r * 96
        for c in range(4):
            x = -411 + c * 274
            K.box(f'Card{k}', (262, 22, 88), (x, -255, z), walnut, cab, bevel=3, segs=1)
            label(f'CardLabel{k}', 88, 24, arect((k % 4) * 90 + 1, (k // 4) * 26 + 1, (k % 4) * 90 + 89, (k // 4) * 26 + 25), atlas, cab, (x, -266.6, z + 14))
            C.inst(f'CardHolder{k}', hold_s, (x, -267.5, z + 14), parent=cab)
            C.inst(f'CardRose{k}', rose, (x, -267.0, z - 24), parent=cab)
            C.inst(f'CardKnob{k}', knob, (x, -275.0, z - 24), parent=cab)
            k += 1
    for sx in (-1, 1):
        for r in range(2):
            z = Z0 + 450 - r * 250
            x = sx * 465
            K.box(f'SideDrawer{k}', (160, 22, 240), (x, -255, z), walnut, cab, bevel=3, segs=1)
            label(f'SideLabel{k}', 88, 24, arect((k % 4) * 90 + 1, (k // 4) * 26 + 1, (k % 4) * 90 + 89, (k // 4) * 26 + 25), atlas, cab, (x, -266.6, z + 70))
            C.inst(f'SideHolder{k}', hold_s, (x, -267.5, z + 70), parent=cab)
            C.inst(f'SideRose{k}', rose, (x, -267.0, z), parent=cab)
            C.inst(f'SideKnob{k}', knob, (x, -275.0, z), parent=cab)
            k += 1
    C.merge('CabinetBody', C.kids(cab))

    # records drawer: front, box, label holder, cup pulls
    drw = K.empty('RecordDrawer', cab, (0, 0, 0))
    K.box('DFront', (740, 24, 496), (0, -255, Z0 + 322), walnut, drw, bevel=4, segs=2)
    K.box('DPanel', (660, 8, 400), (0, -268, Z0 + 310), walnut, drw, bevel=5, segs=1)
    for sx in (-1, 1):
        K.box(f'DSide{sx}', (16, 460, 440), (sx * 342, -13, Z0 + 310), walnut, drw, bevel=2, segs=1)
        K.prism(f'Cup{sx}', [(-46 + 92 * i / 12, -20 * math.sin(math.pi * i / 12)) for i in range(13)], 14, 'XZ', (sx * 210, -279, Z0 + 470), brass, drw, bevel=2, segs=1)
        K.box(f'CupPlate{sx}', (110, 3, 30), (sx * 210, -273.5, Z0 + 466), brass, drw, bevel=1, segs=1)
    K.box('DBack', (700, 16, 440), (0, 208, Z0 + 310), walnut, drw, bevel=2, segs=1)
    K.box('DBottom', (700, 460, 12), (0, -13, Z0 + 86), walnut, drw, bevel=2, segs=1)
    label('MainLabel', 160, 40, arect(0, 110, 160, 150), atlas, drw, (0, -272.6, Z0 + 510))
    holder('MainHolder', 170, 50, brass, drw, (0, -274.0, Z0 + 510))
    C.merge('DrawerBody', C.kids(drw))

    # folder on a brass cradle that rises out of the drawer
    lift = K.empty('Lift', drw, (0, FOLDER_Y, FOLD_Z))
    for sx in (-1, 1):
        K.cyl(f'Rod{sx}', 6, 400, (sx * 326, 6, -190), 'Z', brass, lift, segs=10, bevel=1)
    K.box('Cradle', (664, 16, 10), (0, 2, -7), brass, lift, bevel=2, segs=1)
    K.box('Spine', (624, 6, 6), (0, 0, -2), manila, lift, bevel=2.5, segs=1)
    back = C.plate_xz('BackLeaf', 620, 460, 1.2, [manila, manila, manila], lift, (0, 2.4, 230))
    tab = C.plate_xz('Tab', 150, 34, 1.2, [manila, manila, manila], lift, (180, 2.4, 476), r_mm=6)
    tl = label('TabLabel', 120, 25, arect(170, 110, 290, 135), atlas, lift, (180, 1.4, 478))
    C.merge('FolderBack', [o for o in C.kids(lift)])
    sheet = C.plate_xz('Sheet', 600, 440, 0.3, [sheet_m, sheet_m, sheet_m], lift, (0, 1.4, 230))
    win = C.window(WIN_W, WIN_H, win_m, lift, (WIN_X, 1.1, WIN_Z))
    cover = K.empty('Cover', lift, (0, -1.6, 0))
    cv = C.plate_xz('CoverLeaf', 620, 460, 1.2, [atlas, manila, manila], cover, (0, 0, 230))
    C.quad_uv(cv, arect(0, 160, 300, 380), front_faces(cv))
    return win, drw, lift, cover


def animate(drw, lift, cover):
    C.anim(drw, 'location', lambda t: (0, -mm(PULL) * C.ramp(t, *T_DRAWER, 'out'), 0), DUR)
    C.anim(lift, 'location', lambda t: (0, mm(FOLDER_Y), mm(FOLD_Z + RISE * C.ramp(t, *T_LIFT))), DUR)
    C.anim(cover, 'rotation_euler', lambda t: COVER_OPEN * K.spring(min(1, max(0, (t - T_COVER[0]) / (T_COVER[1] - T_COVER[0]))), 1.2), DUR, index=0)


def main():
    root = C.setup(CODE)
    win, drw, lift, cover = build(root)
    animate(drw, lift, cover)
    wc = Vector(mm((WIN_X, FOLDER_Y - PULL + 1.1, FOLD_Z + RISE + WIN_Z)))
    p_end, t_end, up_end = C.end_pose(wc, (0, -1, 0), (0, 0, 1), WIN_H)
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.2, (0.10, -1.36, 1.93), (0.0, -0.3, 1.74), (0, 0, 1)),
        (2.2, (0.06, -0.98, 2.01), tuple(wc), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.35, 2.9),
             'The records drawer slides out, a brass cradle lifts the manila record folder of student P-17 out of it, the '
             'cover swings down toward the camera, and the camera settles on the figure printed on the record form.')


main()
