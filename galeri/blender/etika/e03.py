"""E03 Etika Organisasi: a tri-fold presentation board on a small oak display table.

Closed, the two wings lie folded over the centre panel and show the cover; they swing outward on two brass butt
hinges each and stop angled 30 degrees towards the visitor. WINDOW is the landscape centre panel (720 x 405 mm) printed
with the organisation's code of conduct. Run: Blender -b --factory-startup -t 4 --python e03.py [-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E03', 2.8
D_MS = DUR * 1000
PW, PH, T = 720.0, 405.0, 6.0           # centre panel
WW = 360.0                              # wing width
GAP = 2.0                               # gap between panels at the hinge line
TABLE = 330.0
CZ = TABLE + 4 + PH / 2                 # panel centre height above the podium top
OPEN = math.radians(30)
REVEAL = [1.85, 2.5]
AF = 455 / 1024
RECT = {'lf': (0, 0.5, AF, 1.0), 'rf': (0.5, 0.5, 0.5 + AF, 1.0), 'lb': (0, 0, AF, 0.5), 'rb': (0.5, 0, 0.5 + AF, 0.5)}

root = L.start(CODE, DUR)
base = K.empty('E03_Base', root, (0, 0, L.TOP))

oak = L.tiled(K.mat('E03_Oak', tex='etika_oak.jpg', normal='etika_oak_n.jpg', normal_strength=0.5, rough=0.5,
                    clearcoat=0.25, clearcoat_rough=0.25), 0.4)
foam = L.tiled(K.mat('E03_Foam', color=K.srgb('#ECEAE3'), rough=0.9, normal='etika_paper_n.jpg', normal_strength=0.4), 8)
backing = L.tiled(K.mat('E03_Backing', color=K.srgb('#6F7478'), rough=0.85, normal='etika_paper_n.jpg', normal_strength=0.5), 3)
wingm = L.tiled(K.mat('E03_WingPrint', tex='etika_e03_atlas.jpg', rough=0.55), 1)
brass = L.tiled(K.mat('E03_Brass', color=K.srgb('#B89452'), rough=0.3, metal=1.0, normal='etika_brushed_n.jpg',
                      normal_strength=0.25), 4)
felt = K.mat('E03_Felt', color=K.srgb('#1D2433'), rough=0.95)
board = L.window_mat('etika_e03_window.jpg', rough=0.55)

# Table ----------------------------------------------------------------------------------------------
tp = []
tp.append(L.wbox('E03_Top', (1150, 420, 28), (0, 40, TABLE - 14), [oak, oak], base, bevel=3.0, segs=2))
for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx * 520, 40 + sy * 160
        leg = L.lathe(f'E03_Leg{sx}{sy}', [(0.1, 0), (15, 0), (16, 3), (18, 40), (21, 200), (22, 290), (0.1, 302)], segs=4,
                      mat=oak, parent=base, loc_mm=(x, y, 0))
        leg.rotation_euler = (0, 0, math.pi / 4)
        L.uv_swap(leg)
        L.sharp(leg, 60)
        tp.append(leg)
        tp.append(K.cyl(f'E03_Pad{sx}{sy}', 13, 2, (x, y, 1), mat=felt, parent=base, segs=12, bevel=0.5))
for sy in (-1, 1):
    tp.append(L.wbox(f'E03_ApronX{sy}', (1010, 20, 70), (0, 40 + sy * 160, TABLE - 28 - 35), [oak, oak], base, bevel=1.5, segs=1))
for sx in (-1, 1):
    tp.append(L.wbox(f'E03_ApronY{sx}', (20, 290, 70), (sx * 520, 40, TABLE - 28 - 35), [oak, oak], base, bevel=1.5, segs=1))
# felt runner the board stands on
tp.append(K.box('E03_Runner', (1000, 120, 3), (0, 0, TABLE + 1.5), felt, base, bevel=1.0, segs=1))
table = L.merge('E03_Table', tp)

# Centre panel and WINDOW ----------------------------------------------------------------------------
cp = []
centre = K.slab('E03_Centre', [(-PW / 2, -PH / 2), (PW / 2, -PH / 2), (PW / 2, PH / 2), (-PW / 2, PH / 2)], T, plane='XZ',
                loc_mm=(0, 0, CZ), mats=[foam, backing, foam], parent=base)
cp.append(centre)
# hinge leaves on the back, two per joint, with screws
for s in (-1, 1):
    for dz in (-125, 125):
        x = s * (PW / 2 + GAP / 2)
        cp.append(K.box(f'E03_LeafC{s}{dz}', (44, 1.2, 50), (x, T / 2 + 0.6, CZ + dz), brass, base, bevel=0.4, segs=1))
        for k in (-1, 1):
            for j in (-1, 1):
                cp.append(L.screw(f'E03_LS{s}{dz}{k}{j}', (x + k * 13, T / 2 + 1.2, CZ + dz + j * 15), '+Y', r=2.4,
                                  mat=brass, parent=base, segs=8))
panel = L.merge('E03_Panel', cp)
win = L.window(PW, PH, board, parent=base, loc_mm=(0, -T / 2 - 0.2, CZ))

# Wings on their hinges -------------------------------------------------------------------------------
wings = []
for s, key in ((-1, 'l'), (1, 'r')):
    pv = K.empty(f'E03_Hinge{key.upper()}', base, (s * (PW / 2 + GAP), -T / 2 - 0.3, CZ))
    wp = []
    wing = K.slab(f'E03_Wing{key.upper()}', [(-WW / 2, -PH / 2), (WW / 2, -PH / 2), (WW / 2, PH / 2), (-WW / 2, PH / 2)], T,
                  plane='XZ', loc_mm=(s * WW / 2, T / 2 + 0.3, 0), mats=[wingm, wingm, foam], parent=pv)
    L.atlas(wing, RECT[key + 'f'], slot=0)
    L.atlas(wing, RECT[key + 'b'], slot=1)
    wp.append(wing)
    for dz in (-125, 125):
        wp.append(K.cyl(f'E03_Barrel{key}{dz}', 3.2, 50, (0, 0, dz), mat=brass, parent=pv, segs=12, bevel=0.6))
        for e in (-1, 1):
            wp.append(K.cyl(f'E03_Pin{key}{dz}{e}', 2.0, 3, (0, 0, dz + e * 26.5), mat=brass, parent=pv, segs=10, bevel=0.4))
        wp.append(K.box(f'E03_LeafW{key}{dz}', (20, 1.0, 50), (s * 12, -0.4, dz), brass, pv, bevel=0.3, segs=1))
        for j in (-1, 1):
            wp.append(L.screw(f'E03_WS{key}{dz}{j}', (s * 15, -0.95, dz + j * 15), '-Y', r=2.2, mat=brass, parent=pv, segs=8))
    L.merge(f'E03_Wing{key.upper()}Part', wp)
    wings.append(pv)

# Motion --------------------------------------------------------------------------------------------
over = math.radians(4)
lw = K.segs((250, 1350, math.pi, OPEN - over, 'inout'), (1350, 1750, OPEN - over, OPEN, 'inout'))
rw = K.segs((420, 1520, -math.pi, -(OPEN - over), 'inout'), (1520, 1920, -(OPEN - over), -OPEN, 'inout'))
K.track('gate', wings[0], 'rotation_euler', lw, D_MS, index=2)
K.track('gate', wings[1], 'rotation_euler', rw, D_MS, index=2)

wc = Vector((0, (-T / 2 - 0.2) / 1000, (L.TOP + CZ) / 1000))
d = L.fit_distance(PW / 1000, PH / 1000)
pos = L.hermite([(0, L.ENTRY), (1100, Vector((-0.10, -1.42, 1.90))), (2000, Vector((-0.02, -0.76, 1.80))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (1100, Vector((0.0, 0.1, 1.74))), (2000, wc + Vector((0, 0.1, 0))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(PW / PH, 3),
          'motion': 'The two wings of the folded code-of-conduct board swing outward on their brass hinges and stop '
                    'angled towards the visitor while the camera walks up to the centre panel.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        fr[0] = 24
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
