"""E02 Pengguna dan Pekerja: a workstation. Desk on a steel frame, monitor on a two-segment arm, keyboard, mouse,
an employee badge on a lanyard hanging from a desk hook in front of a small card reader.

The badge swings back and taps the reader, its lamp turns from red to green and the monitor wakes from black to the
lock screen (WINDOW, the 600 x 337.5 mm screen). Run: Blender -b --factory-startup -t 4 --python e02.py [-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E02', 2.8
D_MS = DUR * 1000
SW, SH = 600.0, 337.5
DESK = 620.0                    # desk top height above the podium top
SCY = 30.0                      # screen front plane (y)
SCZ = DESK + 330.0              # screen centre height
REVEAL = [1.8, 2.5]
A = {'keys': (0.0, 0.68164, 0.70, 1.0), 'card': (0.0, 0.27344, 0.25, 0.67188), 'reader': (0.25977, 0.37891, 0.41211, 0.67188),
     'strap': (0.42188, 0.64062, 1.0, 0.67188), 'chin': (0.42188, 0.57031, 1.0, 0.62891),
     'mouse': (0.42188, 0.36523, 0.54688, 0.56055)}

root = L.start(CODE, DUR)
base = K.empty('E02_Base', root, (0, 0, L.TOP))

oak = L.tiled(K.mat('E02_Oak', tex='etika_oak.jpg', normal='etika_oak_n.jpg', normal_strength=0.5, rough=0.45,
                    clearcoat=0.3, clearcoat_rough=0.2), 0.4)
steel = K.mat('E02_Steel', color=K.srgb('#2C2E31'), rough=0.42, metal=0.6)
alu = L.tiled(K.mat('E02_Alu', color=K.srgb('#A9ADB2'), rough=0.3, metal=1.0, normal='etika_brushed_n.jpg',
                    normal_strength=0.3), 3)
plastic = K.mat('E02_Plastic', color=K.srgb('#1B1C1E'), rough=0.5)
atl = K.mat('E02_Atlas', tex='etika_e02_atlas.jpg', normal='etika_e02_atlas_n.jpg', normal_strength=1.0, rough=0.5)
sleep = K.mat('E02_Sleep', color=K.srgb('#060708'), rough=0.06, specular=0.6)
sleeve = K.mat('E02_Sleeve', color=K.srgb('#D8E2E6'), rough=0.08, alpha=0.28)
red = K.mat('E02_LampRed', color=K.srgb('#FF2A1A'), rough=0.3, emission=K.srgb('#FF2A1A'), emission_strength=4)
green = K.mat('E02_LampGreen', color=K.srgb('#2BFF6A'), rough=0.3, emission=K.srgb('#2BFF6A'), emission_strength=4)
screen = L.window_mat('etika_e02_window.jpg', emissive=1.0, rough=0.25)

# Desk -----------------------------------------------------------------------------------------------
dp = []
dp.append(L.wbox('E02_Top', (1000, 560, 24), (0, 0, DESK - 12), [oak, oak], base, bevel=2.5, segs=2))
for s in (-1, 1):
    x = s * 430
    dp.append(K.box(f'E02_Leg{s}', (70, 40, DESK - 60), (x, 0, (DESK - 60) / 2 + 24), steel, base, bevel=2.0, segs=2))
    dp.append(K.box(f'E02_Foot{s}', (60, 520, 24), (x, 0, 12), steel, base, bevel=3.0, segs=2))
    dp.append(K.box(f'E02_Rail{s}', (60, 480, 34), (x, 0, DESK - 24 - 17), steel, base, bevel=2.0, segs=2))
dp.append(K.box('E02_Beam', (800, 30, 60), (0, 200, DESK - 24 - 40), steel, base, bevel=2.0, segs=2))
# keyboard and mouse
kb = K.box('E02_KbBody', (448, 148, 14), (0, -150, DESK + 7), plastic, base, bevel=3.0, segs=2)
dp.append(kb)
keys = K.slab('E02_Keys', [(-220, -70), (220, -70), (220, 70), (-220, 70)], 4, plane='XY', loc_mm=(0, -150, DESK + 16),
              mats=[atl, plastic, plastic], parent=base, bevel=0.6)
L.atlas(keys, A['keys'], slot=0)
dp.append(keys)
ms = L.lathe('E02_Mouse', [(0.1, 0), (31, 0), (33, 6), (32, 16), (26, 28), (14, 34), (0.1, 36)], segs=20, mat=plastic,
             parent=base, loc_mm=(265, -135, DESK))
ms.scale = (1.0, 1.6, 1.0)
dp.append(ms)
# monitor arm: clamp, pole, two links, head
dp.append(K.box('E02_Clamp', (70, 90, 50), (-320, 235, DESK + 25), alu, base, bevel=4.0, segs=2))
dp.append(K.box('E02_ClampLow', (70, 90, 22), (-320, 235, DESK - 24 - 30), alu, base, bevel=3.0, segs=2))
dp.append(K.cyl('E02_Screw', 7, 40, (-320, 235, DESK - 24 - 60), mat=steel, parent=base, segs=12))
dp.append(K.cyl('E02_Pole', 17, 420, (-320, 235, DESK + 50 + 210), mat=alu, parent=base, segs=24, bevel=1.5))
dp.append(K.cyl('E02_PoleCap', 19, 14, (-320, 235, DESK + 470), mat=plastic, parent=base, segs=24, bevel=2.0))
J1 = Vector((-320, 235, DESK + 380))
J2 = Vector((-150, 150, DESK + 380))
J3 = Vector((0, 85, SCZ))
for nm, a, b in (('Link1', J1, J2), ('Link2', J2, J3)):
    dp.append(L.K.tube(f'E02_{nm}', [tuple(a), tuple(b)], 16, mat=alu, parent=base, segs=16))
for nm, p in (('Joint1', J1), ('Joint2', J2)):
    dp.append(K.cyl(f'E02_{nm}', 24, 46, tuple(p), mat=plastic, parent=base, segs=20, bevel=3.0))
dp.append(K.cyl('E02_Head', 20, 30, tuple(J3 + Vector((0, -12, 0))), axis='Y', mat=plastic, parent=base, segs=20, bevel=2.0))
desk = L.merge('E02_Desk', dp)

# Monitor -------------------------------------------------------------------------------------------
mp = []
BX, BZ = SW / 2 + 9, SH / 2 + 9
mp.append(L.moulding('E02_Bezel', SW / 2, SH / 2, [(0, 1.0), (0, -1.5), (2, -2.2), (9, -2.2), (10, -1.6), (10, 10), (0, 10)],
                     mat=plastic, parent=base, loc_mm=(0, SCY, SCZ)))
chin = K.box('E02_Chin', (SW + 20, 12, 26), (0, SCY + 4.5, SCZ - SH / 2 - 21), plastic, base, bevel=2.0, segs=2)
mp.append(chin)
logo = K.slab('E02_Logo', [(-30, -4), (30, -4), (30, 4), (-30, 4)], 0.4, plane='XZ', loc_mm=(0, SCY - 1.8, SCZ - SH / 2 - 21),
              mats=[atl, plastic, plastic], parent=base)
L.atlas(logo, A['chin'], slot=0)
mp.append(logo)
mp.append(K.box('E02_Shell', (SW + 10, 26, SH + 30), (0, SCY + 22, SCZ - 6), plastic, base, bevel=6.0, segs=3))
mp.append(K.box('E02_Hump', (300, 30, 220), (0, SCY + 45, SCZ), plastic, base, bevel=10.0, segs=3))
mp.append(K.box('E02_Vesa', (110, 10, 110), (0, SCY + 62, SCZ), alu, base, bevel=1.5, segs=1))
for dx in (-37.5, 37.5):
    for dz in (-37.5, 37.5):
        mp.append(L.screw(f'E02_Vs{dx}{dz}', (dx, SCY + 67.2, SCZ + dz), '+Y', r=4, mat=steel, parent=base, segs=8))
for k in range(6):
    mp.append(K.box(f'E02_Vent{k}', (220, 2, 3), (0, SCY + 61, SCZ + 70 + k * 7), steel, base, bevel=0.6, segs=1))
monitor = L.merge('E02_Monitor', mp)
win = L.window(SW, SH, screen, parent=base, loc_mm=(0, SCY - 0.4, SCZ))
off = L.window(SW, SH, sleep, parent=base, loc_mm=(0, SCY - 0.9, SCZ))
off.name = off.data.name = 'E02_SleepGlass'

# Badge hook, lanyard, badge and reader -------------------------------------------------------------
st = K.empty('E02_BadgeStation', base, (390, -175, DESK))
st.rotation_euler = (0, 0, math.radians(-18))
sp = []
sp.append(L.lathe('E02_HookBase', [(0.1, 0), (36, 0), (37, 2), (34, 7), (12, 10), (8, 14), (0.1, 14)], segs=24, mat=alu,
                  parent=st, loc_mm=(0, 95, 0)))
sp.append(K.tube('E02_HookRod', [(0, 95, 10), (0, 95, 330), (0, 80, 352), (0, 40, 356), (0, 12, 350), (0, 6, 340), (0, 10, 332)],
                 4.5, mat=alu, parent=st, segs=10))
rd = K.box('E02_Reader', (80, 28, 150), (0, 52, 75 + 4), plastic, st, bevel=5.0, segs=2)
sp.append(rd)
face = K.slab('E02_ReaderFace', [(-37, -73), (37, -73), (37, 73), (-37, 73)], 0.5, plane='XZ', loc_mm=(0, 37.8, 79),
              mats=[atl, plastic, plastic], parent=st)
L.atlas(face, A['reader'], slot=0)
sp.append(face)
sp.append(K.box('E02_ReaderFoot', (96, 60, 8), (0, 52, 4), plastic, st, bevel=2.0, segs=2))
for x in (-12, 12):
    sp.append(K.box(f'E02_LampWin{x}', (16, 4, 8), (x, 37.2, 145), K.mat('E02_Plastic'), st, bevel=1.5, segs=1))
station = L.merge('E02_Station', sp)
lamp_r = K.box('E02_LampR', (12, 3, 5), (-12, 36.4, 145), red, st, bevel=1.0, segs=1)
lamp_g = K.box('E02_LampG', (12, 3, 5), (12, 39.5, 145), green, st, bevel=1.0, segs=1)

PIVOT = Vector((0, 10, 334))
swing = K.empty('E02_Swing', st, tuple(PIVOT))
bp = []
# lanyard: two straps from the hook down to the swivel clip, a narrow V seen from the front
for s in (-1, 1):
    a = Vector((s * 4, 0, -6))
    b = Vector((s * 14, -2, -215))
    d = (b - a)
    ln = d.length
    strap = K.slab(f'E02_Strap{s}', [(-7.5, 0), (7.5, 0), (7.5, ln), (-7.5, ln)], 0.9, plane='XZ', mats=[atl, atl, atl],
                   parent=swing)
    L.uv_xform(strap, lambda u, v: (v, 1 - u), slot=0)
    L.atlas(strap, A['strap'], slot=0)
    strap.rotation_euler = (0, math.atan2(d.x, d.z), 0)
    strap.location = mm(tuple(a))
    bp.append(strap)
bp.append(K.tube('E02_Clip', [(0, -2, -214), (0, -2, -226), (0, -2, -232)], 3.0, mat=alu, parent=swing, segs=8))
bp.append(K.box('E02_ClipBar', (36, 4, 8), (0, -2, -236), alu, swing, bevel=1.5, segs=1))
card = K.slab('E02_Card', [(-27, -43), (27, -43), (27, 43), (-27, 43)], 0.8, plane='XZ', loc_mm=(0, -2, -286),
              mats=[atl, K.mat('E02_CardBack', color=K.srgb('#F0EEE8'), rough=0.6), K.mat('E02_CardBack')], parent=swing,
              bevel=0.3)
L.atlas(card, A['card'], slot=0)
bp.append(card)
holder = K.box('E02_Holder', (62, 4, 98), (0, -2.0, -283), sleeve, swing, bevel=1.8, segs=2)
badge = L.merge('E02_Badge', bp)

# Motion --------------------------------------------------------------------------------------------
TAP = 1300.0
sw = K.segs((650, TAP, 0.0, math.radians(7.6), 'in'),
            (TAP, 1650, math.radians(7.6), math.radians(-4.0), 'out'),
            (1650, 1950, math.radians(-4.0), math.radians(-1.2), 'inout'),
            (1950, 2100, math.radians(-1.2), 0.0, 'inout'))
K.track('gate', swing, 'rotation_euler', sw, D_MS, index=0)
K.track('gate', lamp_r, 'location', K.segs((TAP + 60, TAP + 120, mm(36.4), mm(40.0), 'linear')), D_MS, index=1)
K.track('gate', lamp_g, 'location', K.segs((TAP + 60, TAP + 120, mm(39.5), mm(36.4), 'linear')), D_MS, index=1)
K.track('gate', off, 'location', K.segs((TAP + 250, TAP + 300, mm(SCY - 0.9), mm(SCY + 6.0), 'linear')), D_MS, index=1)

wc = Vector((0, (SCY - 0.4) / 1000, (L.TOP + SCZ) / 1000))
d = L.fit_distance(SW / 1000, SH / 1000)
pos = L.hermite([(0, L.ENTRY), (1300, Vector((0.24, -1.02, 2.07))), (2050, Vector((0.05, -0.60, 2.17))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (1300, Vector((0.36, -0.10, 1.96))), (2050, wc + Vector((0, 0.1, -0.02))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(SW / SH, 3),
          'motion': 'The employee badge swings on its lanyard and taps the card reader, the reader lamp turns green and '
                    'the monitor wakes to its lock screen as the camera walks up to it.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--tap' in L.ARGS:
        fr[0] = int(TAP / 1000 * L.FPS) + 2
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
