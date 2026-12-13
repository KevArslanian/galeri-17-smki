"""Card P-17 (ID-1, 85.60 x 53.98 x 0.76 mm), shared by rooms H and F so both show the identical card.

Card-local frame (Blender): origin at the bottom centre of the card, card plane XZ, front faces -Y.
Face coordinates (u from the left edge, v from the top edge, mm) map to local x = u - W/2, z = H - v.
"""
import math
from mathutils import Vector
import smki as K

W, H, T = 85.60, 53.98, 0.76
R = 3.18
CORE = 0.60          # ivory core; two clear skins of 0.08 mm make up 0.76
FRONT = -T / 2       # front surface y
CHIP = (7.0, 8.0, 18.8, 19.4)     # u0, v0, u1, v1 of the contact module
ADHESIVE = 40.0      # adhesive line: u + v = 40 (printed on nothing; the flap edge shows it)
BAND = 6.0           # the peel front releases a 6 mm band beyond the adhesive line
FOIL = (4.5, 34.6, 13.5, 43.6)


def face(u, v, y=FRONT):
    return (u - W / 2, y, H - v)


def materials():
    return {
        'front': K.mat('P17_Front', tex='card_front.jpg', mr='card_mr.png', normal='card_normal.png', normal_strength=0.35),
        'back': K.mat('P17_Back', tex='card_back.jpg', mr='card_mr.png', normal='card_normal.png', normal_strength=0.35),
        'core_edge': K.mat('P17_CoreEdge', color=K.srgb('#E6E1D2'), rough=0.42),
        'skin_edge': K.mat('P17_SkinEdge', color=K.srgb('#F7F6F2'), rough=0.12, specular=0.7),
        'film': K.mat('P17_Film', color=K.srgb('#F4F2EC'), rough=0.07, alpha=0.24, double=True, specular=0.8),
        'contact': K.mat('P17_Contact', color=K.srgb('#B9B4A8'), rough=0.2, metal=1.0, aniso=0.55),
        'seat': K.mat('P17_Seat', color=K.srgb('#151614'), rough=0.62),
        'substrate': K.mat('P17_Substrate', color=K.srgb('#1D2B25'), rough=0.38, specular=0.6),
        'pad': K.mat('P17_Pad', color=K.srgb('#C8B07A'), rough=0.25, metal=1.0),
        'mold': K.mat('P17_Mold', color=K.srgb('#121212'), rough=0.5),
        'foil': K.mat('P17_Foil', tex='foil.jpg', rough=0.16, metal=1.0, aniso=0.8),
    }


def _inside(u, v):
    if u < 0 or v < 0 or u > W or v > H:
        return False
    cu = min(max(u, R), W - R)
    cv = min(max(v, R), H - R)
    return (u - cu) ** 2 + (v - cv) ** 2 <= R * R + 1e-9


def _row(c, n):
    """Points on the line u + v = c that lie on the card, from the top edge to the left edge."""
    us = [c * i / 400 for i in range(401)]
    inside = [u for u in us if _inside(u, c - u)]
    if not inside:
        return None
    lo, hi = min(inside), max(inside)
    return [(hi - (hi - lo) * i / n, c - (hi - (hi - lo) * i / n)) for i in range(n + 1)]


def flap_mesh(name, parent, mat):
    """Corner flap of the front skin: rows parallel to the hinge, from the hinge (u+v = ADHESIVE + BAND*sqrt2)
    down to the rounded corner. Returns (object, hinge_sum)."""
    import bmesh
    hinge = ADHESIVE + BAND * math.sqrt(2)
    rows, cs = [], []
    steps = 34
    for i in range(steps + 1):
        c = hinge - (hinge - 1.95) * i / steps
        r = _row(c, 16)
        if r:
            rows.append(r); cs.append(c)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    y0 = FRONT - 0.20
    grid = [[bm.verts.new(K.mm(face(u, v, y0))) for u, v in row] for row in rows]
    for j in range(len(grid) - 1):
        for i in range(16):
            f = bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]))
            for l, (a, b) in zip(f.loops, ((j, i), (j, i + 1), (j + 1, i + 1), (j + 1, i))):
                u, v = rows[a][b]
                l[uv].uv = (u / W, 1 - v / H)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bm.faces[0].normal.y > 0:
        for f in bm.faces:
            f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    bmesh.ops.translate(bm, vec=(0, K.mm(0.08), 0), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = K.obj_from_bm(name, bm, mat, parent, smooth=True, weighted=False)
    return o, hinge


def build(prefix, parent, rig=True):
    """Build the card under parent. With rig=True the flap (H02) and the contact layers (H03) are separate,
    animatable parts; otherwise everything is static. Depths below are measured from the front surface
    (FRONT) into the card: skin 0-0.08, core 0.08-0.68, back skin 0.68-0.76. The contact module sits in a
    cavity cut through the front skin and the core, so its layers can leave without passing through anything."""
    m = materials()
    out = {}
    outline = K.rounded_rect(W, H, R, 10)
    zc = H / 2
    box = (-W / 2, -zc, W / 2, zc)
    cu, cv = (CHIP[0] + CHIP[2]) / 2, (CHIP[1] + CHIP[3]) / 2
    cw, ch = CHIP[2] - CHIP[0], CHIP[3] - CHIP[1]
    hx, hz = cu - W / 2, (H - cv) - zc
    hole = [(x + hx, z + hz) for x, z in K.rounded_rect(cw + 0.3, ch + 0.3, 1.3, 6)]
    fskin = K.slab_holed(f'{prefix}_SkinF', outline, [hole], 0.08, (0, FRONT + 0.04, zc), [m['front'], m['core_edge'], m['skin_edge']], parent, box)
    core = K.slab_holed(f'{prefix}_Core', outline, [hole], CORE, (0, FRONT + 0.38, zc), [m['core_edge'], m['core_edge'], m['core_edge']], parent, box)
    bskin = K.slab(f'{prefix}_SkinB', outline, 0.08, 'XZ', (0, -FRONT - 0.04, zc), [m['core_edge'], m['back'], m['skin_edge']], parent)
    floor = K.slab(f'{prefix}_Seat', K.rounded_rect(cw + 0.3, ch + 0.3, 1.3, 6), 0.02, 'XZ', face(cu, cv, FRONT + 0.63), [m['seat']] * 3, parent)
    out['body'] = K.join(f'{prefix}_CardBody', [fskin, core, bskin, floor])

    out['foil'] = K.slab('H04_Foil' if rig else f'{prefix}_Foil', K.rounded_rect(FOIL[2] - FOIL[0], FOIL[3] - FOIL[1], 0.6, 4), 0.012, 'XZ',
                         face((FOIL[0] + FOIL[2]) / 2, (FOIL[1] + FOIL[3]) / 2, FRONT - 0.03), [m['foil']] * 3, parent)

    gap = 0.28
    colw = (cw - 1.3 - 2 * gap) / 2
    rowh = (ch - 3 * gap) / 4
    pads = [K.slab(f'{prefix}_spine', K.rounded_rect(1.3, ch, 0.3, 3), 0.07, 'XZ', (0, 0, 0), [m['contact']] * 3, None)]
    for col, x0 in ((0, -cw / 2), (1, 0.65 + gap)):
        for r in range(4):
            z0 = ch / 2 - (r + 1) * rowh - r * gap
            pads.append(K.slab(f'{prefix}_pad{col}{r}', K.rounded_rect(colw, rowh, 0.35 if r in (0, 3) else 0.12, 3), 0.07, 'XZ',
                               (x0 + colw / 2, 0, z0 + rowh / 2), [m['contact']] * 3, None))
    contact = K.join('H03_Contact' if rig else f'{prefix}_Contact', pads)
    contact.parent = parent
    contact.location = K.mm(face(cu, cv, FRONT + 0.025))
    sub = K.slab('H03_Substrate' if rig else f'{prefix}_Substrate', K.rounded_rect(cw - 0.2, ch - 0.2, 1.0, 6), 0.12, 'XZ',
                 face(cu, cv, FRONT + 0.125), [m['substrate']] * 3, parent)
    die = K.box('H03_Die' if rig else f'{prefix}_Die', (5.4, 0.42, 5.4), face(cu, cv, FRONT + 0.405), m['mold'], parent, bevel=0.18, segs=3)
    out.update(contact=contact, substrate=sub, die=die)
    if rig:
        flap, hinge = flap_mesh('H02_Flap', parent, m['film'])
        out['flap'], out['hinge'] = flap, hinge
    return out


def peel_bones(hinge):
    """Bone chain for the flap, from the hinge towards the corner. Returns [(name, head_uv, tail_uv)] and
    the perpendicular distances of the joints from the hinge."""
    s2 = math.sqrt(2)
    p_hinge = hinge / s2
    stations = [p_hinge, p_hinge - BAND]
    rest = stations[-1] - 1.38
    for i in range(1, 6):
        stations.append(stations[1] - rest * i / 5)
    pts = [(p / s2, p / s2) for p in stations]  # on the diagonal u = v
    return [(f'H02_Peel{i}', pts[i], pts[i + 1]) for i in range(len(pts) - 1)], stations
