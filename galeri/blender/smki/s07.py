"""S07 Kampus UCD: a folded campus map comes out of a cardboard map tube and unfolds on the podium.

The map (1120 x 630 mm, eight columns by two rows) is folded in half along its long centre line and then roll folded,
so the folded packet carries the red cover panel on top. A brass cap lifts off the kraft map tube, the packet rises
out of it, tips over and lands at the left of the podium. The roll fold then opens panel by panel to the right: each
step turns the remaining packet over its right edge and lays one more column flat. Behind that wave the top row
swings up and over to complete the sheet. The 16:9 inset in the middle of the map shows the Atrium SMKI and is the
WINDOW; it takes over from the identical map print once the sheet lies flat.
Run: Blender --background --factory-startup --python galeri/blender/smki/s07.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S07', 3600
FPS = 30
W, H, N = 140.0, 315.0, 8           # panel width, row height, columns (mm)
LT = 0.5                            # layer pitch of the folded sheets
ST = 0.2                            # sheet thickness
MAPW, MAPH = W * N, 2 * H
TUBE = (-460.0, 500.0)              # tube axis on the podium
R_OUT, R_IN, TUBE_H = 80.0, 76.0, 400.0
CAP_REST = (-270.0, 620.0)
LAND = (-560.0, 0.0, TOP / 0.001 + 0.25)   # map origin (left edge, centre line) once landed
PC = Vector((W / 2, -H / 2, 7.5 * LT))     # packet centre in map space
T_CAP, T_RISE, T_TIP = (0.12, 0.6), (0.45, 1.0), (0.92, 1.38)
ROLL0, ROLL_STEP, ROLL_LEN = 1.40, 0.10, 0.30
FLIP0, FLIP_LEN = 1.61, 0.30
T_WIN = 2.64
WIN_W, WIN_H = 560.0, 315.0
BACK_T, BACK_B, LABEL = (1 - 288 / 1024, 1.0), (1 - 588 / 1024, 1 - 300 / 1024), (1 - 1022 / 1024, 1 - 600 / 1024)


def c_axis(k):
    """Height of the roll axis for step k, chosen so the turned-over packet lands one layer above the column below."""
    return LT * (17 - 2 * k) / 2


def roll(k, s):
    a = math.pi * (1 + s)
    o = Vector((mm(k * W), 0, mm(c_axis(k))))
    return Matrix.Translation(o) @ Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation(-o)


def tfold(s):
    o = Vector((0, 0, mm(LT / 2)))
    return Matrix.Translation(o) @ Matrix.Rotation(math.pi * (1 - s), 4, 'X') @ Matrix.Translation(-o)


def s_roll(k, t):
    t0 = ROLL0 + (k - 1) * ROLL_STEP
    return C.ramp(t, t0, t0 + ROLL_LEN)


def s_flip(i, t):
    t0 = FLIP0 + i * ROLL_STEP
    return C.ramp(t, t0, t0 + FLIP_LEN)


def panel(name, i, top, mats, parent):
    """One map panel as a thin slab centred on its own origin. Slots: 0 front print, 1 back print, 2 paper edge."""
    cx, cy = i * W + W / 2, (H / 2 if top else -H / 2)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    xs, ys, zs = (-W / 2, W / 2), (-H / 2, H / 2), (-ST / 2, ST / 2)
    v = {(a, b, c): bm.verts.new(mm((xs[a], ys[b], zs[c]))) for a in (0, 1) for b in (0, 1) for c in (0, 1)}

    def uv_front(x, y):
        return ((cx + x) / MAPW, (cy + y + H) / MAPH)

    def uv_back(x, y):
        X, Y = cx + x, cy + y
        if top:
            return (X / MAPW, BACK_T[0] + (1 - Y / H) * (BACK_T[1] - BACK_T[0]))
        return (1 - X / MAPW, BACK_B[0] + (Y + H) / H * (BACK_B[1] - BACK_B[0]))
    faces = [((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1), 0, uv_front),
             ((0, 1, 0), (1, 1, 0), (1, 0, 0), (0, 0, 0), 1, uv_back),
             ((0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1), 2, None),
             ((1, 1, 0), (0, 1, 0), (0, 1, 1), (1, 1, 1), 2, None),
             ((0, 1, 0), (0, 0, 0), (0, 0, 1), (0, 1, 1), 2, None),
             ((1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1), 2, None)]
    for *ks, slot, fn in faces:
        f = bm.faces.new([v[k] for k in ks])
        f.material_index = slot
        for l, k in zip(f.loops, ks):
            l[uv].uv = fn(xs[k[0]], ys[k[1]]) if fn else (0.5, 0.5)
    o = K.obj_from_bm(name, bm, mats, parent, (cx, cy, 0), smooth=False, weighted=False)
    o.rotation_mode = 'QUATERNION'
    return o


def tube_body(name, mats, parent, loc):
    """Kraft map tube with an open top: outer wall in three bands (kraft, printed label, kraft), rim, dark inside."""
    n = 48
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    ang = [math.pi / 2 + 2 * math.pi * j / n for j in range(n + 1)]

    def ring(r, z):
        return [bm.verts.new(mm((r * math.cos(a), r * math.sin(a), z))) for a in ang]

    def band(lo, hi, slot, uvf, flip=False):
        for j in range(n):
            q = [(lo, j), (lo, j + 1), (hi, j + 1), (hi, j)]
            if flip:
                q.reverse()
            f = bm.faces.new([r[k] for r, k in q])
            f.material_index = slot
            for l, (r, k) in zip(f.loops, q):
                l[uv].uv = uvf(k, r[k])
    zl = [12.0, 100.0, 320.0, TUBE_H]
    outer = [ring(R_OUT, z) for z in zl]
    inner = [ring(R_IN, TUBE_H), ring(R_IN, 14.0)]
    # u runs once around the tube starting at the back, so the middle of the label (u = 0.5) faces the camera
    kraft = lambda j, vv: (2 * math.pi * R_OUT * j / n / 200.0, vv.co.z / mm(200.0))
    label = lambda j, vv: (j / n, LABEL[0] + (vv.co.z / mm(1) - 100.0) / 220.0 * (LABEL[1] - LABEL[0]))
    band(outer[0], outer[1], 0, kraft)
    band(outer[1], outer[2], 1, label)
    band(outer[2], outer[3], 0, kraft)
    band(outer[3], inner[0], 0, lambda j, vv: (j / n * 3, (math.hypot(vv.co.x, vv.co.y) / mm(1)) / 200.0))
    band(inner[1], inner[0], 2, kraft, flip=True)
    centre = bm.verts.new(mm((0, 0, 14.0)))
    for j in range(n):
        f = bm.faces.new([inner[1][j], inner[1][j + 1], centre])
        f.material_index = 2
    return K.obj_from_bm(name, bm, mats, parent, loc, smooth=True, weighted=False)


def build(root):
    front = C.printed('S07_Map', 'smki_s07_map.jpg', rough=0.75)
    back = C.printed('S07_Back', 'smki_s07_back.jpg', rough=0.75)
    edge = C.flat('S07_Edge', '#EFEBDF', rough=0.8)
    kraft = K.mat('S07_Kraft', rough=0.82, tex=C.T('smki_kraft.jpg'))
    inside = C.flat('S07_Inside', '#3B2A1C', rough=0.9)
    brass = C.brass('S07_Brass', rough=0.3)
    win_m = C.printed('WINDOW', 'smki_s07_window.jpg', rough=0.75)

    # map tube with brass end caps
    tube = K.empty('Tube', root, (*TUBE, LAND[2]))
    tube_body('TubeBody', [kraft, back, inside], tube, (0, 0, 0))
    K.cyl('BaseCap', R_OUT + 4, 34, (0, 0, 17), 'Z', brass, tube, segs=48, bevel=2.5)
    K.tube('BaseBead', C.ring_pts(R_OUT + 4.2, 48, 'XY', (0, 0, 33)), 1.6, brass, tube, segs=6)
    C.merge('TubeBase', [o for o in C.kids(tube) if o.name != 'TubeBody'])
    cap = K.empty('Cap', root, (TUBE[0], TUBE[1], LAND[2] + TUBE_H + 10))
    K.cyl('CapShell', R_OUT + 4, 50, (0, 0, 0), 'Z', brass, cap, segs=48, bevel=3)
    K.tube('CapBead', C.ring_pts(R_OUT + 4.2, 48, 'XY', (0, 0, -23)), 1.8, brass, cap, segs=6)
    K.cyl('CapBoss', 30, 4, (0, 0, 26), 'Z', brass, cap, segs=32, bevel=1.5)
    C.merge('CapBody', C.kids(cap))

    # the map: packet empty -> map space -> 16 panels and the WINDOW
    pk = K.empty('Packet', root, (0, 0, 0))
    pk.rotation_mode = 'QUATERNION'
    mp = K.empty('Map', pk, tuple(-PC))
    mats = [front, back, edge]
    bottom = [panel(f'Map{i}B', i, False, mats, mp) for i in range(N)]
    top = [panel(f'Map{i}T', i, True, mats, mp) for i in range(N)]
    win = C.window(WIN_W, WIN_H, win_m, mp, (MAPW / 2, 0, ST / 2 + 0.4), (math.radians(-90), 0, 0))
    return win, pk, cap, bottom, top


def packet_pose(t):
    """Packet centre and rotation: upright in the tube, rising, then tipping over onto the podium."""
    z_in = LAND[2] + 14.0 + H / 2
    z_hi = z_in + 440.0
    land = Vector((LAND[0], LAND[1], LAND[2])) + PC
    p = Vector((TUBE[0], TUBE[1], z_in + 440.0 * C.ramp(t, *T_RISE)))
    u = C.ramp(t, *T_TIP)
    if u > 0:
        p.x = TUBE[0] + (land.x - TUBE[0]) * u
        p.y = TUBE[1] + (land.y - TUBE[1]) * u
        p.z = land.z + (z_hi - land.z) * (1 - u * u)
    return mm(p), Matrix.Rotation(math.radians(90) * (1 - u), 4, 'X')


def bake_pose(o, mats):
    """mats: per-frame basis matrices. Keyframes location and quaternion with sign continuity."""
    poses, prev = [], None
    for m in mats:
        loc, q, _ = m.decompose()
        if prev is not None and prev.dot(q) < 0:
            q.negate()
        prev = q
        poses.append((loc, q))
    n = len(poses) - 1
    idx = lambda ms: min(n, int(round(ms * FPS / 1000)))
    K.track('gate', o, 'location', lambda ms: tuple(poses[idx(ms)][0]), DUR)
    K.track('gate', o, 'rotation_quaternion', lambda ms: tuple(poses[idx(ms)][1]), DUR)
    o.location, o.rotation_quaternion = poses[0]


def animate(pk, cap, bottom, top, win):
    nfr = int(round(DUR * FPS / 1000))
    times = [f / FPS for f in range(nfr + 1)]
    pk_m = []
    for t in times:
        p, r = packet_pose(t)
        pk_m.append(Matrix.Translation(p) @ r)
    bake_pose(pk, pk_m)
    for i in range(N):
        flatB = Matrix.Translation(mm((i * W + W / 2, -H / 2, 0)))
        flatT = Matrix.Translation(mm((i * W + W / 2, H / 2, 0)))
        mb, mt = [], []
        for t in times:
            m = Matrix.Identity(4)
            for k in range(1, i + 1):
                m = m @ roll(k, s_roll(k, t))
            mb.append(m @ flatB)
            mt.append(m @ tfold(s_flip(i, t)) @ flatT)
        bake_pose(bottom[i], mb)
        bake_pose(top[i], mt)

    def cap_loc(t):
        u = C.ramp(t, *T_CAP, kind='linear')
        lift = 70.0 * K.ease(min(1, u / 0.35))
        v = K.ease(max(0, (u - 0.35) / 0.65))
        z0 = LAND[2] + TUBE_H + 10
        z_rest = LAND[2] + 25
        x = TUBE[0] + (CAP_REST[0] - TUBE[0]) * v
        y = TUBE[1] + (CAP_REST[1] - TUBE[1]) * v
        z = (z0 + lift) * (1 - v) + z_rest * v + 40.0 * math.sin(math.pi * v)
        return mm((x, y, z))
    C.anim(cap, 'location', cap_loc, DUR)
    C.anim(cap, 'rotation_euler', lambda t: math.radians(-14) * math.sin(math.pi * C.ramp(t, *T_CAP, kind='linear')), DUR, index=1)
    C.toggle(win, T_WIN, DUR, appear=True)


def main():
    root = C.setup(CODE)
    win, pk, cap, bottom, top = build(root)
    animate(pk, cap, bottom, top, win)
    wc = Vector(mm((LAND[0] + MAPW / 2, 0, LAND[2] + ST / 2 + 0.4)))
    p_end, t_end, up_end = C.end_pose(wc, (0, 0, 1), (0, 1, 0), WIN_H)
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (0.85, (-0.14, -1.30, 1.92), (-0.42, 0.42, 1.62), (0, 0, 1)),
        (1.65, (0.0, -1.02, 2.02), (-0.12, 0.0, 1.30), (0, 0, 1)),
        (2.5, (0.02, -0.55, 1.95), (0.0, 0.02, 1.24), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    C.finish(CODE, root, cam, win, DUR, (2.8, 3.35),
             'A brass cap lifts off a kraft map tube, the folded campus map rises out, tips onto the podium and unrolls '
             'to the right panel by panel, the top row swings over, and the camera looks down onto the Atrium inset.')


main()
