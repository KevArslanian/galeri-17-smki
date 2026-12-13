"""Room B5 · Verifikasi bukti. Evidence verification desk for the UCD access case, everything on the desk plane z = 0
(Blender Z up, front -Y; glTF +Y up, front +Z).

B51 DrawHR (GLB 650 ms): HR folder with loose AC-03 sheet, elastic strap (3-bone skin), cover on a board hinge.
B52 RevealRequest (GLB 460 ms): slide-lid tray; the divider carries AC-01, the compartment shows MENUNGGU KONFIRMASI.
   B52_Form (blank revocation form) is exported at scale 0.001: paket 1 has no form, so the tray is empty by default.
B53 WakeTerminal (GLB 540 ms): fold-open terminal, lid opens 80 to 104 deg, a reflection band slides down the glass.
B54 alignEvidence (RT): three strips Identitas, Waktu, Status slide along X in board channels.
B55 inspectEvidence (RT): bridge magnifier over one record column, steel sample boundary frame.
Camera empties CAM_<id>_sNN and CAM_<id>_sNN_t are placed for the end state of the clip they belong to.
Print layouts live in studio/tex_b5.py (run it first)."""
import math
import sys
import bmesh
import bpy
from mathutils import Matrix, Vector
import smki as K

sys.path.insert(0, K.STUDIO)
import tex_b5 as T  # noqa: E402

F = 0.002
RAD = math.radians
D_DRAW, D_REVEAL, D_WAKE = 650, 460, 540
TAN = math.tan(RAD(27.5))          # half of the 55 deg vertical field of view
ASPECT = 16 / 9

# Item placement, Blender mm (glTF z = -y).
P51 = (-300.0, 80.0)
P52 = (40.0, 80.0)
P53 = (430.0, -10.0)
P54 = (-150.0, -310.0)

# B51 stack heights (mm above the desk).
Z_SHEET2, Z_SHEET1, Z_SHEET0, Z_COVER = 1.5, 1.7, 2.05, 2.55
COVER_T = 1.2
STRAP_X, STRAP_SLIDE = 113.0, 22.0
SHEET0_TOP, SHEET0_SLIDE = 126.0, 95.0    # 95 keeps 21 mm between the drawn sheet and the B55 bridge foot
COVER_OPEN = 155.0

# B52 heights.
Z_LID = 34.05
LID_SLIDE = 150.0

# B53 hinge and lid.
HINGE = (0.0, 107.0, 21.0)
LID_REST, LID_END = 10.0, -14.0      # rotation about X from vertical: +10 = 80 deg to the base, -14 = 104 deg
SCREEN_Z0, SCREEN_Z1 = 20.0, 199.0   # display, lid-local
GLARE_Z0, GLARE_Z1 = 160.0, 25.0

# B54 / B55, board-local mm.
CHAN_Y = [46.0, 0.0, -46.0]          # Strip0 Identitas at the back, Strip2 Status at the front
X_ALIGN = -280.0
X_REST = [-246.0, -302.0, -268.0]
Z_STRIP = 6.85
LENS_PARK, LENS_Z = 265.0, 36.0
FOOT_Y = 98.0       # bridge feet, board-local; the board edge is at 89
LENS_TEXT = -18.0   # values are left-aligned in each 116 mm cell; centring the lens on them keeps the ring off the text
LENS_X = [X_ALIGN + T.STRIP_HEAD + T.STRIP_CELL * (k + 0.5) + LENS_TEXT for k in range(3)]   # -148, -32, 84


# Mesh accumulator -----------------------------------------------------------------------------------------

class Acc:
    """Collects temporary bmeshes into one mesh; uv_fn(point_mm, normal, centroid_mm) gives each loop its UV."""

    def __init__(self, atlas=None):
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.verify()
        self.atlas = atlas

    def merge(self, tmp, uv_fn=None, smooth=False):
        tmp.normal_update()
        vm = {v: self.bm.verts.new(v.co) for v in tmp.verts}
        for f in tmp.faces:
            nf = self.bm.faces.new([vm[v] for v in f.verts])
            nf.smooth = smooth
            c = f.calc_center_median() / F
            for l in nf.loops:
                l[self.uv].uv = uv_fn(Vector(l.vert.co) / F, f.normal, c) if uv_fn else (0.5, 0.5)
        tmp.free()
        return self

    def finish(self, name, parent, loc_mm=(0, 0, 0), mat=None, weighted=True):
        me = bpy.data.meshes.new(name)
        self.bm.normal_update()
        self.bm.to_mesh(me)
        self.bm.free()
        o = bpy.data.objects.new(name, me)
        o.location = K.mm(loc_mm)
        K.link(o, parent)
        if mat is not None:
            me.materials.append(mat)
        if weighted:
            wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL')
            wn.mode, wn.weight, wn.keep_sharp = 'FACE_AREA', 50, True
        return o


def cell_fn(atlas, cell, es=0.002):
    """es: inset along s; the strip halves meet at a seam, so they inset only half a pixel there."""
    u0, v0, u1, v1 = T.uv_rect(atlas, cell)
    e = 0.002

    def f(s, t):
        s, t = min(max(s, es), 1 - es), min(max(t, e), 1 - e)
        return (u0 + (u1 - u0) * s, v0 + (v1 - v0) * t)
    return f


def solid(atlas, cell):
    c = cell_fn(atlas, cell)(0.5, 0.5)
    return lambda p, n, m: c


def planar(atlas, cell, x0, y0, x1, y1, flip=False):
    """XY projection: (x0, y0) -> s = 0, t = 0 (front-left), (x1, y1) -> s = 1, t = 1 (back-right)."""
    g = cell_fn(atlas, cell)

    def f(p, n, m):
        s = (p.x - x0) / (x1 - x0)
        return g(1 - s if flip else s, (p.y - y0) / (y1 - y0))
    return f


def by_normal(top, bottom, side):
    return lambda p, n, m: top(p, n, m) if n.z > 0.5 else (bottom(p, n, m) if n.z < -0.5 else side(p, n, m))


# Primitives (return a temporary bmesh in Blender units) -------------------------------------------------

def bm_plate(outline, z0, z1, holes=(), bevel=0.0, segs=1):
    bm = bmesh.new()
    edges = []
    for lp in [outline] + list(holes):
        vs = [bm.verts.new(K.mm((a, b, z0))) for a, b in lp]
        edges += [bm.edges.new((vs[i], vs[(i + 1) % len(vs)])) for i in range(len(vs))]
    fill = bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=edges)
    faces = [f for f in fill['geom'] if isinstance(f, bmesh.types.BMFace)]
    for f in faces:
        if f.normal.z > 0:
            f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=faces)
    bmesh.ops.translate(bm, vec=(0, 0, K.mm(z1 - z0)), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel:
        K._bevel(bm, bevel, segs, [e for e in bm.edges if K._is_cap_edge(e)])
    return bm


def bm_slab(x0, y0, x1, y1, z0, z1, xcuts=(), ycuts=()):
    """Box whose top and bottom are split at the given cuts (for atlas bands)."""
    bm = bmesh.new()
    xs = [x0] + sorted(xcuts) + [x1]
    ys = [y0] + sorted(ycuts) + [y1]
    top = [[bm.verts.new(K.mm((x, y, z1))) for x in xs] for y in ys]
    bot = [[bm.verts.new(K.mm((x, y, z0))) for x in xs] for y in ys]
    nx, ny = len(xs) - 1, len(ys) - 1
    for j in range(ny):
        for i in range(nx):
            bm.faces.new((top[j][i], top[j][i + 1], top[j + 1][i + 1], top[j + 1][i]))
            bm.faces.new((bot[j][i], bot[j + 1][i], bot[j + 1][i + 1], bot[j][i + 1]))
    for i in range(nx):
        bm.faces.new((bot[0][i], bot[0][i + 1], top[0][i + 1], top[0][i]))
        bm.faces.new((bot[ny][i + 1], bot[ny][i], top[ny][i], top[ny][i + 1]))
    for j in range(ny):
        bm.faces.new((bot[j + 1][0], bot[j][0], top[j][0], top[j + 1][0]))
        bm.faces.new((bot[j][nx], bot[j + 1][nx], top[j + 1][nx], top[j][nx]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_box(c, size, bevel=0.0, segs=1):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=K.mm(size), verts=bm.verts)
    bmesh.ops.translate(bm, vec=K.mm(c), verts=bm.verts)
    if bevel:
        K._bevel(bm, min(bevel, min(size) * 0.45), segs)
    return bm


def bm_cyl(c, r, h, axis='Z', segs=24, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=K.mm(r), radius2=K.mm(r), depth=K.mm(h))
    if bevel:
        K._bevel(bm, min(bevel, r * 0.4, h * 0.4), 1, [e for e in bm.edges if K._is_cap_edge(e)])
    rot = {'Z': Matrix(), 'X': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'Y': Matrix.Rotation(math.pi / 2, 4, 'X')}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(K.mm(c)) @ rot, verts=bm.verts)
    return bm


def bm_lathe(prof, segs=64, closed=True):
    """Surface of revolution about Z; prof is a list of (r, z) in mm."""
    bm = bmesh.new()
    vs = [bm.verts.new(K.mm((r, 0, z))) for r, z in prof]
    es = [bm.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    if closed:
        es.append(bm.edges.new((vs[-1], vs[0])))
    bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=segs, use_merge=True, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=K.mm(0.0005))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_quad(pts):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(K.mm(p)) for p in pts])
    return bm


def circle(r, n=24, cx=0.0, cy=0.0):
    return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def shift(pts, dx=0.0, dy=0.0):
    return [(x + dx, y + dy) for x, y in pts]


# Materials ------------------------------------------------------------------------------------------------

def tile(m, image_prefix, sx, sy):
    """Repeat one texture sx by sy times over the UV square (exported as KHR_texture_transform)."""
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type == 'TEX_IMAGE' and n.image and n.image.name.startswith(image_prefix):
            tc, mp = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeMapping')
            mp.inputs['Scale'].default_value = (sx, sy, 1)
            nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
            nt.links.new(mp.outputs['Vector'], n.inputs['Vector'])
    return m


def emissive(name, tex, strength):
    """K.mat has no emissive texture input: the screen glows with its own image."""
    m = K.mat(name, color=(0.004, 0.004, 0.004), rough=0.35)
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    t = nt.nodes.new('ShaderNodeTexImage')
    t.image = K.img(tex)
    nt.links.new(t.outputs['Color'], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = strength
    return m


def mats():
    return dict(
        hr=tile(K.mat('B5_HR', tex='b5_hr.jpg', rough=0.84, normal='b5_fibre_n.jpg', normal_strength=0.35), 'b5_fibre_n', 8, 8),
        pol=tile(K.mat('B5_Policy', tex='b5_policy.jpg', rough=0.84, normal='b5_fibre_n.jpg', normal_strength=0.35), 'b5_fibre_n', 8, 8),
        strips=K.mat('B5_Strips', tex='b5_strips.jpg', rough=0.42),
        keys=K.mat('B5_Keys', tex='b5_misc.jpg', rough=0.6),
        screen=emissive('B5_Screen', 'b5_screen.jpg', 0.9),
        graphite=K.mat('B5_Graphite', color=K.srgb('#2A2D31'), rough=0.55),
        tray=K.mat('B5_Tray', color=K.srgb('#3A3F44'), rough=0.5),
        board=K.mat('B5_Board', color=K.srgb('#B8BEC3'), rough=0.38, metal=1.0),
        steel=K.mat('B5_Steel', color=K.srgb('#8B9496'), rough=0.3, metal=1.0),
        black=K.mat('B5_Black', color=K.srgb('#1C1D1F'), rough=0.35, metal=0.8),
        brass=K.mat('B5_Brass', color=K.srgb('#B9A87E'), rough=0.35, metal=1.0),
        rubber=tile(K.mat('B5_Rubber', color=K.srgb('#141414'), rough=0.7, normal='b5_weave_n.png', normal_strength=0.6), 'b5_weave_n', 41, 1),
        glass=K.mat('B5_Glass', color=K.srgb('#20262B'), rough=0.03, alpha=0.12),
        lens=K.mat('B5_Lens', color=K.srgb('#F4F7F6'), rough=0.02, transmission=1.0, ior=1.49),
        glare=K.mat('B5_Glare', tex='b5_glare.png', tex_alpha=True, rough=0.2),
    )


# B51: HR folder ------------------------------------------------------------------------------------------

def build_b51(root, M):
    g = K.empty('B51_HR', root, (P51[0], P51[1], 0))
    W, H = 240.0, 320.0
    back = Acc('hr')
    back.merge(bm_plate(K.rounded_rect(W, H, 6, 6), 0, 1.2, bevel=0.3),
               by_normal(planar('hr', 'cover_in', -120, -160, 120, 160), planar('hr', 'cover_out', -120, -160, 120, 160, flip=True), solid('hr', 'edge')))
    back.merge(bm_box((-120.6, 0, (Z_COVER + COVER_T) / 2), (1.2, 316, Z_COVER + COVER_T), bevel=0.3), solid('hr', 'edge'))
    paper = solid('hr', 'ac03_low')
    for (dx, dy, z0) in ((-0.6, -0.4, Z_SHEET2), (0.9, 0.5, Z_SHEET1)):
        back.merge(bm_slab(-105 + dx, -147 + dy, 105 + dx, 150 + dy, z0, z0 + 0.2), planar('hr', 'ac03_low', -105, -147, 105, 150))
    for sx in (-40, 40):   # reinforcement rings around the fastener holes on the second sheet
        back.merge(bm_plate(circle(6.5, 24, sx, 138), Z_SHEET1 + 0.2, Z_SHEET1 + 0.32, holes=[circle(3.0, 16, sx, 138)]), solid('hr', 'white'))
    tab_uv = cell_fn('hr', 'tab')
    back.merge(bm_slab(115, 58, 129, 100, 1.2, 1.8),
               by_normal(lambda p, n, m: tab_uv((p.y - 58) / 42, (p.x - 115) / 14), paper, solid('hr', 'edge')))
    o_back = back.finish('B51_Back', g, mat=M['hr'])

    cov = Acc('hr')
    cov.merge(bm_plate(shift(K.rounded_rect(W, H, 6, 6), 120), 0, COVER_T, bevel=0.3),
              by_normal(planar('hr', 'cover_out', 0, -160, 240, 160), planar('hr', 'cover_in', 0, -160, 240, 160, flip=True), solid('hr', 'edge')))
    cov.merge(bm_slab(65, 37, 175, 83, COVER_T, COVER_T + 0.12), by_normal(planar('hr', 'label', 65, 37, 175, 83), paper, solid('hr', 'white')))
    o_cov = cov.finish('B51_Cover', g, (-120, 0, Z_COVER), M['hr'])

    sh = Acc('hr')
    sh.merge(bm_slab(-104.2, -149.1, 105.8, 147.9, 0, 0.2), paper)
    top_uv, low_uv = cell_fn('hr', 'ac03_top'), cell_fn('hr', 'ac03_low')

    def page1(p, n, m):
        sx, sy = p.x + 105, 148.5 - p.y
        if n.z > 0.5 and m.y > -1.5:
            return top_uv(sx / 210, 1 - sy / T.AC03_TOP)
        return low_uv(sx / 210, 1 - (sy - T.AC03_TOP) / (297 - T.AC03_TOP))
    sh.merge(bm_slab(-105, -148.5, 105, 148.5, 0.2, 0.4, ycuts=[148.5 - T.AC03_TOP]), page1)
    o_sheet = sh.finish('B51_Sheet0', g, (0, SHEET0_TOP - 148.5, Z_SHEET0), M['hr'])

    fa = Acc()
    fa.merge(bm_box((0, 138, 1.35), (80, 12, 0.3), bevel=0.1))
    for sx, d in ((-40, 1), (40, -1)):
        fa.merge(bm_box((sx, 138, (1.5 + Z_SHEET1 + 0.6) / 2), (5.6, 0.4, Z_SHEET1 + 0.6 - 1.5), bevel=0.1))
        fa.merge(bm_box((sx + d * 14.0, 138, Z_SHEET1 + 0.4), (28, 5.6, 0.4), bevel=0.15))
    fa.finish('B51_Fastener', g, mat=M['brass'])

    # Strap: one band over the closed cover, three bones (back wrap, top run, front wrap), pivot at the back-bottom end.
    top_c = Z_COVER + COVER_T + 0.75
    z0 = 1.8
    piv = K.empty('B51_StrapPivot', g, (STRAP_X, 160.75, z0))
    pts = [(0, 0, 0), (0, 0, top_c - z0), (0, -321.5, top_c - z0), (0, -321.5, 0)]
    arm, strap, bones, rel = K.chain_sheet('B51_Strap', piv, pts, 8.0, (1, 0, 0), [M['rubber'], M['rubber']], rigid=True,
                                           thick_mm=1.5, sub=2, prefix='B51_StrapB')
    return dict(g=g, back=o_back, cover=o_cov, sheet=o_sheet, arm=arm, strap=strap, bones=bones, rel=rel, z0=z0)


def clips_b51(b):
    D = D_DRAW
    K.track('DrawHR', b['arm'], 'location', K.segs((0, 120, 0.0, K.mm(STRAP_SLIDE), 'inout')), D, index=0)
    K.track('DrawHR', b['arm'], 'location', K.segs((120, 180, 0.0, K.mm(0.75 - b['z0']), 'inout')), D, index=2)
    K.track('DrawHR', b['arm'], 'rotation_euler', K.segs((120, 180, 0.0, RAD(90), 'inout')), D, index=0)
    for k in (1, 2):
        K.track('DrawHR', b['arm'], 'rotation_euler', K.segs((120, 180, 0.0, -b['rel'][k], 'inout')), D, index=0, bone=b['bones'][k])
    K.track('DrawHR', b['cover'], 'rotation_euler', K.segs((120, 420, 0.0, -RAD(COVER_OPEN), 'inout')), D, index=1)
    y0 = K.mm(SHEET0_TOP - 148.5)
    K.track('DrawHR', b['sheet'], 'location', K.segs((300, 650, y0, y0 - K.mm(SHEET0_SLIDE), 'out')), D, index=1)
    K.track('DrawHR', b['sheet'], 'location', lambda ms: K.mm(Z_SHEET0 + 4.0 * math.sin(math.pi * K.ease((ms - 300) / 350, 'out'))), D, index=2)


def guard_strap(b):
    """The released strap must never dip under the desk."""
    worst = 1e9
    for ms in range(0, D_DRAW + 1, 10):
        apply_pose(ms)
        ev = b['strap'].evaluated_get(bpy.context.evaluated_depsgraph_get())
        me = ev.to_mesh()
        z = min((ev.matrix_world @ v.co).z for v in me.vertices) / F
        ev.to_mesh_clear()
        worst = min(worst, z)
    apply_pose(0)
    print(f'GUARD strap lowest point over the clip: {worst:.3f} mm')
    assert worst > -0.05, 'strap goes under the desk'


# B52: tray ------------------------------------------------------------------------------------------------

def lid_outline():
    W, D, r, y0 = 256.0, 345.0, 3.0, -175.0
    pts = [(W / 2 - r + r * math.cos(RAD(a)), y0 + D - r + r * math.sin(RAD(a))) for a in range(0, 91, 15)]
    pts += [(-W / 2 + r + r * math.cos(RAD(a)), y0 + D - r + r * math.sin(RAD(a))) for a in range(90, 181, 15)]
    pts += [(-W / 2 + r + r * math.cos(RAD(a)), y0 + r + r * math.sin(RAD(a))) for a in range(180, 271, 15)]
    pts += [(12 * math.cos(RAD(a)), y0 + 12 * math.sin(RAD(a))) for a in range(180, -1, -15)]     # finger notch
    pts += [(W / 2 - r + r * math.cos(RAD(a)), y0 + r + r * math.sin(RAD(a))) for a in range(270, 360, 15)]
    return pts


def build_b52(root, M):
    g = K.empty('B52_Request', root, (P52[0], P52[1], 0))
    tr = Acc()
    for sx in (-115, 115):
        for sy in (-160, 160):
            tr.merge(bm_cyl((sx, sy, 0.5), 5.0, 1.0, segs=16, bevel=0.2))
    tr.merge(bm_plate(K.rounded_rect(260, 350, 4, 4), 1.0, 2.0, bevel=0.4))
    for sy in (-174.5, 174.5):
        tr.merge(bm_box((0, sy, 18.0), (258, 1.0, 32.0), bevel=0.4))
    for sx in (-129.5, 129.5):
        tr.merge(bm_box((sx, 0, 19.625), (1.0, 350, 35.25), bevel=0.4))
        tr.merge(bm_box((sx - math.copysign(2.0, sx), 0, 33.5), (3.0, 348, 1.0), bevel=0.3))
        tr.merge(bm_box((sx - math.copysign(2.0, sx), 0, 36.75), (3.0, 350, 1.0), bevel=0.3))
    tray = tr.finish('B52_Tray', g, mat=M['tray'])

    cd = Acc('pol')
    bm = bm_slab(-100, -150, 100, -40, 2.0, 2.3)
    for v in bm.verts:   # one corner lifts a little
        if v.co.x > K.mm(99) and v.co.y < K.mm(-149):
            v.co.z += K.mm(0.3)
    cd.merge(bm, by_normal(planar('pol', 'card', -100, -150, 100, -40), solid('pol', 'ac01_low'), solid('pol', 'ac01_low')))
    card = cd.finish('B52_Card', g, mat=M['pol'])

    fm = Acc('pol')
    fm.merge(bm_slab(-105, -148.5, 105, 148.5, 0, 0.2), by_normal(planar('pol', 'form', -105, -148.5, 105, 148.5), solid('pol', 'ac01_low'), solid('pol', 'ac01_low')))
    form = fm.finish('B52_Form', g, (0, -16.5, 2.35), M['pol'])
    form.scale = (0.001, 0.001, 0.001)

    dv = Acc('pol')
    dv.merge(bm_plate(lid_outline(), Z_LID, Z_LID + 2.0, bevel=0.3),
             by_normal(planar('pol', 'lid', -128, -175, 128, 170), planar('pol', 'lid', -128, -175, 128, 170, flip=True), solid('pol', 'lidedge')))
    zs = Z_LID + 2.0
    top_uv, low_uv = cell_fn('pol', 'ac01_top'), cell_fn('pol', 'ac01_low')

    def ac01(p, n, m):
        sx, sy = p.x + 105, 152 - p.y
        if n.z > 0.5 and m.y > 152 - T.AC01_TOP:
            return top_uv(sx / 210, 1 - sy / T.AC01_TOP)
        return low_uv(sx / 210, 0.5)
    dv.merge(bm_slab(-105, -145, 105, 152, zs, zs + 0.2, ycuts=[152 - T.AC01_TOP]), ac01)
    for cx, cy, dx, dy in ((-105, -145, 1, 1), (105, -145, -1, 1), (-105, 152, 1, -1), (105, 152, -1, -1)):
        tri = [(cx - dx * 2.0, cy - dy * 2.0), (cx + dx * 22, cy - dy * 2.0), (cx - dx * 2.0, cy + dy * 22)]
        if dx * dy < 0:
            tri.reverse()
        dv.merge(bm_plate(tri, zs + 0.2, zs + 0.5), solid('pol', 'pocket'))
    dv.merge(bm_slab(-120, -171, -20, -161, zs, zs + 0.1), by_normal(planar('pol', 'lidlabel', -120, -171, -20, -161), solid('pol', 'ac01_low'), solid('pol', 'ac01_low')))
    divider = dv.finish('B52_Divider', g, mat=M['pol'])
    return dict(g=g, tray=tray, card=card, form=form, divider=divider)


def clips_b52(b):
    K.track('RevealRequest', b['divider'], 'location', K.segs((0, D_REVEAL, 0.0, K.mm(LID_SLIDE), 'inout')), D_REVEAL, index=1)


# B53: terminal ------------------------------------------------------------------------------------------

def build_b53(root, M):
    g = K.empty('B53_Terminal', root, (P53[0], P53[1], 0))
    bs = Acc()
    bs.merge(bm_plate(K.rounded_rect(330, 230, 12, 8), 2.0, 20.0, bevel=2.0, segs=2))
    base = bs.finish('B53_Base', g, mat=M['graphite'])
    ft = Acc()
    for sx in (-140, 140):
        for sy in (-90, 90):
            ft.merge(bm_cyl((sx, sy, 1.0), 5.0, 2.0, segs=16, bevel=0.3))
    ft.finish('B53_Feet', g, mat=M['rubber'])
    hg = Acc()
    hg.merge(bm_cyl(HINGE, 5.0, 250.0, 'X', segs=24, bevel=0.6), smooth=True)
    hinge = hg.finish('B53_Hinge', g, mat=M['steel'])

    ky = Acc('misc')
    kw, kd = T.KEY_FIELD
    x_l, y_b = -kw / 2, 98.0           # key field: left edge and back edge, base-local
    key_uv = planar('misc', 'keys', x_l, y_b - kd, x_l + kw, y_b)
    for kx, kyy, w, h, lab in T.keys():
        c = (x_l + kx + w / 2, y_b - kyy - h / 2, 20.1)
        ky.merge(bm_box(c, (w, h, 1.4), bevel=0.6, segs=1), key_uv)
    ky.merge(bm_slab(-55, -90, 55, -22, 20.0, 20.06), by_normal(planar('misc', 'touch', -55, -90, 55, -22), solid('misc', 'deck'), solid('misc', 'deck')))
    keys = ky.finish('B53_Keys', g, mat=M['keys'])

    lid = K.empty('B53_Lid', g, HINGE, (RAD(LID_REST), 0, 0))
    up = Matrix.Translation(K.mm((0, 6.0, 0))) @ Matrix.Rotation(math.pi / 2, 4, 'X')   # XY outline -> XZ lid, thickness y -1..6
    sh = Acc()
    bm = bm_plate(shift(K.rounded_rect(330, 218, 10, 6), 0, 113), 0, 7.0, bevel=1.5, segs=2)
    bmesh.ops.transform(bm, matrix=up, verts=bm.verts)
    sh.merge(bm)
    sh.merge(bm_cyl((0, -1.15, 210.5), 1.5, 0.3, 'Y', segs=16))
    shell = sh.finish('B53_Shell', lid, mat=M['graphite'])
    sc = Acc()
    q = bm_quad([(-143, -1.1, SCREEN_Z0), (143, -1.1, SCREEN_Z0), (143, -1.1, SCREEN_Z1), (-143, -1.1, SCREEN_Z1)])
    sc.merge(q, lambda p, n, m: ((p.x + 143) / 286, (p.z - SCREEN_Z0) / (SCREEN_Z1 - SCREEN_Z0)))
    screen = sc.finish('B53_Screen', lid, mat=M['screen'], weighted=False)
    gl = Acc()
    gl.merge(bm_box((0, -1.7, 113.0), (318, 1.0, 206), bevel=0.3))
    glass = gl.finish('B53_Glass', lid, mat=M['glass'])
    gr = Acc()
    gr.merge(bm_quad([(-150, 0, -40), (150, 0, -40), (150, 0, 40), (-150, 0, 40)]), lambda p, n, m: ((p.x + 150) / 300, (p.z + 40) / 80))
    glare = gr.finish('B53_Glare', lid, (0, -2.45, GLARE_Z0), M['glare'], weighted=False)
    return dict(g=g, lid=lid, glare=glare, base=base, keys=keys, shell=shell, screen=screen, glass=glass, hinge=hinge)


def clips_b53(b):
    K.track('WakeTerminal', b['lid'], 'rotation_euler', K.segs((0, D_WAKE, RAD(LID_REST), RAD(LID_END), 'inout')), D_WAKE, index=0)
    K.track('WakeTerminal', b['glare'], 'location', K.segs((60, D_WAKE, K.mm(GLARE_Z0), K.mm(GLARE_Z1), 'inout')), D_WAKE, index=2)
    K.track('WakeTerminal', b['glare'], 'scale', K.segs((60, D_WAKE, 1.0, 0.02, 'inout')), D_WAKE, index=2)


# B54 / B55: comparison board, strips, magnifier, sample boundary ----------------------------------------

def strip_outline():
    L, Wd, r = T.STRIP[0], T.STRIP[1], 1.0
    h = Wd / 2
    pts = [(L - r + r * math.cos(RAD(a)), h - r + r * math.sin(RAD(a))) for a in range(0, 91, 30)]
    pts += [(r + r * math.cos(RAD(a)), h - r + r * math.sin(RAD(a))) for a in range(90, 181, 30)]
    pts += [(4.0 * math.cos(RAD(a)), 4.0 * math.sin(RAD(a))) for a in range(90, -91, -15)]      # pull notch
    pts += [(r + r * math.cos(RAD(a)), -h + r + r * math.sin(RAD(a))) for a in range(180, 271, 30)]
    pts += [(L - r + r * math.cos(RAD(a)), -h + r + r * math.sin(RAD(a))) for a in range(270, 360, 30)]
    return pts


def build_b54(root, M):
    g = K.empty('B54', root, (P54[0], P54[1], 0))
    bd = Acc()
    bd.merge(bm_plate(K.rounded_rect(640, 178, 3, 3), 0, 6.8, bevel=0.8))
    for y0, y1 in ((-88.7, -64.5), (-27.5, -18.5), (18.5, 27.5), (64.5, 88.7)):
        bd.merge(bm_box((0, (y0 + y1) / 2, 7.4), (639.4, y1 - y0, 1.2), bevel=0.3))
    board = bd.finish('B54_Board', g, mat=M['board'])
    strips = []
    L, Wd = T.STRIP
    for k in range(3):
        a = Acc('str')
        bm = bm_plate(strip_outline(), 0, 1.0)
        bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=K.mm((L / 2, 0, 0)), plane_no=(1, 0, 0))
        halves = [cell_fn('str', f's{k}_{h}', es=0.5 / T.SIZE['str'][0]) for h in range(2)]
        white = solid('str', 'swhite')

        def uv(p, n, m, halves=halves, white=white):
            if n.z < 0.5:
                return white(p, n, m)
            h = 0 if m.x < L / 2 else 1
            return halves[h]((p.x - h * L / 2) / (L / 2), 1 - (Wd / 2 - p.y) / Wd)
        a.merge(bm, uv)
        strips.append(a.finish(f'B54_Strip{k}', g, (X_REST[k], CHAN_Y[k], Z_STRIP), M['strips']))
    return dict(g=g, board=board, strips=strips)


def build_b55(root, M):
    g = K.empty('B55', root, (P54[0], P54[1], 0))
    lens = K.empty('B55_Lens', g, (LENS_PARK, 0, LENS_Z))
    # 150 mm lens on a bridge that straddles the board: the feet stand on the desk in front of and behind B54,
    # so the whole record column (127 mm deep) fits inside the ring and nothing on the board is in the way.
    R, sag = 75.0, 5.5
    Rs = (R * R + sag * sag) / (2 * sag)
    top = [(r, 4.0 - (Rs - math.sqrt(Rs * Rs - r * r))) for r in (75, 65, 55, 45, 35, 25, 15, 7)]
    prof = [(0.0, -4.0), (R, -4.0)] + top + [(0.0, 4.0)]
    ga = Acc()
    ga.merge(bm_lathe(prof, 64, closed=True), smooth=True)
    glass = ga.finish('B55_Glass', lens, mat=M['lens'], weighted=False)
    for p in glass.data.polygons:
        p.use_smooth = abs(p.normal.z) < 0.99 or p.center.z > 0
    bo = Acc()
    bo.merge(bm_lathe([(75.2, -3.5), (81.0, -3.5), (81.0, 4.0), (75.2, 4.0)], 64), smooth=True)
    bo.merge(bm_lathe([(73.5, -4.5), (81.0, -4.5), (81.0, -3.5), (73.5, -3.5)], 64))
    for s in (-1, 1):
        bo.merge(bm_box((0, s * 89.5, 0.0), (10, 17, 3.0), bevel=0.6))
        bo.merge(bm_box((0, s * FOOT_Y, -15.6), (10, 5, 31.2), bevel=0.6))
        bo.merge(bm_box((0, s * FOOT_Y, -33.2), (20, 10, 4.0), bevel=0.8))
        bo.merge(bm_cyl((0, s * 85.0, 1.75), 1.5, 0.8, segs=12, bevel=0.2), smooth=True)
    body = bo.finish('B55_Body', lens, mat=M['black'])
    ft = Acc()
    for s in (-1, 1):   # rubber pads on the desk
        ft.merge(bm_box((0, s * FOOT_Y, -35.6), (20, 10, 0.8), bevel=0.2))
    feet = ft.finish('B55_Feet', lens, mat=M['rubber'])
    bf = Acc()
    for x in (-192.5, 164.5):
        for y in (-67.0, 69.0):
            bf.merge(bm_box((x, y, 8.5), (5.0, 5.0, 1.0), bevel=0.2))
    bf.merge(bm_box((-14.0, -67.0, 9.5), (362.0, 5.0, 1.0), bevel=0.25))
    bf.merge(bm_box((-14.0, 69.0, 9.5), (362.0, 9.0, 1.0), bevel=0.25))
    for x in (-192.5, 164.5):
        bf.merge(bm_box((x, 1.0, 9.5), (5.0, 143.0, 1.0), bevel=0.25))
    boundary = bf.finish('B55_Boundary', g, mat=M['steel'])
    la = Acc('str')
    w, d = T.BLABEL
    la.merge(bm_slab(-14 - w / 2, 69 - d / 2, -14 + w / 2, 69 + d / 2, 10.0, 10.15),
             by_normal(planar('str', 'blabel', -14 - w / 2, 69 - d / 2, -14 + w / 2, 69 + d / 2), solid('str', 'swhite'), solid('str', 'swhite')))
    label = la.finish('B55_Label', g, mat=M['strips'])
    return dict(g=g, lens=lens, glass=glass, body=body, feet=feet, boundary=boundary, label=label)


# Poses and cameras ---------------------------------------------------------------------------------------

def apply_pose(ms_by_clip):
    """Set every registered channel to its value at the given time (an int sets every clip to that ms)."""
    for clip, c in K.S['clips'].items():
        ms = ms_by_clip if isinstance(ms_by_clip, (int, float)) else ms_by_clip.get(clip, 0)
        for target, bone, path, index, fn, dur in c['channels']:
            holder = target.pose.bones[bone] if bone else target
            v = fn(min(ms, dur))
            if index is None:
                setattr(holder, path, v)
            else:
                getattr(holder, path)[index] = v
    bpy.context.view_layer.update()


SHOTS = []


def mesh_points(objs):
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in objs:
        if o.type != 'MESH':
            continue
        ev = o.evaluated_get(dg)
        me = ev.to_mesh()
        pts += [ev.matrix_world @ v.co for v in me.vertices]
        ev.to_mesh_clear()
    return pts


def shot(name, parent, target_local_mm=None, az=0.0, el=45.0, fw=200.0, fh=112.5, direction=None, fit=None, fill=0.9, note=''):
    """Camera empty plus target empty. Either frame fw x fh mm around a target in the parent's frame (close-ups),
    or fit=objects: target = centre of their bounding box, distance so every vertex lands inside fill of the 16:9
    frame at 55 deg vertical FOV. The parent is evaluated in the current (end) pose."""
    M = parent.matrix_world
    if direction is None:
        a, e = RAD(az), RAD(el)
        direction = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    direction = direction.normalized()
    if fit:
        pts = mesh_points(fit)
        lo = Vector([min(p[i] for p in pts) for i in range(3)])
        hi = Vector([max(p[i] for p in pts) for i in range(3)])
        tgt = (lo + hi) / 2
        fwd = -direction
        right = fwd.cross(Vector((0, 0, 1))).normalized()
        up = right.cross(fwd)
        def dist(tgt):
            return max(max(abs((p - tgt).dot(right)) / (TAN * ASPECT * fill), abs((p - tgt).dot(up)) / (TAN * fill)) - (p - tgt).dot(fwd)
                       for p in pts)
        for _ in range(8):   # perspective makes the near side larger: re-centre the projected extents
            d = dist(tgt)
            xs = [(p - tgt).dot(right) / (d + (p - tgt).dot(fwd)) for p in pts]
            ys = [(p - tgt).dot(up) / (d + (p - tgt).dot(fwd)) for p in pts]
            tgt = tgt + right * ((max(xs) + min(xs)) / 2 * d) + up * ((max(ys) + min(ys)) / 2 * d)
        d = dist(tgt) / F
        fw, fh = 2 * d * TAN * ASPECT, 2 * d * TAN
    else:
        d = max(fh / 2 / TAN, fw / 2 / (TAN * ASPECT))
        tgt = M @ K.mm(target_local_mm)
    cam = tgt + direction * K.mm(d)
    inv = M.inverted()
    for nm, p in ((name, inv @ cam), (name + '_t', inv @ tgt)):
        e = bpy.data.objects.new(nm, None)
        e.empty_display_size = K.mm(6)
        e.location = p
        K.link(e, parent)
    SHOTS.append({'cam': name, 'parent': parent.name, 'frame_mm': [round(fw, 1), round(fh, 1)], 'distance_mm': round(d, 1), 'note': note})


def place_cameras(b51, b52, b53, b54, b55, root):
    meshes = lambda g: [o for o in g.children_recursive if o.type == 'MESH']
    shot('CAM_B5_s01', root, az=0, el=40, fit=meshes(root), fill=0.94, note='whole desk, rest pose')
    shot('CAM_B54_s01', b54['g'], az=0, el=66, fit=meshes(b54['g']) + meshes(b55['g']), fill=0.94, note='three strips at rest and the sample boundary')
    end = {'DrawHR': D_DRAW, 'RevealRequest': D_REVEAL, 'WakeTerminal': D_WAKE}
    apply_pose(end)
    shot('CAM_B5_s02', root, az=-10, el=56, fit=meshes(b51['g']) + meshes(b52['g']) + meshes(b53['g']), fill=0.94,
         note='three sources, all clips at their end')
    shot('CAM_B51_s01', b51['g'], az=-35, el=35, fit=meshes(b51['g']), fill=0.92, note='HR folder open, strap released')
    sy = 148.5
    shot('CAM_B51_s02', b51['sheet'], (0, sy - 66.0, 0.4), 0, 78, 225, 126.6, note='AC-03 title, identity and table')
    r0 = T.ac03_row_centre(0)
    shot('CAM_B51_s03', b51['sheet'], (86.0 - 105, sy - r0, 0.4), 0, 76, 150, 84.4, note='EMP-014 row, ID to 21 September 2026')
    shot('CAM_B52_s01', b52['g'], az=-30, el=48, fit=[b52['tray'], b52['divider'], b52['card']], fill=0.92, note='tray open, AC-01 on the divider, empty compartment')
    cy = T.ac01_clause_centre(2)
    shot('CAM_B52_s02', b52['divider'], (93.0 - 105, 152 - cy, Z_LID + 2.25), 0, 74, 200, 112.5, note='AC-01 item 3, 1x24 jam')
    shot('CAM_B52_s03', b52['g'], (0, -95, 2.3), 0, 64, 240, 135, note='MENUNGGU KONFIRMASI card in the open tray')
    nrm = (b53['lid'].matrix_world.to_3x3() @ Vector((0, -1, 0))).normalized()
    shot('CAM_B53_s01', b53['lid'], (0, -1.1, (SCREEN_Z0 + SCREEN_Z1) / 2), fw=300, fh=190, direction=nrm, note='screen square on, AC-02 list')
    rc = (T.scr_row_centre(0) + T.scr_row_centre(2)) / 2
    shot('CAM_B53_s02', b53['lid'], (101.0 - 143, -1.1, SCREEN_Z1 - rc), fw=190, fh=107, direction=nrm, note='Dosen-014 to Staf-031, Status daftar')
    shot('CAM_B53_s03', b53['g'], az=-30, el=30, fit=meshes(b53['g']), fill=0.92, note='whole terminal, three quarter')
    b55['lens'].location = K.mm((LENS_X[0], 0, LENS_Z))
    for k, s in enumerate(b54['strips']):
        s.location.x = K.mm(X_ALIGN)
    bpy.context.view_layer.update()
    shot('CAM_B55_s01', b55['lens'], (0, 0, Z_STRIP + 1.0 - LENS_Z), 0, 64, 340, 191, note='record column under the lens, align 1, lens 1 (EMP-014)')
    b55['lens'].location = K.mm((LENS_PARK, 0, LENS_Z))
    for k, s in enumerate(b54['strips']):
        s.location.x = K.mm(X_REST[k])
    apply_pose(0)


# Build ---------------------------------------------------------------------------------------------------

def build():
    root = K.setup('B5', F)
    M = mats()
    b51 = build_b51(root, M)
    b52 = build_b52(root, M)
    b53 = build_b53(root, M)
    b54 = build_b54(root, M)
    b55 = build_b55(root, M)
    clips_b51(b51)
    clips_b52(b52)
    clips_b53(b53)
    bpy.context.view_layer.update()
    guard_strap(b51)
    place_cameras(b51, b52, b53, b54, b55, root)
    register(b51, b52, b53, b54, b55)
    K.export('B5')


def register(b51, b52, b53, b54, b55):
    w = K.world_pivot
    u = lambda mm: round(mm * F, 4)
    K.S['notes'] = {
        'orientation': 'glTF +Y up, front +Z. Desk plane y = 0. Back row from -X: HR folder B51, tray B52, terminal B53; front row: board B54 with lens B55.',
        'scale': 'Real millimetres times 0.002.',
        'cameras': SHOTS,
        'camera_rule': 'CAM_<id>_sNN is the camera position, CAM_<id>_sNN_t the look target. Distance fills the listed frame on 16:9 at 55 deg vertical FOV. Shots parented to a moving part are correct at the end of that clip (or at align 1, lens 1 for B55).',
        'B52_form': 'B52_Form is exported at scale 0.001 because paket 1 has no revocation form; set its scale to 1 only when a packet provides one. Parameter proposal: form 0 or 1.',
        'B54_align': {'param': 'align 0..1', 'nodes': {f'B54_Strip{k}': {'rest_x_mm': X_REST[k], 'aligned_x_mm': X_ALIGN, 'travel_mm': X_ALIGN - X_REST[k], 'travel_units': u(X_ALIGN - X_REST[k])} for k in range(3)},
                      'axis': 'node local X (parent B54, board centre)', 'stagger': 'progress_k = smoothstep(clamp((align - 0.2 k) / 0.6, 0, 1)); 520 ms for align 0 -> 1'},
        'B55_lens': {'param': 'lens 0 (parked) or 1, 2, 3 (record EMP-014, EMP-022, EMP-031); fractional values interpolate x linearly between neighbours',
                     'x_mm': {str(i): x for i, x in enumerate([LENS_PARK] + LENS_X)},
                     'x_units': {str(i): u(x) for i, x in enumerate([LENS_PARK] + LENS_X)},
                     'axis': 'node local X (parent B55 = board centre); y and z stay fixed', 'record_pitch_mm': T.STRIP_CELL},
    }
    K.register('B51', engine='GLB', clip='DrawHR', durationMs=D_DRAW, targetNode='B51_Sheet0',
               nodes={'B51_Cover': {'pivot': w(b51['cover']), 'axis': [0, 0, -1], 'motion': f'opens {COVER_OPEN:.0f} deg about the left edge, 120-420 ms'},
                      'B51_Sheet0': {'pivot': w(b51['sheet']), 'motion': f'slides {SHEET0_SLIDE:.0f} mm toward +Z with a 4 mm arc, 300-650 ms'},
                      'B51_StrapB_Rig': {'pivot': w(b51['arm']), 'bones': b51['bones'], 'motion': f'slides {STRAP_SLIDE:.0f} mm +X 0-120 ms, lies flat beside the folder 120-180 ms'},
                      'B51_Back': {'pivot': w(b51['back']), 'motion': 'static'}},
               note='End: cover open to the left, strap on the desk at the right, AC-03 sheet pulled toward the reader.')
    K.register('B52', engine='GLB', clip='RevealRequest', durationMs=D_REVEAL, targetNode='B52_Divider',
               nodes={'B52_Divider': {'pivot': w(b52['divider']), 'motion': f'slides {LID_SLIDE:.0f} mm toward -Z (back), 0-460 ms'},
                      'B52_Form': {'pivot': w(b52['form']), 'motion': 'static; exported at scale 0.001 (absent in paket 1)'},
                      'B52_Card': {'pivot': w(b52['card']), 'motion': 'static, MENUNGGU KONFIRMASI'}},
               note='End: front 150 mm of the compartment open; AC-01 stays readable on the divider.')
    K.register('B53', engine='GLB', clip='WakeTerminal', durationMs=D_WAKE, targetNode='B53_Lid',
               nodes={'B53_Lid': {'pivot': w(b53['lid']), 'axis': [1, 0, 0], 'motion': 'lid 80 -> 104 deg to the base (opens 24 deg), 0-540 ms'},
                      'B53_Glare': {'pivot': w(b53['glare']), 'motion': 'reflection band slides 135 mm down the glass and shrinks to 2 %, 60-540 ms'}},
               note='Screen always lit; AC-02 status list, no event log.')
    K.register('B54', engine='RT', track='alignEvidence',
               nodes={f'B54_Strip{k}': {'pivot': w(s), 'axis': [1, 0, 0], 'param': 'align', 'rest_x_mm': X_REST[k], 'aligned_x_mm': X_ALIGN} for k, s in enumerate(b54['strips'])}
               | {'B54_Board': {'pivot': w(b54['board'])}},
               note='See notes.B54_align. Origin of each strip = its left end, mid width, bottom face.')
    K.register('B55', engine='RT', track='inspectEvidence',
               nodes={'B55_Lens': {'pivot': w(b55['lens']), 'axis': [1, 0, 0], 'param': 'lens'}, 'B55_Boundary': {'pivot': w(b55['boundary'])}},
               note='See notes.B55_lens. Origin of B55_Lens = lens centre, 36 mm above the desk.')


if __name__ == '__main__':
    build()
