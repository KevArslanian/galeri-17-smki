"""E05 Keamanan Siber: a half-height server rack on casters with a perforated steel door around smoked glass, status
LEDs and a padlock through the door hasp.

The padlock's shackle pops and turns, the lock drops onto the podium, the door swings open, a 1U console drawer slides
out and its screen flips up. WINDOW is that screen (500 x 281 mm). The rack stands set back on the podium so the open
door stays inside the 0.85 m footprint. Run: Blender -b --factory-startup -t 4 --python e05.py [-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector

CODE, DUR = 'E05', 3.0
D_MS = DUR * 1000
RY = 150.0                        # rack centre (y)
RW, RD = 620.0, 500.0
FRONT = RY - RD / 2               # -100, door hinge line
RAIL = -58.0                      # equipment front plane
Z0, Z1 = 100.0, 1000.0            # interior bottom and top
SW, SH = 500.0, 281.25
DRAWER_Z = 556.0
SLIDE = 440.0
REVEAL = [2.3, 2.85]
A = {'server_a': (0.0, 0.83691, 1.0, 1.0), 'server_b': (0.0, 0.67383, 1.0, 0.83691), 'ups': (0.0, 0.51074, 1.0, 0.67383),
     'switch': (0.0, 0.42871, 1.0, 0.51074), 'patch': (0.0, 0.34668, 1.0, 0.42871), 'console': (0.0, 0.26465, 1.0, 0.34668),
     'keys': (0.0, 0.0, 0.525, 0.26465)}

root = L.start(CODE, DUR)
base = K.empty('E05_Base', root, (0, 0, L.TOP))

steel = K.mat('E05_Steel', color=K.srgb('#1E2023'), rough=0.5, metal=0.45)
atl = K.mat('E05_Fronts', tex='etika_e05_atlas.jpg', rough=0.45, metal=0.2)
nt = atl.node_tree
bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
et = nt.nodes.new('ShaderNodeTexImage'); et.image = K.img('etika_e05_emit.jpg')
nt.links.new(et.outputs['Color'], bsdf.inputs['Emission Color'])
bsdf.inputs['Emission Strength'].default_value = 3.0
perf = L.tiled(K.mat('E05_Perf', tex='etika_perf.jpg', rough=0.45, metal=0.5), 3.2)
glass = K.mat('E05_Glass', color=K.srgb('#0E1418'), rough=0.05, alpha=0.42, specular=0.7)
chrome = K.mat('E05_Chrome', color=K.srgb('#C8CCD0'), rough=0.18, metal=1.0)
brass = L.tiled(K.mat('E05_Brass', color=K.srgb('#B98F45'), rough=0.3, metal=1.0, normal='etika_brushed_n.jpg',
                      normal_strength=0.3), 3)
rubber = K.mat('E05_Rubber', color=K.srgb('#111111'), rough=0.8)
plastic = K.mat('E05_Plastic', color=K.srgb('#25272A'), rough=0.5)
screen = L.window_mat('etika_e05_window.jpg', emissive=1.0, rough=0.2)


def front(name, slot, z0, units, parent=base, y=RAIL):
    """Device front (540 mm wide, `units` x 44 mm) with ears, four screws and a dark body behind."""
    h = units * 44.0
    zc = z0 + h / 2
    parts = []
    f = K.slab(name + 'F', [(-270, -h / 2 + 0.6), (270, -h / 2 + 0.6), (270, h / 2 - 0.6), (-270, h / 2 - 0.6)], 3.0,
               plane='XZ', loc_mm=(0, y - 1.5, zc), mats=[atl, steel, steel], parent=parent, bevel=0.5)
    L.atlas(f, A[slot], slot=0)
    parts.append(f)
    parts.append(K.box(name + 'B', (500, 380, h - 2), (0, y + 190, zc), steel, parent, bevel=1.0, segs=1))
    for s in (-1, 1):
        for dz in ((-h / 2 + 8, h / 2 - 8) if units > 1 else (0,)):
            parts.append(L.screw(f'{name}S{s}{dz}', (s * 279, y - 3.2, zc + dz), '-Y', r=3.0, mat=chrome, parent=parent, segs=8))
    return parts


# Rack body ---------------------------------------------------------------------------------------------
rp = []
rp.append(K.box('E05_Plinth', (RW, RD, 30), (0, RY, 85), steel, base, bevel=3.0, segs=2))
rp.append(K.box('E05_Top', (RW, RD, 26), (0, RY, Z1 + 13), steel, base, bevel=4.0, segs=2))
for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx * (RW / 2 - 18), RY + sy * (RD / 2 - 18)
        rp.append(K.box(f'E05_Post{sx}{sy}', (36, 36, Z1 - Z0), (x, y, (Z0 + Z1) / 2), steel, base, bevel=2.0, segs=1))
        # caster: swivel plate, fork and wheel
        rp.append(K.cyl(f'E05_CPlate{sx}{sy}', 26, 6, (x, y, 67), mat=chrome, parent=base, segs=16, bevel=1.0))
        rp.append(K.box(f'E05_Fork{sx}{sy}', (34, 46, 30), (x, y - 6, 48), chrome, base, bevel=3.0, segs=1))
        rp.append(K.cyl(f'E05_Wheel{sx}{sy}', 26, 24, (x, y - 10, 26), axis='X', mat=rubber, parent=base, segs=20, bevel=3.0))
for s in (-1, 1):
    side = K.box(f'E05_Side{s}', (10, RD - 40, Z1 - Z0 - 10), (s * (RW / 2 - 5), RY, (Z0 + Z1) / 2), steel, base, bevel=1.5, segs=1)
    rp.append(side)
    for k in range(3):
        v = K.slab(f'E05_Vent{s}{k}', [(-150, -40), (150, -40), (150, 40), (-150, 40)], 1.0, plane='YZ',
                   loc_mm=(s * (RW / 2 + 0.6), RY + 40, 300 + k * 260), mats=[perf, perf, perf], parent=base)
        rp.append(v)
    rp.append(K.box(f'E05_Rail{s}', (22, 16, Z1 - Z0), (s * 281, RAIL + 8, (Z0 + Z1) / 2), steel, base, bevel=1.0, segs=1))
    rp.append(K.box(f'E05_FrameV{s}', (34, 30, Z1 - Z0 + 40), (s * (RW / 2 - 17), FRONT + 15, (Z0 + Z1) / 2), steel, base,
                    bevel=2.0, segs=1))
for z in (Z0 - 6, Z1 + 6):
    rp.append(K.box(f'E05_FrameH{z}', (RW, 30, 40), (0, FRONT + 15, z), steel, base, bevel=2.0, segs=1))
rp.append(K.box('E05_Back', (RW - 40, 10, Z1 - Z0), (0, RY + RD / 2 - 5, (Z0 + Z1) / 2), steel, base, bevel=1.0, segs=1))
# fan grille on the top panel
rp.append(K.slab('E05_TopVent', [(-160, -110), (160, -110), (160, 110), (-160, 110)], 1.0, plane='XY',
                 loc_mm=(0, RY + 20, Z1 + 26.6), mats=[perf, perf, perf], parent=base))
# staple of the hasp on the right frame
rp.append(K.box('E05_StaplePlate', (30, 4, 60), (RW / 2 - 14, FRONT - 2, 560), chrome, base, bevel=1.0, segs=1))
rp.append(K.tube('E05_Staple', [(RW / 2 - 14, FRONT - 4, 552), (RW / 2 - 14, FRONT - 40, 552), (RW / 2 - 14, FRONT - 40, 572),
                                (RW / 2 - 14, FRONT - 4, 572)], 3.0, mat=chrome, parent=base, segs=8))
# equipment stack
slots = [('patch', 936, 1), ('switch', 892, 1), ('server_a', 804, 2), ('server_b', 716, 2), ('switch', 628, 1),
         ('ups', 424, 2), ('server_b', 336, 2), ('server_a', 248, 2), ('ups', 160, 2)]
for i, (sl, z, u) in enumerate(slots):
    rp += front(f'E05_Dev{i}', sl, z, u)
for i, (z, h) in enumerate(((672, 44), (600, 28), (512, 44), (Z0, 60))):
    rp.append(K.box(f'E05_Blank{i}', (540, 3, h - 1.2), (0, RAIL - 1.5, z + h / 2), steel, base, bevel=0.6, segs=1))
    for s in (-1, 1):
        rp.append(L.screw(f'E05_BS{i}{s}', (s * 262, RAIL - 3.2, z + h / 2), '-Y', r=2.6, mat=chrome, parent=base, segs=8))
rack = L.merge('E05_Rack', rp)

# Door ----------------------------------------------------------------------------------------------------
DH = Z1 - Z0 + 20
hinge = K.empty('E05_DoorHinge', base, (-RW / 2, FRONT, Z0 - 10))
dp = []
dp.append(L.moulding('E05_DoorFrame', 270, DH / 2 - 40, [(0, 0), (0, -22), (3, -25), (37, -25), (40, -22), (40, 0)],
                     mat=steel, parent=hinge, loc_mm=(RW / 2, 0, DH / 2)))
for s in (-1, 1):
    dp.append(K.slab(f'E05_DoorPerf{s}', [(-30, -(DH / 2 - 40)), (30, -(DH / 2 - 40)), (30, DH / 2 - 40), (-30, DH / 2 - 40)], 1.5,
                     plane='XZ', loc_mm=(RW / 2 + s * 240, -12, DH / 2), mats=[perf, perf, perf], parent=hinge))
for s in (-1, 1):
    dp.append(K.slab(f'E05_DoorPerfH{s}', [(-210, -30), (210, -30), (210, 30), (-210, 30)], 1.5, plane='XZ',
                     loc_mm=(RW / 2, -12, DH / 2 + s * (DH / 2 - 70)), mats=[perf, perf, perf], parent=hinge))
dp.append(K.box('E05_DoorGlass', (420, 5, DH - 200), (RW / 2, -12, DH / 2), glass, hinge, bevel=1.0, segs=1))
for k in range(3):
    dp.append(K.cyl(f'E05_Knuckle{k}', 7, 60, (-3, -12, 120 + k * 330), mat=chrome, parent=hinge, segs=12, bevel=1.0))
dp.append(K.box('E05_HandleBase', (30, 10, 150), (RW - 60, -28, 470), steel, hinge, bevel=3.0, segs=2))
dp.append(K.tube('E05_Handle', [(RW - 60, -33, 410), (RW - 60, -56, 420), (RW - 60, -56, 520), (RW - 60, -33, 530)], 6.0,
                 mat=chrome, parent=hinge, segs=10))
dp.append(K.cyl('E05_Keyhole', 7, 6, (RW - 60, -35, 555), axis='Y', mat=chrome, parent=hinge, segs=14, bevel=1.0))
dp.append(K.box('E05_Hasp', (60, 4, 34), (RW - 22, -27, 570), chrome, hinge, bevel=1.5, segs=1))
door = L.merge('E05_Door', dp)

# Padlock ---------------------------------------------------------------------------------------------------
lock = K.empty('E05_Lock', base, (RW / 2 - 14 + 13, FRONT - 32, 576))
lp = [K.box('E05_LockBody', (46, 18, 50), (0, -8, -40), brass, lock, bevel=5.0, segs=3)]
lp.append(K.cyl('E05_LockKey', 5, 3, (0, -17.4, -50), axis='Y', mat=chrome, parent=lock, segs=12, bevel=0.6))
lp.append(K.box('E05_LockSlot', (2, 2, 8), (0, -18.2, -50), rubber, lock, bevel=0.4, segs=1))
L.merge('E05_LockPart', lp)
shk = K.empty('E05_ShackleHinge', lock, (-13, 0, -14))
K.tube('E05_Shackle', [(0, 0, -6), (0, 0, 26), (2, 0, 34), (8, 0, 38), (18, 0, 38), (24, 0, 34), (26, 0, 26), (26, 0, 4)], 3.6,
       mat=chrome, parent=shk, segs=10)

# Console drawer with the flip-up screen ----------------------------------------------------------------------
drawer = K.empty('E05_Drawer', base, (0, RAIL, DRAWER_Z))
cp = []
cp.append(K.box('E05_Tray', (520, 420, 36), (0, 210, 20), steel, drawer, bevel=2.0, segs=1))
f = K.slab('E05_DrawerFront', [(-270, -21.4), (270, -21.4), (270, 21.4), (-270, 21.4)], 3.0, plane='XZ', loc_mm=(0, -1.5, 22),
           mats=[atl, steel, steel], parent=drawer, bevel=0.5)
L.atlas(f, A['console'], slot=0)
cp.append(f)
for s in (-1, 1):
    cp.append(K.tube(f'E05_Pull{s}', [(s * 236, -3, 10), (s * 236, -20, 12), (s * 236, -20, 32), (s * 236, -3, 34)], 3.5, mat=chrome,
                     parent=drawer, segs=8))
kb = K.slab('E05_Keys', [(-240, -78), (240, -78), (240, 78), (-240, 78)], 2.0, plane='XY', loc_mm=(0, 150, 39),
            mats=[atl, plastic, plastic], parent=drawer, bevel=0.4)
L.atlas(kb, A['keys'], slot=0)
cp.append(kb)
cp.append(K.box('E05_Pad', (90, 60, 1.6), (0, 275, 38.8), plastic, drawer, bevel=0.5, segs=1))
for s in (-1, 1):
    cp.append(K.box(f'E05_HingeBlock{s}', (24, 20, 20), (s * 250, 404, 46), steel, drawer, bevel=2.0, segs=1))
cp.append(K.cyl('E05_HingeBar', 5, 520, (0, 404, 55), axis='X', mat=chrome, parent=drawer, segs=12, bevel=1.0))
L.merge('E05_DrawerPart', cp)
lid = K.empty('E05_Lid', drawer, (0, 404, 55))
lp = [K.box('E05_LidShell', (530, 14, 336), (0, -7, 176), plastic, lid, bevel=3.0, segs=2)]
lp.append(L.moulding('E05_LidBezel', SW / 2, SH / 2, [(0, 0.8), (0, -1.2), (1.5, -1.8), (10, -1.8), (10, 0.8)], mat=plastic,
                     parent=lid, loc_mm=(0, -14, 186)))
L.merge('E05_LidPart', lp)
win = L.window(SW, SH, screen, parent=lid, loc_mm=(0, -14.4, 186))

# Motion ----------------------------------------------------------------------------------------------------
K.track('gate', shk, 'location', K.segs((150, 330, mm(-14), mm(-4), 'out')), D_MS, index=2)
K.track('gate', shk, 'rotation_euler', K.segs((330, 480, 0.0, math.radians(-100), 'inout')), D_MS, index=2)
lx, ly, lz = lock.location
K.track('gate', lock, 'location', K.segs((480, 820, lz, mm(6), 'in')), D_MS, index=2)
K.track('gate', lock, 'location', K.segs((480, 820, ly, mm(-190), 'linear')), D_MS, index=1)
K.track('gate', lock, 'location', K.segs((480, 820, lx, lx - mm(30), 'linear')), D_MS, index=0)
K.track('gate', lock, 'rotation_euler', K.segs((480, 820, 0.0, math.radians(-90), 'in'), (820, 900, math.radians(-90),
                                                                                          math.radians(-90), 'linear')), D_MS, index=0)
K.track('gate', lock, 'rotation_euler', K.segs((480, 820, 0.0, math.radians(35), 'linear')), D_MS, index=2)
K.track('gate', hinge, 'rotation_euler', K.segs((700, 1350, 0.0, math.radians(-98), 'inout'),
                                                (1350, 1550, math.radians(-98), math.radians(-95), 'inout')), D_MS, index=2)
K.track('gate', drawer, 'location', K.segs((1100, 1650, mm(RAIL), mm(RAIL - SLIDE), 'inout')), D_MS, index=1)
K.track('gate', lid, 'rotation_euler', K.segs((1550, 2030, math.radians(90), math.radians(-3), 'inout'),
                                              (2030, 2180, math.radians(-3), 0.0, 'inout')), D_MS, index=0)

wc = Vector((0, (RAIL - SLIDE + 404 - 14.4) / 1000, (L.TOP + DRAWER_Z + 55 + 186) / 1000))
d = L.fit_distance(SW / 1000, SH / 1000)
pos = L.hermite([(0, L.ENTRY), (900, Vector((0.16, -1.40, 1.93))), (1900, Vector((0.04, -0.86, 2.0))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (900, Vector((0.22, -0.10, 1.66))), (1900, wc + Vector((0, 0.2, -0.05))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(SW / SH, 3),
          'motion': 'The padlock springs open and drops, the perforated rack door swings aside, and the console drawer '
                    'slides out while its screen flips up to face the visitor.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        fr = [int(a) for a in L.ARGS[L.ARGS.index('--mid') + 1].split(',')]
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
