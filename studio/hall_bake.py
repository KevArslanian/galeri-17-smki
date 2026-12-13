"""Hall surfaces for world/hall.js: one bookshelf module and one wall concrete tile, baked in Cycles into models/HW.glb.

Run: /Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python studio/hall_bake.py
Writes models/HW.glb, the WebP sources in studio/tex/hall/, and review renders in qa/review/hall_bake_*.png.

Shelf: real books (height, thickness, lean, lying stacks, gaps, spine bands and labels) between boards, in the frame of one
shelf panel in hall.js (box 2.22 x 3.54 x 0.32, centre z -13.83, so the front plane is z +0.16 and the bay wall z -0.13).
Colour x AO, tangent normal and roughness are baked onto the front plane: that flat panel is the far version. The same book
mesh, UV-projected from the front into that texture, is the near version, so swapping between them changes depth, not colour.
Wall: a 1.26 x 1.936 m formwork panel (joint on the tile edge, 2 x 3 tie holes, blowholes). Heights are periodic noise, the
mesh overlaps its neighbours, so AO and normals are continuous across the tile edge and the texture repeats without a seam.

Images are stored bottom row first: with three's flipY=false they land the right way up on BoxGeometry (v up), and the
OpenGL-convention normal maps need no sign flip. Mesh axes in the GLB are three.js axes (y up)."""
import bpy, numpy as np, json, struct, math, random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEX = ROOT / 'studio/tex/hall'
REVIEW = ROOT / 'qa/review'
TEX.mkdir(parents=True, exist_ok=True)

W, H, FRONT, BACK = 2.22, 3.54, .16, -.13
ROW0, STEP, CLEAR = -1.78, .295, .268
SIDE, MID = 1.085, .02
SHELF_PX = (1024, 1632)
TILE, STONE_PX = (1.26, 1.936), (1344, 2048)
# The canvas palette of the old shelves, plus its label cream and ink.
PALETTE = ['#88877a', '#5e625c', '#292d30', '#d4c8ac', '#4a4b46', '#434642', '#adac9b', '#283b3c', '#a44b26']
CREAM, INK, BACKING, BOARD, DIVIDER = '#ded6c8', '#191e1f', '#0d1113', '#181e22', '#101517'
rng = random.Random(17)


def srgb(h):
    return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]


def lin(c):
    c = np.asarray(c, np.float32)
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)


def enc(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)


# ---------------------------------------------------------------- shelf module geometry (three.js axes)
class Geo:
    """Polygons with per-face colour, roughness and smooth flag; faces that share vertex indices shade smoothly."""
    def __init__(s):
        s.v, s.f, s.col, s.rough, s.suv, s.smooth = [], [], [], [], [], []

    def face(s, idx, col, rough, suv=None, smooth=False):
        s.f.append(tuple(idx))
        s.col.append(col)
        s.rough.append(rough)
        s.suv.append(suv or [(NS - .5) / NS, .5] * len(idx))
        s.smooth.append(smooth)

    def quad(s, pts, col, rough, suv=None):
        i = len(s.v)
        s.v += pts
        s.face(range(i, i + len(pts)), col, rough, suv)


NS = 8  # spine styles in the atlas; the last column is blank


def box(g, x0, x1, y0, y1, z0, z1, col, rough, faces='tbfrl'):
    P = lambda x, y, z: (x, y, z)
    if 'f' in faces: g.quad([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], col, rough)
    if 't' in faces: g.quad([P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)], col, rough)
    if 'b' in faces: g.quad([P(x0, y0, z1), P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1)], col, rough)
    if 'r' in faces: g.quad([P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1)], col, rough)
    if 'l' in faces: g.quad([P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0), P(x0, y0, z0)], col, rough)


def book(g, x, y, z, t, h, d, angle, col, rough, style, bottom):
    """Book with its spine on z=0 of its own frame, pivoting on its bottom-left edge; angle > 0 leans the top left."""
    c, s = math.cos(angle), math.sin(angle)
    P = lambda a, b, e: (x + a * c - b * s, y + a * s + b * c, z + e)
    # Rounded spine: three strips sharing vertices, so the shading (and the baked normal) curves across the spine.
    xs, e = (0, .22 * t, .78 * t, t), .12 * t
    zs = (-e, 0, 0, -e)
    i = len(g.v)
    g.v += [P(a, b, q) for b in (0, h) for a, q in zip(xs, zs)]
    u = lambda a: (style + 1 / 64 + 62 / 64 * a / t) / NS  # stays half a texel inside the atlas column
    for k in range(3):
        g.face((i + k, i + k + 1, i + k + 5, i + k + 4), col, rough, [u(xs[k]), 0, u(xs[k + 1]), 0, u(xs[k + 1]), 1, u(xs[k]), 1], True)
    rim = lambda b: [P(a, b, q) for a, q in zip(xs, zs)]
    g.quad(rim(h) + [P(t, h, -d), P(0, h, -d)], col, rough)
    g.quad([P(t, 0, -e), P(t, 0, -d), P(t, h, -d), P(t, h, -e)], col, rough)
    g.quad([P(0, 0, -e), P(0, h, -e), P(0, h, -d), P(0, 0, -d)], col, rough)
    if bottom:
        g.quad([P(0, 0, -d), P(t, 0, -d)] + rim(0)[::-1], col, rough)


KINDS = {  # thickness, height, depth, roughness, styles
    'binder': ((.048, .072), (.232, .25), (.25, .28), .42, (0, 1, 5)),
    'hard': ((.022, .046), (.19, .245), (.17, .24), .6, (2, 3, 6)),
    'paper': ((.012, .026), (.155, .2), (.12, .18), .74, (4, 6, 7)),
}


def pick_colour():
    c = np.array(srgb(rng.choice(PALETTE)))
    return (lin(np.clip(c * rng.uniform(.92, 1.07), 0, 1))).tolist()


def jitter(c, k=.04):
    return (np.array(c) * rng.uniform(1 - k, 1 + k)).tolist()


def fill(g, x0, x1, yb):
    x, prev, stacked, n, thin = x0 + rng.uniform(0, .012), None, False, 0, False
    while x1 - x > .03:
        if not stacked and rng.random() < .1 and x1 - x > .32:
            stacked = True
            L, yy, col = rng.uniform(.19, .25), yb, pick_colour()
            for k in range(rng.randint(2, 5)):
                t, l = rng.uniform(.022, .045), L * rng.uniform(.88, 1)
                if yy + t - yb > CLEAR - .01: break
                book(g, x + l + rng.uniform(0, .015), yy, FRONT - .008 - rng.uniform(0, .02), t, l, rng.uniform(.15, .22),
                     math.pi / 2, jitter(col, .12), .6, rng.choice((2, 3, 6)), True)
                yy += t
                n += 1
            x += L + .02 + rng.uniform(0, .03)
            prev = None
            continue
        kind = 'paper' if thin else rng.choices(list(KINDS), (1, 1.6, .9))[0]
        (t0, t1), (h0, h1), (d0, d1), rough, styles = KINDS[kind]
        t, h, d, col, style = rng.uniform(t0, t1), rng.uniform(h0, h1), rng.uniform(d0, d1), pick_colour(), rng.choice(styles)
        placed = n
        for k in range(rng.randint(3, 9) if kind != 'paper' else rng.randint(2, 6)):
            bt, bh = t * rng.uniform(.9, 1.1), min(h * rng.uniform(.96, 1.03), CLEAR - .012)
            zf = FRONT - .006 - (rng.uniform(.015, .04) if rng.random() < .08 else rng.uniform(0, .008))
            bd = min(d * rng.uniform(.95, 1.04), zf - BACK - .006)
            if prev and rng.random() < .07 and x1 - x > .1:
                # A gap, then a book leaning left onto the last upright: it rests on its bottom-left edge.
                a = math.radians(rng.uniform(7, 19))
                px, ph = prev
                bx = px + min(ph * math.tan(a), bh * math.sin(a)) + .002
                if bx + bt * math.cos(a) > x1 - .004 or bh * math.cos(a) + bt * math.sin(a) > CLEAR - .006: break
                book(g, bx, yb, zf, bt, bh, bd, a, jitter(col), rough, style, True)
                x, prev, n = bx + bt * math.cos(a) + rng.uniform(.03, .09), None, n + 1
                break
            if x + bt > x1 - .002: break
            book(g, x, yb, zf, bt, bh, bd, 0, jitter(col), rough, style, False)
            prev, n = (x + bt, bh), n + 1
            x += bt + (rng.uniform(0, .003) if rng.random() < .85 else rng.uniform(.004, .012))
        if placed == n:
            # Nothing of that kind fits the space left: finish the row with thin books before giving up.
            if thin: break
            thin = True
            continue
        if rng.random() < .14: x, prev = x + rng.uniform(.01, .045), None
    # A row that ends in open space gets one book leaning on its last upright, like a hand left it there.
    if prev and x1 - prev[0] > .06:
        a, bt, bh = math.radians(rng.uniform(9, 22)), rng.uniform(.02, .04), rng.uniform(.18, .235)
        px, ph = prev
        bx = px + min(ph * math.tan(a), bh * math.sin(a)) + .002
        if bx + bt * math.cos(a) < x1 - .004:
            book(g, bx, yb, FRONT - .008, bt, bh, rng.uniform(.16, .22), a, pick_colour(), .6, rng.choice((2, 3)), True)
            n += 1
    return n


def module():
    g = Geo()
    back, board, div = lin(srgb(BACKING)).tolist(), lin(srgb(BOARD)).tolist(), lin(srgb(DIVIDER)).tolist()
    g.quad([(-W / 2, -H / 2, BACK + .004), (W / 2, -H / 2, BACK + .004), (W / 2, H / 2, BACK + .004), (-W / 2, H / 2, BACK + .004)], back, .7)
    box(g, -W / 2, -SIDE, -H / 2, H / 2, BACK, FRONT, div, .45, 'rf')
    box(g, SIDE, W / 2, -H / 2, H / 2, BACK, FRONT, div, .45, 'lf')
    box(g, -MID, MID, -H / 2, H / 2, BACK, FRONT, div, .45, 'rlf')
    # Boards sit 1.5 mm inside hall.js's black board lips, so the two never share a surface.
    for j in range(13):
        y = ROW0 + j * STEP
        box(g, -SIDE, SIDE, y - .012, y + .012, BACK, FRONT, board, .5, 'tbf')
    books = sum(fill(g, a, b, ROW0 + j * STEP + .0135) for j in range(12) for a, b in ((-SIDE, -MID), (MID, SIDE)))
    return g, books


def occluders():
    """hall.js parts in front of the panel (board lips, posts): they shade the books but are not part of the texture."""
    g, k = Geo(), lin(srgb(BOARD)).tolist()
    for j in range(13):
        y = ROW0 + j * STEP
        box(g, -1.145, 1.145, y - .0135, y + .0135, .136, .234, k, .35)
    for x in (-1.11, 0, 1.11):
        box(g, x - .027, x + .027, -1.815, 1.815, FRONT, .32, k, .35)
    return g


# ---------------------------------------------------------------- spine atlas
def atlas():
    w, h = 32, 256
    A = np.zeros((h, NS * w, 4), np.float32)  # row 0 = bottom of the spine
    U, V = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h)
    cream, ink, rust, band = srgb(CREAM), srgb(INK), srgb(PALETTE[8]), srgb(PALETTE[6])

    def paint(s, mask, col, a=1.):
        cell = A[:, s * w:(s + 1) * w]
        m = mask.astype(np.float32) * a
        cell[..., :3] = cell[..., :3] * (1 - m[..., None]) + np.array(col) * m[..., None]
        cell[..., 3] = np.maximum(cell[..., 3], m)

    R = lambda u0, u1, v0, v1: (U >= u0) & (U < u1) & (V >= v0) & (V < v1)
    E = lambda v, ru, rv: ((U - .5) / ru) ** 2 + ((V - v) / rv) ** 2 < 1
    # 0 binder: label window with typed lines, finger hole
    paint(0, R(.13, .87, .6, .85), cream)
    for v, l in ((.79, .76), (.735, .66), (.68, .7)): paint(0, R(.22, l, v, v + .018), ink, .85)
    paint(0, E(.19, .3, .075), band, .9)
    paint(0, E(.19, .22, .055), ink)
    # 1 binder: low label, rust index tab
    paint(1, R(.13, .87, .42, .62), cream)
    paint(1, R(.22, .72, .55, .568), ink, .85)
    paint(1, R(.22, .55, .48, .496), ink, .8)
    paint(1, R(.3, .7, .87, .925), rust)
    # 2 hardcover: twin bands top and bottom, dark title panel
    for v in (.05, .075, .91, .935): paint(2, R(0, 1, v, v + .011), band, .9)
    paint(2, R(.12, .88, .6, .8), ink, .6)
    paint(2, R(.3, .7, .69, .705), cream, .9)
    # 3 hardcover: the old canvas label (cream band with an ink line), one band low
    paint(3, R(.1, .9, .64, .755), cream, .85)
    paint(3, R(.2, .8, .69, .705), ink, .8)
    paint(3, R(0, 1, .1, .115), band, .8)
    # 4 paperback: title running up the spine, publisher mark
    paint(4, R(.42, .58, .3, .86), cream, .75)
    paint(4, R(.3, .7, .07, .12), cream, .8)
    # 5 archive box: big label, pull hole
    paint(5, R(.1, .9, .5, .9), cream)
    paint(5, R(.25, .75, .8, .83), ink, .85)
    paint(5, R(.25, .6, .74, .765), ink, .7)
    paint(5, E(.25, .32, .05), ink)
    # 6 plain with a thin band
    paint(6, R(0, 1, .86, .875), band, .7)
    return A


# ---------------------------------------------------------------- Blender helpers
def mesh_obj(name, verts, faces, smooth=False):
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(verts))
    me.vertices.foreach_set('co', np.asarray(verts, np.float32).ravel())
    n = len(faces)
    if isinstance(faces, np.ndarray):
        loops, sizes = faces.ravel(), np.full(n, faces.shape[1])
    else:
        loops, sizes = np.fromiter((i for f in faces for i in f), np.int32), np.array([len(f) for f in faces])
    me.loops.add(len(loops))
    me.loops.foreach_set('vertex_index', loops.astype(np.int32))
    me.polygons.add(n)
    me.polygons.foreach_set('loop_start', np.concatenate([[0], np.cumsum(sizes)[:-1]]).astype(np.int32))
    me.update(calc_edges=True)
    me.polygons.foreach_set('use_smooth', np.broadcast_to(np.asarray(smooth, bool), n).copy())
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def to_blender(v):
    v = np.asarray(v, np.float32)
    return np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)


def socket(sockets, ident):
    return next(s for s in sockets if s.identifier == ident)


def geo_obj(name, g, atlas_img=None):
    ob = mesh_obj(name, to_blender(g.v), g.f, g.smooth)
    me = ob.data
    a = me.attributes.new('col', 'FLOAT_COLOR', 'FACE')
    a.data.foreach_set('color', np.hstack([np.asarray(g.col, np.float32), np.ones((len(g.col), 1), np.float32)]).ravel())
    me.attributes.new('rough', 'FLOAT', 'FACE').data.foreach_set('value', np.asarray(g.rough, np.float32))
    me.uv_layers.new(name='spine').data.foreach_set('uv', np.concatenate([np.asarray(x, np.float32) for x in g.suv]))
    m = material(name)
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    col = nt.nodes.new('ShaderNodeAttribute'); col.attribute_name = 'col'
    rough = nt.nodes.new('ShaderNodeAttribute'); rough.attribute_name = 'rough'
    nt.links.new(rough.outputs['Fac'], bsdf.inputs['Roughness'])
    if atlas_img:
        uv = nt.nodes.new('ShaderNodeUVMap'); uv.uv_map = 'spine'
        tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = atlas_img
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
        nt.links.new(uv.outputs['UV'], tex.inputs['Vector'])
        nt.links.new(tex.outputs['Alpha'], socket(mix.inputs, 'Factor_Float'))
        nt.links.new(col.outputs['Color'], socket(mix.inputs, 'A_Color'))
        nt.links.new(tex.outputs['Color'], socket(mix.inputs, 'B_Color'))
        nt.links.new(socket(mix.outputs, 'Result_Color'), bsdf.inputs['Base Color'])
    else:
        nt.links.new(col.outputs['Color'], bsdf.inputs['Base Color'])
    me.materials.append(m)
    return ob


def material(name):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except AttributeError:
        pass
    return m


def image(name, w, h, data=None, float_buffer=True):
    img = bpy.data.images.new(name, w, h, alpha=True, float_buffer=float_buffer)
    # Set before the pixels: changing the colour space of a generated image regenerates (blanks) it.
    img.colorspace_settings.name = 'Non-Color'
    if data is not None:
        img.pixels.foreach_set(np.ascontiguousarray(data, np.float32).ravel())
    return img


def pixels(img):
    a = np.empty(img.size[0] * img.size[1] * 4, np.float32)
    img.pixels.foreach_get(a)
    return a.reshape(img.size[1], img.size[0], 4)


def bake(target, sources, kind, img, **kw):
    for o in bpy.context.scene.objects: o.select_set(False)
    for o in sources: o.select_set(True)
    target.select_set(True)
    bpy.context.view_layer.objects.active = target
    nt = target.active_material.node_tree
    node = next(n for n in nt.nodes if n.type == 'TEX_IMAGE')
    node.image = img
    nt.nodes.active = node
    bpy.ops.object.bake(type=kind, use_selected_to_active=True, use_clear=True, margin=0, target='IMAGE_TEXTURES', **kw)
    return pixels(img)


def down2(a):
    h, w = a.shape[0] // 2, a.shape[1] // 2
    return a[:h * 2, :w * 2].reshape(h, 2, w, 2, -1).mean((1, 3))


def save_webp(name, rgb, quality):
    """rgb: rows bottom-up as Blender holds them, values already in the stored encoding. Written top row = v 0."""
    h, w = rgb.shape[:2]
    img = image(name, w, h, np.dstack([rgb[::-1], np.ones((h, w))]), float_buffer=False)
    img.file_format = 'WEBP'
    img.filepath_raw = str(TEX / (name + '.webp'))
    img.save(quality=quality)
    return (TEX / (name + '.webp')).read_bytes()


def save_png(path, rgb):
    h, w = rgb.shape[:2]
    img = image(Path(path).stem, w, h, np.dstack([rgb, np.ones((h, w))]), float_buffer=False)
    img.file_format = 'PNG'
    img.filepath_raw = str(path)
    img.save()


def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    p = bpy.context.preferences.addons['cycles'].preferences
    try:
        p.compute_device_type = 'METAL'
        p.get_devices()
        for d in p.devices: d.use = True
        sc.cycles.device = 'GPU'
    except TypeError:
        sc.cycles.device = 'CPU'
    sc.world = bpy.data.worlds.new('w')
    return sc


def sky(sc, v):
    sc.world.color = (v, v, v)
    nt = sc.world.node_tree
    if nt:
        next(n for n in nt.nodes if n.type == 'BACKGROUND').inputs['Color'].default_value = (v, v, v, 1)


# ---------------------------------------------------------------- shelf bake
def shelf(sc):
    g, books = module()
    A = atlas()
    atlas_img = image('spine_atlas', A.shape[1], A.shape[0], np.dstack([lin(A[..., :3]), A[..., 3:]]))
    src = geo_obj('module', g, atlas_img)
    occ = geo_obj('lips', occluders())
    # Target: the panel's front plane, u along x and v along y (three axes), so it is the front face of a BoxGeometry.
    tgt = mesh_obj('panel', to_blender([(-W / 2, -H / 2, FRONT), (W / 2, -H / 2, FRONT), (W / 2, H / 2, FRONT), (-W / 2, H / 2, FRONT)]), [(0, 1, 2, 3)])
    tgt.data.uv_layers.new(name='uv').data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1])
    m = material('panel'); m.node_tree.nodes.new('ShaderNodeTexImage'); tgt.data.materials.append(m)
    tgt.visible_camera = tgt.visible_diffuse = tgt.visible_glossy = tgt.visible_shadow = tgt.visible_transmission = False
    w, h = SHELF_PX[0] * 2, SHELF_PX[1] * 2
    ray = dict(cage_extrusion=.02, max_ray_distance=FRONT - BACK + .05)
    sc.world.light_settings.distance = .16
    sc.cycles.samples = 4
    albedo = bake(tgt, [src], 'DIFFUSE', image('s_alb', w, h), pass_filter={'COLOR'}, **ray)
    nrm = bake(tgt, [src], 'NORMAL', image('s_nrm', w, h), normal_space='TANGENT', **ray)
    rough = bake(tgt, [src], 'ROUGHNESS', image('s_rgh', w, h), **ray)
    sc.cycles.samples = 160
    ao = bake(tgt, [src], 'AO', image('s_ao', w, h), **ray)
    albedo, nrm, rough, ao = down2(albedo), down2(nrm), down2(rough), down2(ao)
    n = nrm[..., :3] * 2 - 1
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    files = {
        'shelf_col': save_webp('shelf_col', enc(albedo[..., :3] * ao[..., :1]), 88),
        'shelf_nrm': save_webp('shelf_nrm', n * .5 + .5, 90),
        'shelf_rgh': save_webp('shelf_rgh', np.repeat(rough[..., :1], 3, 2), 80),
    }
    print('SHELF books', books, 'faces', len(g.f), 'ao mean', float(ao[..., 0].mean()))
    return g, files, (src, occ, tgt)


# ---------------------------------------------------------------- wall concrete
def noise(shape, scale, seed, aniso=(1, 1)):
    """Periodic noise: white noise low-passed in frequency space, so it wraps exactly at the tile edge."""
    r = np.random.default_rng(seed)
    f = np.fft.fft2(r.standard_normal(shape))
    fy, fx = np.meshgrid(np.fft.fftfreq(shape[0]) * shape[0], np.fft.fftfreq(shape[1]) * shape[1], indexing='ij')
    k = np.sqrt((fx * aniso[0] / TILE[0]) ** 2 + (fy * aniso[1] / TILE[1]) ** 2)
    a = np.real(np.fft.ifft2(f * np.exp(-(k * scale) ** 2)))
    return (a - a.mean()) / (a.std() + 1e-9)


def concrete():
    h, w = STONE_PX[1], STONE_PX[0]
    X, Y = np.meshgrid((np.arange(w) + .5) / w * TILE[0], (np.arange(h) + .5) / h * TILE[1])
    r = np.random.default_rng(1717)
    height = .0007 * noise((h, w), .25, 1) + .00012 * noise((h, w), .02, 2) + .00005 * noise((h, w), .004, 3)
    rough = .86 + .03 * noise((h, w), .05, 4) + .02 * noise((h, w), .006, 5)
    tone = 1 + .03 * noise((h, w), .2, 6) + .03 * noise((h, w), .04, 7) + .018 * noise((h, w), .003, 8)
    grain = noise((h, w), .004, 11, aniso=(25, 1))  # plywood grain printed by the formwork, long across the panel
    tone += .014 * grain
    height += .00004 * grain
    streak = np.clip(noise((h, w), .02, 9, aniso=(1, 40)), 0, None)  # vertical run-off marks, as on the old canvas
    tone -= .03 * streak
    rough -= .03 * streak
    # Chamfer-strip joint on the tile edge: a shallow V, so any residual seam reads as the joint it already is.
    d = np.minimum(np.minimum(X, TILE[0] - X), np.minimum(Y, TILE[1] - Y))
    joint = np.clip(1 - d / .007, 0, 1)
    height -= .004 * joint
    tone -= .06 * joint + .03 * np.clip(1 - d / .04, 0, 1)  # release agent and laitance gather along the form edge
    # Form-tie holes, 2 x 3 like the old canvas: cone down to a recessed grey plug.
    grit = .62 + .03 * noise((h, w), .002, 10)
    for cx in (.19, TILE[0] - .19):
        for cy in (.2, TILE[1] / 2, TILE[1] - .2):
            rr = np.hypot(X - cx, Y - cy)
            height -= .014 * np.clip((.013 - rr) / .004, 0, 1)
            tone = np.where(rr < .009, grit, tone)
            rough = np.where(rr < .009, .74, rough)
    # Blowholes: small hemispherical pits from trapped air.
    px, py = w / TILE[0], h / TILE[1]
    for _ in range(420):
        cx, cy, rad = r.uniform(0, TILE[0]), r.uniform(0, TILE[1]), r.uniform(.0007, .0036) * (1 + 2 * (r.random() < .06))
        rows = np.arange(int(cy * py) - int(rad * py) - 2, int(cy * py) + int(rad * py) + 3)
        cols = np.arange(int(cx * px) - int(rad * px) - 2, int(cx * px) + int(rad * px) + 3)
        q = 1 - (((cols + .5) / px - cx)[None, :] ** 2 + ((rows + .5) / py - cy)[:, None] ** 2) / rad ** 2
        at = np.ix_(rows % h, cols % w)  # wrap, so a pit on the edge continues on the opposite side
        height[at] -= np.sqrt(np.clip(q, 0, 1)) * rad * .8
        tone[at] -= .12 * (q > 0)
        rough[at] += .08 * (q > 0)
    base = lin(srgb('#bdbab4'))
    albedo = np.clip(tone, .3, 1.2)[..., None] * base
    return height, albedo, np.clip(rough, .55, 1)


def stone(sc):
    height, albedo, rough = concrete()
    h, w = height.shape
    M = 40  # overlap with the neighbouring tiles, wider than any AO ray
    hp = np.pad(height, M, mode='wrap')
    ys, xs = np.meshgrid((np.arange(-M, h + M) + .5) / h * TILE[1], (np.arange(-M, w + M) + .5) / w * TILE[0], indexing='ij')
    verts = np.stack([xs, ys, hp], 2).reshape(-1, 3)
    W2 = w + 2 * M
    i = (np.arange(h + 2 * M - 1)[:, None] * W2 + np.arange(W2 - 1)[None, :]).ravel()
    faces = np.stack([i, i + 1, i + 1 + W2, i + W2], 1)
    src = mesh_obj('concrete', verts, faces, smooth=True)
    tgt = mesh_obj('tile', [(0, 0, 0), (TILE[0], 0, 0), (TILE[0], TILE[1], 0), (0, TILE[1], 0)], [(0, 1, 2, 3)])
    tgt.data.uv_layers.new(name='uv').data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1])
    m = material('tile'); m.node_tree.nodes.new('ShaderNodeTexImage'); tgt.data.materials.append(m)
    tgt.visible_camera = tgt.visible_diffuse = tgt.visible_glossy = tgt.visible_shadow = tgt.visible_transmission = False
    ray = dict(cage_extrusion=.01, max_ray_distance=.05)
    sc.world.light_settings.distance = .03
    sc.cycles.samples = 4
    nrm = bake(tgt, [src], 'NORMAL', image('c_nrm', w, h), normal_space='TANGENT', **ray)
    sc.cycles.samples = 128
    ao = bake(tgt, [src], 'AO', image('c_ao', w, h), **ray)
    n = nrm[..., :3] * 2 - 1
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    col = enc(albedo * ao[..., :1])
    files = {
        'stone_col': save_webp('stone_col', col, 84),
        'stone_nrm': save_webp('stone_nrm', n * .5 + .5, 88),
        'stone_rgh': save_webp('stone_rgh', np.repeat(rough[..., None], 3, 2), 78),
    }
    # 2 x 2 repeat of the colour and of a raking-light shade from the normal map, to check the seam by eye.
    shade = np.clip(n @ np.array([-.6, .45, .66]) / np.linalg.norm([-.6, .45, .66]), 0, 1)[..., None] * col
    save_png(REVIEW / 'hall_bake_stone_tile.png', np.concatenate([np.tile(col[::2, ::2], (2, 2, 1)), np.tile(shade[::2, ::2], (2, 2, 1))], 1))
    print('STONE ao mean', float(ao[..., 0].mean()), 'albedo mean', float(enc(albedo).mean()))
    bpy.data.objects.remove(src)
    return files


# ---------------------------------------------------------------- GLB
def write_glb(path, g, files):
    blob, views, accs = bytearray(), [], []

    def view(data):
        while len(blob) % 4: blob.append(0)
        views.append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(data)})
        blob.extend(data)
        return len(views) - 1

    def acc(a, kind):
        a = np.ascontiguousarray(a)
        d = {'bufferView': view(a.tobytes()), 'componentType': {np.dtype('float32'): 5126, np.dtype('uint16'): 5123, np.dtype('uint32'): 5125}[a.dtype],
             'count': len(a), 'type': kind}
        if kind == 'VEC3' and a.dtype == np.float32: d.update(min=a.min(0).tolist(), max=a.max(0).tolist())
        accs.append(d)
        return len(accs) - 1

    def prim(v, f, uv):
        v = np.asarray(v, np.float32)
        tri = np.asarray([(q[0], q[k], q[k + 1]) for q in f for k in range(1, len(q) - 1)], np.uint32)
        p0, p1, p2 = v[tri[:, 0]], v[tri[:, 1]], v[tri[:, 2]]
        fn = np.cross(p1 - p0, p2 - p0)
        nrm = np.zeros_like(v)
        for k in range(3): np.add.at(nrm, tri[:, k], fn)
        nrm /= np.linalg.norm(nrm, axis=1, keepdims=True)
        idx = tri.ravel().astype(np.uint16 if len(v) < 65536 else np.uint32)
        return {'attributes': {'POSITION': acc(v, 'VEC3'), 'NORMAL': acc(nrm.astype(np.float32), 'VEC3'),
                               'TEXCOORD_0': acc(np.asarray(uv, np.float32), 'VEC2')}, 'indices': acc(idx, 'SCALAR')}

    names = ['shelf_col', 'shelf_nrm', 'shelf_rgh', 'stone_col', 'stone_nrm', 'stone_rgh']
    images = [{'bufferView': view(files[k]), 'mimeType': 'image/webp', 'name': k} for k in names]
    v = np.asarray(g.v, np.float32)
    uv = np.stack([(v[:, 0] + W / 2) / W, (v[:, 1] + H / 2) / H], 1)  # front projection into the panel texture
    tile = [(0, 0, 0), (TILE[0], 0, 0), (TILE[0], TILE[1], 0), (0, TILE[1], 0)]
    mat = lambda name, i: {'name': name, 'pbrMetallicRoughness': {'baseColorTexture': {'index': i}, 'metallicRoughnessTexture': {'index': i + 2},
                                                                   'metallicFactor': 0}, 'normalTexture': {'index': i + 1}}
    doc = {
        'asset': {'version': '2.0', 'generator': 'studio/hall_bake.py'},
        'extensionsUsed': ['EXT_texture_webp'], 'extensionsRequired': ['EXT_texture_webp'],
        'scene': 0, 'scenes': [{'nodes': [0, 1]}],
        'nodes': [{'name': 'module', 'mesh': 0}, {'name': 'stone', 'mesh': 1}],
        'meshes': [{'name': 'module', 'primitives': [{**prim(g.v, g.f, uv), 'material': 0}]},
                   {'name': 'stone', 'primitives': [{**prim(tile, [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)]), 'material': 1}]}],
        'materials': [mat('shelf', 0), mat('stone', 3)],
        'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}],
        'images': images,
        'textures': [{'sampler': 0, 'extensions': {'EXT_texture_webp': {'source': i}}} for i in range(6)],
        'bufferViews': views, 'accessors': accs, 'buffers': [{'byteLength': 0}],
    }
    while len(blob) % 4: blob.append(0)
    doc['buffers'][0]['byteLength'] = len(blob)
    js = json.dumps(doc, separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    out = struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(blob)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(blob), 0x004E4942) + blob
    Path(path).write_bytes(out)
    print('GLB', path, len(out), 'bytes', {k: len(files[k]) for k in names}, 'verts', len(v), 'tris', sum(len(q) - 2 for q in g.f))


# ---------------------------------------------------------------- review renders
def review(sc, objs):
    """Cycles stills of the high-poly module and of the flat baked panel from the same raking camera."""
    src, occ, tgt = objs
    tgt.visible_camera = tgt.visible_diffuse = tgt.visible_glossy = tgt.visible_shadow = True
    m = tgt.active_material
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    for n in list(nt.nodes):
        if n.type == 'TEX_IMAGE': nt.nodes.remove(n)
    def tex(name, cs):
        t = nt.nodes.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(str(TEX / (name + '.webp')))
        t.image.colorspace_settings.name = cs
        return t
    # Stored bottom row first: flip v back for Blender, which reads files top row first.
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value[1] = -1; mp.inputs['Location'].default_value[1] = 1
    tc = nt.nodes.new('ShaderNodeTexCoord')
    nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
    c, n, r = tex('shelf_col', 'sRGB'), tex('shelf_nrm', 'Non-Color'), tex('shelf_rgh', 'Non-Color')
    nm = nt.nodes.new('ShaderNodeNormalMap'); nm.uv_map = 'uv'
    for t in (c, n, r): nt.links.new(mp.outputs['Vector'], t.inputs['Vector'])
    nt.links.new(c.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(r.outputs['Color'], bsdf.inputs['Roughness'])
    nt.links.new(n.outputs['Color'], nm.inputs['Color'])
    nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy = 3.2
    sun.rotation_euler = (math.radians(50), 0, math.radians(35))
    sc.collection.objects.link(sun)
    sky(sc, .35)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    cam.data.lens = 35
    cam.location = (1.35, -2.6, .15)
    d = np.array([.25, 0, .55]) - np.array(cam.location)
    cam.rotation_euler = (math.atan2(math.hypot(d[0], d[1]), -d[2]), 0, math.atan2(d[1], d[0]) - math.pi / 2)
    sc.render.resolution_x, sc.render.resolution_y = 1200, 900
    sc.cycles.samples = 64
    sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
    for name, show in (('hall_bake_module', (src, occ)), ('hall_bake_panel', (tgt, occ))):
        for o in (src, occ, tgt): o.hide_render = o not in show
        sc.render.filepath = str(REVIEW / (name + '.png'))
        bpy.ops.render.render(write_still=True)


sc = setup()
stone_files = stone(sc)
g, shelf_files, objs = shelf(sc)
write_glb(ROOT / 'models/HW.glb', g, {**shelf_files, **stone_files})
review(sc, objs)
