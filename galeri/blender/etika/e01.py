"""E01 Pengantar Etika: dressing-table mirror in a walnut frame with brass corners on a tilting stand.

The stand turns on its turntable from the left to face the camera while the mirror tilts up from leaning back; the
glass (WINDOW, 640 x 360 mm) shows a soft baked reflection of the door wall until the reveal.
Run: Blender -b --factory-startup -t 4 --python galeri/blender/etika/e01.py [-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E01', 2.8
D_MS = DUR * 1000
GW, GH = 640.0, 360.0           # glass
PIV = 564.0                     # tilt axis above the podium top
FW = 45.0                       # frame moulding width
REVEAL = [1.8, 2.5]

root = L.start(CODE, DUR)
base = K.empty('E01_Base', root, (0, 0, L.TOP))

walnut = L.tiled(K.mat('E01_Walnut', tex='etika_walnut.jpg', normal='etika_walnut_n.jpg', normal_strength=0.6,
                       rough=0.38, clearcoat=0.5, clearcoat_rough=0.12), 0.5)
brass = L.tiled(K.mat('E01_Brass', color=K.srgb('#B4904F'), rough=0.26, metal=1.0, normal='etika_brushed_n.jpg',
                      normal_strength=0.25), 4)
black = K.mat('E01_Black', color=K.srgb('#161514'), rough=0.55)
board = K.mat('E01_Backboard', color=K.srgb('#3E2A1E'), rough=0.85)
plaque = K.mat('E01_Plaque', tex='etika_e01_atlas.jpg', rough=0.3, metal=1.0)
label = K.mat('E01_Label', tex='etika_e01_atlas.jpg', rough=0.75)
glass = L.window_mat('etika_e01_window.jpg', rough=0.08)

# Turntable foot (static) ---------------------------------------------------------------------------
foot = L.lathe('E01_Foot', [(0.1, 0), (215, 0), (218, 3), (218, 14), (205, 18), (190, 20), (0.1, 20)], segs=48, mat=black,
               parent=base)
ring = L.lathe('E01_Ring', [(192, 19.5), (206, 19.5), (206, 22), (192, 22)], segs=48, mat=brass, parent=base)
L.sharp(foot, 30); L.sharp(ring, 30)

swivel = K.empty('E01_Swivel', base, (0, 0, 22))
# Plinth with two drawers and the brass plaque
plinth = L.wbox('E01_Plinth', (880, 250, 66), (0, 0, 33), [walnut, walnut], swivel, bevel=3.0, segs=2, pivot=(0, 0, -1))
top = L.wbox('E01_PlinthTop', (900, 266, 10), (0, 0, 71), [walnut, walnut], swivel, bevel=2.5, segs=2, pivot=(0, 0, -1))
parts = [plinth, top]
for s in (-1, 1):
    x = s * 250
    parts.append(L.wbox(f'E01_Drawer{s}', (300, 6, 44), (x, -126, 33), [walnut, walnut], swivel, bevel=1.5, segs=2))
    k = L.lathe(f'E01_Knob{s}', [(0.1, 0), (5, 0), (4, 5), (8, 10), (8.5, 13), (6, 16), (0.1, 16.5)], segs=16, mat=brass,
                parent=swivel, loc_mm=(x, -129, 33))
    k.rotation_euler = (math.pi / 2, 0, 0)
    L.sharp(k, 50)
    parts.append(k)
pl = K.slab('E01_PlaqueSlab', [(-80, -12), (80, -12), (80, 12), (-80, 12)], 1.4, plane='XZ', loc_mm=(0, -125.9, 34),
            mats=[plaque, brass, brass], parent=swivel, bevel=0.4)
L.atlas(pl, (0, 0.7, 1, 1), slot=0)
for x in (-74, 74):
    parts.append(L.screw(f'E01_PlScrew{x}', (x, -126.7, 34), '-Y', r=2.2, mat=brass, parent=swivel, segs=10))

# Turned posts with pivot knobs
POSTX = 392.0
for s in (-1, 1):
    x = s * POSTX
    prof = [(0.1, 76), (26, 76), (26, 84), (20, 90), (16, 104), (19, 116), (14, 128), (12, 200), (13.5, 300), (12, 420),
            (16, 470), (19, 520), (19, 600), (15, 616), (17, 628), (10, 646), (6, 664), (0.1, 668)]
    post = L.lathe(f'E01_Post{s}', prof, segs=20, mat=walnut, parent=swivel, loc_mm=(x, 0, 0), uvr=100)
    L.uv_swap(post)
    L.sharp(post, 45)
    parts.append(post)
    kn = L.lathe(f'E01_Pivot{s}', [(0.1, 0), (13, 0), (14, 3), (14, 8), (10, 12), (8, 18), (9, 22), (6, 26), (0.1, 27)],
                 segs=20, mat=brass, parent=swivel, loc_mm=(x + s * 18, 0, PIV))
    kn.rotation_euler = (0, s * math.pi / 2, 0)
    L.sharp(kn, 45)
    parts.append(kn)
stand = L.merge('E01_Stand', parts)

# Mirror on its tilt axis ---------------------------------------------------------------------------
tilt = K.empty('E01_Tilt', swivel, (0, 0, PIV))
mparts = []
a, b = GW / 2, GH / 2
prof = [(0, 12), (0, -9), (3, -12), (8, -15), (14, -16), (22, -18), (32, -21), (38, -20.5), (42, -18), (45, -14),
        (45, 12)]
frame = L.moulding('E01_Frame', a, b, prof, mat=walnut, parent=tilt)
mparts.append(frame)
slip = L.moulding('E01_Slip', a, b, [(-0.5, -8), (-0.5, -11.5), (2.5, -11.5), (2.5, -8)], mat=brass, parent=tilt)
mparts.append(slip)
back = L.wbox('E01_Back', (2 * a + 70, 4, 2 * b + 70), (0, 13.5, 0), [board, board], tilt, bevel=1.0, segs=1)
mparts.append(back)
lab = K.slab('E01_LabelSlab', [(-60, -25), (60, -25), (60, 25), (-60, 25)], 0.3, plane='XZ', loc_mm=(0, 15.7, -60),
             mats=[label, label, label], parent=tilt)
lab.rotation_euler = (0, 0, math.pi)          # front of the slab faces +Y (the back of the mirror)
L.atlas(lab, (20 / 160, 0.025, 140 / 160, 0.65), slot=0)
mparts.append(lab)
# brass corner plates with two screws each
OA, OB = a + FW, b + FW
for sx in (-1, 1):
    for sz in (-1, 1):
        cx, cz = sx * OA, sz * OB
        L_ = 64.0
        w = 15.0
        pts = [(0, 0), (L_, 0), (L_, w), (w, w), (w, L_), (0, L_)]
        pts = [(cx - sx * p[0], cz - sz * p[1]) for p in pts]
        if sx * sz < 0:
            pts = pts[::-1]
        c = K.prism(f'E01_Corner{sx}{sz}', pts, 1.4, plane='XZ', loc_mm=(0, -21.4, 0), mat=brass, parent=tilt, bevel=0.5,
                    segs=1)
        mparts.append(c)
        for (px, pz) in ((cx - sx * 45, cz - sz * 7.5), (cx - sx * 7.5, cz - sz * 45)):
            mparts.append(L.screw(f'E01_CScrew{sx}{sz}{px}', (px, -22.1, pz), '-Y', r=2.6, mat=brass, parent=tilt, segs=10))
# pivot bosses on the frame sides
for s in (-1, 1):
    mparts.append(K.cyl(f'E01_Boss{s}', 12, 8, (s * (OA + 3), 0, 0), axis='X', mat=brass, parent=tilt, segs=20, bevel=1.0))
mirror = L.merge('E01_Mirror', mparts)
win = L.window(GW, GH, glass, parent=tilt, loc_mm=(0, -9.2, 0))

# Motion --------------------------------------------------------------------------------------------
swing = K.segs((120, 1450, -math.radians(70), math.radians(2.5), 'inout'),
               (1450, 1800, math.radians(2.5), 0.0, 'inout'))
K.track('gate', swivel, 'rotation_euler', swing, D_MS, index=2)
lean = K.segs((450, 1500, -math.radians(30), math.radians(1.5), 'inout'),
              (1500, 1800, math.radians(1.5), 0.0, 'inout'))
K.track('gate', tilt, 'rotation_euler', lean, D_MS, index=0)

wc = Vector((0, -0.0092, (L.TOP + 22 + PIV) / 1000))
d = L.fit_distance(GW / 1000, GH / 1000)
pos = L.hermite([(0, L.ENTRY), (900, Vector((0.10, -1.58, 1.93))), (1800, Vector((0.03, -0.86, 1.84))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (900, Vector((0.0, 0.2, 1.80))), (1800, wc + Vector((0, 0.1, 0))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(GW / GH, 3),
          'motion': 'The mirror stand turns on its brass turntable to face the visitor while the glass tilts up from '
                    'leaning back, and the camera walks up into the soft reflection.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
