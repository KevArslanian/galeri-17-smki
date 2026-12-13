"""S04 Rencana Audit: a walnut bracket clock with a rectangular engraved brass front plate around the dial.

The hands sweep one audit day, 08.00 to 15.30, while the pendulum behind the plate beats fast. The front plate is a
door on two knuckle hinges at its left edge: it swings open with the dial, hands, movement and pendulum on its back,
and the camera leans into the case onto the painted back panel (WINDOW).
Run: Blender --background --factory-startup --python galeri/blender/smki/s04.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S04', 3600
Z0 = TOP / 0.001
ZC = Z0 + 305.0                 # case centre
WIN_W, WIN_H, WIN_Y = 480.0, 270.0, 150.0
HX, HY = -292.0, -178.0         # door hinge axis
PW, PH = 580.0, 440.0           # front plate
DIAL = (292.0, 20.0)            # dial centre, door space (x from hinge, z from case centre)
T_SWEEP = (0.35, 2.05)
T_DOOR = (2.05, 2.85)
OPEN = math.radians(-100)
SCALE, SHIFT = 1.15, 120.0       # the clock is built at 1:1 and shown 15 percent larger, moved back on the podium


def build(root):
    walnut = C.walnut('S04_Walnut', rough=0.38)
    brass = C.brass('S04_Brass', rough=0.28)
    dark = C.brass('S04_BrassDark', rough=0.45, color='#7A5A2E')
    plate_m = C.printed('S04_Plate', 'smki_s04_plate.jpg', rough=0.3)
    plate_m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0.85
    dial_m = C.printed('S04_Dial', 'smki_s04_dial.jpg', rough=0.45)
    blued = C.flat('S04_Blued', '#1B2233', rough=0.25, metal=0.9)
    win_m = C.printed('WINDOW', 'smki_s04_window.jpg', rough=0.5)

    clock = K.empty('Clock', root, (0, SHIFT, Z0 * (1 - SCALE)))
    clock.scale = (SCALE, SCALE, SCALE)
    case = K.empty('Case', clock, (0, 0, 0))
    foot = C.proto(K.cyl('Foot', 26, 30, (0, 0, 0), 'Z', brass, None, segs=16, bevel=4, r2_mm=18))
    for sx in (-1, 1):
        for sy in (-1, 1):
            C.inst('Foot', foot, (sx * 272, sy * 148, Z0 + 15), parent=case)
    K.box('Plinth', (656, 392, 34), (0, 0, Z0 + 47), walnut, case, bevel=6, segs=2)
    K.box('PlinthStep', (628, 366, 14), (0, 0, Z0 + 71), walnut, case, bevel=3, segs=1)
    K.slab_holed('FrontFrame', [(-306, -225), (306, -225), (306, 225), (-306, 225)],
                 [[(-270, -200), (270, -200), (270, 200), (-270, 200)]], 20.0, (0, -165, ZC), [walnut, walnut, walnut], case,
                 uv_box=(-306, -225, 306, 225))
    for sx in (-1, 1):
        K.box(f'Side{sx}', (26, 330, 450), (sx * 293, 10, ZC), walnut, case, bevel=3, segs=1)
        # fielded panel on the outside of each side and a brass ring handle
        K.box(f'SidePanel{sx}', (8, 250, 330), (sx * 307, 10, ZC), walnut, case, bevel=4, segs=1)
        K.cyl(f'Rose{sx}', 16, 8, (sx * 314, 10, ZC + 110), 'X', brass, case, segs=16, bevel=2)
        K.tube(f'Ring{sx}', C.ring_pts(38, 28, 'YZ', (sx * 318, 10, ZC + 76)), 4.2, brass, case, segs=8)
    K.box('Bottom', (560, 330, 26), (0, 10, Z0 + 93), walnut, case, bevel=2, segs=1)
    K.box('TopBoard', (560, 330, 26), (0, 10, Z0 + 517), walnut, case, bevel=2, segs=1)
    K.box('Back', (560, 24, 400), (0, 163, ZC), walnut, case, bevel=2, segs=1)
    K.box('Cornice', (646, 386, 18), (0, 2, Z0 + 539), walnut, case, bevel=5, segs=2)
    K.box('CorniceStep', (606, 350, 14), (0, 2, Z0 + 555), walnut, case, bevel=3, segs=1)
    K.box('Caddy', (560, 300, 54), (0, 2, Z0 + 589), walnut, case, bevel=20, segs=3)
    K.box('CaddyCap', (420, 200, 14), (0, 2, Z0 + 622), walnut, case, bevel=5, segs=2)
    for sx in (-1, 1):
        K.box(f'HandleMount{sx}', (26, 30, 22), (sx * 128, 2, Z0 + 638), brass, case, bevel=4, segs=1)
    arc = [(128 * math.cos(math.pi * i / 18), 2, Z0 + 642 + 92 * math.sin(math.pi * i / 18)) for i in range(19)]
    K.tube('Handle', arc, 6.5, brass, case, segs=10)
    # brass slip frame around the painted panel, outside the WINDOW face
    for name, size, loc in (('SlipT', (WIN_W + 24, 6, 12), (0, WIN_Y - 1, ZC + WIN_H / 2 + 6)), ('SlipB', (WIN_W + 24, 6, 12), (0, WIN_Y - 1, ZC - WIN_H / 2 - 6)),
                            ('SlipL', (12, 6, WIN_H), (-WIN_W / 2 - 6, WIN_Y - 1, ZC)), ('SlipR', (12, 6, WIN_H), (WIN_W / 2 + 6, WIN_Y - 1, ZC))):
        K.box(name, size, loc, brass, case, bevel=1.5, segs=1)
    win = C.window(WIN_W, WIN_H, win_m, case, (0, WIN_Y, ZC))
    # static hinge knuckles on the case
    knuckle = C.proto(K.cyl('Knuckle', 5.5, 56, (0, 0, 0), 'Z', brass, None, segs=12, bevel=1))
    for dz in (-150, 150):
        C.inst('Knuckle', knuckle, (HX, HY, ZC + dz), parent=case)
    C.merge('CaseBody', C.kids(case))

    # Door: plate, dial, hands, keyhole, movement and pendulum, all hinged at the left edge.
    door = K.empty('Door', clock, (HX, HY, ZC))
    C.plate_xz('Plate', PW, PH, 6, [plate_m, dark, dark], door, (PW / 2 + 2, 0, 0), bevel=1.0)
    C.disc_xz('Dial', 170, 3, [dial_m, dark, brass], door, (DIAL[0], -4.5, DIAL[1]), segs=64)
    K.tube('Bezel', C.ring_pts(172, 64, 'XZ', (DIAL[0], -6.5, DIAL[1])), 3.2, brass, door, segs=8)
    K.cyl('Escutcheon', 11, 3, (PW - 28, -4.5, -10), 'Y', brass, door, segs=16, bevel=1)
    K.cyl('Knob', 9, 16, (PW - 28, -12, 34), 'Y', brass, door, segs=14, bevel=3, r2_mm=7)
    leaf = C.proto(K.box('Leaf', (34, 2.5, 50), (0, 0, 0), dark, None, bevel=0.8, segs=1))
    for dz in (-150, 150):
        C.inst('Leaf', leaf, (16, -4.2, dz), parent=door)
    # movement behind the plate
    mx, mz = DIAL[0], DIAL[1] - 10
    for y in (34.0, 86.0):
        C.plate_xz(f'MovPlate{y:.0f}', 250, 214, 4, [brass, brass, dark], door, (mx, y, mz), bevel=0.6, r_mm=14)
    pillar = C.proto(K.cyl('Pillar', 5, 52, (0, 0, 0), 'Y', dark, None, segs=10, bevel=1))
    for sx in (-1, 1):
        for sz in (-1, 1):
            C.inst('Pillar', pillar, (mx + sx * 108, 60, mz + sz * 90), parent=door)
    for i, (r, n, dx, dz) in enumerate(((78, 40, -28, 18), (46, 28, 74, 40), (32, 20, 50, -66), (24, 16, -70, -72))):
        g = K.prism(f'Gear{i}', C.gear_outline(r, n, 5.0), 3.0, 'XZ', (mx + dx, 50 + i * 7, mz + dz), brass, door, bevel=0.0, segs=1)
        K.cyl(f'Arbor{i}', 3.2, 50, (mx + dx, 60, mz + dz), 'Y', dark, door, segs=8, bevel=0.5)
    K.cyl('Escape', 20, 3, (mx, 46, mz + 84), 'Y', brass, door, segs=24, bevel=0.5)
    C.merge('Movement', [o for o in C.kids(door) if o.name.startswith(('MovPlate', 'Gear', 'Arbor', 'Escape'))])
    pend = K.empty('Pendulum', door, (mx, 96, mz - 40))
    K.box('Rod', (6, 3, 118), (0, 0, -59), dark, pend, bevel=1, segs=1)
    K.prism('Bob', [(30 * math.cos(2 * math.pi * i / 28), 30 * math.sin(2 * math.pi * i / 28)) for i in range(28)], 9, 'XZ', (0, 0, -122), brass, pend, bevel=2, segs=2)
    C.merge('PendulumBody', C.kids(pend))
    C.merge('DoorBody', [o for o in C.kids(door) if o.name in ('Plate', 'Escutcheon', 'Knob', 'Bezel')])
    # hands on their own pivots
    hour = K.empty('HourHand', door, (0, 0, 0))
    minute = K.empty('MinuteHand', door, (0, 0, 0))
    hour.location = mm((DIAL[0], 0, DIAL[1]))
    minute.location = mm((DIAL[0], 0, DIAL[1]))
    hp = [(-5, -26), (5, -26), (4, 0), (3.2, 62), (12, 74), (14, 86), (6, 98), (0, 112), (-6, 98), (-14, 86), (-12, 74), (-3.2, 62), (-4, 0)]
    mp = [(-4, -34), (4, -34), (3, 0), (2.4, 148), (0, 160), (-2.4, 148), (-3, 0)]
    for o, pts, y in ((hour, hp, -8.5), (minute, mp, -10.5)):
        h = K.prism(o.name + 'Blade', pts, 1.6, 'XZ', (0, y, 0), blued, o, bevel=0.3, segs=1)
    K.cyl('Boss', 7, 8, (0, -12.5, 0), 'Y', brass, minute, segs=14, bevel=1.5)
    return win, door, hour, minute, pend


def animate(door, hour, minute, pend):
    def day(t):
        u = C.ramp(t, *T_SWEEP)
        return 480 + (930 - 480) * u            # minutes since midnight
    C.anim(hour, 'rotation_euler', lambda t: 2 * math.pi * day(t) / 720, DUR, index=1)
    C.anim(minute, 'rotation_euler', lambda t: 2 * math.pi * day(t) / 60, DUR, index=1)
    C.anim(pend, 'rotation_euler', lambda t: math.radians(6) * math.sin(2 * math.pi * 2.4 * t) * (1 - C.ramp(t, 2.0, 2.4)), DUR, index=1)
    C.anim(door, 'rotation_euler', lambda t: OPEN * K.spring(min(1, max(0, (t - T_DOOR[0]) / (T_DOOR[1] - T_DOOR[0]))), 1.3), DUR, index=2)


def main():
    root = C.setup(CODE)
    win, door, hour, minute, pend = build(root)
    animate(door, hour, minute, pend)
    W = lambda v: Vector((v[0] * SCALE, v[1] * SCALE + SHIFT, Z0 + (v[2] - Z0) * SCALE)) * 0.001
    wc = W((0, WIN_Y, ZC))
    p_end, t_end, up_end = C.end_pose(wc, (0, -1, 0), (0, 0, 1), WIN_H * SCALE)
    dial_w = W((HX + DIAL[0], HY - 5, ZC + DIAL[1]))
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.35, (0.12, -1.12, 1.74), dial_w, (0, 0, 1)),
        (2.2, (0.17, -0.72, 1.66), (0.05, 0.1, 1.58), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.75, 3.25),
             'The hands sweep one audit day from 08.00 to 15.30, then the engraved brass front plate swings open on its '
             'left hinges with dial, movement and pendulum, and the camera leans into the case onto the painted back panel.')


main()
