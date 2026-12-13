"""S05 Verifikasi Bukti: a slanted evidence light table.

A walnut light box tilted 22 degrees on a brass trestle. An evidence photograph (WINDOW, with its paper border) is held
by four brass bulldog clips; numbered evidence markers, a centimetre scale and a manila evidence tag lie around it. The
light box switches on with a short flicker, a magnifier on a two-link brass arm sweeps across the print and swings
aside, and the camera dives square onto the photograph.
Run: Blender --background --factory-startup --python galeri/blender/smki/s05.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S05', 3400
TILT = math.radians(22)
PIV = (0.0, 0.0, 1596.0)              # light surface centre, room frame (mm)
WIN_W, WIN_H = 512.0, 288.0
PRINT = (552.0, 328.0, 10.0)          # paper width, height, y offset of its centre
J1 = (395.0, 280.0, 96.0)             # arm shoulder, table space
L1, L2 = 360.0, 320.0
ATL = 400.0                           # atlas canvas, mm
SCALE = 1.2                           # built at 1:1, shown 20 percent larger (scaled about the podium centre)
EX = Matrix.Translation((0, 0, TOP * (1 - SCALE))) @ Matrix.Scale(SCALE, 4)


def arect(x0, y0, x1, y1):
    """Atlas rectangle given in canvas mm (y down) as a UV rect."""
    return (x0 / ATL, 1 - y1 / ATL, x1 / ATL, 1 - y0 / ATL)


def ik(p):
    """Two-link planar IK, elbow toward +Y. p relative to the shoulder (mm). Returns (a1, a2) in radians."""
    x, y = p
    d = min(L1 + L2 - 1e-3, math.hypot(x, y))
    c2 = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    a2 = -math.acos(max(-1, min(1, c2)))
    k1, k2 = L1 + L2 * math.cos(a2), L2 * math.sin(a2)
    a1 = math.atan2(y, x) - math.atan2(k2, k1)
    return a1, a2


def lens_path(t):
    pts = [(0.0, (575.0, -40.0)), (0.45, (575.0, -40.0)), (1.05, (-190.0, 90.0)), (1.8, (170.0, -50.0)), (2.4, (590.0, -70.0)), (9, (590.0, -70.0))]
    for (t0, a), (t1, b) in zip(pts, pts[1:]):
        if t <= t1:
            u = C.ramp(t, t0, t1)
            return (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)
    return pts[-1][1]


def build(root):
    walnut = C.walnut('S05_Walnut', rough=0.4)
    brass = C.brass('S05_Brass', rough=0.3)
    atlas = C.printed('S05_Atlas', 'smki_s05_atlas.jpg', rough=0.7)
    lit = K.mat('S05_LightPanel', color=(0.95, 0.95, 0.92), rough=0.6, emission=(1.0, 0.97, 0.9), emission_strength=1.6)
    off = C.flat('S05_PanelOff', '#9A9C9A', rough=0.55)
    glass = K.mat('S05_Lens', color=(0.85, 0.9, 0.92), rough=0.04, alpha=0.16, specular=0.9)
    rubber = C.flat('S05_Rubber', '#141414', rough=0.8)
    win_m = C.printed('WINDOW', 'smki_s05_window.jpg', rough=0.45)

    ex = K.empty('Exhibit', root, (0, 0, 0))
    ex.matrix_basis = EX
    top = K.empty('Table', ex, PIV, (TILT, 0, 0))
    K.box('Body', (820, 600, 60), (0, 0, -33), walnut, top, bevel=4, segs=1)
    for name, size, loc in (('RimB', (820, 30, 16), (0, -285, 6)), ('RimT', (820, 30, 16), (0, 285, 6)),
                            ('RimL', (30, 540, 16), (-395, 0, 6)), ('RimR', (30, 540, 16), (395, 0, 6))):
        K.box(name, size, loc, walnut, top, bevel=3, segs=1)
    cap = C.proto(K.box('Cap', (36, 36, 20), (0, 0, 0), brass, None, bevel=3, segs=1))
    for sx in (-1, 1):
        for sy in (-1, 1):
            C.inst('CornerCap', cap, (sx * 396, sy * 286, 6), parent=top)
    K.box('Panel', (760, 540, 4), (0, 0, -2), lit, top, bevel=0.5, segs=1)
    C.plate_xz('NamePlate', 200, 40, 2, [atlas, brass, brass], top, (0, -301, -30))
    C.quad_uv(bpy.data.objects['NamePlate'], arect(200, 0, 400, 40), [p.index for p in bpy.data.objects['NamePlate'].data.polygons if p.material_index == 0])
    C.merge('TableBody', C.kids(top))
    offp = K.box('PanelOff', (760, 540, 0.6), (0, 0, 0.3), off, top, bevel=0.0, segs=1)

    # print, WINDOW and clips
    pw, ph, py = PRINT
    paper = C.sheet_xy('PrintPaper', pw, ph, 0.3, [atlas, atlas, atlas], top, (0, py, 0.75))
    C.quad_uv(paper, arect(305, 305, 395, 395))
    win = C.window(WIN_W, WIN_H, win_m, top, (0, py, 1.0), (math.radians(-90), 0, 0))
    clip = K.box('ClipJaw', (42, 18, 7), (0, 0, 4.4), brass, None, bevel=1.5, segs=1)
    K.tube('ClipWire', [(-15, 6, 7), (-15, 22, 16), (15, 22, 16), (15, 6, 7)], 1.3, brass, clip, segs=6)
    clip = C.proto(C.merge('Clip', [clip, bpy.data.objects['ClipWire']]))
    for sx in (-1, 1):
        C.inst('ClipTop', clip, (sx * 170, py + ph / 2 - 4, 0.9), parent=top)
        C.inst('ClipBottom', clip, (sx * 170, py - ph / 2 + 4, 0.9), (0, 0, math.pi), parent=top)

    # evidence markers (tent cards), centimetre scale, manila tag with string
    for i, (x, y, rz) in enumerate(((-330, 190, 0.15), (-332, -30, -0.1), (334, -170, 0.2))):
        parts = []
        for side in (-1, 1):
            p = C.plate_xz(f'Tag{i}{side}', 60, 45, 0.6, [atlas, atlas, atlas], None)
            C.quad_uv(p, arect(i * 60, 0, i * 60 + 60, 45))
            p.rotation_euler = (side * math.radians(28), 0, 0)
            p.location = mm((0, side * 10.5, 19.9))
            if side > 0:
                p.rotation_euler = (math.radians(-28), 0, math.pi)
            parts.append(p)
        tag = C.merge(f'Marker{i + 1}', parts)
        bpy.context.view_layer.update()
        tag.data.transform(tag.matrix_basis)
        tag.matrix_basis = Matrix.Identity(4)
        tag.parent = top
        tag.location = mm((x, y, 0.5))
        tag.rotation_euler = (0, 0, rz)
    scale = C.sheet_xy('Scale', 200, 30, 0.8, [atlas, atlas, atlas], top, (-150, -214, 0.6))
    C.quad_uv(scale, arect(0, 50, 200, 80))
    mtag = C.sheet_xy('ManilaTag', 110, 55, 0.5, [atlas, atlas, atlas], top, (170, -214, 0.6))
    C.quad_uv(mtag, arect(0, 90, 110, 145))
    mtag.rotation_euler = (0, 0, math.radians(-7))
    K.tube('String', [(122, -214, 1.2), (100, -200, 1.2), (80, -176, 1.0), (40, -170, 1.0), (0, -180, 0.9)], 0.8, K.mat('S05_String', color=(0.55, 0.45, 0.32), rough=0.9), top, segs=5)

    # magnifier arm: clamp and post on the back right rim, two links, lens head
    K.box('Clamp', (44, 44, 40), (J1[0], J1[1], -6), brass, top, bevel=4, segs=1)
    K.cyl('ClampScrew', 6, 60, (J1[0], J1[1], -50), 'Z', brass, top, segs=10, bevel=1)
    K.cyl('Post', 9, J1[2] - 12, (J1[0], J1[1], 14 + (J1[2] - 12) / 2), 'Z', brass, top, segs=14, bevel=1.5)
    C.merge('ArmBase', [bpy.data.objects[n] for n in ('Clamp', 'ClampScrew', 'Post')])
    s1 = K.empty('Shoulder', top, J1)
    K.cyl('Joint1', 15, 26, (0, 0, 0), 'Z', brass, s1, segs=18, bevel=2)
    K.box('Link1', (L1, 16, 10), (L1 / 2, 0, 0), brass, s1, bevel=2.5, segs=1)
    C.merge('Arm1', C.kids(s1))
    s2 = K.empty('Elbow', s1, (L1, 0, 0))
    K.cyl('Joint2', 14, 24, (0, 0, 8), 'Z', brass, s2, segs=18, bevel=2)
    K.cyl('JointKnob', 8, 12, (0, 0, 26), 'Z', walnut, s2, segs=14, bevel=2)
    K.box('Link2', (L2 - 70, 14, 9), ((L2 - 70) / 2, 0, 8), brass, s2, bevel=2.5, segs=1)
    K.tube('Ring', C.ring_pts(70, 40, 'XY', (L2, 0, 8)), 5.5, brass, s2, segs=8)
    K.box('Yoke', (20, 12, 12), (L2 - 72, 0, 8), brass, s2, bevel=2, segs=1)
    C.merge('Arm2', C.kids(s2))
    K.slab('LensGlass', [(L2 + 67 * math.cos(2 * math.pi * i / 40), 67 * math.sin(2 * math.pi * i / 40)) for i in range(40)], 3.0, 'XY',
           (0, 0, 8), [glass, glass, glass], s2)

    # brass trestle under the tilted box, walnut plinth on the podium
    z0 = TOP / 0.001
    base = K.empty('Stand', ex, (0, 0, 0))
    K.box('Plinth', (900, 560, 28), (0, 10, z0 + 14), walnut, base, bevel=5, segs=2)
    Mt = Matrix.Translation(mm(PIV)) @ Matrix.Rotation(TILT, 4, 'X')
    for sx in (-1, 1):
        for ly, h in ((-230, 0), (230, 0)):
            a = Mt @ mm(Vector((sx * 350, ly, -63)))
            b = Vector((a.x, a.y, mm(z0 + 28)))
            K.tube(f'Leg{sx}{ly}', [tuple(b / 0.001), tuple(a / 0.001)], 11, brass, base, segs=12)
        f = Mt @ mm(Vector((sx * 350, -230, -63)))
        r = Mt @ mm(Vector((sx * 350, 230, -63)))
        K.tube(f'Brace{sx}', [(f.x / 0.001, f.y / 0.001, z0 + 120), (r.x / 0.001, r.y / 0.001, z0 + 120)], 7, brass, base, segs=10)
    K.tube('Stretcher', [(-350, 10, z0 + 120), (350, 10, z0 + 120)], 7, brass, base, segs=10)
    C.merge('StandBody', C.kids(base))
    return win, offp, s1, s2, top


def animate(offp, s1, s2):
    C.toggle(offp, 0.30, DUR, appear=False, flicker=((0.36, 0.41),))

    def angles(t):
        x, y = lens_path(t)
        return ik((x - J1[0], y - J1[1]))
    C.anim(s1, 'rotation_euler', lambda t: angles(t)[0], DUR, index=2)
    C.anim(s2, 'rotation_euler', lambda t: angles(t)[1], DUR, index=2)


def main():
    root = C.setup(CODE)
    win, offp, s1, s2, top = build(root)
    animate(offp, s1, s2)
    bpy.context.view_layer.update()
    Mt = EX @ Matrix.Translation(mm(PIV)) @ Matrix.Rotation(TILT, 4, 'X')
    wc = Mt @ mm(Vector((0, PRINT[2], 1.0)))
    n = (Mt.to_3x3() @ Vector((0, 0, 1))).normalized()
    up = (Mt.to_3x3() @ Vector((0, 1, 0))).normalized()
    p_end, t_end, up_end = C.end_pose(wc, n, up, WIN_H * SCALE)
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.2, (-0.12, -1.30, 1.93), (0.0, 0.0, 1.64), (0, 0, 1)),
        (2.25, (-0.04, -0.70, 2.00), tuple(wc), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.45, 2.95),
             'The light table flickers on, a brass magnifier on an articulated arm sweeps across the clipped evidence '
             'photograph and swings aside, and the camera dives square onto the photograph.')


main()
