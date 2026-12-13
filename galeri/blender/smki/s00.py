"""S00 Atrium SMKI, Kartu P-17: a brass and walnut access pedestal standing on the corridor floor (no podium).

A walnut column with a reeded front panel carries a slanted brass card reader (engraved face plate, card throat,
status lamp, keypad) and, on a brass neck, a tilted glass display. The student card P-17 floats down onto the face
plate with its leading edge in the mouth, the motorised reader draws it in, the lamp turns from amber to green, the
display switches on with a short flicker (WINDOW, a lit screen), and the camera dives into the display.
Run: Blender --background --factory-startup --python galeri/blender/smki/s00.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm

CODE, DUR = 'S00', 3400
SLOPE = math.atan2(100, 260)
FACE = (0.0, 0.0, 904.0)
DISP = (0.0, 84.0, 1206.0)
DTILT = math.radians(-12)
WIN_W, WIN_H = 480.0, 270.0
CARD_W, CARD_H = 85.6, 54.0
ATL = 400.0
T_APPROACH, T_CARD = (0.5, 1.15), (1.2, 1.55)
T_LAMP, T_SCREEN = 1.6, 1.75


def arect(x0, y0, x1, y1):
    return (x0 / ATL, 1 - y1 / ATL, x1 / ATL, 1 - y0 / ATL)


def faces_where(o, pred):
    return [p.index for p in o.data.polygons if pred(p)]


def build(root):
    walnut = C.walnut('S00_Walnut', rough=0.38)
    brass = C.brass('S00_Brass', rough=0.28)
    atlas = C.printed('S00_Engraved', 'smki_s00_atlas.jpg', rough=0.45)
    atlas.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0.7
    card_m = C.printed('S00_Card', 'smki_s00_card.jpg', rough=0.35)
    gold = C.flat('S00_Gold', '#C9A24A', rough=0.25, metal=1.0)
    amber = K.mat('S00_Amber', color=(1.0, 0.55, 0.1), rough=0.2, emission=(1.0, 0.5, 0.08), emission_strength=4.0)
    green = K.mat('S00_Green', color=(0.2, 1.0, 0.4), rough=0.2, emission=(0.2, 1.0, 0.35), emission_strength=4.0)
    off = K.mat('S00_GlassOff', color=(0.012, 0.014, 0.016), rough=0.08, specular=0.8)
    dark = C.flat('S00_Dark', '#1B1A19', rough=0.55, metal=0.3)
    win_m = C.printed('WINDOW', 'smki_s00_window.jpg', rough=0.2, emissive=True, emit=0.9)

    ped = K.empty('Pedestal', root, (0, 0, 0))
    K.box('BasePlate', (560, 450, 14), (0, 0, 7), brass, ped, bevel=4, segs=1)
    K.box('Plinth', (500, 400, 70), (0, 0, 49), walnut, ped, bevel=8, segs=2)
    K.box('KickBand', (506, 406, 10), (0, 0, 24), brass, ped, bevel=2, segs=1)
    K.box('Column', (300, 220, 676), (0, 0, 84 + 338), walnut, ped, bevel=6, segs=1)
    for sx in (-1, 1):
        for sy in (-1, 1):
            K.box(f'Edge{sx}{sy}', (14, 14, 676), (sx * 146, sy * 106, 422), brass, ped, bevel=2, segs=1)
    # reeded front panel in a brass frame
    for i in range(9):
        K.cyl(f'Reed{i}', 8.5, 520, (-72 + 18 * i, -110, 420), 'Z', walnut, ped, segs=10, bevel=0)
    for name, size, loc in (('PanelT', (176, 8, 12), (0, -112, 686)), ('PanelB', (176, 8, 12), (0, -112, 154)),
                            ('PanelL', (12, 8, 544), (-88, -112, 420)), ('PanelR', (12, 8, 544), (88, -112, 420))):
        K.box(name, size, loc, brass, ped, bevel=2, segs=1)
    np_ = C.plate_xz('NamePlate', 200, 40, 3, [atlas, brass, brass], ped, (0, -111.5, 728))
    C.quad_uv(np_, arect(0, 240, 200, 280), faces_where(np_, lambda p: p.material_index == 0))
    K.box('Collar', (324, 244, 24), (0, 0, 772), brass, ped, bevel=4, segs=1)
    # slanted reader head (walnut wedge) and engraved brass face plate
    K.prism('Head', [(-130, 784), (130, 784), (130, 954), (-130, 854)], 340, 'YZ', (0, 0, 0), walnut, ped, bevel=5, segs=2)
    face = K.empty('Face', ped, FACE, (SLOPE, 0, 0))
    plate = C.sheet_xy('FacePlate', 300, 230, 3, [atlas, brass, brass], face, (0, 0, 1.5))
    C.quad_uv(plate, arect(0, 0, 300, 230), faces_where(plate, lambda p: p.material_index == 0))
    K.box('Throat', (140, 42, 22), (0, 84, 14), brass, face, bevel=4, segs=2)
    K.box('Mouth', (104, 1.5, 6), (0, 62.4, 6.2), dark, face, bevel=0.5, segs=1)
    K.tube('LampRim', C.ring_pts(11, 20, 'XY', (105, 84, 4.5)), 2.0, brass, face, segs=6)
    for i in range(12):
        col, row = i % 3, i // 3
        key = K.box(f'Key{i}', (28, 20, 5), (-34 + col * 34, -38 - row * 24, 5.5), brass, face, bevel=1.2, segs=1)
        C.uv_planar(key, arect(300 + col * 33, row * 30, 300 + col * 33 + 30, row * 30 + 28))
        key.data.materials[0] = atlas
    K.tube('Neck', [(0, 112, 940), (0, 116, 1010), (0, 112, 1080)], 16, brass, ped, segs=14)
    C.merge('PedestalBody', C.kids(ped) + C.kids(face))
    amber_l = K.cyl('LampAmber', 9, 7, (105, 84, 6.5), 'Z', amber, face, segs=16, bevel=3, r2_mm=6)
    green_l = K.cyl('LampGreen', 9, 7.2, (105, 84, 6.6), 'Z', green, face, segs=16, bevel=3, r2_mm=6)

    # card, front up; it starts in the air in front of the reader
    cardp = K.empty('Card', face, (0, -20, 110))
    card = K.slab('CardBody', K.rounded_rect(CARD_W, CARD_H, 3.2, 4), 0.8, 'XY', (0, 0, 0), [card_m, card_m, card_m], cardp,
                  uv_box=(-CARD_W / 2, -CARD_H / 2, CARD_W / 2, CARD_H / 2))
    C.quad_uv(card, (0, 1 - 54 / 110, 1, 1), faces_where(card, lambda p: p.material_index in (0, 2)))
    C.quad_uv(card, (0, 0, 1, 1 - 56 / 110), faces_where(card, lambda p: p.material_index == 1))
    K.box('Chip', (12, 9.5, 0.3), (-7.3, 5.75 - 0.0, 0.5), gold, cardp, bevel=0.1, segs=1)
    C.merge('CardP17', [card, bpy.data.objects['Chip']])

    # display on a brass neck
    disp = K.empty('Display', root, DISP, (DTILT, 0, 0))
    K.slab_holed('Frame', [(-280, -175), (280, -175), (280, 175), (-280, 175)], [[(-244, -139), (244, -139), (244, 139), (-244, 139)]],
                 36.0, (0, 0, 0), [walnut, walnut, walnut], disp, uv_box=(-280, -175, 280, 175))
    for name, size, loc in (('LipT', (500, 6, 8), (0, -19, 143)), ('LipB', (500, 6, 8), (0, -19, -143)),
                            ('LipL', (8, 6, 278), (-248, -19, 0)), ('LipR', (8, 6, 278), (248, -19, 0))):
        K.box(name, size, loc, brass, disp, bevel=1.5, segs=1)
    K.box('Back', (500, 40, 300), (0, 30, 0), dark, disp, bevel=8, segs=2)
    K.box('Hinge', (120, 40, 40), (0, 40, -150), brass, disp, bevel=8, segs=2)
    K.cyl('Lens', 3, 2, (0, -18.5, 158), 'Y', dark, disp, segs=10, bevel=0.5)
    C.merge('DisplayBody', C.kids(disp))
    win = C.window(WIN_W, WIN_H, win_m, disp, (0, -6, 0))
    offg = C.set_origin(C.plate_xz('ScreenOff', WIN_W + 4, WIN_H + 4, 0.6, [off, off, off], disp, (0, -7.2, 0)), (0, 40, 0))
    return win, cardp, amber_l, green_l, offg


def animate(cardp, amber_l, green_l, offg):
    def card_loc(t):
        a = C.ramp(t, *T_APPROACH)
        # the card comes down in an arc: height drops late, so its leading edge reaches the mouth last
        y = -20 + 56 * a + 48 * C.ramp(t, *T_CARD)
        z = 3.4 + 106.6 * (1 - a) ** 2
        return mm((0, y, z))
    C.anim(cardp, 'location', card_loc, DUR)
    C.anim(cardp, 'rotation_euler', lambda t: -0.35 * (1 - C.ramp(t, *T_APPROACH)), DUR, index=0)
    C.toggle(amber_l, T_LAMP, DUR, appear=False)
    C.toggle(green_l, T_LAMP, DUR, appear=True)
    C.toggle(offg, T_SCREEN, DUR, appear=False, flicker=((T_SCREEN + 0.06, T_SCREEN + 0.1),))


def main():
    root = C.setup(CODE)
    win, cardp, amber_l, green_l, offg = build(root)
    animate(cardp, amber_l, green_l, offg)
    Md = Matrix.Translation(mm(DISP)) @ Matrix.Rotation(DTILT, 4, 'X')
    wc = Md @ mm(Vector((0, -6, 0)))
    n = (Md.to_3x3() @ Vector((0, -1, 0))).normalized()
    up = (Md.to_3x3() @ Vector((0, 0, 1))).normalized()
    p_end, t_end, up_end = C.end_pose(wc, n, up, WIN_H)
    face_w = Vector(mm(FACE))
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.3, (0.04, -0.40, 1.19), tuple(face_w + Vector((0, 0.02, 0.03))), (0, 0, 1)),
        (2.3, (0.02, -0.50, 1.34), tuple(wc), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.45, 2.95),
             'The reader draws the student card P-17 into its throat, the status lamp turns from amber to green, the glass '
             'display lights up, and the camera dives into the screen.', podium=False)


main()
