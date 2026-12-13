"""Room B2 · Penilaian risiko. Desk 2: the 5 x 5 matrix of week 2.pdf hlm. 10 as a contour model, two notched
rails, a flat gauge with four ordinal sectors, a parallel ruler for initial and residual risk, and a stepped stand
with the clause cards 4 to 10. Prompts: design/prompts/B21.md to B26.md.

Authoring is in millimetres (Blender Z up, front -Y; glTF: Y up, front +Z). Desk plane z = 0, room origin = desk
centre. Every static part shares one atlas material and is merged into B2_Static; every moving or pickable part is
its own node. Camera empties CAM_<ID>_sNN and CAM_<ID>_sNN_t are placed by fit_shot() from the subject's corner
points so that the runtime (radius = distance x sin 27.5 deg) frames the subject with a small margin.
"""
import math
import sys
import bmesh
import bpy
from mathutils import Vector, Matrix
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b2 as T  # noqa: E402

F = 0.002
RAD = math.radians
HALF = RAD(27.5)

# Layout, Blender mm --------------------------------------------------------------------------------------------
BOARD_C = Vector((-150.0, 40.0))
BOARD_W, BOARD_D, BOARD_T = 352.0, 322.0, 8.0
PITCH, CELL = 46.0, 40.0
LIFT = 6.0                       # runtime lift of the selected cell
B22_X, B23_Y = -244.0, -69.0     # rail axes
RAIL_TOP = BOARD_T + 6.0
GAUGE_C = Vector((150.0, 75.0))
SHEET_C, SHEET_ROT = Vector((185.0, -165.0)), RAD(-3.0)
B25_C = Vector((-150.0, -235.0))
LINK, PIV = 80.0, 138.0
TH0 = math.pi - math.asin(50.0 / LINK)    # closed: rules touch (50 mm between centres)
TH1 = math.pi / 2                          # open: 80 mm between centres, 30 mm gap
FOOT = 0.6                                 # rubber feet under the rules
STAND = Vector((260.0, 164.0))
LEAN = RAD(-15.0)                          # cards lean back (rotation about X)
PULL = 110.0
NEEDLE_DEG = [60.0, 20.0, -20.0, -60.0]    # LOW, MEDIUM, HIGH, VERY HIGH about +Z (glTF +Y)


def cell_xy(r, c):
    return (-197.0 + PITCH * c, -22.0 + PITCH * r)


# Geometry: temporary bmeshes in millimetres, copied into an accumulator with atlas UVs ----------------------

class Acc:
    def __init__(self, origin=(0, 0, 0)):
        self.o = Vector(origin)
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()

    def add(self, tmp, uvf, smooth=False):
        tmp.normal_update()
        vmap = {v: self.bm.verts.new(K.mm(v.co - self.o)) for v in tmp.verts}
        for f in tmp.faces:
            nf = self.bm.faces.new([vmap[v] for v in f.verts])
            nf.smooth = smooth
            for l, lt in zip(nf.loops, f.loops):
                l[self.uv].uv = uvf(f.normal, lt.vert.co)
        tmp.free()

    def finish(self, name, parent, mat, parent_origin=(0, 0, 0), weighted=True):
        me = bpy.data.meshes.new(name)
        self.bm.normal_update()
        self.bm.to_mesh(me)
        self.bm.free()
        o = bpy.data.objects.new(name, me)
        o.location = K.mm(self.o - Vector(parent_origin))
        K.link(o, parent)
        me.materials.append(mat)
        if weighted:
            m = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
            m.mode, m.weight, m.keep_sharp = 'FACE_AREA', 50, True
        return o


def _cap_edges(bm, lim=0.5):
    return [e for e in bm.edges if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < lim]


def _bevel(bm, off, segs=1, edges=None):
    if off > 0:
        bmesh.ops.bevel(bm, geom=edges if edges is not None else _cap_edges(bm), offset=off, segments=segs,
                        profile=0.5, affect='EDGES', clamp_overlap=True)


def t_box(c, size, ch=0.5, segs=1):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    _bevel(bm, min(ch, min(size) * 0.45), segs, list(bm.edges))
    return bm


def t_prism(outline, a0, a1, plane='XY', ch=0.4, segs=1):
    """Extrude a 2D outline. XY: extrude along Z from a0 to a1; XZ: outline (x, z) along Y; YZ: outline (y, z) along X."""
    bm = bmesh.new()
    to3 = {'XY': lambda p, a: (p[0], p[1], a), 'XZ': lambda p, a: (p[0], a, p[1]), 'YZ': lambda p, a: (a, p[0], p[1])}[plane]
    ax = {'XY': Vector((0, 0, 1)), 'XZ': Vector((0, 1, 0)), 'YZ': Vector((1, 0, 0))}[plane]
    f = bm.faces.new([bm.verts.new(to3(p, a0)) for p in outline])
    bmesh.ops.recalc_face_normals(bm, faces=[f])
    if f.normal.dot(ax) > 0:
        f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=ax * (a1 - a0), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=[x for x in bm.faces if len(x.verts) > 4 and abs(x.normal.dot(ax)) > 0.9])
    _bevel(bm, ch, segs)
    return bm


def t_lathe(prof, c=(0, 0, 0), segs=64, closed=False):
    bm = bmesh.new()
    vs = [bm.verts.new((r, 0, z)) for r, z in prof]
    es = [bm.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    if closed:
        es.append(bm.edges.new((vs[-1], vs[0])))
    bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=segs, use_merge=True)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    return bm


def t_cyl(c, r, h, segs=24, ch=0.3, axis='Z'):
    """Cylinder with its base centre at c (axis Z) or its centre at c (axis X / Y)."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r, radius2=r, depth=h)
    _bevel(bm, min(ch, r * 0.4, h * 0.4), 1)
    if axis == 'Z':
        bmesh.ops.translate(bm, vec=Vector(c) + Vector((0, 0, h / 2)), verts=bm.verts)
    else:
        rot = Matrix.Rotation(math.pi / 2, 4, 'Y' if axis == 'X' else 'X')
        bmesh.ops.transform(bm, matrix=Matrix.Translation(Vector(c)) @ rot, verts=bm.verts)
    return bm


def rrect(w, h, r, n=6, cx=0.0, cy=0.0):
    return [(x + cx, y + cy) for x, y in K.rounded_rect(w, h, r, n)]


def circle(r, n, cx=0.0, cy=0.0):
    return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


# UV functions -------------------------------------------------------------------------------------------------

def solid(cell):
    u0, v0, u1, v1 = T.uv_rect(cell)
    uv = ((u0 + u1) / 2, (v0 + v1) / 2)
    return lambda n, co: uv


def planar(cell, x0, y0, x1, y1, axes=(0, 1), rot=False, cells=None, size=T.AT, flip_u=False):
    def f(n, co):
        s = (co[axes[0]] - x0) / (x1 - x0)
        t = (co[axes[1]] - y0) / (y1 - y0)
        return T.uv_in(cell, 1 - s if flip_u else s, t, cells, size, rot)
    return f


def by_normal(top=None, side=None, bottom=None, front=None, back=None):
    """Pick a uv function by the face normal: top (+Z), bottom (-Z), front (-Y), back (+Y), else side."""
    def f(n, co):
        if n.z > 0.7 and top:
            return top(n, co)
        if n.z < -0.7 and bottom:
            return bottom(n, co)
        if n.y < -0.7 and front:
            return front(n, co)
        if n.y > 0.7 and back:
            return back(n, co)
        return side(n, co)
    return f


# Materials ----------------------------------------------------------------------------------------------------

def materials():
    return {
        'atlas': K.mat('B2_Atlas', tex='b2_atlas.jpg', mr='b2_atlas_mr.png', rough=0.5),
        'sheet': K.mat('B2_Sheet', tex='b2_sheet.jpg', rough=0.88),
        'cards': K.mat('B2_Cards', tex='b2_cards.jpg', rough=0.34),
    }


# Static parts -------------------------------------------------------------------------------------------------

def screw(acc, c, r=2.7, socket=True):
    acc.add(t_cyl(c, r, 0.6, 20, 0.2), solid('steel_dk'))
    if socket:
        acc.add(t_cyl((c[0], c[1], c[2] + 0.6), r * 0.45, 0.05, 6, 0.0), solid('ink'))


def build_board(acc):
    bx, by = BOARD_C
    acc.add(t_prism(rrect(BOARD_W, BOARD_D, 6.0, 6, bx, by), 0, BOARD_T, 'XY', 0.8, 2), solid('ano'))
    # grid lines in the gaps and the orange L of the axes (0.15 / 0.2 mm proud)
    for i in range(1, 6):
        x = -220.0 + PITCH * i
        acc.add(t_box((x, 70.0, BOARD_T + 0.075), (1.0, 230.0, 0.15), 0.0), solid('gridline'))
        y = -45.0 + PITCH * i
        acc.add(t_box((-105.0, y, BOARD_T + 0.075), (230.0, 1.0, 0.15), 0.0), solid('gridline'))
    acc.add(t_box((-224.0, 69.5, BOARD_T + 0.1), (2.0, 239.0, 0.2), 0.0), solid('heat'))
    acc.add(t_box((-105.5, -49.0, BOARD_T + 0.1), (239.0, 2.0, 0.2), 0.0), solid('heat'))
    # label plates (printed anodised aluminium, 0.8 mm)
    acc.add(t_prism(rrect(58, 230, 2.0, 4, -291.0, 70.0), BOARD_T, BOARD_T + 0.8, 'XY', 0.25),
            by_normal(top=planar('plateL', -320.0, -45.0, -262.0, 185.0, rot=True), side=solid('plate')))
    acc.add(t_prism(rrect(338, 28, 2.0, 4, -151.0, -101.0), BOARD_T, BOARD_T + 0.8, 'XY', 0.25),
            by_normal(top=planar('plateI', -320.0, -115.0, 18.0, -87.0), side=solid('plate')))
    for x, y in ((-305.0, -40.0), (-305.0, 180.0), (-315.0, -91.5), (13.0, -91.5)):
        screw(acc, (x, y, BOARD_T + 0.8), 1.6, False)


def rail_profile(lo, hi, notches):
    """(a, z) outline of a notched rail along one axis, from lo to hi; V notches 4 mm wide, 1.5 mm deep."""
    pts = [(lo, BOARD_T), (hi, BOARD_T), (hi, RAIL_TOP)]
    for a in sorted(notches, reverse=True):
        pts += [(a + 2.0, RAIL_TOP), (a, RAIL_TOP - 1.5), (a - 2.0, RAIL_TOP)]
    pts.append((lo, RAIL_TOP))
    return pts


def rail_uv(n, co):
    if abs(n.z) > 0.3 and abs(n.z) < 0.95:
        return solid('steel_dk')(n, co)
    return solid('steel')(n, co)


def build_rails(acc):
    ys = [cell_xy(r, 0)[1] for r in range(5)]
    xs = [cell_xy(0, c)[0] for c in range(5)]
    acc.add(t_prism(rail_profile(-57.0, 193.0, ys), B22_X - 6, B22_X + 6, 'YZ', 0.35), rail_uv)
    acc.add(t_prism(rail_profile(-220.0, 10.0, xs), B23_Y - 6, B23_Y + 6, 'XZ', 0.35), rail_uv)
    # B22 end blocks
    for y0 in (-65.0, 193.0):
        acc.add(t_box((B22_X, y0 + 4, BOARD_T + 7), (16, 8, 14), 0.8, 1), solid('steel'))
        for dx in (-4.0, 4.0):
            screw(acc, (B22_X + dx, y0 + 4, BOARD_T + 14))
    # B23 physical stops with rubber pads facing the carriage
    for x0, pad in ((-229.0, -220.5), (11.0, 10.5)):
        acc.add(t_box((x0 + 4, B23_Y, BOARD_T + 7), (8, 16, 14), 0.8, 1), solid('steel_gr'))
        acc.add(t_box((pad, B23_Y, BOARD_T + 7), (1.0, 12, 10), 0.3), solid('rubber'))
        for dy in (-4.0, 4.0):
            screw(acc, (x0 + 4, B23_Y + dy, BOARD_T + 14), 2.4)


def build_gauge_static(acc):
    gx, gy = GAUGE_C
    body = [(0, 15.8), (64.2, 15.8), (64.2, 16.6), (70.0, 16.6), (70.0, 1.2), (68.8, 0.0), (0, 0.0)]
    acc.add(t_lathe(list(reversed(body)), (gx, gy, 0), 96), solid('alu_blast'), smooth=True)
    bez = [(70.0, 16.6), (70.0, 18.2), (69.3, 19.0), (65.0, 19.0), (64.2, 18.4), (64.2, 16.6)]
    acc.add(t_lathe(bez, (gx, gy, 0), 96, closed=True), solid('alu_pol'), smooth=True)
    acc.add(t_lathe([(0, 16.2), (64.3, 16.2), (64.3, 15.9), (0, 15.9)], (gx, gy, 0), 96),
            by_normal(top=planar('dial', gx - 65, gy - 65, gx + 65, gy + 65), side=solid('paper')))
    ridge = [((70.35 if i % 2 == 0 else 69.85) * math.cos(2 * math.pi * i / 240) + gx,
              (70.35 if i % 2 == 0 else 69.85) * math.sin(2 * math.pi * i / 240) + gy) for i in range(240)]
    acc.add(t_prism(ridge, 5.0, 11.0, 'XY', 0.0), solid('knurl'))


def build_stand_static(acc):
    sx, sy = STAND
    for k in range(7):
        top = 14.0 + 14.0 * k
        y0 = sy + 16.0 * k
        acc.add(t_box((sx, y0 + 3.25, top / 2), (200, 6.5, top), 0.8, 1), solid('ano'))
        acc.add(t_box((sx, y0 + 13.75, top / 2), (200, 4.5, top), 0.8, 1), solid('ano'))
        acc.add(t_box((sx, y0 + 9.0, (top - 8) / 2), (200, 5.0, top - 8), 0.0), solid('ink'))
    prof = [(0.0, 0.0), (112.0, 0.0)]
    for k in reversed(range(7)):
        z = 20.0 + 14.0 * k
        prof += [(16.0 * k + 16.0, z), (16.0 * k, z)]
    prof = [(sy + a, z) for a, z in prof]
    for x0 in (sx - 104.0, sx + 100.0):
        acc.add(t_prism(prof, x0, x0 + 4.0, 'YZ', 0.6), solid('ano'))
        out = x0 if x0 < sx else x0 + 4.0
        for yy, zz in ((sy + 20.0, 8.0), (sy + 92.0, 8.0)):
            acc.add(t_cyl((out, yy, zz), 2.4, 0.6, 16, 0.2, 'X'), solid('steel_dk'))


# Pickable and moving parts -----------------------------------------------------------------------------------

def build_cells(parent, mats):
    """25 cells; parent B21 sits at the board surface above the board centre."""
    base = Vector((BOARD_C.x, BOARD_C.y, BOARD_T))
    out = {}
    for r in range(5):
        for c in range(5):
            x, y = cell_xy(r, c)
            h = T.height(T.score(r, c))
            acc = Acc((x, y, BOARD_T))
            bm = t_box((x, y, BOARD_T + h / 2), (CELL, CELL, h), 0.6, 1)
            top = planar(f'top_r{r}c{c}', x - 20, y - 20, x + 20, y + 20)
            su0, sv0, su1, sv1 = T.uv_rect('side')

            def side(n, co, x=x, y=y):
                a = co.y - y if abs(n.x) > abs(n.y) else co.x - x
                s = min(max((a + 20) / 40, 0.02), 0.98)
                t = min(max((co.z - BOARD_T) / T.SIDE_SPAN, 0.002), 0.998)
                return su0 + (su1 - su0) * s, sv0 + (sv1 - sv0) * t
            acc.add(bm, by_normal(top=top, side=side, bottom=solid('paper')))
            out[(r, c)] = acc.finish(f'B21_Cell_r{r}c{c}', parent, mats['atlas'], base)
    return out


def slider(name, parent, parent_origin, origin, rotz, mats):
    """Carriage straddling a rail; authored with the rail along local Y and the pointer towards +X, then turned."""
    R = Matrix.Rotation(rotz, 4, 'Z')
    O = Vector(origin)
    acc = Acc(O)

    def put(bm):
        bmesh.ops.transform(bm, matrix=Matrix.Translation(O) @ R, verts=bm.verts)
        return bm
    acc.add(put(t_box((0, 0, 5.3), (26, 30, 10), 1.2, 2)), solid('ano_sl'))
    for sx in (-1, 1):
        acc.add(put(t_box((sx * 9.65, 0, -1.35), (6.7, 30, 3.3), 0.5)), solid('ano_sl'))
    star = [((6.0 if i % 2 == 0 else 5.55) * math.cos(math.pi * i / 24), (6.0 if i % 2 == 0 else 5.55) * math.sin(math.pi * i / 24)) for i in range(48)]
    acc.add(put(t_prism(star, 10.3, 18.6, 'XY', 0.0)), solid('knurl'))
    acc.add(put(t_cyl((0, 0, 18.6), 5.7, 0.7, 32, 0.35)), solid('alu_pol'))
    acc.add(put(t_box((15.0, 0, 7.3), (6.0, 8.0, 2.0), 0.4)), solid('needle'))
    acc.add(put(t_box((15.2, 0, 8.35), (5.2, 0.8, 0.1), 0.0)), solid('heat'))
    acc.add(put(t_cyl((-13.4, 0, 5.0), 2.0, 1.6, 16, 0.3, 'X')), solid('steel'))
    return acc.finish(name, parent, mats['atlas'], parent_origin)


def build_needle(parent, mats):
    gx, gy = GAUGE_C
    o = Vector((gx, gy, 17.2))
    acc = Acc(o)
    blade = [(0, 44), (-0.8, 37), (-1.8, 10), (-2.6, 0), (-1.8, -6.5), (0, -8.0), (1.8, -6.5), (2.6, 0), (1.8, 10), (0.8, 37)]
    acc.add(t_prism([(gx + x, gy + y) for x, y in blade], 17.2, 18.4, 'XY', 0.25), solid('needle'))
    acc.add(t_cyl((gx, gy - 7.5, 17.2), 3.8, 1.4, 24, 0.3), solid('needle'))
    acc.add(t_cyl((gx, gy, 18.4), 4.2, 2.0, 28, 0.5), solid('alu_pol'))
    acc.add(t_box((gx, gy + 26.0, 18.45), (0.8, 22.0, 0.1), 0.0), solid('heat'))
    o_ = acc.finish('B24_Needle', parent, mats['atlas'], (gx, gy, 0))
    o_.rotation_euler[2] = RAD(NEEDLE_DEG[0])
    return o_


def rule_mesh(name, parent, parent_origin, centre, cell, mats):
    c = Vector(centre)
    acc = Acc(c)
    acc.add(t_prism(rrect(300, 50, 4.0, 6, c.x, c.y), FOOT, FOOT + 6.0, 'XY', 0.6, 2),
            by_normal(top=planar(cell, c.x - 150, c.y - 25, c.x + 150, c.y + 25), side=solid('pc_edge')))
    for dx in (-130.0, 130.0):
        for dy in (-15.0, 15.0):
            acc.add(t_cyl((c.x + dx, c.y + dy, 0), 3.0, FOOT, 16, 0.15), solid('rubber'))
    return acc.finish(name, parent, mats['atlas'], parent_origin)


def link_mesh(name, parent, parent_origin, pivot, mats):
    p = Vector(pivot)
    acc = Acc(p)
    z0 = FOOT + 6.0
    stadium = [(p.x + LINK + 5.0 * math.cos(a), p.y + 5.0 * math.sin(a)) for a in [-math.pi / 2 + math.pi * i / 12 for i in range(13)]]
    stadium += [(p.x + 5.0 * math.cos(a), p.y + 5.0 * math.sin(a)) for a in [math.pi / 2 + math.pi * i / 12 for i in range(13)]]
    acc.add(t_prism(stadium, z0, z0 + 2.5, 'XY', 0.4), solid('steel'))
    for x in (p.x, p.x + LINK):
        acc.add(t_cyl((x, p.y, z0 + 2.5), 4.4, 0.4, 24, 0.1), solid('steel'))
        acc.add(t_cyl((x, p.y, z0 + 2.9), 3.5, 2.0, 24, 0.5), solid('alu_pol'))
        acc.add(t_box((x, p.y, z0 + 4.92), (5.6, 0.7, 0.05), 0.0), solid('ink'))
    return acc.finish(name, parent, mats['atlas'], parent_origin)


def card_outline():
    """Card face outline (x, z) in mm, bottom edge centre at the origin, thumb notch on the top edge at x = 66."""
    pts = []
    W, H, R = 180.0, 120.0, 4.0
    for cx, cz, a0 in ((W / 2 - R, R, -90), (W / 2 - R, H - R, 0)):
        pts += [(cx + R * math.cos(RAD(a0 + 90 * i / 4)), cz + R * math.sin(RAD(a0 + 90 * i / 4))) for i in range(5)]
    tx, tr = T.THUMB_X, T.THUMB_R
    pts += [(tx + tr * math.cos(RAD(-180 * i / 12)), H + tr * math.sin(RAD(-180 * i / 12))) for i in range(13)]
    for cx, cz, a0 in ((-W / 2 + R, H - R, 90), (-W / 2 + R, R, 180)):
        pts += [(cx + R * math.cos(RAD(a0 + 90 * i / 4)), cz + R * math.sin(RAD(a0 + 90 * i / 4))) for i in range(5)]
    return pts


def build_cards(parent, mats):
    """Cards in their own local frame (origin = bottom edge centre, face towards -Y), placed in slot k and leaned."""
    cards = {}
    size = T.AT
    for k in range(7):
        n = 4 + k
        acc = Acc((0, 0, 0))
        bm = t_prism(card_outline(), -1.0, 1.0, 'XZ', 0.4)
        front = planar(n, -90, 0, 90, 120, axes=(0, 2), cells=T.CARD_CELLS, size=size)
        back = planar('back', -90, 0, 90, 120, axes=(0, 2), cells=T.CARD_CELLS, size=size, flip_u=True)
        acc.add(bm, by_normal(front=front, back=back, side=solid_card('edge')))
        o = acc.finish(f'B26_Layer{n}', parent, mats['cards'])
        o.location = K.mm((0.0, 16.0 * k + 8.0, 6.0 + 14.0 * k))
        o.rotation_euler[0] = LEAN
        cards[n] = o
    return cards


def solid_card(cell):
    u0, v0, u1, v1 = T.uv_rect(cell, T.CARD_CELLS, T.AT)
    uv = ((u0 + u1) / 2, (v0 + v1) / 2)
    return lambda n, co: uv


def build_sheet(parent, mats):
    """A4 landscape, 0.2 mm, slight corner curl; built in sheet coordinates then turned and placed."""
    W, D, t = 297.0, 210.0, 0.2
    nx, ny = 18, 12
    curl = lambda x, y: 0.8 * ((2 * x / W) ** 4 * 0.6 + (2 * y / D) ** 4 * 0.4) + 0.25 * (2 * x / W) ** 2 * ((2 * y / D) > 0.6)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.verify()
    xs = [-W / 2 + W * i / nx for i in range(nx + 1)]
    ys = [-D / 2 + D * j / ny for j in range(ny + 1)]
    top = [[bm.verts.new(K.mm((x, y, curl(x, y) + t))) for x in xs] for y in ys]
    bot = [[bm.verts.new(K.mm((x, y, curl(x, y)))) for x in xs] for y in ys]
    blank = (0.004, 0.006)

    def quad(vs, uvs):
        f = bm.faces.new(vs)
        f.smooth = True
        for l, u in zip(f.loops, uvs):
            l[uv].uv = u
    for j in range(ny):
        for i in range(nx):
            quad((top[j][i], top[j][i + 1], top[j + 1][i + 1], top[j + 1][i]),
                 [(i / nx, j / ny), ((i + 1) / nx, j / ny), ((i + 1) / nx, (j + 1) / ny), (i / nx, (j + 1) / ny)])
            quad((bot[j][i], bot[j + 1][i], bot[j + 1][i + 1], bot[j][i + 1]), [blank] * 4)
    for edge in ([(0, i) for i in range(nx + 1)], [(ny, i) for i in reversed(range(nx + 1))],
                 [(j, nx) for j in range(ny + 1)], [(j, 0) for j in reversed(range(ny + 1))]):
        for (ja, ia), (jb, ib) in zip(edge[:-1], edge[1:]):
            quad((bot[ja][ia], bot[jb][ib], top[jb][ib], top[ja][ia]), [blank] * 4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('B21_Sheet')
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new('B21_Sheet', me)
    K.link(o, parent)
    me.materials.append(mats['sheet'])
    o.location = K.mm((SHEET_C.x, SHEET_C.y, 0.0))
    o.rotation_euler[2] = SHEET_ROT
    return o


# Cameras ------------------------------------------------------------------------------------------------------

SHOTS = {}


def fit_shot(name, target, az, el, pts, parent=None, margin=1.05, up_dir=None):
    """Place CAM_name and CAM_name_t. target and pts in world mm; az = degrees from the front (-Y) towards +X;
    el = degrees above the desk (or a direction vector up_dir instead of az/el). Distance: the subject's corner
    points must fit a cone of half-angle 27.5 deg / margin around the view axis (perspective-correct)."""
    t = Vector(target)
    if up_dir is not None:
        d = Vector(up_dir).normalized()
    else:
        a, e = RAD(az), RAD(el)
        d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    tan_h = math.tan(HALF) / margin
    dist = 0.0
    for p in pts:
        q = Vector(p) - t
        along = q.dot(d)
        perp = (q - d * along).length
        dist = max(dist, along + perp / tan_h)
    cam = t + d * dist
    for nm, loc in ((f'CAM_{name}', cam), (f'CAM_{name}_t', t)):
        e_ = bpy.data.objects.new(nm, None)
        e_.empty_display_size = K.mm(6)
        K.link(e_)
        if parent is not None:
            e_.parent = parent
            e_.location = parent.matrix_world.inverted() @ K.mm(loc)
        else:
            e_.parent = bpy.data.objects['B2']
            e_.location = K.mm(loc)
    SHOTS[name] = {'dist_mm': round(dist, 1), 'az': az, 'el': el, 'parent': parent.name if parent else 'B2'}


def box_pts(x0, y0, z0, x1, y1, z1):
    return [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]


def cameras(cards, b25_end_b):
    # whole room
    fit_shot('B2_s01', (0.0, 5.0, 40.0), -14.0, 36.0, box_pts(-362, -278, 0, 364, 276, 206))
    # matrix board, rails and labels
    bx, by = BOARD_C
    fit_shot('B21_s01', (bx - 4.0, by - 6.0, 22.0), -18.0, 52.0,
             box_pts(bx - 176, by - 161, 0, bx + 176, by + 161, 8) + box_pts(-220, -45, 8, 10, 185, 74))
    # reference sheet halves (camera turned with the sheet so the print reads level)
    rot = Matrix.Rotation(SHEET_ROT, 3, 'Z')
    for nm, (x0, x1) in (('B21_s02', (0.0, 148.5)), ('B21_s03', (-148.5, 0.0))):
        corners = [SHEET_C.to_3d() + rot @ Vector((x, y, 0.5)) for x in (x0 + 2, x1 - 2) for y in (-100.0, 96.0)]
        tgt = SHEET_C.to_3d() + rot @ Vector(((x0 + x1) / 2, 0.0, 0.5))
        fit_shot(nm, tgt, math.degrees(SHEET_ROT), 70.0, corners)
    # rails
    fit_shot('B22_s01', (-262.0, 70.0, 12.0), -32.0, 50.0, box_pts(-320, -45, 8, -231, 185, 34))
    fit_shot('B23_s01', (-105.0, -88.0, 12.0), 0.0, 48.0, box_pts(-230, -115, 8, 20, -56, 34))
    # gauge
    gx, gy = GAUGE_C
    fit_shot('B24_s01', (gx, gy - 2.0, 17.0), 0.0, 60.0, [(gx + 66 * math.cos(a), gy + 66 * math.sin(a), 17.0) for a in [i * math.pi / 18 for i in range(36)]])
    # parallel ruler, open: treatment boxes, both titles and the facing scales
    cx = B25_C.x
    fit_shot('B25_s01', (cx, b25_end_b.y - 12.0, 6.0), 0.0, 62.0,
             box_pts(cx - 132, b25_end_b.y - 25, 6.6, cx + 132, b25_end_b.y + 22, 6.6) + box_pts(cx - 132, B25_C.y - 6, 6.6, cx + 132, B25_C.y + 25, 6.6))
    # stand: overview with card 6 pulled, then two macros parented to the card
    c6 = cards[6]
    rest = c6.matrix_world.copy()
    c6.location = c6.location + Matrix.Rotation(LEAN, 3, 'X') @ Vector((0, 0, K.mm(PULL)))
    bpy.context.view_layer.update()
    mw = c6.matrix_world
    W = lambda x, z: mw @ K.mm(Vector((x, 0.0, z))) / F
    card_pts = [W(x, z) for x in (-90.0, 90.0) for z in (0.0, 120.0)]
    sx, sy = STAND
    fit_shot('B26_s01', (sx, sy + 50.0, 125.0), -24.0, 24.0, box_pts(sx - 104, sy, 0, sx + 104, sy + 112, 120) + card_pts)
    normal = (mw.to_3x3() @ Vector((0, -1, 0))).normalized()
    fit_shot('B26_s02', W(-44.0, 72.0), 0, 0, [W(x, z) for x in (-86.0, -3.0) for z in (26.0, 116.0)], c6, up_dir=normal)
    fit_shot('B26_s03', W(45.0, 60.0), 0, 0, [W(x, z) for x in (3.0, 87.0) for z in (14.0, 92.0)], c6, up_dir=normal)
    c6.matrix_world = rest
    bpy.context.view_layer.update()


# Build --------------------------------------------------------------------------------------------------------

def build():
    root = K.setup('B2', F)
    mats = materials()
    static = Acc((0, 0, 0))
    build_board(static)
    build_rails(static)
    build_gauge_static(static)
    build_stand_static(static)
    static.finish('B2_Static', root, mats['atlas'])

    b21 = K.empty('B21', root, (BOARD_C.x, BOARD_C.y, BOARD_T))
    cells = build_cells(b21, mats)
    sheet = build_sheet(root, mats)

    y0 = cell_xy(0, 0)[1]
    x0 = cell_xy(0, 0)[0]
    b22 = K.empty('B22', root, (B22_X, y0, 0))
    s22 = slider('B22_Slider', b22, (B22_X, y0, 0), (B22_X, y0, RAIL_TOP), 0.0, mats)
    b23 = K.empty('B23', root, (x0, B23_Y, 0))
    s23 = slider('B23_Slider', b23, (x0, B23_Y, 0), (x0, B23_Y, RAIL_TOP), math.pi / 2, mats)

    b24 = K.empty('B24', root, (GAUGE_C.x, GAUGE_C.y, 0))
    needle = build_needle(b24, mats)

    b25 = K.empty('B25', root, (B25_C.x, B25_C.y, 0))
    arm_a = rule_mesh('B25_ArmA', b25, B25_C.to_3d(), B25_C.to_3d(), 'ruleA', mats)
    links = [link_mesh(f'B25_Link{i + 1}', b25, B25_C.to_3d(), (B25_C.x + px, B25_C.y, 0), mats) for i, px in enumerate((-PIV, PIV))]
    for lk in links:
        lk.rotation_euler[2] = TH0
    arm_b = rule_mesh('B25_ArmB', b25, B25_C.to_3d(), B25_C.to_3d(), 'ruleB', mats)
    arm_b.location = K.mm((LINK * math.cos(TH0), LINK * math.sin(TH0), 0.0))

    b26 = K.empty('B26', root, (STAND.x, STAND.y, 0))
    cards = build_cards(b26, mats)
    bpy.context.view_layer.update()

    cameras(cards, Vector((B25_C.x, B25_C.y + LINK, 0)))

    th = lambda ms: TH0 + (TH1 - TH0) * K.ease(ms / 450, 'inout')
    for lk in links:
        K.track('UnfoldScale', lk, 'rotation_euler', th, 450, index=2)
    K.track('UnfoldScale', arm_b, 'location', lambda ms: K.mm(LINK * math.cos(th(ms))), 450, index=0)
    K.track('UnfoldScale', arm_b, 'location', lambda ms: K.mm(LINK * math.sin(th(ms))), 450, index=1)
    guard(cells, s22, s23, arm_b)
    bpy.context.view_layer.update()
    register(cells, sheet, s22, s23, needle, arm_a, arm_b, links, cards)
    K.export('B2')


def guard(cells, s22, s23, arm_b):
    """Numeric checks: rail notches line up with the cells, ArmB never reaches the board, cells sit on the board."""
    for r in range(5):
        y = (s22.matrix_world.translation.y + K.mm(PITCH * r)) / F
        assert abs(y - cell_xy(r, 0)[1]) < 0.01, 'B22 notch off its row'
    for c in range(5):
        x = (s23.matrix_world.translation.x + K.mm(PITCH * c)) / F
        assert abs(x - cell_xy(0, c)[0]) < 0.01, 'B23 notch off its column'
    for ms in range(0, 451, 15):
        th = TH0 + (TH1 - TH0) * K.ease(ms / 450, 'inout')
        back = B25_C.y + LINK * math.sin(th) + 25.0
        assert back < BOARD_C.y - BOARD_D / 2 - 5.0, f'ArmB reaches the board at {ms} ms'
    print('GUARD rails aligned; ArmB back edge at end', round(B25_C.y + LINK + 25.0, 1), 'mm, board front', BOARD_C.y - BOARD_D / 2)


def register(cells, sheet, s22, s23, needle, arm_a, arm_b, links, cards):
    w = K.world_pivot
    u = lambda mm_: round(mm_ * F, 5)
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z (viewer looks toward -Z). Desk at y = 0, origin = desk centre. Matrix board left of centre, gauge right, clause stand back right, parallel ruler front left, reference sheet front right.',
        'scale': 'Real millimetres times 0.002 (units per mm), same as B4.',
        'params': {
            'a': 'likelihood index 0..4 (Very rare 1, Rare 2, Moderate 4, Often 8, Very often 10), fractional while easing',
            'b': 'impact index 0..4 (Insignificant 1, Minor 10, Medium 50, Large 100, Very large 200)',
            'clause': '0 = all clause cards seated, 4..10 = that card pulled',
            'defaults': 'Model rest = a 0, b 0 (score 1, LOW), clause 0. Do not keep the runtime default a 2, b 2: 4 x 50 is a quiz case of this desk.',
        },
        'B21': f'Cells have static heights (6 + 18 log10 score, whole 2 mm layers). Lift the selected cell along its local +Y by {u(LIFT)} units ({LIFT:.0f} mm) times max(0, 1 - hypot(r - a, c - b)), 380 ms.',
        'B22': f'B22_Slider.position.z = rest - a * {u(PITCH)} (46 mm per notch, toward -Z), 170 ms per notch.',
        'B23': f'B23_Slider.position.x = rest + b * {u(PITCH)} (46 mm per notch, toward +X), 170 ms per notch. 8 mm clearance to the rubber stops at b = 0 and b = 4.',
        'B24': 'B24_Needle rotation about local +Y (radians, positive = counter-clockwise seen from above): LOW +60 deg (1.0472), MEDIUM +20 deg (0.3491), HIGH -20 deg (-0.3491), VERY HIGH -60 deg (-1.0472). Category from score of round(a), round(b); ease 520 ms along the short way. Rest = LOW.',
        'B26': f'For card n (4..10), w = max(0, 1 - |clause - n|). Translate by w * (0, {u(PULL * math.cos(LEAN))}, {u(-PULL * math.sin(-LEAN))}) in the parent (B26) space, i.e. {PULL:.0f} mm up the card plane. Front neighbour n-1 rotates +6 deg * w(n) about its local X (leans toward the viewer), back neighbour n+1 rotates -6 deg * w(n): rotation_local = rest * Rx(6 deg * (w(n+1) - w(n-1))). 620 ms: neighbours 0-200 ms, card 120-620 ms; close all before focus moves.',
        'cameras': {f'CAM_{k}': v for k, v in SHOTS.items()},
        'camera_note': 'CAM_B26_s02 and _s03 are children of B26_Layer6 and frame the card only when clause = 6.',
        'B25_order': 'Slide hlm. 10 prints Very rare as the top row; the room (and the reference sheet) put likelihood 1 nearest the viewer as the task and MOTION.md require.',
    }
    K.register('B21', engine='RT', track='shapeRisk',
               nodes={o.name: {'pivot': w(o), 'score': T.score(r, c), 'heightMm': T.height(T.score(r, c))} for (r, c), o in cells.items()} | {'B21_Sheet': {'pivot': w(sheet), 'static': True}},
               note='Pick a cell to set a = r, b = c. See notes.B21.')
    K.register('B22', engine='RT', track='likelihoodRail', nodes={'B22_Slider': {'pivot': w(s22), 'axis': [0, 0, -1]}}, note='See notes.B22.')
    K.register('B23', engine='RT', track='impactRail', nodes={'B23_Slider': {'pivot': w(s23), 'axis': [1, 0, 0]}}, note='See notes.B23.')
    K.register('B24', engine='RT', track='pointRisk', nodes={'B24_Needle': {'pivot': w(needle), 'axis': [0, 1, 0]}}, note='See notes.B24.')
    K.register('B25', engine='GLB', clip='UnfoldScale', durationMs=450, targetNode='B25_ArmB',
               nodes={'B25_ArmA': {'static': True, 'pivot': w(arm_a)},
                      'B25_ArmB': {'pivot': w(arm_b), 'motion': 'moves on the link circle, stays parallel: +62.45 mm X, 30 mm toward -Z (glTF), 0-450 ms'},
                      **{lk.name: {'pivot': w(lk), 'axis': [0, 1, 0], 'motion': 'rotation about +Y from 141.3 to 90 deg, smootherstep 0-450 ms'} for lk in links}},
               note='Rest = closed (rules touching). End = open, 30 mm gap; the two printed scales face each other. No marker moves: the clip shows no reduction.')
    K.register('B26', engine='RT', track='separateClauses',
               nodes={o.name: {'pivot': w(o), 'axis': [1, 0, 0]} for n, o in cards.items()}, note='See notes.B26.')


if __name__ == '__main__':
    build()
