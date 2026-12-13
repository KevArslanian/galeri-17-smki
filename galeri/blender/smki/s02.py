"""S02 Penilaian Risiko: a 5 x 5 risk matrix board on a brass easel.

The board is a walnut panel with a 5 x 5 lattice; each cell carries an enamel tile hung on a brass hinge at its top edge.
The tiles flip outward like awning shutters in a diagonal wave from score 1 (bottom left) to score 25 (top right),
opening the lattice onto the enamel photo plate (WINDOW) that the easel holds 26 cm behind the board. The camera walks
up and ends in front of the open centre cell, so the lattice and the propped tiles stay outside the final frame.
Run: Blender --background --factory-startup --python galeri/blender/smki/s02.py
"""
import math, os, sys
import bmesh, bpy
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import K, mm, TOP

CODE, DUR = 'S02', 3300
ZG = 1796.0                      # grid centre height (mm, room frame)
CW, CH = 160.0, 90.0             # cell pitch
OPEN_W, OPEN_H = 146.0, 76.0     # lattice opening
TW, TH, TT = 154.0, 84.0, 6.0    # tile
WIN_W, WIN_H, WIN_Y = 640.0, 360.0, 259.5
FLIP = math.radians(102)


AV = 450.0                       # tile atlas height in mm (5 rows of 84 plus a swatch strip)
BACK_UV, LEAF_UV = (0.25, 1 - 435 / AV), (0.75, 1 - 435 / AV)


def tile_mesh(name, rect, mat, parent, loc):
    """Tile hanging below its hinge axis (origin), one material: the front face (-Y) maps to its atlas cell, the
    back, rim and brass hinge leaf map to swatches at the bottom of the atlas."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=mm((TW, TT, TH)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=mm((0, 0, -3.0 - TH / 2)), verts=bm.verts)
    K._bevel(bm, 1.2, 1)
    leaf = bmesh.ops.create_cube(bm, size=1.0)['verts']
    bmesh.ops.scale(bm, vec=mm((TW - 24, 1.2, 9)), verts=leaf)
    bmesh.ops.translate(bm, vec=mm((0, -TT / 2 - 0.6, -7.5)), verts=leaf)
    leafset = set(leaf)
    uv = bm.loops.layers.uv.verify()
    u0, v0, u1, v1 = rect
    for f in bm.faces:
        f.normal_update()
        if any(v in leafset for v in f.verts):
            for l in f.loops:
                l[uv].uv = LEAF_UV
        elif f.normal.y < -0.9:
            for l in f.loops:
                x, z = l.vert.co.x / 0.001, l.vert.co.z / 0.001
                l[uv].uv = (u0 + (u1 - u0) * (x + TW / 2) / TW, v0 + (v1 - v0) * (z + 3 + TH) / TH)
        else:
            for l in f.loops:
                l[uv].uv = BACK_UV
    o = K.obj_from_bm(name, bm, mat, parent, loc, smooth=False, weighted=False)
    return o


def build(root):
    walnut = C.walnut('S02_Walnut')
    brass = C.brass('S02_Brass')
    face = C.printed('S02_BoardFace', 'smki_s02_board.jpg', rough=0.55)
    tiles = C.printed('S02_Tiles', 'smki_s02_tiles.jpg', rough=0.28)
    felt = C.mapping(K.mat('S02_Felt', tex=C.T('smki_felt.jpg'), rough=0.95), 0.5)
    win_m = C.printed('WINDOW', 'smki_s02_window.jpg', rough=0.32)

    zb = ZG - 35.0                       # board centre (grid centre sits 35 mm above it)
    board = K.empty('Board', root, (0, 0, zb))
    holes = []
    for j in range(5):
        for i in range(5):
            cx, cz = -400 + CW * (i + 0.5), 260 - CH * (j + 0.5)
            holes.append([(cx - OPEN_W / 2, cz - OPEN_H / 2), (cx + OPEN_W / 2, cz - OPEN_H / 2), (cx + OPEN_W / 2, cz + OPEN_H / 2), (cx - OPEN_W / 2, cz + OPEN_H / 2)])
    K.slab_holed('BoardPanel', [(-510, -330), (510, -330), (510, 330), (-510, 330)], holes, 26.0, (0, 13.0, 0), [face, walnut, walnut], board,
                 uv_box=(-510, -330, 510, 330))
    # moulded walnut frame around the panel (bevelled rails, mitred look by overlap)
    for name, size, loc in (('RailT', (1060, 40, 22), (0, 14, 341)), ('RailB', (1060, 40, 22), (0, 14, -341)),
                            ('RailL', (22, 40, 660), (-521, 14, 0)), ('RailR', (22, 40, 660), (521, 14, 0))):
        K.box(name, size, loc, walnut, board, bevel=4, segs=1)
    # brass corner caps and screws
    cap = C.proto(K.box('Cap', (34, 44, 34), (0, 0, 0), brass, None, bevel=3, segs=1))
    screw = C.proto(K.cyl('Screw', 3.2, 2.0, (0, 0, 0), 'Y', brass, None, segs=10, bevel=0.8))
    for sx in (-1, 1):
        for sz in (-1, 1):
            C.inst('CornerCap', cap, (sx * 521, 14, sz * 341), parent=board)
            C.inst('Screw', screw, (sx * 485, -1.0, sz * 296), parent=board)
    # hinge barrels on the lattice (static) and the tiles (moving)
    barrel = C.proto(K.cyl('Barrel', 3.0, TW - 20, (0, 0, 0), 'X', brass, None, segs=12, bevel=0.6))
    tile_objs = []
    for j in range(5):
        L = 5 - j
        for i in range(5):
            I = i + 1
            top = 260 - CH * j
            hinge = (-400 + CW * (i + 0.5), -4.0, top - 1.5)
            C.inst(f'Barrel_{L}{I}', barrel, hinge, parent=board)
            rect = (i / 5, 1 - (j + 1) * 84 / AV, (i + 1) / 5, 1 - j * 84 / AV)
            t = tile_mesh(f'Tile_{L}{I}', rect, tiles, board, hinge)
            tile_objs.append((t, L, I))

    # WINDOW plate on its felt backboard, brass bezel outside the face
    back = K.empty('Backboard', root, (0, 0, ZG))
    K.box('BackPanel', (760, 20, 460), (0, WIN_Y + 11.5, 0), felt, back, bevel=3, segs=1)
    for name, size, loc in (('BezelT', (WIN_W + 28, 5, 14), (0, WIN_Y + 1.5, WIN_H / 2 + 7)), ('BezelB', (WIN_W + 28, 5, 14), (0, WIN_Y + 1.5, -WIN_H / 2 - 7)),
                            ('BezelL', (14, 5, WIN_H), (-WIN_W / 2 - 7, WIN_Y + 1.5, 0)), ('BezelR', (14, 5, WIN_H), (WIN_W / 2 + 7, WIN_Y + 1.5, 0))):
        K.box(name, size, loc, brass, back, bevel=1.5, segs=1)
    win = C.window(WIN_W, WIN_H, win_m, back, (0, WIN_Y, 0))

    # Brass easel: two side frames, a ledge under the board, arms to the backboard.
    ez = TOP / 0.001
    easel = K.empty('Easel', root, (0, 0, 0))
    for sx in (-1, 1):
        x = sx * 548
        K.box(f'Foot{sx}', (26, 620, 18), (x, 70, ez + 9), brass, easel, bevel=4, segs=1)
        for y in (-215, 345):
            K.cyl(f'Pad{sx}{y}', 16, 6, (x, y, ez + 3), 'Z', K.mat('S02_Rubber', color=(0.02, 0.02, 0.02), rough=0.8), easel, segs=12, bevel=1)
        K.box(f'Front{sx}', (24, 24, 900), (x, 14, ez + 18 + 450), brass, easel, bevel=3, segs=1)
        K.box(f'Rear{sx}', (24, 24, 900), (x, 300, ez + 18 + 450), brass, easel, bevel=3, segs=1)
        K.box(f'TopBar{sx}', (24, 310, 24), (x, 157, ez + 930), brass, easel, bevel=3, segs=1)
        K.cyl(f'Finial{sx}', 15, 30, (x, 14, ez + 955), 'Z', brass, easel, segs=16, bevel=3, r2_mm=9)
        K.cyl(f'FinialR{sx}', 15, 30, (x, 300, ez + 955), 'Z', brass, easel, segs=16, bevel=3, r2_mm=9)
        # clamp block and knob holding the board edge
        for zc in (zb - 220, zb + 220):
            K.box(f'Clamp{sx}{zc:.0f}', (40, 52, 46), (x - sx * 8, 14, zc), brass, easel, bevel=4, segs=1)
            K.cyl(f'Knob{sx}{zc:.0f}', 13, 22, (x + sx * 22, 14, zc), 'X', walnut, easel, segs=14, bevel=3)
        # arm to the backboard
        K.box(f'Arm{sx}', (190, 18, 18), (sx * 455, 291, ZG), brass, easel, bevel=3, segs=1)
        K.box(f'ArmLow{sx}', (190, 18, 18), (sx * 455, 291, ZG - 180), brass, easel, bevel=3, segs=1)
    K.box('Ledge', (1120, 56, 12), (0, -6, zb - 330 - 6), brass, easel, bevel=3, segs=1)
    K.box('LedgeLip', (1120, 8, 26), (0, -32, zb - 330 + 1), brass, easel, bevel=2, segs=1)
    K.box('Stretcher', (1096, 20, 20), (0, 300, ez + 120), brass, easel, bevel=3, segs=1)
    K.box('StretcherF', (1096, 20, 20), (0, 14, ez + 120), brass, easel, bevel=3, segs=1)
    C.merge('EaselFrame', C.kids(easel))
    C.merge('BackboardStatic', C.kids(back))
    C.merge('BoardStatic', [o for o in C.kids(board) if not o.name.startswith('Tile_')])
    return win, tile_objs


def animate(tile_objs):
    for t, L, I in tile_objs:
        k = (L - 1) + (I - 1)            # diagonal index: 0 = score 1, 8 = score 25
        t0 = 0.55 + k * 0.135
        C.anim(t, 'rotation_euler', lambda s, t0=t0: -FLIP * K.spring(min(1.0, max(0.0, (s - t0) / 0.5)), 1.4), DUR, index=0)


def main():
    root = C.setup(CODE)
    win, tile_objs = build(root)
    animate(tile_objs)
    wc = Vector((0, mm(WIN_Y), mm(ZG)))
    p_end, t_end, up_end = C.end_pose(wc, (0, -1, 0), (0, 0, 1), WIN_H, overfill=1.0)
    keys = [
        (0.0, C.START, (0, 0, 1.955), (0, 0, 1)),
        (1.05, (0.06, -1.28, 1.885), (0.0, 0.1, 1.80), (0, 0, 1)),
        (2.05, (0.0, -0.56, 1.812), (0.0, 0.26, 1.796), (0, 0, 1)),
        (DUR / 1000, p_end, t_end, up_end),
    ]
    cam = C.camera(root, keys, DUR)
    reveal = (2.05, 2.7)
    C.finish(CODE, root, cam, win, DUR, reveal,
             'The 25 enamel tiles of the risk matrix flip open like shutters in a diagonal wave from score 1 to score 25, '
             'and the camera leans through the open centre cell onto the photo plate behind the board.')


main()
