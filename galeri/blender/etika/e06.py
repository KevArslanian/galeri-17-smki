"""E06 Etika di Lapangan (a public lecture): a small oak lectern with a gooseneck microphone, beside a tripod
projection screen whose fabric is pulled up from its case.

The microphone's ring lamp lights, the screen's top bar rises out of the case and hooks onto the tripod's extension
arm, then the projected title slide appears on the fabric. WINDOW is the projected area (880 x 495 mm).
Run: Blender -b --factory-startup -t 4 --python e06.py [-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E06', 2.8
D_MS = DUR * 1000
SW, SH = 880.0, 495.0
PX, PY = 160.0, 100.0           # tripod pole
CY = PY - 52.0                  # case axis and fabric plane (y)
CASE_Z = 700.0                  # case axis height
SLOT = CASE_Z + 40.0            # fabric leaves the case here
BORDER, DROP = 22.0, 58.0
FAB_H = SH + 2 * BORDER + DROP  # fabric height when fully up
WZ = SLOT + BORDER + SH / 2     # WINDOW centre height
LX, LY = -520.0, -120.0         # lectern centre
T_UP0, T_UP1, T_ON = 300.0, 1300.0, 1450.0
REVEAL = [1.85, 2.5]

root = L.start(CODE, DUR)
base = K.empty('E06_Base', root, (0, 0, L.TOP))

oak = L.tiled(K.mat('E06_Oak', tex='etika_oak.jpg', normal='etika_oak_n.jpg', normal_strength=0.5, rough=0.45,
                    clearcoat=0.3, clearcoat_rough=0.2), 0.4)
alu = L.tiled(K.mat('E06_Alu', color=K.srgb('#B4B8BC'), rough=0.28, metal=1.0, normal='etika_brushed_n.jpg',
                    normal_strength=0.3), 3)
black = K.mat('E06_Black', color=K.srgb('#151516'), rough=0.45, metal=0.2)
fabric = K.mat('E06_Fabric', color=K.srgb('#EEEDEA'), rough=0.92)
plaque = K.mat('E06_Plaque', tex='etika_e06_plaque.jpg', rough=0.3, metal=1.0)
notes = K.mat('E06_Notes', tex='etika_e06_notes.jpg', rough=0.85)
red = K.mat('E06_Lamp', color=K.srgb('#FF2414'), rough=0.3, emission=K.srgb('#FF2414'), emission_strength=5)
slide = L.window_mat('etika_e06_window.jpg', emissive=0.6, rough=0.9)

# Lectern -----------------------------------------------------------------------------------------------
lec = K.empty('E06_Lectern', base, (LX, LY, 0))
lp = []
lp.append(L.wbox('E06_Plinth', (420, 360, 40), (0, 0, 20), [oak, oak], lec, bevel=3.0, segs=2))
body = L.wbox('E06_Body', (380, 300, 900), (0, 10, 40 + 450), [oak, oak], lec, bevel=3.0, segs=2)
L.uv_swap(body)
lp.append(body)
lp.append(L.moulding('E06_FrontPanel', 140, 330, [(0, 0), (0, -6), (6, -10), (14, -10), (20, -6), (20, 0)], mat=oak,
                     parent=lec, loc_mm=(0, -140, 480)))
pl = K.slab('E06_PlaqueSlab', [(-100, -25), (100, -25), (100, 25), (-100, 25)], 1.5, plane='XZ', loc_mm=(0, -146, 740),
            mats=[plaque, plaque, plaque], parent=lec, bevel=0.4)
lp.append(pl)
for x in (-92, 92):
    lp.append(L.screw(f'E06_PS{x}', (x, -147, 740), '-Y', r=2.4, mat=plaque, parent=lec, segs=8))
# sloped reading top, rising towards the audience, with a book ledge on the speaker side
slope = K.prism('E06_Slope', [(-170, 0), (170, 0), (170, 40), (-170, 82)], 420, plane='YZ', loc_mm=(0, 0, 0), mat=oak,
                parent=lec, bevel=2.0, segs=2)
slope.rotation_euler = (0, 0, 0)
slope.location = mm((0, 10, 940))
lp.append(slope)
lp.append(L.wbox('E06_Ledge', (400, 22, 26), (0, 175, 980 - 4), [oak, oak], lec, bevel=2.0, segs=1))
sheet = K.slab('E06_NotesSheet', [(-105, -148), (105, -148), (105, 148), (-105, 148)], 0.4, plane='XY', loc_mm=(0, 20, 0),
               mats=[notes, notes, notes], parent=lec)
sheet.rotation_euler = (math.atan2(42, 340), 0, math.pi)
sheet.location = mm((10, 20, 940 + 59.3))
lp.append(sheet)
# gooseneck microphone on a round base at the front-left corner of the top
mb = Vector((-150, 140, 940 + 44))
lp.append(L.lathe('E06_MicBase', [(0.1, 0), (34, 0), (36, 3), (30, 10), (12, 16), (9, 24), (0.1, 24)], segs=24, mat=black,
                  parent=lec, loc_mm=tuple(mb)))
neck = [mb + Vector(v) for v in ((0, 0, 20), (0, 0, 120), (-3, 10, 200), (-8, 40, 262), (-12, 80, 290), (-14, 112, 296))]
lp.append(K.tube('E06_Neck', [tuple(p) for p in neck], 4.5, mat=black, parent=lec, segs=10))
for k in range(1, 9):
    t = k / 9
    i = min(len(neck) - 2, int(t * (len(neck) - 1)))
    f = t * (len(neck) - 1) - i
    p = neck[i].lerp(neck[i + 1], f)
    lp.append(K.cyl(f'E06_Rib{k}', 5.6, 3, tuple(p), mat=alu, parent=lec, segs=10, bevel=0.6))
head_dir = (neck[-1] - neck[-2]).normalized()
hc = neck[-1] + head_dir * 30
head = K.cyl('E06_MicHead', 11, 64, tuple(hc), mat=black, parent=lec, segs=16, bevel=2.5)
head.rotation_euler = head_dir.to_track_quat('Z', 'Y').to_euler()
head_rot = head.rotation_euler.copy()
lp.append(head)
lectern = L.merge('E06_LecternPart', lp)
ring_on = K.cyl('E06_MicRing', 11.4, 5, tuple(neck[-1] + head_dir * 2), mat=red, parent=lec, segs=16, bevel=0.6)
ring_on.rotation_euler = head_rot
ring_hide = tuple(neck[-1] - head_dir * 10)

# Tripod screen ------------------------------------------------------------------------------------------
tp = []
tp.append(K.cyl('E06_Pole1', 15, 1000, (PX, PY, 140 + 500), mat=alu, parent=base, segs=16, bevel=1.0))
tp.append(K.cyl('E06_Pole2', 12, 300, (PX, PY, 1250), mat=alu, parent=base, segs=16, bevel=1.0))
tp.append(K.cyl('E06_PoleTip', 14, 12, (PX, PY, 1406), mat=black, parent=base, segs=16, bevel=2.0))
tp.append(K.cyl('E06_Collar', 19, 34, (PX, PY, 1140), mat=black, parent=base, segs=16, bevel=2.0))
tp.append(K.cyl('E06_LegHub', 24, 40, (PX, PY, 300), mat=black, parent=base, segs=16, bevel=3.0))
for k in range(3):
    a = math.radians(90 + 120 * k)
    foot = Vector((PX + 330 * math.cos(a), PY + 330 * math.sin(a), 12))
    tp.append(K.tube(f'E06_Leg{k}', [(PX + 20 * math.cos(a), PY + 20 * math.sin(a), 300), tuple(foot)], 9.5, mat=alu, parent=base, segs=10))
    tp.append(K.tube(f'E06_Brace{k}', [(PX + 10 * math.cos(a), PY + 10 * math.sin(a), 520), tuple(Vector((PX, PY, 0)) + (foot - Vector((PX, PY, 0))) * 0.45 + Vector((0, 0, 170)))],
                     5.0, mat=alu, parent=base, segs=8))
    fo = L.lathe(f'E06_Foot{k}', [(0.1, 0), (16, 0), (17, 4), (12, 12), (0.1, 14)], segs=12, mat=black, parent=base,
                 loc_mm=(foot.x, foot.y, 0))
    tp.append(fo)
tp.append(K.cyl('E06_Case', 38, 980, (PX, CY, CASE_Z), axis='X', mat=black, parent=base, segs=24, bevel=4.0))
for s in (-1, 1):
    tp.append(L.lathe(f'E06_CaseCap{s}', [(0.1, 0), (41, 0), (42, 4), (40, 14), (0.1, 16)], segs=24, mat=alu, parent=base,
                      loc_mm=(PX + s * 490, CY, CASE_Z)))
    tp[-1].rotation_euler = (0, s * math.pi / 2, 0)
tp.append(K.box('E06_Slot', (930, 10, 6), (PX, CY, SLOT - 2), alu, base, bevel=1.5, segs=1))
tp.append(K.box('E06_Clamp', (60, 70, 50), (PX, PY - 30, CASE_Z), black, base, bevel=4.0, segs=2))
ARM_Z = SLOT + FAB_H + 22
tp.append(K.box('E06_Arm', (24, 80, 18), (PX, PY - 40, ARM_Z), black, base, bevel=3.0, segs=1))
tp.append(K.tube('E06_Hook', [(PX, CY - 4, ARM_Z), (PX, CY - 4, ARM_Z - 22), (PX, CY + 6, ARM_Z - 28)], 3.0, mat=alu, parent=base, segs=8))
tripod = L.merge('E06_Tripod', tp)

# fabric: a white sheet with black borders, scaled up from the slot; the top bar rides on top
fab = K.empty('E06_Fabric', base, (PX, CY, SLOT))
fp = []
fp.append(K.box('E06_Sheet', (SW + 20, 1.0, FAB_H), (0, 0, FAB_H / 2), fabric, fab, bevel=0.2, segs=1))
for s in (-1, 1):
    fp.append(K.box(f'E06_BorderV{s}', (12, 1.4, SH + 2 * BORDER), (s * (SW / 2 + 4), -0.3, BORDER + SH / 2), black, fab, bevel=0.2, segs=1))
fp.append(K.box('E06_BorderB', (SW + 20, 1.4, BORDER), (0, -0.3, BORDER / 2), black, fab, bevel=0.2, segs=1))
fp.append(K.box('E06_BorderT', (SW + 20, 1.4, BORDER + DROP), (0, -0.3, FAB_H - (BORDER + DROP) / 2), black, fab, bevel=0.2, segs=1))
L.merge('E06_FabricPart', fp)
bar = K.empty('E06_TopBar', base, (PX, CY, SLOT))
bp = [K.box('E06_Bar', (SW + 40, 16, 16), (0, 0, 8), alu, bar, bevel=3.0, segs=2)]
for s in (-1, 1):
    bp.append(K.box(f'E06_BarCap{s}', (8, 18, 18), (s * (SW / 2 + 22), 0, 8), black, bar, bevel=2.0, segs=1))
bp.append(K.box('E06_BarLoop', (20, 6, 22), (0, -10, 18), alu, bar, bevel=1.5, segs=1))
L.merge('E06_BarPart', bp)

win = L.window(SW, SH, slide, parent=base, loc_mm=(PX, CY - 1.4, WZ))

# Motion -------------------------------------------------------------------------------------------------
up = lambda ms: K.ease((ms - T_UP0) / (T_UP1 - T_UP0), 'inout')
K.track('gate', fab, 'scale', lambda ms: max(0.002, up(ms)), D_MS, index=2)
K.track('gate', bar, 'location', lambda ms: mm(SLOT + FAB_H * up(ms)), D_MS, index=2)
# the slide waits inside the case, grows to full size behind the raised fabric, then steps in front of it
on = int(T_ON * L.FPS / 1000)
t_on = on * 1000 / L.FPS
K.track('gate', win, 'location', lambda ms: mm(CY + 3.0) if ms < t_on + 1 else mm(CY - 1.4), D_MS, index=1)
K.track('gate', win, 'location', lambda ms: mm(CASE_Z) if ms < t_on - 1000 / L.FPS - 1 else mm(WZ), D_MS, index=2)
K.track('gate', win, 'scale', lambda ms: 0.002 if ms < t_on - 1000 / L.FPS - 1 else 1.0, D_MS, index=2)
K.track('gate', win, 'scale', lambda ms: 0.9 if ms < t_on - 1000 / L.FPS - 1 else 1.0, D_MS, index=0)
K.track('gate', ring_on, 'location', K.segs((240, 270, mm(ring_hide[0]), ring_on.location.x, 'linear')), D_MS, index=0)
K.track('gate', ring_on, 'location', K.segs((240, 270, mm(ring_hide[1]), ring_on.location.y, 'linear')), D_MS, index=1)
K.track('gate', ring_on, 'location', K.segs((240, 270, mm(ring_hide[2]), ring_on.location.z, 'linear')), D_MS, index=2)

wc = Vector((PX / 1000, (CY - 1.4) / 1000, (L.TOP + WZ) / 1000))
d = L.fit_distance(SW / 1000, SH / 1000)
pos = L.hermite([(0, L.ENTRY), (1000, Vector((-0.12, -1.48, 2.02))), (1900, Vector((0.12, -0.92, 2.18))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (1000, Vector((-0.15, 0.0, 1.95))), (1900, wc + Vector((0, 0.1, 0))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(SW / SH, 3),
          'motion': 'Beside the lectern, whose microphone lamp lights up, the projection screen is pulled up from its '
                    'tripod case and the lecture title slide appears on it as the camera walks up.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        fr = [int(a) for a in L.ARGS[L.ARGS.index('--mid') + 1].split(',')]
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
