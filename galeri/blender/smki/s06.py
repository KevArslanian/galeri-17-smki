"""S06 Laporan Temuan: a solid office printer with a front output tray.

The paper path leaves the printer through a slot in the front face along the plane of the output tray, so the sheet
"Laporan Temuan Audit" stays rigid: it feeds out of the slot while the status lamp blinks and the panel reads
"Mencetak", comes to rest on the tray when the panel switches to "Selesai", and the camera settles square onto the
figure box printed on it (WINDOW).
Run: Blender --background --factory-startup --python galeri/blender/smki/s06.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S06', 3400
SCALE = 1.12
EX = Matrix.Translation((0, 0, TOP * (1 - SCALE))) @ Matrix.Scale(SCALE, 4)
Z0 = TOP / 0.001
ZS = Z0 + 236.0                    # slot height
TRAY_TILT = math.radians(-6)       # the tray rises toward the front
SW, SH = 640.0, 460.0
WIN_W, WIN_H, WIN_DY = 512.0, 288.0, -12.0
FEED = (0.85, 2.3)
ATL = 200.0


def arect(x0, y0, x1, y1):
    return (x0 / ATL, 1 - y1 / ATL, x1 / ATL, 1 - y0 / ATL)


def decal_xz(name, w, h, rect, mat, parent, loc, rot=(0, 0, 0)):
    p = C.plate_xz(name, w, h, 0.6, [mat, mat, mat], parent, loc)
    C.quad_uv(p, rect)
    for poly in p.data.polygons:
        if poly.material_index != 0:
            for li in poly.loop_indices:
                p.data.uv_layers.active.data[li].uv = ((rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2)
    p.rotation_euler = rot
    return p


def build(root):
    body = C.flat('S06_Body', '#D8D5CE', rough=0.42)
    trim = C.flat('S06_Trim', '#3A3B3E', rough=0.5)
    black = C.flat('S06_Black', '#121213', rough=0.7)
    atlas = C.printed('S06_Decals', 'smki_s06_atlas.jpg', rough=0.35)
    paper = C.printed('S06_Sheet', 'smki_s06_sheet.jpg', rough=0.75, paper_normal=True)
    plain = C.flat('S06_Paper', '#F2F1EC', rough=0.8)
    led = K.mat('S06_Led', color=(0.1, 0.8, 0.3), rough=0.3, emission=(0.2, 1.0, 0.4), emission_strength=3.0)
    win_m = C.printed('WINDOW', 'smki_s06_window.jpg', rough=0.85)

    ex = K.empty('Exhibit', root, (0, 0, 0))
    ex.matrix_basis = EX
    pr = K.empty('Printer', ex, (0, 0, 0))
    foot = C.proto(K.cyl('Foot', 16, 8, (0, 0, 0), 'Z', black, None, segs=12, bevel=1.5))
    for sx in (-1, 1):
        for y in (-60, 390):
            C.inst('Foot', foot, (sx * 330, y, Z0 + 4), parent=pr)
    K.box('Lower', (760, 520, 120), (0, 165, Z0 + 68), body, pr, bevel=8, segs=2)
    K.box('Seam', (748, 508, 10), (0, 165, Z0 + 131), trim, pr, bevel=2, segs=1)
    K.box('Main', (760, 520, 222), (0, 165, Z0 + 247), body, pr, bevel=8, segs=2)
    K.box('Cassette', (700, 8, 92), (0, -97, Z0 + 70), body, pr, bevel=3, segs=1)
    K.box('CassetteGrip', (180, 6, 16), (0, -101, Z0 + 100), trim, pr, bevel=3, segs=1)
    K.box('Gauge', (40, 4, 10), (290, -101, Z0 + 52), trim, pr, bevel=1.5, segs=1)
    K.box('SlotLipTop', (712, 14, 10), (0, -99, ZS + 16), trim, pr, bevel=3, segs=1)
    K.box('SlotLipBottom', (712, 14, 8), (0, -99, ZS - 12), trim, pr, bevel=3, segs=1)
    K.box('Slot', (692, 6, 18), (0, -113.5, ZS + 1), black, pr, bevel=1, segs=1)
    for sx in (-1, 1):
        K.box(f'SlotCheek{sx}', (12, 14, 38), (sx * 352, -99, ZS + 2), trim, pr, bevel=3, segs=1)
        K.box(f'SeamV{sx}', (3, 2, 96), (sx * 300, -95.6, Z0 + 304), trim, pr, bevel=0.6, segs=1)
        K.box(f'Grip{sx}', (4, 150, 30), (sx * 380, 260, Z0 + 300), trim, pr, bevel=1.5, segs=1)
    K.box('SeamH', (603, 2, 3), (0, -95.6, Z0 + 352), trim, pr, bevel=0.6, segs=1)
    K.box('Bezel', (730, 22, 52), (0, -102, ZS + 2), trim, pr, bevel=6, segs=2)
    K.box('BypassDoor', (420, 3, 60), (-90, -96.2, Z0 + 300), body, pr, bevel=1.5, segs=1)
    K.box('BypassGrip', (60, 6, 8), (-90, -98, Z0 + 322), trim, pr, bevel=2, segs=1)
    K.cyl('Power', 9, 6, (320, -97, Z0 + 316), 'Y', trim, pr, segs=14, bevel=1.5)
    K.box('PaperWindow', (60, 3, 14), (-290, -101.5, Z0 + 70), black, pr, bevel=1, segs=1)
    # scanner unit, lid seam, control panel
    K.box('ScanBase', (744, 504, 28), (0, 168, Z0 + 372), body, pr, bevel=5, segs=1)
    K.box('LidSeam', (736, 496, 6), (0, 168, Z0 + 389), trim, pr, bevel=1, segs=1)
    K.box('Lid', (744, 504, 30), (0, 168, Z0 + 407), body, pr, bevel=8, segs=2)
    K.box('LidGrip', (160, 10, 8), (0, -86, Z0 + 398), trim, pr, bevel=3, segs=1)
    panel = K.empty('ControlPanel', pr, (230, -96, Z0 + 352), (math.radians(28), 0, 0))
    K.box('PanelBody', (250, 96, 34), (0, 40, 0), trim, panel, bevel=6, segs=2)
    scr = [decal_xz(f'Screen{k}', 100, 50, arect(0, k * 50, 100, k * 50 + 50), atlas, panel, (-55, 40, 17.6), (math.radians(-90), 0, 0)) for k in (0, 1)]
    decal_xz('Buttons', 120, 18, arect(0, 145, 200, 175), atlas, panel, (60, 40, 17.4), (math.radians(-90), 0, 0))
    lamp = K.cyl('Lamp', 4, 4, (110, 75, 17), 'Z', led, panel, segs=10, bevel=1)
    # side vents and front label
    for sx in (-1, 1):
        decal_xz(f'Vent{sx}', 200, 110, arect(100, 0, 200, 100), atlas, pr, (sx * 380.6, 120, Z0 + 250), (0, 0, sx * math.pi / 2))
    decal_xz('Label', 200, 30, arect(0, 100, 200, 130), atlas, pr, (-210, -96.2, Z0 + 196))
    C.merge('PrinterBody', [o for o in C.kids(pr)])
    C.merge('PanelHousing', [o for o in C.kids(panel) if o.name in ('PanelBody', 'Buttons')])

    # output tray in the plane of the paper path
    tray = K.empty('Tray', ex, (0, -96, ZS), (TRAY_TILT, 0, 0))
    K.box('TrayPlate', (680, 524, 5), (0, -248, -4.5), trim, tray, bevel=1.5, segs=1)
    for sx in (-1, 1):
        K.box(f'TrayRail{sx}', (10, 524, 14), (sx * 345, -248, 2), trim, tray, bevel=2.5, segs=1)
        # fold-out support arm from the cassette front up to the underside of the tray
        K.tube(f'Arm{sx}', [(sx * 318, 4, -116), (sx * 318, -330, -12)], 6, trim, tray, segs=10)
        K.box(f'ArmFoot{sx}', (22, 10, 26), (sx * 318, 6, -116), trim, tray, bevel=3, segs=1)
        K.box(f'ArmHead{sx}', (22, 30, 8), (sx * 318, -330, -10), trim, tray, bevel=2, segs=1)
        K.cyl(f'ArmPin{sx}', 4, 30, (sx * 318, 0, -116), 'X', black, tray, segs=10, bevel=1)
    K.box('Stop', (300, 6, 26), (0, -510, 6), trim, tray, bevel=2.5, segs=1)
    for x in (-200, 0, 200):
        K.box(f'Rib{x}', (6, 480, 2), (x, -248, -1.6), trim, tray, bevel=0.8, segs=1)
    C.merge('TrayBody', C.kids(tray))
    roller = C.proto(K.cyl('Roller', 6, 120, (0, 0, 0), 'X', black, None, segs=12, bevel=1))
    rollers = [C.inst(f'Roller{x}', roller, (x, -20, 7.5), parent=tray) for x in (-220, 0, 220)]

    sheet = K.empty('Sheet', tray, (0, 0, 0))
    paper_o = C.sheet_xy('Paper', SW, SH, 0.25, [paper, plain, plain], sheet, (0, 0, 0.4))
    win = C.window(WIN_W, WIN_H, win_m, sheet, (0, WIN_DY, 0.62), (math.radians(-90), 0, 0))
    return win, sheet, scr, lamp, rollers, tray


def feed(t):
    """Distance travelled by the sheet centre along -Y (mm): constant-speed feed with short ramps, then a 6 mm slide."""
    u, r = C.ramp(t, *FEED, kind='linear'), 0.12
    if u < r:
        v = 0.5 * u * u / r
    elif u <= 1 - r:
        v = 0.5 * r + (u - r)
    else:
        v = (1 - r) - 0.5 * (1 - u) ** 2 / r
    return 514.0 * v / (1 - r) + 6.0 * C.ramp(t, FEED[1], FEED[1] + 0.25, 'out')


def animate(sheet, scr, lamp, rollers):
    C.anim(sheet, 'location', lambda t: (0, mm(250.0 - feed(t)), 0), DUR)
    C.toggle(scr[0], FEED[1] + 0.05, DUR, appear=False)
    C.toggle(scr[1], FEED[1] + 0.05, DUR, appear=True)
    blink = tuple((FEED[0] + 0.2 * k, FEED[0] + 0.2 * k + 0.1) for k in range(7))
    C.toggle(lamp, 0.0, DUR, appear=True, flicker=blink)
    for r in rollers:
        C.anim(r, 'rotation_euler', lambda t: -feed(t) / 6.0, DUR, index=0)


def main():
    root = C.setup(CODE)
    win, sheet, scr, lamp, rollers, tray = build(root)
    animate(sheet, scr, lamp, rollers)
    Mt = EX @ Matrix.Translation(mm((0, -96, ZS))) @ Matrix.Rotation(TRAY_TILT, 4, 'X')
    rest = 250.0 - feed(DUR / 1000)
    wc = Mt @ mm(Vector((0, rest + WIN_DY, 0.62)))
    n = (Mt.to_3x3() @ Vector((0, 0, 1))).normalized()
    up = (Mt.to_3x3() @ Vector((0, 1, 0))).normalized()
    p_end, t_end, up_end = C.end_pose(wc, n, up, WIN_H * SCALE)
    slot = EX @ mm(Vector((0, -96, ZS)))
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.15, (0.10, -1.32, 1.92), tuple(slot), (0, 0, 1)),
        (2.25, (0.03, -0.95, 1.86), tuple(wc + Vector((0, 0.05, 0))), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.5, 2.98),
             'The printer feeds the sheet Laporan Temuan Audit out of its front slot while the lamp blinks, the sheet '
             'comes to rest on the output tray as the panel switches to Selesai, and the camera settles square onto its figure.')


main()
