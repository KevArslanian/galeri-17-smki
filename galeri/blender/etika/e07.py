"""E07 Pengembangan Perangkat Lunak: a laptop (exhibit scale, 500 x 312.5 mm screen) on an aluminium column stand with
a tray tilted 12 degrees.

The lid opens, the screen wakes, a code editor scrolls in three steps (stacked screen layers stepping back into the
lid shell), and the last editor view is WINDOW (aspect 1.6). Run: Blender -b --factory-startup -t 4 --python e07.py
[-- --render]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as L
from lib import K, mm, Vector, Matrix

CODE, DUR = 'E07', 2.8
D_MS = DUR * 1000
SW, SH = 500.0, 312.5
TILT = math.radians(12)
TRAY_Z = 380.0
HINGE = Vector((0, 175, 28))     # in the tilted tray frame
LID_H, CHIN = 352.0, 8.0
SCZ = 6 + CHIN + SH / 2 + 12      # screen centre above the hinge (lid frame)
OPEN = -TILT                      # lid angle (tray frame) at which the screen stands vertical
REVEAL = [1.95, 2.55]
A = {'keys': (0.0, 0.36328, 0.70, 1.0), 'logo': (0.0, 0.0, 0.5, 0.36328)}

root = L.start(CODE, DUR)
base = K.empty('E07_Base', root, (0, 0, L.TOP))

alu = L.tiled(K.mat('E07_Alu', color=K.srgb('#BFC3C7'), rough=0.3, metal=1.0, normal='etika_brushed_n.jpg',
                    normal_strength=0.25), 3)
dark = K.mat('E07_Dark', color=K.srgb('#1A1B1D'), rough=0.45, metal=0.3)
rubber = K.mat('E07_Rubber', color=K.srgb('#111111'), rough=0.85)
atl = K.mat('E07_Atlas', tex='etika_e07_atlas.jpg', rough=0.4, metal=0.6)
sleep = K.mat('E07_Sleep', color=K.srgb('#050607'), rough=0.05, specular=0.6)
flip = K.mat('E07_Flip', tex='etika_e07_flip.jpg', rough=0.25, emission=(0, 0, 0))
nt = flip.node_tree
b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
t = next(n for n in nt.nodes if n.type == 'TEX_IMAGE')
nt.links.new(t.outputs['Color'], b.inputs['Emission Color'])
b.inputs['Emission Strength'].default_value = 1.0
screen = L.window_mat('etika_e07_window.jpg', emissive=1.0, rough=0.25)

# Stand ------------------------------------------------------------------------------------------------
sp = []
sp.append(L.lathe('E07_Disc', [(0.1, 0), (196, 0), (200, 3), (200, 10), (196, 14), (60, 16), (40, 18), (0.1, 18)], segs=48,
                  mat=alu, parent=base))
sp.append(L.lathe('E07_DiscRing', [(188, 0.0), (198, 0.0), (198, 2), (188, 2)], segs=48, mat=rubber, parent=base))
sp.append(K.cyl('E07_Column', 26, TRAY_Z - 60, (0, 20, (TRAY_Z - 60) / 2 + 18), mat=alu, parent=base, segs=24, bevel=1.5))
sp.append(K.cyl('E07_Knuckle', 34, 70, (0, 20, TRAY_Z - 30), axis='X', mat=dark, parent=base, segs=24, bevel=3.0))
sp.append(K.cyl('E07_Knob', 18, 16, (44, 20, TRAY_Z - 30), axis='X', mat=alu, parent=base, segs=20, bevel=2.0))
L.sharp(sp[0], 40)
stand = L.merge('E07_Stand', sp)
tray = K.empty('E07_Tray', base, (0, 0, TRAY_Z))
tray.rotation_euler = (TILT, 0, 0)
tp = [K.box('E07_TrayPlate', (600, 420, 6), (0, 0, 3), alu, tray, bevel=1.5, segs=1)]
tp.append(K.box('E07_Lip', (600, 10, 22), (0, -205, 11), alu, tray, bevel=2.0, segs=2))
tp.append(K.box('E07_Mount', (120, 90, 24), (0, 20, -12), dark, tray, bevel=3.0, segs=1))
for x in (-200, 200):
    tp.append(K.box(f'E07_Rail{x}', (14, 380, 4), (x, 0, 8), rubber, tray, bevel=1.0, segs=1))
L.merge('E07_TrayPart', tp)

# Laptop base ------------------------------------------------------------------------------------------
lb = []
lb.append(K.box('E07_Body', (540, 370, 18), (0, -4, 10 + 9), alu, tray, bevel=4.0, segs=3))
kb = K.slab('E07_Keys', [(-235, -75), (235, -75), (235, 75), (-235, 75)], 0.6, plane='XY', loc_mm=(0, 60, 28.1),
            mats=[atl, dark, dark], parent=tray)
L.atlas(kb, A['keys'], slot=0)
lb.append(kb)
lb.append(K.box('E07_Pad', (150, 95, 0.6), (0, -110, 28.0), dark, tray, bevel=0.3, segs=1))
for s in (-1, 1):
    for k in range(3):
        lb.append(K.box(f'E07_Port{s}{k}', (2, 12 if k else 18, 6), (s * 270.5, -40 + k * 30, 19), dark, tray, bevel=0.5, segs=1))
    lb.append(K.cyl(f'E07_HingeBarrel{s}', 8, 70, (s * 180, HINGE.y, HINGE.z - 2), axis='X', mat=dark, parent=tray, segs=16,
                    bevel=1.5))
for x in (-230, 230):
    for y in (-160, 150):
        lb.append(K.cyl(f'E07_Foot{x}{y}', 9, 3, (x, y, 8.5), mat=rubber, parent=tray, segs=12, bevel=0.8))
L.merge('E07_LaptopBase', lb)

# Lid (built standing, screen towards -Y), on its hinge ------------------------------------------------
lid = K.empty('E07_Lid', tray, tuple(HINGE))
lp = [K.box('E07_LidShell', (540, 8, LID_H), (0, 4, 6 + LID_H / 2), alu, lid, bevel=3.0, segs=2)]
lp.append(K.box('E07_BezelGlass', (534, 1.2, LID_H - 6), (0, -0.6, 6 + LID_H / 2), dark, lid, bevel=0.5, segs=1))
logo = K.slab('E07_Logo', [(-30, -12), (30, -12), (30, 12), (-30, 12)], 0.3, plane='XZ', loc_mm=(0, 8.2, 6 + LID_H / 2),
              mats=[atl, alu, alu], parent=lid)
logo.rotation_euler = (0, 0, math.pi)
L.atlas(logo, A['logo'], slot=0)
lp.append(logo)
lp.append(K.cyl('E07_Camera', 3, 1, (0, -1.4, 6 + LID_H - 9), axis='Y', mat=sleep, parent=lid, segs=12, bevel=0.3))
L.merge('E07_LidPart', lp)
# stacked screen layers, front to back: sleep glass, boot, editor 0, 3, 6 lines; WINDOW (editor at line 10) last
layers = []
cells = [None, (0, 0.5, 0.5, 1.0), (0.5, 0.5, 1.0, 1.0), (0, 0, 0.5, 0.5), (0.5, 0, 1.0, 0.5)]
for i, cell in enumerate(cells):
    y = -1.4 - (len(cells) - i) * 0.6
    o = L.window(SW, SH, sleep if cell is None else flip, parent=lid, loc_mm=(0, y, SCZ))
    o.name = o.data.name = f'E07_Layer{i}'
    if cell:
        L.atlas(o, cell)
    layers.append((o, y))
win = L.window(SW, SH, screen, parent=lid, loc_mm=(0, -1.4, SCZ))

# Motion ------------------------------------------------------------------------------------------------
K.track('gate', lid, 'rotation_euler', K.segs((150, 1150, math.radians(90), OPEN - math.radians(3), 'inout'),
                                              (1150, 1450, OPEN - math.radians(3), OPEN, 'inout')), D_MS, index=0)
steps = [620, 1000, 1250, 1500, 1750]    # sleep off, boot off, three scroll steps
for (o, y), t_ in zip(layers, steps):
    K.track('gate', o, 'location', K.segs((t_, t_ + 34, mm(y), mm(3.0), 'linear')), D_MS, index=1)

M = Matrix.Translation(mm(Vector((0, 0, L.TOP + TRAY_Z)))) @ Matrix.Rotation(TILT, 4, 'X') @ Matrix.Translation(mm(HINGE)) \
    @ Matrix.Rotation(OPEN, 4, 'X') @ Matrix.Translation(mm(Vector((0, -1.4, SCZ))))
wc = M.translation.copy()
d = L.fit_distance(SW / 1000, SH / 1000)
pos = L.hermite([(0, L.ENTRY), (900, Vector((0.14, -1.45, 1.92))), (1800, Vector((0.03, -0.70, 1.88))),
                 (D_MS, wc + Vector((0, -d, 0)))])
aim = L.hermite([(0, Vector((0, 1.0, 1.955))), (900, Vector((0.0, 0.0, 1.72))), (1800, wc + Vector((0, 0.1, 0))),
                 (D_MS, wc)])
cam = L.camera(root, pos, aim, D_MS)

extras = {'code': CODE, 'duration': DUR, 'reveal': REVEAL, 'windowAspect': round(SW / SH, 3),
          'motion': 'The laptop lid opens on its tilted stand, the screen wakes and the code editor scrolls down in three '
                    'steps while the camera leans into the screen.'}
L.export(CODE, extras)
L.check(DUR)
L.window_report()
if '--render' in L.ARGS:
    fr = [0, int(round(sum(REVEAL) / 2 * L.FPS)), int(round(DUR * L.FPS))]
    if '--mid' in L.ARGS:
        fr = [int(a) for a in L.ARGS[L.ARGS.index('--mid') + 1].split(',')]
    L.render_stills(CODE, fr, os.path.join(L.SCRATCH, 'dest_garden.png'))
