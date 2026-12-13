"""Room B3 · Annex A and the Statement of Applicability. Blender Z up, front -Y (glTF: Y up, front +Z); 1 mm = F.

B31 OpenRail (GLB 500 ms): four lateral archive rails A.5 to A.8 on one steel base; lengths follow the control counts
    37/8/14/34. One rig per rail (Mount -> Rail -> Lock); the clip opens A.5 only.
B32 fanControls (RT): 93 folios B32_Folio_000..092 in data/annex.json order, children of their rail. Origin at the
    bottom-front centre; one shared atlas (studio/tex/b3_folio.jpg), one cell per folio.
B33 LiftFolio (GLB 680 ms): clip board with a spring bar along its left edge. The bar lifts, the top sheet (A.8.5)
    flips over it and settles face down on the deck to the left, revealing the A.8.17 control sheet flat.
B34 SlideDecision (GLB 380 ms): SoA board with Template SoA sheet 1; the clear column guide slides 38 mm from the
    name column to the decision column.
B35 setImplementation (RT): status marker in a channel; parked at rest, impl 0/1/2 at 25/50/75 mm toward the front.
B36 compareControl (RT): A5 practice folio; the right leaf B36_Folio is closed at rest and opens flat about the spine.
Camera empties CAM_<id>_sNN and CAM_<id>_sNN_t frame the lesson paragraphs (design/beats/3.json).
"""
import json
import math
import os
import sys
import bmesh
import bpy
from mathutils import Vector
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b3 as T  # noqa: E402

F = 0.002
RAD = math.radians
VFOV = RAD(55)

# Base and deck (mm, Blender frame)
BASE_X, BASE_Y0, BASE_Y1, BASE_H = 630.0, -430.0, 260.0, 28.0
DECK_Z = 30.0
# Rails
COUNTS = [37, 8, 14, 34]
PITCH, FT, FH, FD = 11.0, 8.0, 220.0, 160.0
INNER = [n * PITCH + 12.0 for n in COUNTS]
OUTER = [L + 3.0 for L in INNER]
GAP = 24.0
RAIL_Y, RAIL_D, RAIL_Z = 40.0, 176.0, 36.0     # front face, depth, floor underside
WALL_H, FRONT_H, SHEET = 56.0, 70.0, 1.5
OPEN = 110.0
FOLIO_Y, FOLIO_Z = 7.5, 1.5                     # folio front face and base in rail space
LAB_Y, LAB_Z = (8.0, 144.0), (174.0, 212.0)     # side label on both faces (folio space)
SPN_Z = (112.0, 208.0)                          # spine label
LIFT = 96.0                                     # recommended runtime lift of the selected folio
LEAN, TAU, REACH = 4.0, 6.0, 18                 # neighbour lean: deg, falloff, max |d|
# B34 / B35
BOARD_C, BOARD_W, BOARD_D, BOARD_T = (-40.0, -285.0), 380.0, 250.0, 6.0
SHEET_X0, SHEET_Y1 = -178.0, 100.0              # sheet left edge and back edge, board space
TRAVEL = 38.0
CARD_X0, CARD_Y1 = 122.0, 110.0                 # B35 card left edge and back edge, board space
PARK_Y, STEP = 50.0, 25.0                       # B35 park and step, board space (stops toward -Y)
# B33
CB_C, CB_W, CB_D, CB_T = (440.0, -260.0), 230.0, 320.0, 3.0
SEG33 = [12.0, 16.0, 8.0, 16.0, 16.0, 40.0, 50.0, 52.0]      # fold, rise, cross the bar, step down, lie flat
ANG33 = [0.0, 90.0, 90.0, 12.1, 12.1, -12.1, -12.1, 0.0]     # small bends: the skin weights sag less across them
T33 = [None, (180, 480), (220, 520), (420, 680), (420, 680), (420, 680), (420, 680), None]   # ms; flip, then settle
# B36
SPINE_X, B36_Y, HINGE_Z = -406.0, -292.0, DECK_Z + 1.6

CAMS = {}


# Mesh helpers ---------------------------------------------------------------------------------------------

class Mesh:
    """bmesh accumulator of flat quads with explicit UVs; coordinates in mm in the object's space."""

    def __init__(self):
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()

    def quad(self, pts, uvs, smooth=False):
        f = self.bm.faces.new([self.bm.verts.new(K.mm(p)) for p in pts])
        for l, c in zip(f.loops, uvs):
            l[self.uv].uv = c
        f.smooth = smooth
        return f

    def poly(self, pts, fn):
        f = self.bm.faces.new([self.bm.verts.new(K.mm(p)) for p in pts])
        for l, p in zip(f.loops, pts):
            l[self.uv].uv = fn(*p)
        f.smooth = False
        return f

    def finish(self, name, mat, parent, loc_mm=(0, 0, 0)):
        bmesh.ops.triangulate(self.bm, faces=[f for f in self.bm.faces if len(f.verts) > 4])
        o = K.obj_from_bm(name, self.bm, mat, parent, loc_mm, smooth=False, weighted=False)
        return o


def join(name, objs):
    bpy.context.view_layer.update()
    return K.join(name, objs)


def anchor(name):
    """Empty mesh object at the world origin; joining parts into it keeps the origin at (0, 0, 0)."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bm.loops.layers.uv.verify()         # same UV layer name as every bmesh part, so the join keeps their UVs
    bm.to_mesh(me)
    bm.free()
    return K.link(bpy.data.objects.new(name, me))


def lerp_uv(r, a, b):
    """Point (a, b) in 0..1 of a UV rect (u0, v0, u1, v1)."""
    return (r[0] + (r[2] - r[0]) * a, r[1] + (r[3] - r[1]) * b)


def mid_uv(r):
    return lerp_uv(r, 0.5, 0.5)


def slab_uv(name, outline, z0, z1, mat, parent, top=None, bottom=None, side=None, loc_mm=(0, 0, 0)):
    """Prism from an XY outline (mm, counter-clockwise) between z0 and z1. top/bottom: fn(x, y) -> uv;
    side: one uv for every wall (a solid swatch)."""
    m = Mesh()
    n = len(outline)
    solid = side or (0.5, 0.5)
    m.poly([(x, y, z1) for x, y in outline], top or (lambda x, y, z: solid))
    m.poly([(x, y, z0) for x, y in reversed(outline)], bottom or (lambda x, y, z: solid))
    for i in range(n):
        (xa, ya), (xb, yb) = outline[i], outline[(i + 1) % n]
        m.quad([(xa, ya, z0), (xb, yb, z0), (xb, yb, z1), (xa, ya, z1)], [solid] * 4)
    return m.finish(name, mat, parent, loc_mm)


def rect(w, h, cx=0.0, cy=0.0):
    return [(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)]


def rrect(w, h, r, cx=0.0, cy=0.0, n=4):
    return [(x + cx, y + cy) for x, y in K.rounded_rect(w, h, r, n)]


def planar(r, x0, y0, x1, y1, flip_u=False):
    """fn(x, y, z) mapping the XY box onto UV rect r (image top = +Y = back)."""
    def f(x, y, z):
        a = (x - x0) / (x1 - x0)
        return lerp_uv(r, 1 - a if flip_u else a, (y - y0) / (y1 - y0))
    return f


# Materials ------------------------------------------------------------------------------------------------

def materials():
    return dict(
        enamel=K.mat('B3_Enamel', color=K.srgb('#2F3133'), rough=0.55, metal=0.2),
        steel=K.mat('B3_Steel', color=K.srgb('#8B9496'), rough=0.32, metal=1.0),
        heat=K.mat('B3_Heat', color=K.srgb('#FF5638'), rough=0.5),
        lino=K.mat('B3_Lino', color=K.srgb('#3A4540'), rough=0.85),
        laminate=K.mat('B3_Laminate', color=K.srgb('#3E4346'), rough=0.6),
        board=K.mat('B3_Hardboard', color=K.srgb('#6A563F'), rough=0.7),
        acrylic=K.mat('B3_Acrylic', color=K.srgb('#DCE6E2'), rough=0.1, alpha=0.08, specular=0.15),   # low gloss keeps the ink under it dark
        folio=K.mat('B3_Folio', tex='b3_folio.jpg', rough=0.78),
        print=K.mat('B3_Print', tex='b3_print.jpg', rough=0.85),
        docs=K.mat('B3_Docs', tex='b3_docs.jpg', rough=0.86),
    )


# Cameras --------------------------------------------------------------------------------------------------

def shot(name, parent, target, direction, frame_w=None, frame_h=None, use=''):
    """Camera empty at the distance where a frame_w x frame_h (mm) subject fills a 16:9 frame at 55 deg vertical."""
    h = max(frame_h or 0.0, (frame_w or 0.0) * 9 / 16)
    d = (h / 2) / math.tan(VFOV / 2)
    t = Vector(target)
    c = t + Vector(direction).normalized() * d
    cam = K.empty(name, parent, tuple(c))
    tgt = K.empty(name + '_t', parent, tuple(t))
    cam.rotation_euler = (t - c).to_track_quat('-Z', 'Y').to_euler()
    CAMS[name] = dict(obj=cam, tgt=tgt, frame_mm=[round(h * 16 / 9), round(h)], distance_mm=round(d, 1), use=use)
    return cam


def sph(az_deg, el_deg):
    """Direction toward the camera: azimuth from the front (-Y) toward +X, elevation above the desk."""
    a, e = RAD(az_deg), RAD(el_deg)
    return (math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))


# B31 + B32: base, rails and folios -------------------------------------------------------------------------

def rail_x():
    total = sum(OUTER) + GAP * 3
    xs, x = [], -total / 2
    for L in OUTER:
        xs.append(x + L / 2)
        x += L + GAP
    return xs


def folio_mesh(name, i, theme, parent, loc):
    """8 x 160 x 220 mm folio, 48 triangles, every face mapped into the folio's own atlas cell or its theme swatch."""
    m = Mesh()
    t, d, h = FT / 2, FD, FH
    lab = T.uv(T.folio_label_px(i))
    spn = T.uv(T.folio_spine_px(i))
    sw = T.uv(T.swatch_px(theme, 'plain'), inset=8)
    ed = T.uv(T.swatch_px(theme, 'edge'), inset=3)
    ys, zs = [0.0, LAB_Y[0], LAB_Y[1], d], [0.0, LAB_Z[0], LAB_Z[1], h]
    for side in (1, -1):
        x = side * t
        for a in range(3):
            for b in range(3):
                y0, y1, z0, z1 = ys[a], ys[a + 1], zs[b], zs[b + 1]
                if side > 0:
                    pts = [(x, y0, z0), (x, y1, z0), (x, y1, z1), (x, y0, z1)]
                else:
                    pts = [(x, y1, z0), (x, y0, z0), (x, y0, z1), (x, y1, z1)]
                if a == 1 and b == 1:
                    def f(y, z):
                        uu = (y - LAB_Y[0]) / (LAB_Y[1] - LAB_Y[0])
                        return lerp_uv(lab, uu if side > 0 else 1 - uu, (z - LAB_Z[0]) / (LAB_Z[1] - LAB_Z[0]))
                else:
                    def f(y, z):
                        return lerp_uv(sw, y / d, z / h)
                m.quad(pts, [f(p[1], p[2]) for p in pts])
    # spine (front, -Y): label stored horizontally, text runs from the top of the spine down, glyph tops toward +X
    zs = [0.0, SPN_Z[0], SPN_Z[1], h]
    for b in range(3):
        z0, z1 = zs[b], zs[b + 1]
        pts = [(-t, 0, z0), (t, 0, z0), (t, 0, z1), (-t, 0, z1)]
        if b == 1:
            uvs = [lerp_uv(spn, (SPN_Z[1] - p[2]) / (SPN_Z[1] - SPN_Z[0]), (p[0] + t) / (2 * t)) for p in pts]
        else:
            uvs = [lerp_uv(sw, (p[0] + t) / (2 * t) * 0.1 + 0.45, p[2] / h) for p in pts]
        m.quad(pts, uvs)
    # top, back and bottom show the two covers and the paper block between them
    e = lambda x, v: lerp_uv(ed, (x + t) / (2 * t), v)
    m.quad([(-t, 0, h), (t, 0, h), (t, d, h), (-t, d, h)], [e(-t, 0), e(t, 0), e(t, 1), e(-t, 1)])
    m.quad([(t, d, 0), (-t, d, 0), (-t, d, h), (t, d, h)], [e(t, 0), e(-t, 0), e(-t, 1), e(t, 1)])
    m.quad([(-t, d, 0), (t, d, 0), (t, 0, 0), (-t, 0, 0)], [e(-t, 1), e(t, 1), e(t, 0), e(-t, 0)])
    return m.finish(name, M['folio'], parent, loc)


def build_rails(root, statics):
    b31 = K.empty('B31', root)
    A = T.annex()
    rails, locks, folios = [], [], []
    xs = rail_x()
    idx = 0
    for t, (n, L, xc) in enumerate(zip(COUNTS, OUTER, xs)):
        tag = str(5 + t)
        mount = K.empty(f'B31_Mount{tag}', b31, (xc, RAIL_Y, RAIL_Z))
        e, s = M['enamel'], M['steel']
        parts = [K.box(f'r{tag}_floor', (L, RAIL_D, SHEET), (0, RAIL_D / 2, SHEET / 2), e, None, bevel=0.5),
                 K.box(f'r{tag}_sideL', (SHEET, RAIL_D, WALL_H), (-L / 2 + SHEET / 2, RAIL_D / 2, WALL_H / 2), e, None, bevel=0.5),
                 K.box(f'r{tag}_sideR', (SHEET, RAIL_D, WALL_H), (L / 2 - SHEET / 2, RAIL_D / 2, WALL_H / 2), e, None, bevel=0.5),
                 K.box(f'r{tag}_back', (L - 2 * SHEET, SHEET, WALL_H), (0, RAIL_D - SHEET / 2, WALL_H / 2), e, None, bevel=0.5),
                 K.box(f'r{tag}_front', (L, SHEET, FRONT_H), (0, SHEET / 2, FRONT_H / 2), e, None, bevel=0.5),
                 K.cyl(f'r{tag}_hem', 2.0, L, (0, SHEET / 2, FRONT_H), 'X', e, None, segs=12, bevel=0.3)]
        for sx in (-1, 1):
            parts.append(K.box(f'r{tag}_slide{sx}', (10, RAIL_D - 6, 4), (sx * (L / 2 - 30), RAIL_D / 2, -2), s, None, bevel=0.6))
            statics.append(K.box(f'b{tag}_runner{sx}', (12, RAIL_D, 4), (xc + sx * (L / 2 - 30), RAIL_Y + RAIL_D / 2, BASE_H + 2), s, None, bevel=0.6))
        cw, ch = T.CARD_MM[t]
        cx0, cx1, cz0, cz1 = -L / 2 + 7, -L / 2 + 7 + cw, 16.0, 16.0 + ch
        parts += [K.box(f'r{tag}_lipL', (1.5, 1.2, ch + 1.5), (cx0 - 0.75, -0.6, (cz0 + cz1) / 2 - 0.75), s, None, bevel=0.3),
                  K.box(f'r{tag}_lipR', (1.5, 1.2, ch + 1.5), (cx1 + 0.75, -0.6, (cz0 + cz1) / 2 - 0.75), s, None, bevel=0.3),
                  K.box(f'r{tag}_lipB', (cw + 3, 1.2, 1.5), ((cx0 + cx1) / 2, -0.6, cz0 - 0.75), s, None, bevel=0.3)]
        cm = Mesh()
        cr = T.uv(T.P_CARDS[t])
        cm.quad([(cx0, -0.35, cz0), (cx1, -0.35, cz0), (cx1, -0.35, cz1), (cx0, -0.35, cz1)],
                [lerp_uv(cr, 0, 0), lerp_uv(cr, 1, 0), lerp_uv(cr, 1, 1), lerp_uv(cr, 0, 1)])
        parts.append(cm.finish(f'r{tag}_card', M['print'], None))
        rail = join(f'B31_Rail{tag}', [anchor(f'B31_Rail{tag}')] + parts)
        rail.parent = mount
        rail.location = (0, 0, 0)
        # cam lock: steel boss with an orange grip bar; horizontal = locked
        boss = K.cyl(f'B31_Lock{tag}', 9.0, 3.0, (L / 2 - 16, -1.5, 38.0), 'Y', s, rail, segs=24, bevel=0.4)
        grip = K.box(f'l{tag}_grip', (16, 5, 5), (L / 2 - 16, -5.5, 38.0), M['heat'], rail, bevel=1.0)
        lock = join(f'B31_Lock{tag}', [boss, grip])
        rails.append(rail)
        locks.append(lock)
        for k in range(n):
            x = -L / 2 + 13 + k * PITCH
            fo = folio_mesh(f'B32_Folio_{idx:03d}', idx, t, rail, (x, FOLIO_Y, FOLIO_Z))
            folios.append(fo)
            idx += 1
    assert idx == 93 and [x['code'] for x in A][36] == '5.37'
    # base plinth, deck, front plate
    statics.append(K.box('base', (2 * BASE_X, BASE_Y1 - BASE_Y0, BASE_H), (0, (BASE_Y0 + BASE_Y1) / 2, BASE_H / 2), M['enamel'], None, bevel=2.0, segs=3))
    statics.append(K.box('deck', (2 * BASE_X - 20, 340, 2.0), (0, -250, BASE_H + 1.0), M['lino'], None, bevel=0.5))
    pm = Mesh()
    pr = T.uv(T.P_PLATE)
    w, h = T.PLATE_MM
    pm.quad([(-w / 2, BASE_Y0 - 0.4, 5), (w / 2, BASE_Y0 - 0.4, 5), (w / 2, BASE_Y0 - 0.4, 5 + h), (-w / 2, BASE_Y0 - 0.4, 5 + h)],
            [lerp_uv(pr, 0, 0), lerp_uv(pr, 1, 0), lerp_uv(pr, 1, 1), lerp_uv(pr, 0, 1)])
    statics.append(pm.finish('base_plate', M['print'], None))
    return b31, rails, locks, folios, xs


# B33: clip board with a spring bar on the left edge ------------------------------------------------------

def build_b33(root, statics):
    b33 = K.empty('B33', root, (CB_C[0], CB_C[1], DECK_Z))
    x0 = -CB_W / 2                                    # board left edge, B33 space
    statics.append(K.prism('cb_board', rrect(CB_W, CB_D, 8.0, CB_C[0], CB_C[1]), CB_T, 'XY', (0, 0, DECK_Z + CB_T / 2), M['board'], None, bevel=0.6))
    # under sheet A.8.17 (flat, revealed), top sheet A.8.5 (turns)
    sx0 = x0 + 10.0
    sw, sd = T.SHEET_MM
    under = slab_uv('cb_under', rect(sw, sd, CB_C[0] + sx0 + sw / 2, CB_C[1]), DECK_Z + CB_T, DECK_Z + CB_T + 0.2, M['docs'], None,
                    top=planar(T.uv(T.D_SHEET), CB_C[0] + sx0, CB_C[1] - sd / 2, CB_C[0] + sx0 + sw, CB_C[1] + sd / 2),
                    side=mid_uv(T.uv(T.D_PAPER)))
    statics.append(under)
    # spring bar: hinge barrel on the left, bar over the sheet margin; lifts about -Y
    hx = x0 + 6.0
    zt = CB_T + 0.45
    clamp = K.cyl('B33_Clamp', 2.6, 300.0, (hx, 0, zt + 2.3), 'Y', M['steel'], b33, segs=16, bevel=0.3)
    bar = K.box('cb_bar', (16.0, 300.0, 1.2), (hx + 8.0, 0, zt + 0.9), M['steel'], b33, bevel=0.4)
    lip = K.cyl('cb_lip', 0.9, 300.0, (hx + 16.0, 0, zt + 1.3), 'Y', M['steel'], b33, segs=10, bevel=0.2)
    clamp = join('B33_Clamp', [clamp, bar, lip])
    for yy in (-120.0, 0.0, 120.0):
        statics.append(K.cyl(f'cb_knuckle{yy}', 3.2, 14.0, (CB_C[0] + hx, CB_C[1] + yy, DECK_Z + zt + 2.3), 'Y', M['steel'], None, segs=16, bevel=0.3))
    for yy in (-140.0, 140.0):
        statics.append(K.cyl(f'cb_rivet{yy}', 2.5, 0.8, (CB_C[0] + hx - 3.5, CB_C[1] + yy, DECK_Z + CB_T + 0.4), 'Z', M['steel'], None, segs=12, bevel=0.2))
    # top sheet as a bone chain from its clamped left edge toward +X; bending about -Y lifts the free edge
    px0 = sx0 + 1.0
    pts, x = [(px0, -1.0, zt - 0.1)], px0
    for L in SEG33:
        x += L
        pts.append((x, -1.0, zt - 0.1))
    rig, page, bones, rel = K.chain_sheet('B33_Page', b33, pts, sd, (0, -1, 0), [M['docs'], M['docs']], thick_mm=0.2, sub=3, prefix='B33_Page')
    bm = bmesh.new()                 # with this bending axis chain_sheet winds the faces inward; turn them out
    bm.from_mesh(page.data)
    bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(page.data)
    bm.free()
    top = T.uv(T.D_TOP)
    back = mid_uv(T.uv(T.D_PAPER))
    me = page.data
    uvl = me.uv_layers.active.data
    for p in me.polygons:
        for li in p.loop_indices:
            u, v = uvl[li].uv
            uvl[li].uv = lerp_uv(top, u, 1 - v) if p.material_index == 0 else back
        p.material_index = 0
    me.materials.pop(index=1)
    return b33, clamp, rig, page, bones


# B34 + B35: SoA board -------------------------------------------------------------------------------------

def build_b34(root, statics):
    b34 = K.empty('B34', root, (BOARD_C[0], BOARD_C[1], DECK_Z))
    bx, by = BOARD_C
    statics.append(K.prism('soa_board', rrect(BOARD_W, BOARD_D, 6.0, bx, by), BOARD_T, 'XY', (0, 0, DECK_Z + BOARD_T / 2), M['laminate'], None, bevel=0.8))
    zt = DECK_Z + BOARD_T
    sw, sd = T.SOA_MM
    X0, Y1 = bx + SHEET_X0, by + SHEET_Y1
    statics.append(slab_uv('soa_sheet', rect(sw, sd, X0 + sw / 2, Y1 - sd / 2), zt, zt + 0.2, M['print'], None,
                           top=planar(T.uv(T.P_SOA), X0, Y1 - sd, X0 + sw, Y1), side=mid_uv(T.uv(T.P_PAPER))))
    for cx in (X0 - 1.0, X0 + sw + 1.0):            # corner clips over the front corners
        s = 1 if cx < X0 else -1
        tri = [(cx, Y1 - sd - 1.0), (cx + s * 18.0, Y1 - sd - 1.0), (cx, Y1 - sd + 17.0)]
        if s < 0:
            tri = [tri[0], tri[2], tri[1]]
        statics.append(slab_uv(f'soa_clip{s}', tri, zt + 0.2, zt + 1.0, M['steel'], None))
    # guide rail at the back margin and the plate on its carriage
    with open(os.path.join(T.OUT, 'b3_soa_layout.json')) as fh:
        lay = json.load(fh)
    ry = SHEET_Y1 + 12.5
    px = SHEET_X0 + (T.SOA_COLS[2] + T.SOA_COLS[3]) / 2          # name column centre, board space
    statics.append(K.box('soa_rail', (140.0, 8.0, 5.0), (bx + px + TRAVEL / 2, by + ry, zt + 2.5), M['steel'], None, bevel=0.8))
    front = SHEET_Y1 - lay['table_bottom_mm'] - 4.0
    plen = ry - front
    car = K.box('B34_Plate', (44.0, 14.0, 7.0), (px, ry, BOARD_T + 6.0), M['steel'], b34, bevel=1.2, segs=2)
    screw = K.cyl('pl_screw', 2.0, 1.2, (px, ry, BOARD_T + 10.1), 'Z', M['steel'], b34, segs=16, bevel=0.3)
    plate = K.box('pl_body', (36.0, plen, 2.0), (px, (ry + front) / 2, BOARD_T + 0.2 + 0.05 + 1.0), M['acrylic'], b34, bevel=0.5)
    lines = [K.box(f'pl_line{s}', (0.8, plen - 12, 0.12), (px + s * 17.2, (ry - 12 + front) / 2, BOARD_T + 2.31), M['heat'], b34, bevel=0.0)
             for s in (-1, 1)]
    plate_obj = join('B34_Plate', [car, screw, plate] + lines)
    # B35 status card, channel and marker
    cw, chh = T.STATUS_MM
    CX0, CY1 = bx + CARD_X0, by + CARD_Y1
    rP = T.P_STATUS

    def card_uv(x, y, z):
        cx, cy = (x - CX0) / cw, (CY1 - y) / chh            # card frame: 0..1 from left, 0..1 from the top (back)
        px_, py_ = rP[0] + cy * rP[2], rP[1] + (1 - cx) * rP[3]
        return (px_ / T.AT, 1 - py_ / T.AT)
    statics.append(slab_uv('st_card', rect(cw, chh, CX0 + cw / 2, CY1 - chh / 2), zt, zt + 0.3, M['print'], None,
                           top=card_uv, side=mid_uv(T.uv(T.P_PAPER))))
    chx = CX0 + 7.0                                          # channel centre (card x 2..12)
    ch0, ch1 = by + PARK_Y + 10.0, by + PARK_Y - 3 * STEP - 35.0
    for sx in (-1, 1):
        statics.append(K.box(f'st_lip{sx}', (1.2, ch0 - ch1, 3.0), (chx + sx * 5.6, (ch0 + ch1) / 2, zt + 0.3 + 1.5), M['steel'], None, bevel=0.3))
    statics.append(K.box('st_floor', (10.0, ch0 - ch1, 0.6), (chx, (ch0 + ch1) / 2, zt + 0.6), M['steel'], None, bevel=0.1))
    statics.append(K.box('st_cap', (12.4, 1.6, 3.4), (chx, ch0 + 0.8, zt + 0.3 + 1.7), M['steel'], None, bevel=0.4))
    mk = K.empty('B35', root, (bx, by, DECK_Z))
    track = K.empty('B35_Track', mk, (CARD_X0 + 7.0, PARK_Y, BOARD_T + 0.9))
    tab = slab_uv('B35_Marker', [(-6, -5), (6, -5), (6, -2), (10, 0), (6, 2), (6, 5), (-6, 5)], 3.0, 6.5, M['heat'], mk,
                  loc_mm=(CARD_X0 + 7.0, PARK_Y, BOARD_T + 0.9))
    foot = K.box('mk_foot', (6.0, 9.0, 3.0), (CARD_X0 + 7.0, PARK_Y, BOARD_T + 0.9 + 1.5), M['steel'], mk, bevel=0.4)
    marker = join('B35_Marker', [tab, foot])
    return b34, plate_obj, px, track, marker


# B36: A5 practice folio -----------------------------------------------------------------------------------

def build_b36(root, statics):
    b36 = K.empty('B36', root, (SPINE_X, B36_Y, DECK_Z))
    kraft = mid_uv(T.uv(T.D_KRAFT))
    paper = mid_uv(T.uv(T.D_PAPER))
    cw, cd = T.COVER_MM
    pw, pd = T.A5_MM
    X, Y = SPINE_X, B36_Y
    statics.append(slab_uv('f_leftcover', rrect(cw, cd, 4.0, X - cw / 2, Y), DECK_Z, DECK_Z + 1.2, M['docs'], None,
                           top=lambda x, y, z: kraft, side=kraft))
    statics.append(slab_uv('f_leftpage', rect(pw, pd, X - cw / 2, Y), DECK_Z + 1.2, DECK_Z + 1.5, M['docs'], None,
                           top=planar(T.uv(T.D_LEFT), X - cw / 2 - pw / 2, Y - pd / 2, X - cw / 2 + pw / 2, Y + pd / 2), side=paper))
    statics.append(slab_uv('f_cloth', rect(10.0, cd, X, Y), DECK_Z, DECK_Z + 0.5, M['docs'], None, top=lambda x, y, z: mid_uv(T.uv(T.D_CLOTH)),
                           side=mid_uv(T.uv(T.D_CLOTH))))
    # right leaf in its open frame (origin on the hinge), closed at rest by -180 deg about Y
    cover = slab_uv('B36_Folio', rrect(cw, cd, 4.0, cw / 2 + 0.5, 0), -1.6, -0.4, M['docs'], b36,
                    top=lambda x, y, z: kraft, side=kraft,
                    bottom=planar(T.uv(T.D_COVER), 0.5, -cd / 2, cw + 0.5, cd / 2, flip_u=True),
                    loc_mm=(0, 0, HINGE_Z - DECK_Z))
    page = slab_uv('f_rightpage', rect(pw, pd, cw / 2 + 0.5, 0), -0.4, -0.1, M['docs'], b36,
                   top=planar(T.uv(T.D_RIGHT), cw / 2 + 0.5 - pw / 2, -pd / 2, cw / 2 + 0.5 + pw / 2, pd / 2), side=paper,
                   loc_mm=(0, 0, HINGE_Z - DECK_Z))
    leaf = join('B36_Folio', [cover, page])
    leaf.rotation_euler = (0, -math.pi, 0)
    return b36, leaf


# Clips -----------------------------------------------------------------------------------------------------

def clips(rails, locks, clamp, rig, bones, plate, px):
    K.track('OpenRail', locks[0], 'rotation_euler', K.segs((0, 140, 0.0, RAD(90), 'out')), 500, index=1)
    K.track('OpenRail', rails[0], 'location', K.segs((110, 500, 0.0, K.mm(-OPEN), 'inout')), 500, index=1)
    K.track('LiftFolio', clamp, 'rotation_euler', K.segs((0, 260, 0.0, RAD(-28), 'out')), 680, index=1)
    for k in range(1, len(bones)):
        if T33[k]:
            K.track('LiftFolio', rig, 'rotation_euler', K.segs((*T33[k], 0.0, RAD(ANG33[k]), 'inout')), 680, index=0, bone=bones[k])
    x0 = plate.location.x
    K.track('SlideDecision', plate, 'location', K.segs((0, 380, x0, x0 + K.mm(TRAVEL), 'out')), 380, index=0)


def page_fracs(ms):
    return [K.ease((ms - t[0]) / (t[1] - t[0]), 'inout') if t else 0.0 for t in T33]


# Guards ----------------------------------------------------------------------------------------------------

def guards(rig, page, bones, xs):
    # 1. flipping sheet: above the board, the lifted bar and the deck at every sample; clear of the SoA board at the end
    x0w = CB_C[0] - CB_W / 2
    hxw, hz = x0w + 6.0, DECK_Z + CB_T + 0.45 + 2.3
    worst, tworst = 1e9, 0
    for ms in range(0, 681, 20):
        f = page_fracs(ms)
        for k, bn in enumerate(bones):
            rig.pose.bones[bn].rotation_euler[0] = RAD(ANG33[k]) * f[k]
        bpy.context.view_layer.update()
        ev = page.evaluated_get(bpy.context.evaluated_depsgraph_get())
        me = ev.to_mesh()
        pts = [ev.matrix_world @ v.co / F for v in me.vertices]
        ev.to_mesh_clear()
        a = RAD(28) * K.ease(ms / 260.0, 'out')
        for p in pts:
            floor = DECK_Z + CB_T if p.x >= x0w else DECK_Z
            if hxw <= p.x <= hxw + 18 * math.cos(a) and p.z > DECK_Z + CB_T + 1.0:   # lifted off the board under the bar
                floor = max(floor, hz + (p.x - hxw) * math.tan(a) + 1.6)
            if p.z - floor < worst:
                worst, tworst, pw = p.z - floor, ms, (round(p.x - x0w, 1), round(p.z - DECK_Z, 2), round(floor - DECK_Z, 2))
        xmin = min(p.x for p in pts)
    soa_right = BOARD_C[0] + BOARD_W / 2
    print(f'GUARD B33 sheet clearance min {worst:+.2f} mm at {tworst} ms (x from board edge, z, floor above deck: {pw}); end x min {xmin:.1f} mm, SoA board right edge {soa_right:.1f} mm')
    assert worst > -0.05 and xmin > soa_right + 10, 'B33 sheet hits the board, the bar, the deck or the SoA board'
    for bn in bones:
        rig.pose.bones[bn].rotation_euler[0] = 0.0
    bpy.context.view_layer.update()
    # 2. folio lean: adjacent tops never close the 3 mm gap
    worst_gap = min(PITCH - FT - FH * abs(math.sin(RAD(lean(d))) - math.sin(RAD(lean(d + 1)))) for d in range(1, REACH))
    print(f'GUARD B32 lean: smallest top gap between leaning neighbours {worst_gap:.2f} mm (rest gap {PITCH - FT:.1f})')
    assert worst_gap > 0.3
    # 3. A.5 rail open vs the documents in front
    front = RAIL_Y - OPEN
    near = max(B36_Y + T.COVER_MM[1] / 2, BOARD_C[1] + BOARD_D / 2)
    print(f'GUARD B31 open rail front at y {front:.0f} mm, nearest document back edge {near:.0f} mm, clearance {front - near:.0f} mm')
    assert front - near >= 30
    # 4. B36 closed leaf above the left page
    print(f'GUARD B36 closed: leaf page underside {HINGE_Z + 0.1:.2f} mm, left page top {DECK_Z + 1.5:.2f} mm')
    assert HINGE_Z + 0.1 > DECK_Z + 1.5


def lean(d):
    """Recommended neighbour lean in degrees for |d| >= 1 (sign handled by the runtime)."""
    return LEAN * math.exp(-(abs(d) - 1) / TAU) if 1 <= abs(d) <= REACH else 0.0


# Build -----------------------------------------------------------------------------------------------------

def build():
    global M
    root = K.setup('B3', F)
    M = materials()
    statics = []
    b31, rails, locks, folios, xs = build_rails(root, statics)
    b33, clamp, rig, page, bones = build_b33(root, statics)
    b34, plate, px, track, marker = build_b34(root, statics)
    b36, leaf = build_b36(root, statics)
    static = join('B3_Static', [anchor('B3_Static')] + statics)
    static.parent = root
    bpy.context.view_layer.update()
    guards(rig, page, bones, xs)
    cameras(root, folios, xs)
    clips(rails, locks, clamp, rig, bones, plate, px)
    bpy.context.view_layer.update()
    register(rails, locks, folios, clamp, bones, plate, track, marker, leaf, xs)
    K.export('B3')


def cameras(root, folios, xs):
    # Whole room and the four rails (A.5 is open in every beat)
    shot('CAM_B3_s01', root, (0, -95, 60), sph(0, 36), frame_w=1640, use='whole desk, reference')
    shot('CAM_B31_s01', root, (-20, -30, 150), sph(0, 22), frame_w=1420, use='bagian 1 p1: 93 kontrol dalam empat tema')
    a5_l, a6_r = xs[0] - OUTER[0] / 2, xs[1] + OUTER[1] / 2
    shot('CAM_B31_s02', root, ((a5_l + a6_r) / 2 + 10, -40, 190), sph(18, 28), frame_w=760, use='bagian 2 p1: Organisasi dan Orang, sel 0')
    a7_l, a8_r = xs[2] - OUTER[2] / 2, xs[3] + OUTER[3] / 2
    shot('CAM_B31_s03', root, ((a7_l + a8_r) / 2 + 10, 25, 190), sph(18, 28), frame_w=760, use='bagian 3 p1: Fisik dan Teknologi, sel 59')
    # Folio close-ups for the raised pose; children of the folio so they follow the runtime lift
    tgt = (FT / 2, (LAB_Y[0] + LAB_Y[1]) / 2, (LAB_Z[0] + LAB_Z[1]) / 2)
    for j, i in enumerate((0, 37, 45, 59, 75)):
        shot(f'CAM_B32_s{j + 1:02d}', folios[i], tgt, sph(72, 26), frame_w=300, use=f'folio {i} raised (sel {i}); runtime tour and folio clicks')
    # B33 under sheet A.8.17, read flat while LiftFolio holds the top sheet up
    sx0 = CB_C[0] - CB_W / 2 + 10.0
    shot('CAM_B33_s01', root, (sx0 + 12 + 92, CB_C[1] + 148.5 - 98, DECK_Z + CB_T + 0.2), sph(0, 62), frame_w=272,
         use='bagian 6 p2: contoh kontrol 8.17, sel 75')
    # SoA board
    bx, by = BOARD_C
    zt = DECK_Z + BOARD_T
    shot('CAM_B34_s01', root, (bx + SHEET_X0 + 182, by + SHEET_Y1 - 92, zt), sph(0, 58), frame_w=410, use='bagian 4 p1: isi SoA')
    shot('CAM_B34_s02', root, (bx + SHEET_X0 + 236, by + SHEET_Y1 - 86, zt), sph(0, 60), frame_w=330,
         use='bagian 5 p2 (impl 1) and bagian 6 p1 (impl 0)')
    # Practice folio, left page
    shot('CAM_B36_s01', root, (SPINE_X, B36_Y, DECK_Z + 1.5), sph(0, 70), frame_h=236,
         use='bagian 5 p1: FintechPintar, cmp 1')


def register(rails, locks, folios, clamp, bones, plate, track, marker, leaf, xs):
    w = K.world_pivot
    A = T.annex()
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z. Base 1260 x 690 mm on y = 0; rails at the back, documents on the linoleum deck in front (y = 30 mm).',
        'scale': 'Real millimetres times 0.002.',
        'B32_fan': {'param': 'sel', 'range': '0..92, -1 = none', 'selected': f'translate local +Y by {LIFT:.0f} mm = {K.mm(LIFT):.3f} units, no rotation',
                    'neighbours': f'same rail only: rotate about local +Z by -sign(d) * {LEAN:.0f} deg * exp(-(|d|-1)/{TAU:.0f}) for 1 <= |d| <= {REACH}; tops lean away from the selected folio',
                    'easing': '240 ms smoothstep', 'origin': 'bottom-front centre of each folio (local +Y up, +Z front)'},
        'B35_impl': {'param': 'impl', 'values': {'none': 'rest (park) 0 mm', '0': 'Belum Diterapkan +25 mm', '1': 'Sebagian Diterapkan +50 mm', '2': 'Sudah Diterapkan Penuh +75 mm'},
                     'axis': 'local +Z (toward the viewer)', 'formula_mm': 'z = 25 * (impl + 1)', 'easing': '280 ms smoothstep'},
        'B36_cmp': {'param': 'cmp', 'range': '0..1', 'axis': 'local +Z through the spine (node origin)', 'formula': 'rotation about +Z = 180 deg * (1 - cmp); rest = 180 deg (closed), 1 = open flat',
                    'easing': '450 ms smoothstep'},
        'cameras': {n: {'target': n + '_t', 'parent': c['obj'].parent.name, 'frame_mm': c['frame_mm'], 'distance_mm': c['distance_mm'], 'use': c['use'],
                        'camera_gl': K.gl(c['obj'].matrix_world.translation), 'target_gl': K.gl(c['tgt'].matrix_world.translation)} for n, c in CAMS.items()},
    }
    nodes = {f'B31_Rail{5 + t}': {'pivot': w(r), 'motion': ('+Z 110 mm, 110-500 ms' if t == 0 else 'same rig, retarget OpenRail')} for t, r in enumerate(rails)}
    nodes |= {f'B31_Lock{5 + t}': {'pivot': w(lk), 'axis': [0, 0, -1], 'motion': ('turns 90 deg clockwise seen from the front, 0-140 ms' if t == 0 else 'same rig')} for t, lk in enumerate(locks)}
    K.register('B31', engine='GLB', clip='OpenRail', durationMs=500, targetNode='B31_Rail5', nodes=nodes,
               note='Only A.5 opens. Rails sit under B31_MountN with rest (0,0,0), so the clip can be retargeted to B31_RailN/B31_LockN unchanged.')
    K.register('B32', engine='RT', track='fanControls',
               nodes={f.name: {'pivot': w(f), 'parent': f.parent.name, 'code': 'A.' + A[i]['code']} for i, f in enumerate(folios)},
               note='See notes.B32_fan. Cameras CAM_B32_s01..05 are children of folios 0, 37, 45, 59, 75.')
    K.register('B33', engine='GLB', clip='LiftFolio', durationMs=680, targetNode='B33_Clamp',
               nodes={'B33_Clamp': {'pivot': w(clamp), 'axis': [0, 0, 1], 'motion': 'spring bar lifts 28 deg, 0-260 ms'},
                      'B33_Page_Rig': {'bones': bones, 'motion': 'top sheet A.8.5 flips over the bar (bones 1-2, 180-520 ms) and settles face down on the deck (bones 3 and 5, 420-680 ms)'}},
               note='End state reveals the A.8.17 control sheet underneath.')
    K.register('B34', engine='GLB', clip='SlideDecision', durationMs=380, targetNode='B34_Plate',
               nodes={'B34_Plate': {'pivot': w(plate), 'motion': '+X 38 mm from the name column to the decision column, ease-out quart'}},
               note='Does not move B35_Marker.')
    K.register('B35', engine='RT', track='setImplementation', nodes={'B35_Marker': {'pivot': w(marker)}, 'B35_Track': {'pivot': w(track)}},
               note='See notes.B35_impl.')
    K.register('B36', engine='RT', track='compareControl', nodes={'B36_Folio': {'pivot': w(leaf), 'axis': [0, 0, 1]}}, note='See notes.B36_cmp.')


if __name__ == '__main__':
    build()
