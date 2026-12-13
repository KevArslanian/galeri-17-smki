"""Etika study bedroom as one GLB: galeri/models/kamar/KAMAR.glb

python3 galeri/blender/kamar/tex.py      (once, writes the source pictures)
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python galeri/blender/kamar/build.py [-- fast] [cpu]

Every number is in the page's three.js space (galeri/etika.htm, the room IIFE: FL -5.4, RX 12, ZB -3.3, ZF 16,
RH 19). Not modelled here because the page keeps them in code: the open book, the desk plane at y = 0, the props
group (mug, pencil, desk notes, quiz stamp, radio), the fairy lights and all lights.
Nodes: ROOM > one mesh per material, plus CLOCK_H, CLOCK_M, CLOCK_S (origin at the clock centre, hands along +Y,
turning about +Z) and FAN_HEAD (head pivot, facing +Z at rest) > FAN_BLADES (spins about its own Z).
"""
import bpy, bmesh, json, math, os, sys
import numpy as np
from math import cos, sin, pi
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
import lib as L
importlib.reload(L)
from lib import (FL, RX, ZB, ZF, RH, TOP, C, group, box, boxr, cyl, lathe, lathe_bm, surface, surface_bm, sweep,
                 sweep_bm, extrude, extrude_bm, box_bm, emit, sphere_bm, deform, quad_uv, rect_uv, noise3)

FAST = 'fast' in sys.argv
BOOKS = json.load(open(os.path.join(L.SRC, 'books.json')))
PRINT = json.load(open(os.path.join(L.SRC, 'print.json')))
GLOW = json.load(open(os.path.join(L.SRC, 'glow.json')))
CLOCK = (-8.0, 11.1, ZB + 0.14)
FAN = (-7.8, FL, 7.4)
HEAD = (FAN[0], FAN[1] + 5.4, FAN[2])

# palette from the room code
WALL, SKIRT, SLAB = C('#6f7d6a'), C('#d9cfbd'), C('#3a2a20')
DESK, DRAWER, LEG, BRASS = C('#4a2f1d'), C('#5a3a24'), C('#3e2717'), C('#b8863b')
# the pleats' baked occlusion takes about half the curtain's light, so its cloth starts brighter to land on #b04a3a
CHAIR, FRAME, CURTAIN, CORK = C('#7a3b2a'), C('#e8e0cf'), C('#b04a3a', 1.6), C('#b9895a')
BEDW, MATT, BLANKET, PILLOW, PILLOW2 = C('#5a3a24'), C('#ece6da'), C('#3f5f8a'), C('#f4efe4'), C('#d9cfbd')
TEDDY, SNOUT, POT, LEAF, PACK = C('#a8764a'), C('#e9d2b4'), C('#a8553d'), C('#4f6e4a'), C('#2f4a3c')
STEEL, CACTUS, PHONE, DARK, RED = C('#9aa0a8'), C('#4f8a4a'), C('#1a1a1a'), C('#2b2b2b'), C('#b04a3a')
GOLD, DOOR, TOWEL, CREAM, AC = C('#c9953f'), C('#7a5234'), C('#d98a7a'), C('#f4efe4'), C('#eeeeea')
GREY, WHITE, BLUE, MINT, BOX = C('#bdbdb5'), C('#e9e7e2'), C('#3f5f8a'), C('#9ed3c6'), C('#b48a5a')
TAPE, BEAN, SOLE, GUITAR = C('#d8c49a'), C('#d9a63a'), C('#2b2b2b'), C('#c27a3a')

BOOK_SLOT = [0]


def solid(bm, name):
    """Map every loop of bm to the middle of one plain swatch of the print sheet."""
    x, y, w, h = PRINT['rects']['sw_' + name]
    W, H = PRINT['size']
    uv = bm.loops.layers.uv.new('src')
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = ((x + w / 2) / W, 1 - (y + h / 2) / H)


# Books --------------------------------------------------------------------------------------------------

def _rect_uv(r, s, t, size):
    """(s, t) in [0, 1] inside pixel rect r = (x, y, w, h), y from the top."""
    x, y, w, h = r
    W, H = size
    s = min(max(s, 0.0), 1.0)
    t = min(max(t, 0.0), 1.0)
    return ((x + 1 + s * (w - 2)) / W, 1 - (y + 1 + t * (h - 2)) / H)


def book(D, H, T, prio=1.0, lean=0.0):
    """One book in its own frame: depth along x, height along y, thickness along z, spine on +x. Uses the next free
    spine of books.png, the matching cover colour and the page block texture."""
    sp = BOOKS['spines'][BOOK_SLOT[0] % len(BOOKS['spines'])]
    BOOK_SLOT[0] += 1
    sw = next(s for s in BOOKS['swatch'] if s['col'] == sp['col'])
    pg = BOOKS['pages']
    size = BOOKS['size']
    rs = (sp['x'], sp['y'], sp['w'], sp['h'])
    rc = (sw['x'] + 4, sw['y'] + 4, sw['w'] - 8, sw['h'] - 8)
    rp = (pg['x'], pg['y'], pg['w'], pg['h'])
    bm = box_bm((D, H, T), bev=min(0.025, T * 0.2), segs=1)

    def fn(f, co):
        n = f.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        if ax == 0 and n.x > 0:
            return _rect_uv(rs, 0.5 - co.y / H, 0.5 + co.z / T, size)
        if ax == 2:
            return _rect_uv(rc, 0.5 + co.x / D, 0.5 - co.y / H, size)
        if ax == 1:
            return _rect_uv(rp, 0.5 + co.x / D, 0.5 + co.z / T * 0.15, size)
        return _rect_uv(rp, 0.5 + co.z / T * 0.15, 0.5 + co.y / H, size)
    rect_uv(bm, fn)
    emit(bm, 'BOOKS', 'BOOKS', (1, 1, 1), prio=prio)


def shelf_row(x_front, y0, z0, z1, depth, rr, hmax=2.3, stack_at=None):
    """Fill a shelf from z0 to z1 with books standing on y0, spines flush near x_front (facing +x)."""
    z = z0 + 0.04
    while z < z1 - 0.25:
        if stack_at is not None and abs(z - stack_at) < 0.3:
            # a short horizontal stack lying on the shelf
            zz = z
            yy = y0
            for k in range(rr.randint(2, 4)):
                Hh, Tt = rr.uniform(1.3, 1.7), rr.uniform(0.18, 0.3)
                if zz + Hh / 2 > z1:
                    break
                with group((x_front - depth / 2 - rr.uniform(0.0, 0.1), yy + Tt / 2, z + 0.85), M=Matrix.Rotation(pi / 2, 4, 'X') @ Matrix.Rotation(rr.uniform(-0.08, 0.08), 4, 'X')):
                    book(depth * rr.uniform(0.85, 1.0), Hh, Tt)
                yy += Tt
            z += 1.8
            stack_at = None
            continue
        Tt = rr.uniform(0.2, 0.46)
        Hh = rr.uniform(1.5, hmax)
        Dd = depth * rr.uniform(0.82, 1.0)
        tilt = 0.0
        if rr.random() < 0.07 and z > z0 + 1:
            tilt = 0.16
        x = x_front - Dd / 2 - rr.uniform(0.02, 0.12)
        with group((x, y0 + Hh / 2 * cos(tilt) + Tt / 2 * sin(tilt), z + Tt / 2 + Hh / 2 * sin(tilt)), rot=(tilt, 0, 0)):
            book(Dd, Hh, Tt)
        z += Tt + 0.015 + (Hh * sin(tilt) if tilt else 0)


# Room shell ----------------------------------------------------------------------------------------------

def shell():
    # floor: one quad; its colour, normal and roughness come from the plank pictures
    bm = bmesh.new()
    vs = [bm.verts.new(p) for p in ((-RX, FL, ZF), (RX, FL, ZF), (RX, FL, ZB), (-RX, FL, ZB))]
    bm.faces.new(vs)
    uv = bm.loops.layers.uv.new('src')
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = ((l.vert.co.x + RX) / 9.6, 1 - (l.vert.co.z - ZB) / 9.6)
    emit(bm, 'FLOOR', 'FLOOR', (1, 1, 1))
    # walls and ceiling: single faces turned into the room; the back wall has the window opening
    wy0, wy1, wx = 3.6, 9.6, 4.0
    quads = [
        [(-RX, FL, ZB), (-wx, FL, ZB), (-wx, TOP, ZB), (-RX, TOP, ZB)],
        [(wx, FL, ZB), (RX, FL, ZB), (RX, TOP, ZB), (wx, TOP, ZB)],
        [(-wx, FL, ZB), (wx, FL, ZB), (wx, wy0, ZB), (-wx, wy0, ZB)],
        [(-wx, wy1, ZB), (wx, wy1, ZB), (wx, TOP, ZB), (-wx, TOP, ZB)],
        [(-RX, FL, ZF), (-RX, FL, ZB), (-RX, TOP, ZB), (-RX, TOP, ZF)],     # left, faces +x
        [(RX, FL, ZB), (RX, FL, ZF), (RX, TOP, ZF), (RX, TOP, ZB)],         # right, faces -x
        [(RX, FL, ZF), (-RX, FL, ZF), (-RX, TOP, ZF), (RX, TOP, ZF)],       # front, faces -z
        [(-RX, TOP, ZB), (RX, TOP, ZB), (RX, TOP, ZF), (-RX, TOP, ZF)],     # ceiling, faces -y
    ]
    d = 0.5   # window reveal depth
    quads += [
        [(-wx, wy0, ZB - d), (-wx, wy0, ZB), (-wx, wy1, ZB), (-wx, wy1, ZB - d)],   # left jamb faces +x
        [(wx, wy0, ZB), (wx, wy0, ZB - d), (wx, wy1, ZB - d), (wx, wy1, ZB)],
        [(-wx, wy1, ZB), (wx, wy1, ZB), (wx, wy1, ZB - d), (-wx, wy1, ZB - d)],     # head faces -y
        [(-wx, wy0, ZB - d), (wx, wy0, ZB - d), (wx, wy0, ZB), (-wx, wy0, ZB)],
    ]
    prios = [1, 1, 1, 1, 1, 0.75, 0.6, 0.6, 1.4, 1.4, 1.4, 1.4]
    for q, p in zip(quads, prios):
        bm = bmesh.new()
        vs = [bm.verts.new(c) for c in q]
        f = bm.faces.new(vs)
        f.normal_update()
        cen = f.calc_center_median()
        # faces must turn into the room; reveal faces (behind the wall plane) turn into the window opening
        ref = Vector((0, 6.6, cen.z)) if cen.z < ZB - 1e-3 else Vector((0, (FL + TOP) / 2, (ZB + ZF) / 2))
        if f.normal.dot(ref - cen) < 0:
            f.normal_flip()
        emit(bm, 'WALLS', 'WALLS', WALL, 'plaster', prio=p)
    # floor slab under the room (base of the open dollhouse); its top is under the floor
    boxr('WOOD', 'WOOD', -RX - 0.3, RX + 0.3, FL - 0.71, FL - 0.005, ZB - 0.3, ZF + 0.3, SLAB, 'wood', bev=0.06,
         drop='-y', prio=0.25, grain=0)
    # skirting: room-facing profile only, mitred at the back corners, stopped at the door casing
    prof = [(0, 0), (0, 0.5), (-0.03, 0.5), (-0.07, 0.47), (-0.09, 0.42), (-0.1, 0.36), (-0.12, 0.33), (-0.12, 0.0)]
    for path in ([(-RX, FL, ZF), (-RX, FL, 14.85 + 0.02)],
                 [(-RX, FL, 9.15 - 0.02), (-RX, FL, ZB), (RX, FL, ZB), (RX, FL, ZF)]):
        sweep('PAINT', 'PAINT', path, prof, SKIRT, 'paint', prio=0.6)


# Desk ---------------------------------------------------------------------------------------------------

def desk():
    # top: its upper face stays at y = -0.01, just under the code's desk plane
    box('WOOD', 'WOOD', (0, -0.16, 0), (9.2, 0.3, 5.8), DESK, 'wood', bev=0.05, segs=3, grain=0, prio=1.6)
    # aprons under the top on the open side and at the back
    boxr('WOOD', 'WOOD', -4.15, 1.4, -0.62, -0.31, 2.38, 2.5, DESK, 'wood', bev=0.02, grain=0, prio=1.2)
    boxr('WOOD', 'WOOD', -4.15, 4.15, -0.62, -0.31, -2.5, -2.38, DESK, 'wood', bev=0.02, grain=0, prio=0.6)
    boxr('WOOD', 'WOOD', -4.4, -4.28, -0.62, -0.31, -2.45, 2.45, DESK, 'wood', bev=0.02, grain=2, prio=0.8)
    # drawer block on the right with two drawers and long brass pulls
    boxr('WOOD', 'WOOD', 1.4, 4.4, -1.61, -0.31, -2.5, 2.45, DRAWER, 'wood', bev=0.03, grain=0, prio=1.2)
    for yc in (-0.69, -1.29):
        box('WOOD', 'WOOD', (2.9, yc, 2.48), (2.86, 0.54, 0.08), DRAWER, 'wood', bev=0.025, segs=2, grain=0, prio=1.6)
        box('METAL', 'METAL', (2.9, yc - 0.01, 2.6), (2.5, 0.07, 0.05), BRASS, 'brushed', bev=0.02, grain=0, prio=1.5)
        for xp in (1.85, 3.95):
            cyl('METAL', 'METAL', (xp, yc - 0.01, 2.545), 0.028, 0.07, BRASS, 'brushed', segs=8, rot=(pi / 2, 0, 0))
    # legs: tapered, with a darker foot
    for x, z in ((-4.3, -2.6), (4.3, -2.6), (-4.3, 2.6), (4.3, 2.6)):
        box('WOOD', 'WOOD', (x, (FL + 0.1 - 0.31) / 2, z), (0.32, -0.31 - FL - 0.1, 0.32), LEG, 'wood', bev=0.03,
            taper=(1.0 / 0.78, 1.0 / 0.78), grain=1, prio=1.0)
        box('WOOD', 'WOOD', (x, FL + 0.05, z), (0.27, 0.1, 0.27), C('#2a1a10'), 'plain', bev=0.02, drop='-y')


def chair():
    with group((-0.6, 0, 5.2), (0, 0.25, 0)):
        # frame
        box('WOOD', 'WOOD', (0, FL + 3.0, 0), (3.0, 0.16, 2.8), LEG, 'wood', bev=0.04, grain=0, prio=1.3)
        for x, z in ((-1.3, -1.2), (1.3, -1.2)):
            box('WOOD', 'WOOD', (x, FL + 1.46, z), (0.22, 2.92, 0.22), LEG, 'wood', bev=0.03, taper=(1.1, 1.1), prio=1.2)
        for x in (-1.3, 1.3):
            box('WOOD', 'WOOD', (x, FL + 3.3, 1.22), (0.24, 6.6, 0.24), LEG, 'wood', bev=0.04, prio=1.2)
        for z in (-1.2, 1.22):
            box('WOOD', 'WOOD', (0, FL + 0.9, z), (2.4, 0.12, 0.12), LEG, 'wood', bev=0.02, grain=0)
        for x in (-1.3, 1.3):
            box('WOOD', 'WOOD', (x, FL + 0.7, 0), (0.12, 0.12, 2.3), LEG, 'wood', bev=0.02, grain=2)
        # back: top rail, lower rail and an upholstered panel between the posts
        box('WOOD', 'WOOD', (0, FL + 6.45, 1.24), (2.95, 0.36, 0.22), LEG, 'wood', bev=0.06, segs=3, grain=0, prio=1.3)
        box('WOOD', 'WOOD', (0, FL + 3.75, 1.24), (2.4, 0.16, 0.14), LEG, 'wood', bev=0.03, grain=0)
        cushion((0, FL + 5.0, 1.27), 2.36, 2.3, 0.18, axis='z')
        # seat cushion
        cushion((0, FL + 3.19, 0.0), 2.86, 2.66, 0.24, axis='y')


def cushion(c, w, h, t, axis='y'):
    """Upholstered pad: puffed rounded slab with a welt along its edge. axis: the thin direction."""
    bm = box_bm((w, t, h) if axis == 'y' else (w, h, t), bev=t * 0.45, segs=4)
    bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > 0.5], cuts=10, use_grid_fill=True)
    for v in bm.verts:
        co = v.co
        if axis == 'y':
            a, b = co.x / (w / 2), co.z / (h / 2)
            puff = (1 - min(1, a * a) ** 2) * (1 - min(1, b * b) ** 2)
            co.y += (0.06 * puff) * (1 if co.y > 0 else -0.3)
        else:
            a, b = co.x / (w / 2), co.y / (h / 2)
            puff = (1 - min(1, a * a) ** 2) * (1 - min(1, b * b) ** 2)
            co.z += (0.05 * puff) * (1 if co.z > 0 else -0.3)
    bm.normal_update()
    with group(c):
        emit(bm, 'FABRIC', 'FABRIC', CHAIR, 'weave', prio=1.4)


# Window wall ----------------------------------------------------------------------------------------------

def window():
    wx, wy0, wy1 = 4.0, 3.6, 9.6
    zf = ZB
    # casing around the opening (sides and head) on the wall
    prof = [(0, 0), (0, 0.17), (0.04, 0.2), (0.24, 0.2), (0.28, 0.16), (0.3, 0.12), (0.3, 0.0)]
    path = [(-wx - 0.0, 3.53, zf), (-wx, wy1, zf), (wx, wy1, zf), (wx, 3.53, zf)]
    # profile s runs away from the opening: path goes up the left side, so 'side' points toward -x there
    sweep('PAINT', 'PAINT', path, prof, FRAME, 'paint', up=(0, 0, 1), prio=1.3)
    # sill board with a rounded nose and an apron below it
    sill = [(0, 0), (0, 0.3), (0.62, 0.3), (0.68, 0.27), (0.7, 0.2), (0.7, 0.1), (0.68, 0.03), (0.62, 0)]
    bm = extrude_bm(sill, -4.6, 4.6, bev=0.02)
    # outline is (z, y); extrude along local Z, then map local (z, y, x) -> world (x, y, z)
    with group((0, 3.2, zf), M=Matrix(((0, 0, 1), (0, 1, 0), (1, 0, 0)))):
        emit(bm, 'PAINT', 'PAINT', FRAME, 'paint', prio=1.3)
    boxr('PAINT', 'PAINT', -4.3, 4.3, 2.85, 3.2, zf, zf + 0.08, FRAME, 'paint', bev=0.02, drop='-z', prio=1.0)
    # window board inside the reveal, then two casement sashes with a glazing bar each
    zs = zf - 0.28
    boxr('PAINT', 'PAINT', -wx, wx, wy0, wy0 + 0.06, zf - 0.5, zf, FRAME, 'paint', bev=0.01, prio=1.0)
    fw = 0.16
    for x0, x1 in ((-wx, 0.0), (0.0, wx)):
        prof_s = [(0, -0.06), (0, 0.06), (0.03, 0.08), (fw, 0.08), (fw, -0.06)]
        frame_path = [(x0, wy0 + 0.06, zs), (x0, wy1, zs), (x1, wy1, zs), (x1, wy0 + 0.06, zs)]
        sweep('PAINT', 'PAINT', frame_path, [(-s, t) for s, t in prof_s], FRAME, 'paint', up=(0, 0, 1), closed=True,
              caps=False, prio=1.0)
        boxr('PAINT', 'PAINT', x0 + fw, x1 - fw, 7.55, 7.65, zs - 0.04, zs + 0.04, FRAME, 'paint', bev=0.015, grain=0)
        boxr('GLASS', 'GLASS', x0 + fw, x1 - fw, wy0 + 0.2, wy1 - 0.16, zs - 0.006, zs + 0.006, (1, 1, 1), bev=0)
    # handles on the meeting stiles
    for x in (-0.22, 0.22):
        box('METAL', 'METAL', (x, 6.4, zs + 0.12), (0.06, 0.5, 0.06), BRASS, 'brushed', bev=0.02, prio=1.5)
    # night outside: sky picture 2 units behind the wall, near blocks of flats between
    bm = bmesh.new()
    zz = zf - 2.0
    vs = [bm.verts.new(p) for p in ((-8, 0.4, zz), (8, 0.4, zz), (8, 12.4, zz), (-8, 12.4, zz))]
    f = bm.faces.new(vs)
    uv = bm.loops.layers.uv.new('src')
    for l, t in zip(f.loops, ((0, 0.25), (1, 0.25), (1, 1), (0, 1))):
        l[uv].uv = t
    emit(bm, 'NIGHT', 'NIGHT', (1, 1, 1))
    rr = __import__('random').Random(12)
    x = -7.2
    while x < 7.2:
        bw = rr.uniform(1.4, 2.6)
        top = rr.uniform(4.4, 5.9)
        zb = zf - rr.uniform(0.9, 1.5)
        bm = box_bm((bw, top - 0.4, 0.8), bev=0)
        u0 = rr.uniform(0, 0.6)

        def fn(f, co, bw=bw, top=top, u0=u0):
            n = f.normal
            if n.z > 0.9:
                return (u0 + (co.x + bw / 2) / 16, (co.y + (top - 0.4) / 2) / 4.0 * 0.25 * 0.9)
            return (0.02, 0.24)
        rect_uv(bm, fn)
        with group((x + bw / 2, (top + 0.4) / 2, zb)):
            emit(bm, 'NIGHT', 'NIGHT', (1, 1, 1))
        x += bw + rr.uniform(0.05, 0.4)
    # curtain rod with finials and brackets
    rod_y, rod_z = 10.5, zf + 0.5
    cyl('WOOD', 'WOOD', (0, rod_y, rod_z), 0.065, 13.0, LEG, 'wood', segs=12, rot=(0, 0, pi / 2), prio=1.0)
    for sx in (-1, 1):
        lathe('WOOD', 'WOOD', (sx * 6.5, rod_y, rod_z), [(0.0, 0), (0.09, 0.02), (0.12, 0.1), (0.1, 0.2), (0.05, 0.26),
                                                       (0.08, 0.32), (0.0, 0.36)], LEG, 'wood', segs=12,
              rot=(0, 0, -sx * pi / 2))
        box('WOOD', 'WOOD', (sx * 5.9, rod_y, zf + 0.25), (0.1, 0.12, 0.5), LEG, 'wood', bev=0.02, grain=2)
        cyl('WOOD', 'WOOD', (sx * 5.9, rod_y, zf + 0.03), 0.13, 0.06, LEG, 'wood', segs=12, rot=(pi / 2, 0, 0))
    curtain(-5.3, rod_y, rod_z, 1)
    curtain(5.3, rod_y, rod_z, -1)


def curtain(xc, rod_y, rod_z, side):
    """2.4 wide, hanging from rings on the rod down to y = 2.2, pleats deepening and spreading toward the hem.
    side: +1 for the left curtain (window to its +x side)."""
    top, bot = rod_y - 0.18, 2.2
    Wd = 2.4
    n_pl = 7

    def P(u, v):
        h = bot + (top - bot) * v
        drop = 1 - v
        spread = 1 + 0.10 * drop ** 1.5
        x = xc + (u - 0.5) * Wd * spread
        ph = 2 * pi * n_pl * u
        # pleat slope stays near 1 so the folds read from the far corner instead of closing into dark slots
        amp = 0.065 + 0.035 * drop + 0.015 * noise3((u * 4, v * 3, xc), 3)
        z = rod_z + amp * sin(ph) + 0.02 * noise3((u * 9, v * 6, xc), 7) * drop
        # the edge toward the window swings out a little, as gathered curtains do
        edge = (u if side > 0 else 1 - u)
        z += 0.12 * edge ** 3 * drop
        h += -0.03 * sin(ph) * drop - 0.04 * drop ** 2 * (1 - abs(sin(ph)))
        return (x, h, z)
    surface('FABRIC', 'FABRIC', P, 56, 36, CURTAIN, 'weave', su=Wd * 1.25, sv=top - bot, prio=1.0,
            away=(xc, 6.4, rod_z - 3))
    # hem roll and rings
    hem = [P(i / 56, 0.0) for i in range(57)]
    sweep('FABRIC', 'FABRIC', [(x, y + 0.03, z) for x, y, z in hem], [(0.035 * cos(a), 0.035 * sin(a)) for a in
                                                                    np.linspace(0, 2 * pi, 7)[:-1]], CURTAIN, 'weave',
          up=(0, 0, 1), prio=0.6)
    for i in range(8):
        u = (i + 0.5) / 8
        x, y, z = P(u, 1.0)
        lathe('WOOD', 'WOOD', (x, rod_y, rod_z), [(0.1, -0.03), (0.13, 0.0), (0.1, 0.03), (0.07, 0.0), (0.1, -0.03)], LEG,
              'wood', segs=10, rot=(0, 0, pi / 2))


def cork_board():
    cx, cy, z = -8.0, 6.8, ZB
    prof = [(0, 0), (0, 0.16), (0.05, 0.19), (0.18, 0.19), (0.2, 0.15), (0.2, 0.0)]
    path = [(cx - 2.1, cy - 1.5, z), (cx - 2.1, cy + 1.5, z), (cx + 2.1, cy + 1.5, z), (cx + 2.1, cy - 1.5, z)]
    sweep('WOOD', 'WOOD', path, [(-s, t) for s, t in prof], C('#6b4a2e'), 'wood', up=(0, 0, 1), closed=True,
          caps=False, prio=1.2)
    boxr('FABRIC', 'FABRIC', cx - 2.1, cx + 2.1, cy - 1.5, cy + 1.5, z, z + 0.1, CORK, 'cork', bev=0.0, drop='-z',
         prio=1.0)
    rects, size = PRINT['rects'], PRINT['size']
    notes = [(-9.0, 7.6, 0.1), (-7.4, 7.7, -0.08), (-8.6, 6.1, -0.08), (-6.9, 6.2, 0.1)]
    pins = [C('#c0392b'), C('#2e6db4'), C('#f2c230'), C('#2e8b57')]
    for i, (x, y, r) in enumerate(notes):
        with group((x, y, z + 0.12 + i * 0.004), (0, 0, r)):
            s = 0.55
            # sticky notes lift a little at the bottom edge
            quad_uv('PRINT', 'PRINT', [(-s, -s, 0.05), (s, -s, 0.05), (s, s, 0), (-s, s, 0)], rects['note%d' % i], size)
            lathe('PAINT', 'PAINT', (0, s - 0.15, 0.0), [(0.0, 0.0), (0.02, 0.0), (0.02, 0.1), (0.07, 0.11),
                                                         (0.08, 0.16), (0.05, 0.2), (0.0, 0.2)], pins[i], 'paint',
                  segs=10, rot=(pi / 2, 0, 0))
    with group((-6.35, 7.65, z + 0.13), (0, 0, 0.06)):
        quad_uv('PRINT', 'PRINT', [(-0.36, -0.45, 0.02), (0.36, -0.45, 0.02), (0.36, 0.45, 0), (-0.36, 0.45, 0)],
                rects['photo'], size)
        lathe('PAINT', 'PAINT', (0, 0.33, 0.0), [(0.0, 0.0), (0.02, 0.0), (0.02, 0.1), (0.06, 0.11), (0.07, 0.15),
                                                  (0.0, 0.17)], C('#c0392b'), 'paint', segs=10, rot=(pi / 2, 0, 0))


def clock():
    cx, cy, cz = CLOCK
    with group((cx, cy, cz), (pi / 2, 0, 0)):
        # lathe axis is local y = world +z after the quarter turn about x
        prof = [(0.0, -0.07), (0.9, -0.07), (0.96, -0.06), (1.03, -0.02), (1.05, 0.04), (1.02, 0.1), (0.96, 0.12),
                (0.93, 0.08), (0.93, 0.06)]
        bm = lathe_bm(prof, 48)
        emit(bm, 'PAINT', 'PAINT', DARK, 'paint', prio=1.5)
    rects, size = PRINT['rects'], PRINT['size']
    r = 0.93
    x, y, w, h = rects['clock']
    W, H = size
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('src')
    ring = [bm.verts.new((r * cos(a), r * sin(a), 0)) for a in np.linspace(0, 2 * pi, 49)[:-1]]
    mid = bm.verts.new((0, 0, 0))
    for i in range(48):
        f = bm.faces.new((mid, ring[i], ring[(i + 1) % 48]))
        for l in f.loops:
            dx, dy = l.vert.co.x / r, l.vert.co.y / r
            l[uv].uv = ((x + w / 2 + dx * (w / 2 - 1)) / W, 1 - (y + h / 2 - dy * (h / 2 - 1)) / H)
    with group((cx, cy, cz + 0.065)):
        emit(bm, 'PRINT', 'PRINT', (1, 1, 1))
    # hands: each a separate node, origin at the clock centre, pointing up (+y) at rotation 0
    def hand(node, z, length, tail, w, col, tip='spade'):
        if tip == 'spade':
            pts = [(-w / 2, -tail), (w / 2, -tail), (w / 2, length * 0.62), (w * 0.9, length * 0.7), (0, length),
                   (-w * 0.9, length * 0.7), (-w / 2, length * 0.62)]
        else:
            pts = [(-w / 2, -tail), (w / 2, -tail), (w / 2, length), (-w / 2, length)]
        bm = extrude_bm(pts, 0, 0.012, bev=0.003, segs=1)
        with group((cx, cy, z)):
            emit(bm, node, 'PAINT', col, 'paint', prio=1.5)
    hand('CLOCK_H', cz + 0.085, 0.5, 0.1, 0.07, DARK)
    hand('CLOCK_M', cz + 0.1, 0.78, 0.1, 0.05, DARK)
    hand('CLOCK_S', cz + 0.115, 0.82, 0.22, 0.02, RED, tip='bar')
    with group((cx, cy, cz + 0.115)):
        cyl('CLOCK_S', 'PAINT', (0, -0.15, 0.006), 0.04, 0.012, RED, 'paint', segs=12, rot=(pi / 2, 0, 0))
        cyl('CLOCK_S', 'PAINT', (0, 0, 0.012), 0.045, 0.024, RED, 'paint', segs=12, rot=(pi / 2, 0, 0))


def poster_calendar():
    rects, size = PRINT['rects'], PRINT['size']
    x, y, z = 9.6, 6.9, ZB
    w, h = 3.2, 4.4
    prof = [(0, 0), (0, 0.1), (0.02, 0.12), (0.1, 0.12), (0.12, 0.1), (0.12, 0.0)]
    path = [(x - w / 2, y - h / 2, z), (x - w / 2, y + h / 2, z), (x + w / 2, y + h / 2, z), (x + w / 2, y - h / 2, z)]
    sweep('WOOD', 'WOOD', path, [(-s, t) for s, t in prof], C('#2a1d14'), 'wood', up=(0, 0, 1), closed=True,
          caps=False, prio=1.2)
    quad_uv('PRINT', 'PRINT', [(x - w / 2, y - h / 2, z + 0.06), (x + w / 2, y - h / 2, z + 0.06),
                               (x + w / 2, y + h / 2, z + 0.06), (x - w / 2, y + h / 2, z + 0.06)], rects['poster'], size)
    # calendar on a nail, the lower sheet bowing away from the wall a little
    x, y = 7.2, 2.6

    def P(u, v):
        return (x + (u - 0.5) * 1.5, y - 1 + 2 * v, ZB + 0.03 + 0.08 * (1 - v) ** 2)
    bm = surface_bm(P, 2, 6, 1, 1)
    uvl = bm.loops.layers.uv['src']
    r = rects['calendar']
    for f in bm.faces:
        for l in f.loops:
            s, t = l[uvl].uv
            l[uvl].uv = _rect_uv(r, s, 1 - t, size)
    emit(bm, 'PRINT', 'PRINT', (1, 1, 1))
    boxr('PAINT', 'PAINT', x - 0.72, x + 0.72, y + 0.96, y + 1.04, ZB + 0.02, ZB + 0.07, DARK, 'paint', bev=0.01)
    cyl('METAL', 'METAL', (x, y + 1.25, ZB + 0.06), 0.03, 0.12, STEEL, 'brushed', segs=8, rot=(pi / 2, 0, 0))
    sweep('PAINT', 'PAINT', [(x - 0.6, y + 1.0, ZB + 0.06), (x, y + 1.22, ZB + 0.07), (x + 0.6, y + 1.0, ZB + 0.06)],
          [(0.008 * cos(a), 0.008 * sin(a)) for a in np.linspace(0, 2 * pi, 5)[:-1]], DARK, 'plain', up=(0, 0, 1))


# Bed ----------------------------------------------------------------------------------------------------

BX0, BX1 = 4.9, 11.9
MX0, MX1, MZ0, MZ1, MY0, MY1 = 5.1, 11.7, 0.2, 11.8, -3.4, -2.2


def bed():
    # platform on short legs, rails with a rounded top edge
    boxr('WOOD', 'WOOD', BX0, BX1, FL + 0.45, FL + 2.0, 0.0, 12.0, BEDW, 'wood', bev=0.08, segs=3, grain=2, prio=0.8)
    for x in (BX0 + 0.35, BX1 - 0.35):
        for z in (0.35, 6.0, 11.65):
            box('WOOD', 'WOOD', (x, FL + 0.23, z), (0.4, 0.46, 0.4), LEG, 'wood', bev=0.03, drop='-y', prio=0.6)
    # a shallow groove panel along the visible side and foot
    boxr('WOOD', 'WOOD', BX0 - 0.03, BX0 + 0.02, FL + 0.75, FL + 1.7, 0.4, 11.6, C('#4e321f'), 'wood', bev=0.015,
         grain=2, prio=0.8)
    boxr('WOOD', 'WOOD', BX0 + 0.4, BX1 - 0.4, FL + 0.75, FL + 1.7, 11.98, 12.03, C('#4e321f'), 'wood', bev=0.015,
         grain=0, prio=0.8)
    # headboard: two posts and a panel with grooves
    for x in (BX0 + 0.22, BX1 - 0.22):
        box('WOOD', 'WOOD', (x, FL + 3.1, -0.2), (0.44, 6.2, 0.56), DESK, 'wood', bev=0.06, segs=3, prio=1.0)
    box('WOOD', 'WOOD', (8.4, FL + 3.4, -0.22), (6.2, 4.8, 0.36), DESK, 'wood', bev=0.04, grain=0, prio=1.0)
    box('WOOD', 'WOOD', (8.4, FL + 5.95, -0.2), (7.1, 0.3, 0.62), DESK, 'wood', bev=0.08, segs=3, grain=0, prio=1.0)
    for i in range(6):
        x = BX0 + 1.05 + i * 0.97
        box('WOOD', 'WOOD', (x, FL + 3.6, -0.02), (0.06, 3.6, 0.04), C('#2e1d11'), 'plain', bev=0.01, drop='-z')
    mattress()
    blanket()
    pillow((8.4, MY1 + 0.02 + 0.75 * 0.45, 1.4), 4.0, 2.2, 0.9, PILLOW, 0.0, 3)
    pillow((8.4, -1.66, 3.0), 3.6, 2.0, 0.8, PILLOW2, 0.32, 5)
    teddy()


def mattress():
    bm = box_bm((MX1 - MX0, MY1 - MY0, MZ1 - MZ0), bev=0.16, segs=3)
    for v in bm.verts:
        co = v.co
        if co.y > 0:
            co.y += 0.03 * (1 - min(1, (co.x / 3.3) ** 2)) * (1 - min(1, (co.z / 5.8) ** 2))
    with group(((MX0 + MX1) / 2, (MY0 + MY1) / 2, (MZ0 + MZ1) / 2)):
        emit(bm, 'FABRIC', 'FABRIC', MATT, 'weave', prio=0.6)
    # piping along the top and bottom edges
    for y in (MY1 - 0.04, MY0 + 0.05):
        r = 0.14
        path = []
        for cxz, a0 in (((MX1 - r, MZ1 - r), 0), ((MX0 + r, MZ1 - r), pi / 2), ((MX0 + r, MZ0 + r), pi),
                        ((MX1 - r, MZ0 + r), 1.5 * pi)):
            for k in range(4):
                a = a0 + k / 3 * pi / 2
                path.append((cxz[0] + (r + 0.005) * cos(a), y, cxz[1] + (r + 0.005) * sin(a)))
        sweep('FABRIC', 'FABRIC', path, [(0.035 * cos(a), 0.035 * sin(a)) for a in np.linspace(0, 2 * pi, 7)[:-1]],
              C('#d8d0c0'), 'weave', closed=True, caps=False, prio=0.5)


def blanket():
    """Duvet from z = 3.9 to the foot: lofted on top with quilted channels, wrapping the mattress's rounded edge,
    hanging in folds on the room side and over the foot, pressed against the wall on the right; a white sheet is
    turned down over its head edge."""
    xc = (MX0 + MX1) / 2
    hw = (MX1 - MX0) / 2
    zt = MY1 + 0.02          # mattress top
    rm = 0.16                # mattress edge radius
    b0, b1 = 3.9, MZ1
    TH = 0.3                 # duvet loft

    def wrap(e, th):
        """Cloth distance beyond the start of the edge arc -> (outward, height above the mattress top)."""
        rr = rm + th
        q = pi / 2 * rr
        if e <= q:
            a = e / rr
            return rr * sin(a), rr * cos(a) - rm
        return rr, -rm - (e - q)

    hang_full = (zt - rm) - (MY0 + 0.1)
    D_side = pi / 2 * (rm + TH) + hang_full
    D_right = pi / 2 * (rm + TH) * 0.6
    A0, A1 = -(hw - rm) - D_side, (hw - rm) + D_right
    B1 = (b1 - rm) + D_side

    def core(a, b, th, fold=True):
        sa = 1 if a >= 0 else -1
        ea = abs(a) - (hw - rm)
        eb = b - (b1 - rm)
        x = xc + a
        z = b
        y = zt + th
        if ea > 0 and eb > 0:
            e = math.hypot(ea, eb)
            o, h = wrap(e, th)
            x = xc + sa * (hw - rm) + sa * o * ea / e
            z = (b1 - rm) + o * eb / e
            y = zt + h
        elif ea > 0:
            o, h = wrap(ea, th)
            x = xc + sa * (hw - rm + o)
            y = zt + h
        elif eb > 0:
            o, h = wrap(eb, th)
            z = (b1 - rm) + o
            y = zt + h
        if fold:
            hang = max(0.0, max(ea, eb) - pi / 2 * (rm + th) * 0.7)
            if hang > 0:
                amp = min(1.0, hang / 0.8) * 0.17
                if ea >= eb:
                    f = sin(b * 2 * pi / (0.85 + 0.25 * noise3((b * 0.3, 0, 1), 3)) + 1.4 * noise3((b * 0.5, a, 1), 2))
                    x += sa * amp * (0.45 + 0.55 * math.copysign(abs(f) ** 0.6, f))
                else:
                    f = sin(a * 2 * pi / (0.95 + 0.25 * noise3((a * 0.3, 0, 2), 5)) + 1.4 * noise3((a * 0.5, b, 2), 4))
                    z += amp * (0.45 + 0.55 * math.copysign(abs(f) ** 0.6, f))
                y += 0.06 * f * min(1.0, hang / 0.5)
            if ea <= 0 and eb <= 0:
                # quilted channels across the top, soft lumps, a slump toward the open side
                y += 0.05 * abs(sin(pi * (b - b0) / 1.3)) ** 0.6 - 0.04
                y += 0.035 * noise3((a * 0.9, 0, b * 0.7), 5) + 0.02 * noise3((a * 2.3, 1, b * 2.1), 9)
                y -= 0.05 * max(0.0, -a / hw)
        return (min(x, BX1 + 0.05), max(y, MY0 + 0.08), z)

    def P(u, v):
        return core(A0 + u * (A1 - A0), b0 + v * (B1 - b0), TH)
    inside = (xc, zt - 0.6, (b0 + b1) / 2)
    surface('FABRIC', 'FABRIC', P, 64, 68, BLANKET, 'knit', su=A1 - A0, sv=B1 - b0, prio=1.0, away=inside)
    # hem roll along the hanging edges (room side, foot, wall side)
    edge = [P(0.0, v / 48) for v in range(49)] + [P(u / 48, 1.0) for u in range(1, 49)] + \
           [P(1.0, 1 - v / 48) for v in range(1, 49)]
    sweep('FABRIC', 'FABRIC', edge, [(0.05 * cos(a), 0.05 * sin(a)) for a in np.linspace(0, 2 * pi, 7)[:-1]],
          C('#38557c'), 'knit', caps=True, prio=0.6)

    # white sheet turned down over the duvet's head edge, rolled at the fold
    def S(u, v):
        b = b0 - 0.1 + v * 1.0
        lift = 0.04 + 0.12 * (1 - v) ** 4 + 0.025 * sin(u * 2 * pi * 6 + 2 * noise3((u * 3, v, 7), 6)) * (1 - v)
        return core(A0 * 0.62 + u * (A1 - A0 * 0.62), b, TH + lift)
    surface('FABRIC', 'FABRIC', S, 44, 6, C('#f1ece2'), 'weave', su=A1 - A0 * 0.62, sv=1.0, prio=0.9, away=inside)
    roll = [S(u / 44, 0.0) for u in range(45)]
    sweep('FABRIC', 'FABRIC', [(x, y - 0.07, z) for x, y, z in roll],
          [(0.08 * cos(a), 0.08 * sin(a)) for a in np.linspace(0, 2 * pi, 9)[:-1]], C('#ece6da'), 'weave', prio=0.6)


def pillow(c, w, d, t, col, tilt, seed):
    """Puffed pillow: top and bottom bulge meeting at a seam, corners pulled out into ears, creases near the seam."""
    nu, nv = 28, 18

    def shape(a, b, top):
        e = (1 - abs(a) ** 3.2) ** 0.55 * (1 - abs(b) ** 3.2) ** 0.55
        h = t / 2 * e * (1.0 if top else 0.75)
        ear = 1 + 0.05 * (abs(a * b) ** 2)
        x = a * w / 2 * ear
        z = b * d / 2 * ear
        cr = 0.025 * sin(a * 9 + seed) * sin(b * 7 - seed) * (1 - e) * 4 * e
        y = (h + cr + 0.015 * noise3((a * 3, b * 3, seed), seed) * min(1.0, 4 * e)) * (1 if top else -1)
        return (x, y, z)
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new('src')
    grids = []
    for top in (True, False):
        g = [[bm.verts.new(shape(-1 + 2 * i / nu, -1 + 2 * j / nv, top)) for j in range(nv + 1)] for i in range(nu + 1)]
        grids.append(g)
    for k, g in enumerate(grids):
        for i in range(nu):
            for j in range(nv):
                q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                if k == 0:
                    q = q[::-1]
                f = bm.faces.new(q)
                for l in f.loops:
                    l[uvl].uv = (l.vert.co.x + (0 if k == 0 else w + 0.5), l.vert.co.z)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    with group(c, (tilt, 0, 0)):
        emit(bm, 'FABRIC', 'FABRIC', col, 'weave', prio=1.2)


def teddy():
    """Teddy bear sitting on the mattress at the head of the bed, built from soft rounded parts."""
    with group((10.6, MY1 + 0.75 - 0.6 + 0.02, 3.4), (0, -0.5, 0)):
        parts = [((0, 0.6, 0), (0.62, 0.72, 0.55)), ((0, 1.5, 0.04), (0.5, 0.47, 0.46)),
                 ((-0.38, 1.92, 0.0), (0.18, 0.18, 0.09)), ((0.38, 1.92, 0.0), (0.18, 0.18, 0.09)),
                 ((-0.58, 0.78, 0.25), (0.2, 0.36, 0.2)), ((0.58, 0.78, 0.25), (0.2, 0.36, 0.2)),
                 ((-0.32, 0.2, 0.42), (0.22, 0.2, 0.36)), ((0.32, 0.2, 0.42), (0.22, 0.2, 0.36))]
        rots = [(0, 0, 0), (0.1, 0, 0), (0, 0, 0.3), (0, 0, -0.3), (0.5, 0, 0.35), (0.5, 0, -0.35), (0, 0, 0), (0, 0, 0)]
        for (p, s), r in zip(parts, rots):
            bm = sphere_bm(1.0, 18, 12)
            deform(bm, lambda co: (co.x * s[0], co.y * s[1], co.z * s[2]))
            with group(p, r):
                emit(bm, 'FABRIC', 'FABRIC', TEDDY, 'fur', prio=2.0)
        # muzzle, inner ears and foot pads in the lighter plush
        for p, s in (((0, 1.42, 0.42), (0.2, 0.15, 0.13)), ((-0.38, 1.92, 0.06), (0.11, 0.11, 0.04)),
                     ((0.38, 1.92, 0.06), (0.11, 0.11, 0.04)), ((-0.32, 0.2, 0.77), (0.15, 0.14, 0.04)),
                     ((0.32, 0.2, 0.77), (0.15, 0.14, 0.04))):
            bm = sphere_bm(1.0, 14, 9)
            deform(bm, lambda co, s=s: (co.x * s[0], co.y * s[1], co.z * s[2]))
            with group(p):
                emit(bm, 'FABRIC', 'FABRIC', SNOUT, 'fur', prio=2.0)
        bm = sphere_bm(1.0, 16, 10)
        deform(bm, lambda co: (co.x * 0.34, co.y * 0.4, co.z * 0.08))
        with group((0, 0.6, 0.5), (-0.15, 0, 0)):
            emit(bm, 'FABRIC', 'FABRIC', C('#c39468'), 'fur', prio=2.0)
        for p, s in (((-0.17, 1.6, 0.4), 0.055), ((0.17, 1.6, 0.4), 0.055), ((0, 1.47, 0.56), 0.06)):
            bm = sphere_bm(s, 10, 7)
            deform(bm, lambda co: (co.x, co.y * (0.8 if s > 0.058 else 1), co.z * 0.8))
            with group(p):
                emit(bm, 'PAINT', 'PAINT', C('#151210'), 'plain', prio=1.0)
        # ribbon round the neck
        path = [(0.42 * cos(a), 1.12, 0.38 * sin(a) + 0.03) for a in np.linspace(0, 2 * pi, 17)[:-1]]
        sweep('FABRIC', 'FABRIC', path, [(-0.03, -0.06), (0.03, -0.06), (0.03, 0.06), (-0.03, 0.06)], RED, 'weave',
              closed=True, caps=False, prio=1.5)


# Left wall: bookshelf, wall shelf, door, AC ------------------------------------------------------------

def bookshelf():
    x0, x1, z0, z1, y0, y1 = -11.9, -9.5, 1.0, 7.0, FL, 6.6
    col = BEDW
    box('WOOD', 'WOOD', ((x0 + x1) / 2, (y0 + y1) / 2, z0 + 0.1), (x1 - x0, y1 - y0, 0.2), col, 'wood', bev=0.04,
        prio=0.9)
    box('WOOD', 'WOOD', ((x0 + x1) / 2, (y0 + y1) / 2, z1 - 0.1), (x1 - x0, y1 - y0, 0.2), col, 'wood', bev=0.04,
        prio=0.9)
    box('WOOD', 'WOOD', ((x0 + x1) / 2 + 0.03, y1 - 0.12, (z0 + z1) / 2), (x1 - x0 + 0.1, 0.24, z1 - z0 + 0.14), col,
        'wood', bev=0.05, segs=3, grain=2, prio=0.9)
    boxr('WOOD', 'WOOD', x0, x0 + 0.06, y0 + 0.5, y1 - 0.24, z0 + 0.2, z1 - 0.2, C('#4a3020'), 'wood', bev=0, drop='-x',
         grain=1, prio=0.5)
    boxr('WOOD', 'WOOD', x0 + 0.1, x1 - 0.15, y0, y0 + 0.5, z0 + 0.2, z1 - 0.2, C('#3e2717'), 'wood', bev=0.02,
         drop='-y', grain=2, prio=0.6)
    shelves = [y0 + 0.5, -2.03, 0.84, 3.71]
    rr = __import__('random').Random(31)
    for i, ys in enumerate(shelves):
        if i > 0:
            box('WOOD', 'WOOD', ((x0 + x1) / 2 + 0.02, ys - 0.09, (z0 + z1) / 2), (x1 - x0 - 0.04, 0.18, z1 - z0 - 0.4),
                DESK, 'wood', bev=0.025, grain=2, prio=0.9)
        else:
            box('WOOD', 'WOOD', ((x0 + x1) / 2 + 0.02, ys - 0.05, (z0 + z1) / 2), (x1 - x0 - 0.04, 0.1, z1 - z0 - 0.4),
                DESK, 'wood', bev=0.02, grain=2, prio=0.9)
        top = (shelves[i + 1] - 0.18) if i < 3 else y1 - 0.24
        shelf_row(x1 - 0.02, ys, z0 + 0.2, z1 - 0.2, 1.75, rr, hmax=min(2.3, top - ys - 0.15),
                  stack_at=[4.6, None, 2.0, None][i])


def wall_shelf():
    x0, x1 = -RX, -RX + 1.4
    box('WOOD', 'WOOD', (-RX + 0.7, 9.2, 4.0), (1.4, 0.15, 5.0), BEDW, 'wood', bev=0.03, grain=2, drop='-x', prio=1.0)
    for z in (2.0, 6.0):
        with group((-RX, 9.125, z), scale=(1, -1, 1)):
            extrude('METAL', 'METAL', [(0, 0), (0.9, 0), (0.9, 0.06), (0.12, 0.06), (0.06, 0.12), (0.06, 0.8), (0, 0.8)],
                    -0.03, 0.03, DARK, 'brushed', bev=0.008)
    # trophy on a little plinth with its plaque
    tx, tz = -RX + 0.7, 2.2
    box('WOOD', 'WOOD', (tx, 9.375, tz), (0.5, 0.2, 0.5), C('#2a1d14'), 'wood', bev=0.02)
    rects, size = PRINT['rects'], PRINT['size']
    quad_uv('PRINT', 'PRINT', [(tx + 0.252, 9.31, tz + 0.2), (tx + 0.252, 9.31, tz - 0.2), (tx + 0.252, 9.44, tz - 0.2),
                               (tx + 0.252, 9.44, tz + 0.2)], rects['plaque'], size)
    lathe('METAL', 'METAL', (tx, 9.475, tz), [(0.0, 0.0), (0.16, 0.0), (0.16, 0.04), (0.06, 0.08), (0.045, 0.22),
                                             (0.08, 0.28), (0.05, 0.31), (0.12, 0.36), (0.26, 0.48), (0.31, 0.65),
                                             (0.31, 0.8), (0.28, 0.8), (0.27, 0.66), (0.0, 0.66)], GOLD, 'brushed',
          segs=24, prio=1.6)
    for s in (-1, 1):
        path = [(tx, 9.95 + 0.17 * cos(a), tz + s * (0.3 + 0.13 * sin(a))) for a in np.linspace(0.1, pi - 0.1, 7)]
        sweep('METAL', 'METAL', path, [(0.025 * cos(a), 0.025 * sin(a)) for a in np.linspace(0, 2 * pi, 6)[:-1]], GOLD,
              'brushed', up=(1, 0, 0))
    # small succulent in a pot
    px, pz = -RX + 0.7, 3.7
    lathe('FABRIC', 'FABRIC', (px, 9.275, pz), [(0.0, 0.0), (0.2, 0.0), (0.22, 0.02), (0.25, 0.34), (0.28, 0.36),
                                                (0.28, 0.42), (0.23, 0.42), (0.23, 0.36), (0.0, 0.36)], C('#c8784f'),
          'clay', segs=16, prio=1.5)
    rosette((px, 9.275 + 0.38, pz), 0.42, 14, 2)
    for i, (c, h) in enumerate(((C('#7a4f7a'), 0.9), (C('#d9a63a'), 1.1), (C('#3f5f8a'), 0.8))):
        with group((-RX + 0.7, 9.275 + h / 2, 5.4 + i * 0.34)):
            book(0.9, h, 0.3)


def rosette(c, r, n, seed):
    """Succulent: thick pointed leaves in a spiral rosette."""
    rr = __import__('random').Random(seed)
    for i in range(n):
        ang = i * 2.39996
        rad = 0.35 + 0.65 * (i / n) ** 0.5
        L_ = r * (1.1 - 0.5 * i / n)
        up = 0.9 - 0.8 * (1 - i / n)

        def P(u, v, ang=ang, L_=L_, up=up):
            w = 0.09 * sin(pi * min(1, v * 1.2)) * (1 - v * 0.3)
            s = (u - 0.5) * 2 * w
            out = v * L_ * cos(up * 0.5 + 0.3 * v)
            h = v * L_ * sin(up * 0.9) + 0.06 * sin(pi * v)
            return (c[0] + out * cos(ang) - s * sin(ang), c[1] + h + 0.03 * (u - 0.5) ** 2 * -4 + 0.02,
                    c[2] + out * sin(ang) + s * cos(ang))
        surface('FABRIC', 'FABRIC', P, 2, 5, C('#6f9a6a'), 'leaf', su=0.2, sv=L_, prio=1.5)


def door():
    x, z0, z1, y1 = -RX, 9.3, 14.7, FL + 13.0
    box('WOOD', 'WOOD', (x + 0.1, (FL + y1) / 2, (z0 + z1) / 2), (0.2, y1 - FL, z1 - z0), DOOR, 'wood', bev=0.03,
        drop='-x', grain=1, prio=1.3)
    # four raised panels on the room face
    for (pz0, pz1) in ((z0 + 0.5, (z0 + z1) / 2 - 0.2), ((z0 + z1) / 2 + 0.2, z1 - 0.5)):
        for (py0, py1) in ((FL + 0.8, FL + 5.6), (FL + 6.5, y1 - 0.8)):
            boxr('WOOD', 'WOOD', x + 0.2, x + 0.26, py0, py1, pz0, pz1, C('#86603e'), 'wood', bev=0.05, segs=3,
                 drop='-x', grain=1, prio=1.3)
    # casing round the door on the wall
    prof = [(0, 0), (0, 0.06), (0.03, 0.09), (0.26, 0.09), (0.3, 0.06), (0.3, 0.0)]
    path = [(x, FL, z0), (x, y1, z0), (x, y1, z1), (x, FL, z1)]
    sweep('PAINT', 'PAINT', path, [(-s, t) for s, t in prof], SKIRT, 'paint', up=(1, 0, 0), prio=0.8)
    # knob with its rose, keyhole plate, hinges
    kx, ky, kz = x + 0.2, FL + 6.2, 9.9
    lathe('METAL', 'METAL', (kx, ky, kz), [(0.0, 0.0), (0.16, 0.0), (0.16, 0.03), (0.07, 0.06), (0.05, 0.2),
                                          (0.16, 0.26), (0.19, 0.33), (0.16, 0.4), (0.0, 0.42)], GOLD, 'brushed',
          segs=16, rot=(0, 0, -pi / 2), prio=1.5)
    boxr('METAL', 'METAL', kx, kx + 0.02, ky - 0.62, ky - 0.32, kz - 0.06, kz + 0.06, GOLD, 'brushed', bev=0.01,
         drop='-x')
    for y in (FL + 1.2, FL + 6.4, FL + 11.6):
        boxr('METAL', 'METAL', x + 0.18, x + 0.22, y - 0.35, y + 0.35, z1 - 0.06, z1 + 0.02, GOLD, 'brushed', bev=0.01)
        cyl('METAL', 'METAL', (x + 0.22, y, z1 + 0.01), 0.035, 0.72, GOLD, 'brushed', segs=8)
    towel()


def towel():
    """Hand towel hanging from a hook on the door: gathered at the hook, folds opening toward the hem."""
    hx, hy, hz = -RX + 0.2, FL + 10.0, 13.4
    lathe('METAL', 'METAL', (hx, hy, hz), [(0.0, 0.0), (0.09, 0.0), (0.09, 0.03), (0.04, 0.05), (0.035, 0.25),
                                          (0.0, 0.27)], GOLD, 'brushed', segs=10, rot=(0, 0, -pi / 2))
    top, bot = hy - 0.05, FL + 7.0
    Wd = 1.8

    def P(u, v):
        h = bot + (top - bot) * v
        g = 0.25 + 0.75 * (1 - v) ** 0.6
        zz = hz + (u - 0.5) * Wd * g
        fold = 0.07 * sin(2 * pi * 3 * u + 0.5) * (1 - v) + 0.04 * (1 - abs(u - 0.5) * 2) * v
        xx = hx + 0.08 + fold + 0.05 * (1 - v)
        return (xx, h - 0.06 * sin(pi * u) * (1 - v), zz)
    bm = surface_bm(P, 18, 16, Wd, top - bot)

    def col(f):
        y = sum(v.co.y for v in f.verts) / len(f.verts)
        return CREAM if FL + 7.25 < y < FL + 7.6 else TOWEL
    emit(bm, 'FABRIC', 'FABRIC', col, 'weave', prio=1.2, away=(-RX - 1, FL + 8.5, 13.4))


def aircon():
    x0, x1, y0, y1, z0, z1 = -11.95, -10.75, 10.35, 12.05, 9.2, 14.8
    out = [(x0, y0 + 0.15), (x0, y1), (x1 - 0.18, y1), (x1 - 0.03, y1 - 0.12), (x1, y1 - 0.5), (x1, y0 + 0.55),
           (x1 - 0.06, y0 + 0.3), (x1 - 0.2, y0 + 0.12), (x1 - 0.45, y0), (x0 + 0.3, y0)]
    bm = extrude_bm(out, z0, z1, bev=0.06, segs=3)
    emit(bm, 'PAINT', 'PAINT', AC, 'paint', prio=1.0)
    # louvre flap in the outlet and the dark outlet throat
    boxr('PAINT', 'PAINT', x1 - 0.5, x1 - 0.12, y0 + 0.05, y0 + 0.16, z0 + 0.25, z1 - 0.25, C('#3a3a38'), 'plain',
         bev=0.01, prio=0.8)
    box('PAINT', 'PAINT', (x1 - 0.22, y0 + 0.2, (z0 + z1) / 2), (0.36, 0.05, 5.2), GREY, 'paint', bev=0.015,
        rot=(0, 0, 0.5), prio=1.0)
    # intake slots across the top
    for i in range(22):
        z = z0 + 0.4 + i * 0.22
        boxr('PAINT', 'PAINT', x0 + 0.15, x1 - 0.35, y1 - 0.004, y1 + 0.006, z, z + 0.1, C('#9a9a94'), 'plain', bev=0)
    # panel seam and display with the green lamp
    boxr('PAINT', 'PAINT', x1 - 0.003, x1 + 0.004, y0 + 0.6, y1 - 0.55, z0 + 0.1, z0 + 0.13, C('#cfcfc9'), 'plain', bev=0)
    boxr('PAINT', 'PAINT', x1 - 0.002, x1 + 0.012, 10.78, 11.02, 13.75, 14.42, C('#202326'), 'plain', bev=0.008)
    rects = GLOW['rects']
    bm = sphere_bm(0.07, 10, 6)
    deform(bm, lambda co: (co.x * 0.5, co.y, co.z))

    def led(f, co):
        r = rects['led']
        return ((r[0] + 16) / 512, 1 - (r[1] + 16) / 512)
    rect_uv(bm, led)
    with group((-10.73, 10.9, 14.3)):
        emit(bm, 'GLOW', 'GLOW', (1, 1, 1))
    # cable duct running down the wall from the unit
    boxr('PAINT', 'PAINT', x0, x0 + 0.12, 7.9, y0 + 0.2, 9.4, 9.62, AC, 'paint', bev=0.02, drop='-x', prio=0.5)


# Back-left corner: dispenser and plant -----------------------------------------------------------------

def dispenser():
    x0, x1, z0, z1 = -11.35, -9.45, -3.05, -1.15
    xc, zc = (x0 + x1) / 2, (z0 + z1) / 2
    box('PAINT', 'PAINT', (xc, FL + 2.5, zc), (1.9, 5.0, 1.9), WHITE, 'paint', bev=0.1, segs=3, drop='-y', prio=1.0)
    box('PAINT', 'PAINT', (xc, -0.43, zc), (1.7, 0.1, 1.7), GREY, 'paint', bev=0.04, prio=1.0)
    # recessed alcove look: dark back plate, label panel, taps and a drip tray
    rects, size = PRINT['rects'], PRINT['size']
    boxr('PAINT', 'PAINT', x0 + 0.2, x1 - 0.2, FL + 2.5, FL + 4.0, z1 - 0.01, z1 + 0.02, C('#8f8b82'), 'paint', bev=0.02,
         prio=1.0)
    quad_uv('PRINT', 'PRINT', [(xc - 0.75, FL + 2.5, z1 + 0.025), (xc + 0.75, FL + 2.5, z1 + 0.025),
                               (xc + 0.75, FL + 3.9, z1 + 0.025), (xc - 0.75, FL + 3.9, z1 + 0.025)], rects['panel'], size)
    for x, col in ((-10.8, RED), (-10.0, BLUE)):
        # push tap: round body out of the panel, a spout pointing down and a paddle to press
        cyl('PAINT', 'PAINT', (x, FL + 3.55, z1 + 0.13), 0.1, 0.24, col, 'paint', segs=14, bev=0.03, rot=(pi / 2, 0, 0),
            prio=1.6)
        cyl('PAINT', 'PAINT', (x, FL + 3.4, z1 + 0.2), 0.045, 0.2, C('#d8d5ce'), 'paint', segs=10, bev=0.01)
        box('PAINT', 'PAINT', (x, FL + 3.69, z1 + 0.16), (0.17, 0.05, 0.24), col, 'paint', bev=0.02, rot=(-0.35, 0, 0),
            prio=1.6)
    box('PAINT', 'PAINT', (xc, FL + 2.45, z1 + 0.18), (1.3, 0.1, 0.38), C('#6f6c66'), 'paint', bev=0.03, prio=1.2)
    for i in range(7):
        boxr('PAINT', 'PAINT', xc - 0.55, xc + 0.55, FL + 2.5, FL + 2.505, z1 + 0.05 + i * 0.045, z1 + 0.07 + i * 0.045,
             C('#3a3836'), 'plain', bev=0)
    # galon upside down in the seat: neck into the top, ridged body
    gx, gz = xc, zc
    prof = [(0.0, -0.42), (0.18, -0.42), (0.18, -0.3), (0.28, -0.28), (0.3, -0.05), (0.62, 0.12), (0.84, 0.4),
            (0.86, 0.6), (0.82, 0.7), (0.86, 0.8), (0.86, 1.45), (0.82, 1.55), (0.86, 1.65), (0.86, 2.3), (0.8, 2.5),
            (0.62, 2.58), (0.0, 2.6)]
    lathe('WATER', 'WATER', (gx, 0.0, gz), prof, (1, 1, 1), segs=32)
    lathe('PAINT', 'PAINT', (gx, 0.0, gz), [(0.0, -0.46), (0.32, -0.46), (0.33, -0.25), (0.0, -0.25)], C('#2e6db4'),
          'paint', segs=16)
    r = PRINT['rects']['galon']

    def band(u, v):
        a = u * 2 * pi
        return (gx + 0.875 * cos(a), 0.85 + 0.55 * v, gz - 0.875 * sin(a))
    bm = surface_bm(band, 32, 1, 1, 1)
    uvl = bm.loops.layers.uv['src']
    for f in bm.faces:
        for l in f.loops:
            s, t = l[uvl].uv
            l[uvl].uv = _rect_uv(r, s, 1 - t, size)
    bm.normal_update()
    bm.faces.ensure_lookup_table()
    f0 = bm.faces[0]
    c0 = f0.calc_center_median()
    if f0.normal.dot(c0 - Vector((gx, c0.y, gz))) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    emit(bm, 'PRINT', 'PRINT', (1, 1, 1))


def plant():
    """Snake plant in a terracotta pot on a saucer, between the desk and the dispenser."""
    px, pz = -6.5, -2.0
    lathe('FABRIC', 'FABRIC', (px, FL, pz), [(0.0, 0.0), (0.72, 0.0), (0.76, 0.06), (0.74, 0.1), (0.66, 0.1),
                                             (0.0, 0.1)], POT, 'clay', segs=28, prio=1.0)
    lathe('FABRIC', 'FABRIC', (px, FL + 0.08, pz), [(0.0, 0.0), (0.5, 0.0), (0.54, 0.04), (0.64, 1.3), (0.74, 1.33),
                                                    (0.76, 1.52), (0.72, 1.55), (0.62, 1.53), (0.6, 1.45), (0.0, 1.45)],
          POT, 'clay', segs=28, prio=1.2)
    rr = __import__('random').Random(8)
    for i in range(12):
        ang = i * 2.39996 + rr.uniform(-0.2, 0.2)
        rad = 0.05 + 0.32 * rr.random()
        hgt = rr.uniform(2.2, 3.4)
        wid = rr.uniform(0.14, 0.24)
        lean = rr.uniform(0.04, 0.22)
        tw = rr.uniform(-0.6, 0.6)
        bx, bz = px + rad * cos(ang), pz + rad * sin(ang)

        def P(u, v, ang=ang, hgt=hgt, wid=wid, lean=lean, tw=tw, bx=bx, bz=bz):
            w = wid * (1 - v ** 2.2) * (0.75 + 0.25 * sin(pi * min(1, v * 2.5))) + 0.005
            s = (u - 0.5) * 2 * w
            fold = -0.04 * (1 - abs(u - 0.5) * 2) * (1 - v)
            t = tw * v + ang
            out = lean * hgt * v ** 1.6
            x = bx + out * cos(ang) + s * cos(t + pi / 2) + fold * cos(t)
            z = bz + out * sin(ang) + s * sin(t + pi / 2) + fold * sin(t)
            return (x, FL + 1.45 + hgt * v, z)
        def col(f, i=i):
            return C('#3f6a3a') if i % 3 else C('#4f7a40')
        bm = surface_bm(P, 2, 9, wid * 2, hgt)
        emit(bm, 'FABRIC', 'FABRIC', col, 'leaf', prio=1.4)


# Desk clutter -------------------------------------------------------------------------------------------

def laptop():
    with group((-3.5, -0.01, -0.8), (0, 0.35, 0)):
        box('METAL', 'METAL', (0, 0.04, 0), (2.0, 0.08, 1.4), STEEL, 'brushed', bev=0.03, segs=2, grain=0, prio=1.8)
        boxr('PAINT', 'PAINT', -0.9, 0.9, 0.078, 0.082, -0.62, 0.12, C('#24272c'), 'plain', bev=0)
        kw, kd, g = 0.118, 0.11, 0.021
        for r in range(5):
            n = 13 if r < 4 else 7
            x = -0.86
            for k in range(n):
                w = kw
                if r == 4 and k == 3:
                    w = kw * 6 + g * 5
                if r == 4 and k > 3:
                    pass
                zc = -0.56 + r * (kd + g) + kd / 2
                if r == 4 and k > 3 and x + w > 0.86:
                    break
                bm = box_bm((w, 0.022, kd), bev=0.008, segs=1, drop='-y')
                solid(bm, 'black')
                with group((x + w / 2, 0.093, zc)):
                    emit(bm, 'PRINT', 'PRINT', (1, 1, 1))
                x += w + g
        boxr('METAL', 'METAL', -0.38, 0.38, 0.079, 0.083, 0.2, 0.62, C('#a7adb5'), 'brushed', bev=0.006, prio=1.0)
        with group((0, 0.08, -0.7), (-0.3, 0, 0)):
            box('METAL', 'METAL', (0, 0.68, -0.03), (2.0, 1.35, 0.06), STEEL, 'brushed', bev=0.025, grain=0, prio=1.8)
            boxr('PAINT', 'PAINT', -0.98, 0.98, 0.03, 1.33, 0.0, 0.006, C('#111317'), 'plain', bev=0)
            rects = GLOW['rects']
            quad_uv('GLOW', 'GLOW', [(-0.92, 0.12, 0.008), (0.92, 0.12, 0.008), (0.92, 1.27, 0.008), (-0.92, 1.27, 0.008)],
                    rects['laptop'], GLOW['size'])
            cyl('METAL', 'METAL', (0, 0.0, -0.03), 0.035, 1.6, C('#7d838b'), 'brushed', segs=10, rot=(0, 0, pi / 2))


def desk_books():
    # lying books, spines toward the front of the desk, turned so the titles read left to right
    M = Matrix(((0, -1, 0), (0, 0, -1), (1, 0, 0)))
    y = -0.01
    for (w, h, ry) in ((1.5, 0.26, 0.08), (1.3, 0.2, -0.12), (1.4, 0.24, 0.2), (1.2, 0.18, -0.05)):
        with group((3.8, y + h / 2, -2.15), (0, ry, 0)):
            with group(M=M):
                book(1.05, w, h, prio=1.4)
        y += h
    # pen cup with three pens
    lathe('PAINT', 'PAINT', (2.85, -0.01, -2.45), [(0.0, 0.0), (0.22, 0.0), (0.24, 0.03), (0.24, 0.6), (0.225, 0.62),
                                                  (0.2, 0.6), (0.2, 0.06), (0.0, 0.06)], PACK, 'paint', segs=20,
          prio=1.5)
    for i, (col, a) in enumerate(((RED, -0.06), (BLUE, 0.07), (C('#e0b25c'), 0.0))):
        with group((2.85 + a, 0.62, -2.45 + (i - 1) * 0.06), (0, 0, a * 3)):
            cyl('PAINT', 'PAINT', (0, -0.05, 0), 0.035, 0.85, col, 'paint', segs=8)
            cyl('PAINT', 'PAINT', (0, 0.43, 0), 0.04, 0.16, col, 'paint', segs=8)
            box('METAL', 'METAL', (0.04, 0.36, 0), (0.012, 0.22, 0.02), STEEL, 'brushed', bev=0.004)
            cyl('METAL', 'METAL', (0, -0.52, 0), 0.008, 0.08, STEEL, 'plain', segs=6, r2=0.034)
    # cactus in a small pot
    lathe('FABRIC', 'FABRIC', (-4.15, -0.015, -2.35), [(0.0, 0.0), (0.24, 0.0), (0.3, 0.42), (0.33, 0.43), (0.33, 0.45),
                                                       (0.27, 0.45), (0.26, 0.4), (0.0, 0.4)], C('#c8784f'), 'clay',
          segs=20, prio=1.6)

    def P(u, v):
        a = u * 2 * pi
        prof = sin(pi * min(1.0, 0.18 + v * 0.82)) ** 0.35 if v > 0.5 else 1.0
        r = 0.17 * (1 + 0.13 * cos(8 * a)) * (prof if v > 0.5 else 1.0)
        return (-4.15 + r * cos(a), 0.38 + 0.8 * v, -2.35 + r * sin(a))
    bm = surface_bm(P, 32, 10, 1.07, 0.8, closed_u=True, flip=True)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    emit(bm, 'FABRIC', 'FABRIC', CACTUS, 'leaf', prio=1.6)
    # phone face up with its lock screen
    with group((2.2, 0.02, 2.1), (0, 0.45, 0)):
        box('PAINT', 'PAINT', (0, 0, 0), (0.5, 0.05, 1.0), PHONE, 'plain', bev=0.04, segs=3, prio=1.2)
        rects = GLOW['rects']
        quad_uv('GLOW', 'GLOW', [(-0.22, 0.026, 0.45), (0.22, 0.026, 0.45), (0.22, 0.026, -0.45), (-0.22, 0.026, -0.45)],
                rects['phone'], GLOW['size'])


# Floor life -------------------------------------------------------------------------------------------------

def rug():
    bm = box_bm((9.0, 0.06, 6.0), bev=0.025, segs=2, drop='-y')

    def fn(f, co):
        if f.normal.y > 0.9:
            return (co.x + 4.5, 3.0 - co.z)
        return (0.05 + 0.02 * (co.x + 4.5), 0.05)
    rect_uv(bm, fn)
    with group((0, FL + 0.03, 7.0)):
        emit(bm, 'FABRIC', 'FABRIC', (1, 1, 1), 'rug', prio=1.0)
    # fringe on the short ends
    for sx in (-1, 1):
        for i in range(34):
            z = 7.0 - 2.85 + i * (5.7 / 33)
            a = 0.12 * noise3((i, sx, 1), 3)
            l = 0.3 + 0.05 * noise3((i, sx, 2), 5)
            x0 = sx * 4.5
            bm = bmesh.new()
            vs = [bm.verts.new(p) for p in ((x0, FL + 0.012, z - 0.03), (x0 + sx * l, FL + 0.006, z - 0.03 + a * l),
                                            (x0 + sx * l, FL + 0.006, z + 0.03 + a * l), (x0, FL + 0.012, z + 0.03))]
            f = bm.faces.new(vs if sx > 0 else vs[::-1])
            emit(bm, 'FABRIC', 'FABRIC', C('#e8dcc0'), 'weave', prio=0.4)


def backpack():
    with group((4.6, FL, 4.2), (0, -0.4, 0)):
        with group((0, 0, 0), (-0.08, 0, 0)):
            bm = box_bm((2.0, 2.6, 1.0), bev=0.42, segs=4)
            def f(co):
                t = (co.y + 1.3) / 2.6
                k = 1 - 0.12 * t
                bulge = 0.08 * (1 - (co.x / 1.0) ** 2) * (1 - ((co.y) / 1.3) ** 2)
                return (co.x * k, co.y + 1.3, co.z * (1 - 0.15 * t) + (bulge if co.z > 0 else -0.02))
            deform(bm, f)
            emit(bm, 'FABRIC', 'FABRIC', PACK, 'nylon', prio=1.2)
            bm = box_bm((1.5, 1.1, 0.4), bev=0.17, segs=3)
            with group((0, 0.75, 0.55)):
                emit(bm, 'FABRIC', 'FABRIC', C('#26403a'), 'nylon', prio=1.2)
            # zips: an arc over the main body and a line on the pocket, with pulls
            path = [(1.0 * 0.86 * cos(a), 1.35 + 1.15 * sin(a), 0.42) for a in np.linspace(0.15, pi - 0.15, 13)]
            sweep('METAL', 'METAL', path, [(-0.02, 0), (0.02, 0), (0.02, 0.025), (-0.02, 0.025)], DARK, 'plain',
                  up=(0, 0, 1))
            sweep('METAL', 'METAL', [(-0.62, 1.26, 0.76), (0.62, 1.26, 0.76)], [(-0.015, 0), (0.015, 0), (0.015, 0.02),
                                                                                (-0.015, 0.02)], DARK, 'plain',
                  up=(0, 0, 1))
            for p in ((0.5, 1.25, 0.79), (0.7, 2.35, 0.45)):
                box('METAL', 'METAL', p, (0.06, 0.16, 0.025), C('#9aa0a8'), 'brushed', bev=0.008)
            # carry loop and shoulder straps
            loop = [(0.25 * cos(a), 2.55 + 0.25 * sin(a), -0.05) for a in np.linspace(0, pi, 9)]
            sweep('FABRIC', 'FABRIC', loop, [(-0.05, -0.02), (0.05, -0.02), (0.05, 0.02), (-0.05, 0.02)], C('#1f332d'),
                  'nylon', up=(0, 0, 1))
            for s in (-1, 1):
                strap = [(s * 0.45, 2.3, -0.48), (s * 0.5, 1.7, -0.62), (s * 0.55, 1.0, -0.64), (s * 0.6, 0.4, -0.55),
                         (s * 0.7, 0.15, -0.4)]
                sweep('FABRIC', 'FABRIC', strap, [(-0.14, -0.04), (0.14, -0.04), (0.14, 0.04), (-0.14, 0.04)],
                      C('#1f332d'), 'nylon', up=(0, 0, 1), prio=1.0)


def bin_and_paper():
    bx, bz = -5.4, 1.9
    lathe('PAINT', 'PAINT', (bx, FL, bz), [(0.0, 0.0), (0.6, 0.0), (0.64, 0.05), (0.75, 1.74), (0.79, 1.78), (0.78, 1.82),
                                           (0.72, 1.8), (0.61, 0.09), (0.0, 0.09)], BLUE, 'paint', segs=28, prio=1.0)
    rr = __import__('random').Random(5)
    for (x, y, z, r) in ((-5.3, FL + 1.62, 1.8, 0.3), (-4.4, FL + 0.28, 2.6, 0.3), (-5.9, FL + 0.26, 3.1, 0.28)):
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)
        k = rr.random() * 10
        for v in bm.verts:
            d = 1 + 0.16 * noise3(v.co * 9, k) + 0.08 * (rr.random() - 0.5)
            v.co *= d
        with group((x, y, z), (rr.random(), rr.random() * 3, 0)):
            emit(bm, 'FABRIC', 'FABRIC', CREAM, 'paper', prio=1.5)


def carton():
    cx, cy, cz = -2.6, FL + 1.0, -1.6
    box('FABRIC', 'FABRIC', (cx, cy - 0.02, cz), (2.6, 1.96, 2.2), BOX, 'card', bev=0.03, drop='-y', prio=0.8)
    for s in (-1, 1):
        box('FABRIC', 'FABRIC', (cx, cy + 0.99, cz + s * 0.55), (2.56, 0.04, 1.08), C('#aa8152'), 'card', bev=0.01,
            rot=(s * 0.03, 0, 0), prio=0.8)
    for z0, z1, y0, y1 in ((cz - 1.11, cz + 1.11, cy + 1.0, cy + 1.03),):
        boxr('FABRIC', 'FABRIC', cx - 0.2, cx + 0.2, y0, y1, z0, z1, TAPE, 'plain', bev=0.004)
    for s in (-1, 1):
        boxr('FABRIC', 'FABRIC', cx - 0.2, cx + 0.2, cy + 0.3, cy + 1.01, cz + s * 1.1, cz + s * 1.115, TAPE, 'plain', bev=0)
    rects, size = PRINT['rects'], PRINT['size']
    quad_uv('PRINT', 'PRINT', [(cx + 0.25, cy - 0.55, cz + 1.116), (cx + 1.15, cy - 0.55, cz + 1.116),
                               (cx + 1.15, cy + 0.06, cz + 1.116), (cx + 0.25, cy + 0.06, cz + 1.116)], rects['box'], size)


def beanbag():
    """Settled beanbag: flat base, seat dent toward the room, the back rising toward the front wall, panel seams."""
    cx, cz = -3.8, 11.6
    bm = sphere_bm(1.0, 40, 24)

    def f(co):
        x, y, z = co
        ang = math.atan2(z, x)
        top = max(0.0, y)
        back = 0.38 * top * (0.5 + 0.5 * z) ** 2
        dent = 0.42 * math.exp(-((x / 0.75) ** 2 + ((z + 0.25) / 0.7) ** 2)) * top ** 0.6
        k = 1.8 * (1 + 0.12 * (1 - y * y) + 0.06 * max(0.0, -y))
        groove = -0.03 * (abs(sin(ang * 3)) < 0.12) * (1 - abs(y))
        wr = 0.035 * noise3((x * 3, y * 3, z * 3), 4) + 0.03 * sin(ang * 13 + y * 5) * max(0.0, -y - 0.2)
        yy = max(-0.78, y * (0.92 if y > 0 else 0.72)) + back - dent
        return (x * (k + wr + groove), yy + 0.82, z * (k + wr + groove))
    deform(bm, f)
    with group((cx, FL, cz)):
        emit(bm, 'FABRIC', 'FABRIC', BEAN, 'weave', prio=1.0)


def shoes():
    """A pair of canvas sneakers by the front wall: rubber sole, lofted upper, collar, tongue and laces."""
    def w(t):
        return (0.25 + 0.07 * sin(pi * t ** 1.2)) * max(0.0, 1 - abs(2 * t - 1) ** 6) ** 0.5

    def H(t):
        pts = [(0, 0.38), (0.15, 0.44), (0.35, 0.44), (0.55, 0.35), (0.8, 0.23), (1.0, 0.12)]
        for (t0, h0), (t1, h1) in zip(pts, pts[1:]):
            if t <= t1:
                return h0 + (h1 - h0) * (t - t0) / (t1 - t0)
        return pts[-1][1]
    Lz = 1.56
    sole_pts = [(w(t), -Lz / 2 + t * Lz) for t in np.linspace(0.02, 0.98, 14)]
    sole_pts = sole_pts + [(-x, z) for x, z in reversed(sole_pts)]
    for (x, ry, mirror) in ((3.5, 0.15, 1), (4.4, -0.2, -1)):
        with group((x, FL, 13.6), (0, ry, 0), scale=(mirror, 1, 1)):
            with group(M=Matrix(((1, 0, 0), (0, 0, 1), (0, -1, 0)))):
                bm = extrude_bm(sole_pts, -0.13, 0.0, bev=0.03)
                emit(bm, 'PAINT', 'PAINT', SOLE, 'plain', prio=1.0)

            def P(u, v):
                th = u * pi
                t = v
                wu = w(t) * 0.95 + 0.004
                hh = H(t)
                # the heel side is fuller, the toe rounder
                return (wu * cos(th), 0.11 + hh * sin(th) ** 0.65, -Lz / 2 * 0.98 + t * Lz * 0.98)

            def col(f):
                z = f.calc_center_median().z
                return C('#d9d6cf') if z > 0.52 else WHITE
            bm = surface_bm(P, 12, 18, 1.0, Lz)
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
            bm.normal_update()
            top = max(bm.faces, key=lambda f: f.calc_center_median().y)
            if top.normal.y < 0:
                bmesh.ops.reverse_faces(bm, faces=bm.faces)
            emit(bm, 'FABRIC', 'FABRIC', col, 'weave', prio=1.0)
            # collar opening and padding
            bm = sphere_bm(1.0, 16, 8)
            deform(bm, lambda co: (co.x * 0.17, co.y * 0.02, co.z * 0.27))
            with group((0, 0.11 + 0.44 + 0.005, -0.42)):
                emit(bm, 'PAINT', 'PAINT', C('#3b3631'), 'plain')
            ring = [(0.18 * cos(a), 0.11 + 0.445, -0.42 + 0.28 * sin(a)) for a in np.linspace(0, 2 * pi, 17)[:-1]]
            sweep('FABRIC', 'FABRIC', ring, [(0.03 * cos(a), 0.03 * sin(a)) for a in np.linspace(0, 2 * pi, 6)[:-1]],
                  C('#cfccc4'), 'weave', closed=True, caps=False)
            # tongue and laces across the vamp
            box('FABRIC', 'FABRIC', (0, 0.11 + 0.43, -0.08), (0.2, 0.04, 0.3), WHITE, 'weave', bev=0.015,
                rot=(0.35, 0, 0))
            for k in range(5):
                t = 0.42 + k * 0.055
                z = -Lz / 2 + t * Lz
                yy = 0.11 + H(t) + 0.012
                box('PAINT', 'PAINT', (0, yy, z), (w(t) * 1.5, 0.018, 0.03), CREAM, 'plain', bev=0.006, rot=(0.2, 0, 0))

def guitar():
    """Acoustic guitar standing on its tail, its head resting on the right wall, the soundboard toward the room."""
    def outline():
        pts = []
        for i in range(48):
            t = i / 47
            y = 0.0 + t * 3.95
            # lower bout r 1.25 around y 1.25, upper bout r 0.95 around y 2.7, a waist between
            w1 = math.sqrt(max(0.0, 1.25 ** 2 - (y - 1.25) ** 2))
            w2 = math.sqrt(max(0.0, 0.95 ** 2 - (y - 2.95) ** 2))
            w = max(w1, w2, 0.0)
            if 1.6 < y < 2.6:
                w = max(w, 0.8)
                w = min(w, 0.8 + 0.25 * abs(y - 2.15) ** 1.5)
            pts.append((w, y))
        right = [(max(0.02, w), y) for w, y in pts]
        left = [(-w, y) for w, y in reversed(right)]
        return right[1:-1] + left[1:-1] + [(0, 0.0)]
    a = 0.2
    with group((10.21, FL + 0.07, 14.2), (0, 0, -a)):
        with group(M=Matrix.Rotation(-pi / 2, 4, 'Y')):
            body = outline()
            bm = extrude_bm(body, -0.33, 0.33, bev=0.07, segs=3)

            def col(f):
                return C('#c8904c') if f.normal.z > 0.9 else C('#6b3a22')
            emit(bm, 'WOOD', 'WOOD', col, 'wood', prio=1.4)
            cyl('PAINT', 'PAINT', (0, 2.25, 0.33), 0.34, 0.012, C('#120b07'), 'plain', segs=28, rot=(pi / 2, 0, 0))
            path = [(0.42 * cos(t), 2.25 + 0.42 * sin(t), 0.335) for t in np.linspace(0, 2 * pi, 29)[:-1]]
            sweep('PAINT', 'PAINT', path, [(-0.03, 0), (0.03, 0), (0.03, 0.008), (-0.03, 0.008)], CREAM, 'plain',
                  up=(0, 0, 1), closed=True, caps=False)
            box('WOOD', 'WOOD', (0, 0.95, 0.36), (0.75, 0.12, 0.06), C('#2a160c'), 'plain', bev=0.02, grain=0)
            box('PAINT', 'PAINT', (0, 0.98, 0.39), (0.5, 0.025, 0.02), CREAM, 'plain', bev=0.005)
            # neck, fretboard with frets and dots, head with tuners
            box('WOOD', 'WOOD', (0, 5.9, 0.12), (0.32, 4.2, 0.18), C('#7a4a2a'), 'wood', bev=0.04, prio=1.2)
            box('WOOD', 'WOOD', (0, 5.9, 0.225), (0.3, 4.2, 0.03), C('#1e120b'), 'plain', bev=0.008)
            for k in range(14):
                yf = 7.9 - 4.0 * (1 - 2 ** (-k / 12)) * 1.6
                if yf < 4.0:
                    break
                box('METAL', 'METAL', (0, yf, 0.243), (0.3, 0.015, 0.012), STEEL, 'plain', bev=0)
            with group((0, 8.35, 0.08), (-0.2, 0, 0)):
                box('WOOD', 'WOOD', (0, 0, 0), (0.5, 0.85, 0.12), C('#2a160c'), 'wood', bev=0.04, prio=1.2)
                for s in (-1, 1):
                    for k in range(3):
                        cyl('METAL', 'METAL', (s * 0.34, -0.25 + k * 0.25, 0), 0.04, 0.2, GOLD, 'brushed', segs=8,
                            rot=(0, 0, pi / 2))
            for k in range(6):
                xs = -0.1 + k * 0.04
                box('METAL', 'METAL', (xs * (1 + 0.0), 4.45, 0.27), (0.008, 7.0, 0.008), C('#d6d0c4'), 'plain', bev=0)


def floor_books():
    M = Matrix.Rotation(pi / 2, 4, 'X')
    y = FL
    for (w, h, ry) in ((1.8, 0.3, 0.12), (1.6, 0.26, -0.18), (1.7, 0.34, 0.05)):
        with group((-8.6, y + h / 2, 2.4), (0, ry, 0)):
            with group(M=M):
                book(1.2, w, h)
        y += h


def pendant():
    x, z = -5.0, 8.0
    lathe('PAINT', 'PAINT', (x, TOP - 0.12, z), [(0.0, 0.0), (0.22, 0.0), (0.25, 0.06), (0.25, 0.12), (0.0, 0.12)],
          WHITE, 'paint', segs=16)
    cyl('PAINT', 'PAINT', (x, TOP - 0.7, z), 0.025, 1.2, DARK, 'plain', segs=6)
    cyl('METAL', 'METAL', (x, 12.62, z), 0.12, 0.12, DARK, 'plain', segs=12)
    rects = GLOW['rects']
    r = rects['lantern']

    def P(u, v):
        a = u * 2 * pi
        th = -pi / 2 + v * pi
        rad = 0.6 * cos(th) * (1 - 0.03 * (abs(sin(v * pi * 9)) < 0.2))
        return (x + rad * cos(a), 12.0 + 0.58 * sin(th), z - rad * sin(a))
    bm = surface_bm(P, 24, 18, 1, 1, closed_u=True)
    uvl = bm.loops.layers.uv['src']
    for f in bm.faces:
        for l in f.loops:
            s, t = l[uvl].uv
            l[uvl].uv = ((r[0] + 2 + s * (r[2] - 4)) / 512, 1 - (r[1] + 2 + (1 - t) * (r[3] - 4)) / 512)
    emit(bm, 'GLOW', 'GLOW', (1, 1, 1))


def fan():
    fx, fy, fz = FAN
    lathe('PAINT', 'PAINT', (fx, fy, fz), [(0.0, 0.0), (1.0, 0.0), (1.02, 0.04), (0.98, 0.1), (0.85, 0.17), (0.3, 0.2),
                                           (0.13, 0.24), (0.0, 0.24)], WHITE, 'paint', segs=32, prio=1.0)
    box('PAINT', 'PAINT', (fx, fy + 0.2, fz + 0.62), (0.5, 0.08, 0.26), C('#cfcdc6'), 'paint', bev=0.03, rot=(-0.2, 0, 0))
    for i in range(3):
        cyl('PAINT', 'PAINT', (fx - 0.14 + i * 0.14, fy + 0.25, fz + 0.66), 0.045, 0.05, [MINT, GREY, GREY][i], 'paint',
            segs=8, rot=(-0.2, 0, 0))
    cyl('METAL', 'METAL', (fx, fy + 1.6, fz), 0.09, 2.8, GREY, 'brushed', segs=12)
    cyl('PAINT', 'PAINT', (fx, fy + 3.05, fz), 0.13, 0.22, WHITE, 'paint', segs=14, bev=0.03)
    cyl('METAL', 'METAL', (fx, fy + 4.15, fz), 0.065, 2.1, C('#d4d4cc'), 'brushed', segs=12)
    # head (node FAN_HEAD, origin at the pivot), facing +z at rest
    hx, hy, hz = HEAD
    cyl('FAN_HEAD', 'PAINT', (hx, hy - 0.32, hz - 0.1), 0.1, 0.24, WHITE, 'paint', segs=12)
    box('FAN_HEAD', 'PAINT', (hx, hy - 0.2, hz - 0.15), (0.36, 0.14, 0.5), WHITE, 'paint', bev=0.05)
    with group((hx, hy, hz), (pi / 2, 0, 0)):
        # lathe axis along +z: profile (r, z) from the back of the motor to its nose
        prof = [(0.0, -0.68), (0.12, -0.68), (0.25, -0.63), (0.32, -0.5), (0.34, -0.3), (0.33, -0.1), (0.26, -0.03),
                (0.14, 0.0), (0.0, 0.0)]
        bm = lathe_bm(prof, 24)
        emit(bm, 'FAN_HEAD', 'PAINT', WHITE, 'paint', prio=1.4)
    for i in range(10):
        a = i / 10 * 2 * pi
        with group((hx, hy, hz - 0.62), (0, 0, a)):
            box('FAN_HEAD', 'PAINT', (0.0, 0.17, -0.06), (0.03, 0.14, 0.03), C('#8a8a84'), 'plain', bev=0.005)
    guard((hx, hy, hz))
    blades((hx, hy, hz + 0.12))


def guard(c):
    hx, hy, hz = c
    wire = [(0.012 * cos(a), 0.012 * sin(a)) for a in np.linspace(0, 2 * pi, 5)[:-1]]
    col = C('#d6d6d0')
    # rims and rings
    for rad, zz, pr in ((1.1, 0.25, 0.04), (1.08, -0.02, 0.02), (0.75, 0.33, 0.012), (0.45, 0.39, 0.012),
                        (0.7, -0.08, 0.012)):
        path = [(hx + rad * cos(a), hy + rad * sin(a), hz + zz) for a in np.linspace(0, 2 * pi, 49)[:-1]]
        prof = [(pr * cos(a), pr * sin(a)) for a in np.linspace(0, 2 * pi, 7)[:-1]]
        sweep('FAN_HEAD', 'PAINT', path, prof, col, 'plain', up=(0, 0, 1), closed=True, caps=False, prio=0.8)
    # front spokes curving to the badge, rear spokes straight to the motor
    for i in range(24):
        a = i / 24 * 2 * pi
        pts = []
        for k in range(5):
            t = k / 4
            rad = 1.1 - t * 0.95
            zz = 0.25 + 0.17 * sin(t * pi / 2)
            pts.append((hx + rad * cos(a), hy + rad * sin(a), hz + zz))
        sweep('FAN_HEAD', 'PAINT', pts, wire, col, 'plain', up=(0, 0, 1), caps=False, prio=0.6)
    for i in range(16):
        a = (i + 0.5) / 16 * 2 * pi
        pts = [(hx + 1.08 * cos(a), hy + 1.08 * sin(a), hz - 0.02), (hx + 0.7 * cos(a), hy + 0.7 * sin(a), hz - 0.08),
               (hx + 0.3 * cos(a), hy + 0.3 * sin(a), hz - 0.12)]
        sweep('FAN_HEAD', 'PAINT', pts, wire, col, 'plain', up=(0, 0, 1), caps=False, prio=0.6)
    cyl('FAN_HEAD', 'PAINT', (hx, hy, hz + 0.42), 0.16, 0.04, MINT, 'paint', segs=20, rot=(pi / 2, 0, 0))
    # clamp latches on the rim
    for a in (pi / 2, -pi / 2):
        box('FAN_HEAD', 'PAINT', (hx + 1.1 * cos(a), hy + 1.1 * sin(a), hz + 0.12), (0.12, 0.08, 0.3), col, 'plain',
            bev=0.02)


def blades(c):
    hx, hy, hz = c
    lathe('FAN_BLADES', 'PAINT', (hx, hy, hz), [(0.0, -0.05), (0.15, -0.05), (0.17, 0.02), (0.12, 0.09), (0.0, 0.11)],
          MINT, 'paint', segs=16, rot=(pi / 2, 0, 0))
    lead = [(0.12 + t * 0.86, -0.06 - 0.10 * t ** 0.8) for t in np.linspace(0, 1, 10)]
    tip = [(0.98 + 0.08 * sin(a), -0.16 + 0.40 * a / pi) for a in np.linspace(0.25, pi - 0.25, 5)]
    trail = [(0.12 + t * 0.86, 0.04 + 0.20 * t ** 0.8) for t in np.linspace(1, 0, 10)]
    outline = lead + tip + trail
    for k in range(3):
        bm = extrude_bm(outline, -0.012, 0.012, bev=0.006, segs=1)
        # pitch the blade about its long axis, more at the root
        def tw(co):
            r = co.x
            ang = 0.45 - 0.2 * (r - 0.12)
            return (co.x, co.y * cos(ang), co.y * sin(ang) + co.z)
        deform(bm, tw)
        with group((hx, hy, hz), (0, 0, k * 2 * pi / 3 + pi / 2)):
            emit(bm, 'FAN_BLADES', 'PAINT', MINT, 'paint', prio=1.2)


# Run ------------------------------------------------------------------------------------------------------

def geometry():
    shell()
    desk()
    chair()
    window()
    cork_board()
    clock()
    poster_calendar()
    bed()
    bookshelf()
    wall_shelf()
    door()
    aircon()
    dispenser()
    plant()
    laptop()
    desk_books()
    rug()
    backpack()
    bin_and_paper()
    carton()
    beanbag()
    shoes()
    guitar()
    floor_books()
    pendant()
    fan()


GROUPS = {   # bake group: (atlas px, AO distance, AO weight, kinds)
    'WALLS': (2048, 3.0, 0.45, ['plaster']),
    'WOOD': (1024, 1.4, 0.85, ['plain', 'wood']),
    'FABRIC': (1024, 1.2, 0.85, ['plain', 'weave', 'knit', 'cork', 'card', 'nylon', 'clay', 'leaf', 'fur', 'paper', 'rug']),
    'PAINT': (1024, 1.2, 0.8, ['plain', 'paint']),
    'METAL': (512, 0.7, 0.6, ['plain', 'brushed']),
}
FINAL = {   # roughness, metallic, double sided
    'FLOOR': (0.55, 0.0, False), 'WALLS': (0.95, 0.0, False), 'WOOD': (0.55, 0.0, False), 'FABRIC': (0.92, 0.0, True),
    'PAINT': (0.45, 0.0, False), 'METAL': (0.35, 0.8, False), 'BOOKS': (0.8, 0.0, False), 'PRINT': (0.75, 0.0, False),
}
BUDGET = {'FLOOR': 820, 'WALLS': 520, 'WOOD': 300, 'FABRIC': 330, 'PAINT': 170, 'METAL': 70}   # KB per albedo


def main():
    L.clean_scene()
    L.G.clear()
    sc = L.cycles(samples=1)
    sc.world = bpy.data.worlds.new('w')
    geometry()
    ntri = sum(sum(len(f) - 2 for f in a.f) for a in L.G.values())
    print('PARTS', len(L.G), 'triangles', ntri)
    objs = L.build_objects()
    for o in objs.values():
        if o['mat'] in ('BOOKS', 'PRINT', 'NIGHT', 'GLOW', 'FLOOR'):
            o['keep_uv'] = True
    # floor colour map covers the floor exactly: u along x, v up the picture toward the back wall
    for k, o in objs.items():
        if k[1] == 'FLOOR':
            me = o.data
            at = me.uv_layers['atlas'].data
            for li, lp in enumerate(me.loops):
                co = me.vertices[lp.vertex_index].co      # Blender space: x, y = -z3
                at[li].uv = ((co.x + RX) / (2 * RX), 1 - ((-co.y) - ZB) / (ZF - ZB))
        elif k[1] in ('BOOKS', 'PRINT', 'NIGHT', 'GLOW'):
            me = o.data
            src = np.empty(len(me.loops) * 2, np.float32)
            me.uv_layers['src'].data.foreach_get('uv', src)
            me.uv_layers['atlas'].data.foreach_set('uv', src)
    res_scale = 0.5 if FAST else 1.0
    jpgs, final = {}, {}
    hide = [o for o in objs.values() if o['mat'] in ('GLASS', 'WATER', 'NIGHT')]
    for o in hide:
        o.hide_render = True
    for grp, (res, ao_dist, ao_k, kinds) in GROUPS.items():
        members = [o for k, o in objs.items() if k[1] == grp]
        L.bake_material(grp, kinds)
        for o in members:
            o.data.materials.clear()
            o.data.materials.append(L.BAKE[grp]['mat'])
        L.unwrap(members)
        r = int(res * res_scale)
        ss = 1 if grp == 'WALLS' else 2
        passes = ('EMIT', 'AO') if grp == 'WALLS' else ('EMIT', 'AO', 'NORMAL')
        maps = L.bake_atlas(grp, members, r, ao_dist, passes, ao_samples=16 if FAST else 64, ss=ss)
        ao = np.clip(maps['AO'][..., :1], 0, 1) ** 1.15
        alb = maps['EMIT'] * (1 - ao_k + ao_k * ao)
        pa = os.path.join(L.CACHE, grp.lower() + '_albedo.jpg')
        L.fit_jpg(pa, L.l2s(alb), BUDGET[grp] * 1024 * (0.5 if FAST else 1))
        jpgs[grp.lower() + '_albedo'] = pa
        if 'NORMAL' in maps:
            nrm = maps['NORMAL'] * 2 - 1
            nrm /= np.maximum(np.linalg.norm(nrm, axis=-1, keepdims=True), 1e-6)
            pn = os.path.join(L.CACHE, grp.lower() + '_normal.jpg')
            L.fit_jpg(pn, nrm * 0.5 + 0.5, int(BUDGET[grp] * 0.9 * 1024), qmax=88, sample444=True)
            jpgs[grp.lower() + '_normal'] = pn
    # floor: plank colour x baked occlusion
    fl = [o for k, o in objs.items() if k[1] == 'FLOOR']
    L.bake_material('FLOOR', ['plain'])
    for o in fl:
        o.data.materials.clear()
        o.data.materials.append(L.BAKE['FLOOR']['mat'])
    maps = L.bake_atlas('FLOOR', fl, int(2048 * res_scale), 3.0, ('AO',), ao_samples=24 if FAST else 96, ss=1)
    ao = np.clip(maps['AO'][..., 0], 0, 1) ** 1.2
    planks = L.read_png(os.path.join(L.SRC, 'floor_albedo.png'))
    if planks.shape[0] != ao.shape[0]:
        k = planks.shape[0] // ao.shape[0]
        planks = planks.reshape(ao.shape[0], k, ao.shape[1], k, 3).mean(axis=(1, 3))
    # floor_albedo.png is sRGB; Blender loaded it as non-colour so the numbers are the sRGB values
    alb = L.s2l(planks) * (0.15 + 0.85 * ao)[..., None]
    pa = os.path.join(L.CACHE, 'floor_albedo.jpg')
    L.fit_jpg(pa, L.l2s(alb), BUDGET['FLOOR'] * 1024)
    jpgs['floor_albedo'] = pa
    for name, src in (('floor_normal', 'floor_nrm.png'), ('floor_rough', 'floor_rough.png'), ('wall_normal', 'wall_nrm.png'),
                      ('books_albedo', 'books.png'), ('print_albedo', 'print.png'), ('night_emit', 'night.png'),
                      ('glow_emit', 'glow.png')):
        a = L.read_png(os.path.join(L.SRC, src))
        p = os.path.join(L.CACHE, name + '.jpg')
        if name == 'floor_rough':
            L.fit_jpg(p, a[..., 0], 120 * 1024)
        elif 'normal' in name:
            L.fit_jpg(p, a, 260 * 1024, qmax=88, sample444=True)
        else:
            L.fit_jpg(p, a, {'books_albedo': 330, 'print_albedo': 260, 'night_emit': 170, 'glow_emit': 70}[name] * 1024)
        jpgs[name] = p
    for o in hide:
        o.hide_render = False
    # export materials
    img = {k: L.load(p, non_color=('normal' in k or 'rough' in k), name=k) for k, p in jpgs.items()}
    for grp in ('WOOD', 'FABRIC', 'PAINT', 'METAL'):
        r_, m_, dbl = FINAL[grp]
        final[grp] = L.export_material(grp, r_, m_, img[grp.lower() + '_albedo'], img[grp.lower() + '_normal'], double=dbl)
    final['WALLS'] = L.export_material('WALLS', 0.95, 0.0, img['walls_albedo'], img['wall_normal'], normal_uv='src',
                                       nstrength=0.6)
    final['FLOOR'] = L.export_material('FLOOR', 0.55, 0.0, img['floor_albedo'], img['floor_normal'], normal_uv='src')
    final['BOOKS'] = L.export_material('BOOKS', 0.8, 0.0, img['books_albedo'])
    final['PRINT'] = L.export_material('PRINT', 0.75, 0.0, img['print_albedo'])
    final['NIGHT'] = L.export_material('NIGHT', 1.0, 0.0, emissive=img['night_emit'])
    final['GLOW'] = L.export_material('GLOW', 0.6, 0.0, emissive=img['glow_emit'])
    final['GLASS'] = L.export_material('GLASS', 0.05, 0.0, color=C('#a8c0d8'), alpha=0.16)
    final['WATER'] = L.export_material('WATER', 0.1, 0.0, color=C('#7fb8e0'), alpha=0.42)
    # walls and floor keep their metric UV as the second set, scaled to the tile sizes
    for k, o in objs.items():
        if k[1] == 'WALLS':
            d = o.data.uv_layers['src'].data
            a = np.empty(len(d) * 2, np.float32)
            d.foreach_get('uv', a)
            d.foreach_set('uv', a / 6.0)
    root = bpy.data.objects.new('ROOM', None)
    sc.collection.objects.link(root)
    origins = {'CLOCK_H': CLOCK, 'CLOCK_M': CLOCK, 'CLOCK_S': CLOCK, 'FAN_HEAD': HEAD,
               'FAN_BLADES': (HEAD[0], HEAD[1], HEAD[2] + 0.12)}
    # the hands sit at different depths so they do not fight; their origins stay on the clock axis
    origins['CLOCK_H'] = (CLOCK[0], CLOCK[1], CLOCK[2] + 0.085)
    origins['CLOCK_M'] = (CLOCK[0], CLOCK[1], CLOCK[2] + 0.1)
    origins['CLOCK_S'] = (CLOCK[0], CLOCK[1], CLOCK[2] + 0.115)
    nodes = L.finish_nodes(objs, final, root, origins, {'FAN_BLADES': 'FAN_HEAD'}, keep_src=('WALLS', 'FLOOR'))
    L.export_glb(L.GLB, [root] + list(nodes.values()))
    js, binc = L.glb_read(L.GLB)
    js, binc, added = L.glb_images(js, binc, {k: p for k, p in jpgs.items()}, [('floor_rough', jpgs['floor_rough'])])
    for m in js['materials']:
        if m['name'] == 'FLOOR':
            pbr = m.setdefault('pbrMetallicRoughness', {})
            pbr['metallicRoughnessTexture'] = {'index': added['floor_rough'], 'texCoord': 1}
            pbr['roughnessFactor'] = 1.0
            pbr['metallicFactor'] = 0.0
    # drop images nobody references (the exporter may have packed a combined roughness picture)
    L.glb_write(L.GLB, js, binc)
    print('GLB', L.GLB, os.path.getsize(L.GLB) // 1024, 'KB', [(i.get('name'), i.get('mimeType')) for i in js['images']])
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(L.CACHE, 'kamar.blend'))


main()
