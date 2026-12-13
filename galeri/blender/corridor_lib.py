"""Shared helpers for the corridor rebuild (corridor_tex.py, corridor.py, corridor_review.py).

Blender 5.2, run headless with --factory-startup. Everything is authored in metres in the arsitek
facade-local frame: x along the facade, y toward the room (corridor at negative y), z up.
"""
import bpy, json, math, os, shutil, struct, subprocess, tempfile
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'galeri', 'models', 'corridor')
TEX = os.path.join(OUT, 'tex')
CACHE = os.path.join(HERE, 'corridor_cache')
REVIEW = os.path.join(HERE, 'review')
CJPEG = shutil.which('cjpeg') or '/Users/macbookpro/.homebrew/bin/cjpeg'
DJPEG = shutil.which('djpeg') or '/Users/macbookpro/.homebrew/bin/djpeg'
for d in (OUT, TEX, CACHE, REVIEW):
    os.makedirs(d, exist_ok=True)

# arsitek.py palette (sRGB hex)
M = {'limestone': 'c4b69e', 'travertine': 'e5d8bb', 'basalt': '212625', 'black': '101816', 'bronze': '816043',
     'gold': 'dfb578', 'brass': 'b28349', 'walnut': '563423', 'teak': '866046', 'oak': '9a6b45', 'green': '144a45',
     'jade': '237065', 'red': '863620', 'clay': 'c05234', 'page': 'edddba', 'floor': '8b897e', 'tile': '565b54',
     'light': 'ffdda0', 'white': 'fffbe7'}
# metres covered by one texture tile (all divide the 5.6 m module)
SCALE = {'floor': 2.8, 'tile': 1.4, 'limestone': 1.4, 'travertine': 1.4, 'walnut': 0.7, 'teak': 0.7, 'oak': 0.7,
         'brass': 0.35, 'bronze': 0.35, 'basalt': 1.4, 'paint': 0.7, 'lacquer': 0.7}


def s2l(c):
    c = np.asarray(c, dtype=np.float64)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def l2s(c):
    c = np.clip(np.asarray(c, dtype=np.float64), 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def hexs(h):
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


def hexl(h):
    return tuple(float(x) for x in s2l(hexs(h)))


# Scene -----------------------------------------------------------------------------------------

def clean_scene():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights,
                 bpy.data.node_groups, bpy.data.curves):
        for x in list(coll):
            coll.remove(x)


def cycles(samples=1, threads=3, gpu=False):  # Metal kernel compile crashes Blender 5.2 here; CPU only
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = samples
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = threads
    sc.cycles.device = 'CPU'
    if gpu:
        try:
            pr = bpy.context.preferences.addons['cycles'].preferences
            pr.compute_device_type = 'METAL'
            pr.get_devices()
            ok = False
            for d in pr.devices:
                d.use = d.type == 'METAL'
                ok |= d.use
            if ok:
                sc.cycles.device = 'GPU'
        except Exception as e:  # CPU fallback keeps the job running
            print('GPU unavailable:', e)
    return sc


def float_image(name, w, h=None):
    h = h or w
    img = bpy.data.images.new(name, w, h, alpha=False, float_buffer=True)
    img.colorspace_settings.name = 'Non-Color'
    return img


def pixels(img):
    w, h = img.size
    a = np.empty(w * h * 4, np.float32)
    img.pixels.foreach_get(a)
    return a.reshape(h, w, 4)  # row 0 is the bottom of the picture


def down2(a):
    h, w = a.shape[:2]
    return a.reshape(h // 2, 2, w // 2, 2, *a.shape[2:]).mean(axis=(1, 3))


def blur_wrap(a, r=1):
    out = a.copy()
    n = 1
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx or dy:
                out += np.roll(np.roll(a, dy, 0), dx, 1)
                n += 1
    return out / n


def normal_from_height(h, k):
    """Tangent-space normal (OpenGL, +Y up the picture) from a periodic height field, rows bottom-up."""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    n = np.stack([-k * gx, -k * gy, np.ones_like(h)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True)


def encode_normal(n):
    n = n / np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5


# JPEG through libjpeg-turbo, so no colour management touches the bytes --------------------------

def write_jpg(path, a, quality=85, sample444=False):
    """a: float 0..1, rows bottom-up, shape (h,w) or (h,w,3). Grey arrays become 1-channel JPEGs."""
    a = np.clip(np.flipud(a) * 255 + 0.5, 0, 255).astype(np.uint8)
    grey = a.ndim == 2
    h, w = a.shape[:2]
    fd, tmp = tempfile.mkstemp(suffix='.pgm' if grey else '.ppm')
    with os.fdopen(fd, 'wb') as f:
        f.write(b'P5\n' if grey else b'P6\n')
        f.write(b'%d %d\n255\n' % (w, h))
        f.write(a.tobytes())
    cmd = [CJPEG, '-quality', str(quality), '-optimize', '-progressive']
    if sample444 and not grey:
        cmd += ['-sample', '1x1']
    subprocess.run(cmd + ['-outfile', path, tmp], check=True)
    os.remove(tmp)
    return os.path.getsize(path)


def fit_jpg(path, a, max_bytes, qmax=92, qmin=40, sample444=False):
    q = qmax
    while True:
        n = write_jpg(path, a, q, sample444)
        if n <= max_bytes or q <= qmin:
            return q, n
        q -= 3


def read_jpg(path):
    out = subprocess.run([DJPEG, '-pnm', path], check=True, capture_output=True).stdout
    parts = out.split(b'\n', 3)
    w, h = map(int, parts[1].split())
    data = np.frombuffer(parts[3], np.uint8)
    ch = 1 if parts[0] == b'P5' else 3
    a = data.reshape(h, w, ch) if ch == 3 else data.reshape(h, w)
    return np.flipud(a).astype(np.float32) / 255


# Shader node graph helper -----------------------------------------------------------------------

def sock(node, ident, out=False):
    for s in (node.outputs if out else node.inputs):
        if s.identifier == ident or s.name == ident:
            return s
    raise KeyError(ident)


class NG:
    def __init__(self, mat):
        self.mat = mat
        mat.use_nodes = True
        self.nt = mat.node_tree
        self.nodes = self.nt.nodes
        self.links = self.nt.links

    def n(self, t, **kw):
        node = self.nodes.new(t)
        for k, v in kw.items():
            setattr(node, k, v)
        return node

    def put(self, s, v):
        if isinstance(v, bpy.types.NodeSocket):
            self.links.new(v, s)
        elif v is not None:
            if isinstance(v, (tuple, list)) and len(v) == 3 and s.type == 'RGBA':
                v = (*v, 1.0)
            s.default_value = v

    def math(self, op, a, b=0.0, c=None, clamp=False):
        node = self.n('ShaderNodeMath', operation=op, use_clamp=clamp)
        self.put(node.inputs[0], a)
        self.put(node.inputs[1], b)
        if c is not None:
            self.put(node.inputs[2], c)
        return node.outputs[0]

    def add(self, *xs):
        r = xs[0]
        for x in xs[1:]:
            r = self.math('ADD', r, x)
        return r

    def mul(self, a, b):
        return self.math('MULTIPLY', a, b)

    def madd(self, a, b, c):
        return self.math('MULTIPLY_ADD', a, b, c)

    def sstep(self, x, a, b):
        node = self.n('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP', clamp=True)
        self.put(node.inputs['Value'], x)
        node.inputs['From Min'].default_value = a
        node.inputs['From Max'].default_value = b
        return node.outputs['Result']

    def mix(self, f, a, b, blend='MIX'):
        node = self.n('ShaderNodeMix', data_type='RGBA', blend_type=blend)
        self.put(sock(node, 'Factor_Float'), f)
        self.put(sock(node, 'A_Color'), a)
        self.put(sock(node, 'B_Color'), b)
        return sock(node, 'Result_Color', True)

    def ramp(self, f, stops):
        node = self.n('ShaderNodeValToRGB')
        el = node.color_ramp.elements
        while len(el) < len(stops):
            el.new(0.5)
        for e, (p, c) in zip(el, stops):
            e.position = p
            e.color = (*c, 1.0) if len(c) == 3 else c
        self.put(node.inputs[0], f)
        return node.outputs[0]

    def xyz(self, x, y, z):
        node = self.n('ShaderNodeCombineXYZ')
        for i, v in enumerate((x, y, z)):
            self.put(node.inputs[i], v)
        return node.outputs[0]

    def noise(self, co, detail=4.0, rough=0.5, lac=2.0, dist=0.0):
        vec, w = co
        node = self.n('ShaderNodeTexNoise', noise_dimensions='4D')
        self.put(node.inputs['Vector'], vec)
        self.put(node.inputs['W'], w)
        node.inputs['Scale'].default_value = 1.0
        node.inputs['Detail'].default_value = detail
        node.inputs['Roughness'].default_value = rough
        node.inputs['Lacunarity'].default_value = lac
        node.inputs['Distortion'].default_value = dist
        return node.outputs['Fac']

    def voronoi(self, co, rand=1.0):
        vec, w = co
        node = self.n('ShaderNodeTexVoronoi', voronoi_dimensions='4D', feature='F1')
        self.put(node.inputs['Vector'], vec)
        self.put(node.inputs['W'], w)
        node.inputs['Scale'].default_value = 1.0
        node.inputs['Randomness'].default_value = rand
        return node.outputs['Distance'], node.outputs['Color']

    def output(self, shader):
        out = next((x for x in self.nodes if x.type == 'OUTPUT_MATERIAL'), None) or self.n('ShaderNodeOutputMaterial')
        self.links.new(shader, out.inputs['Surface'])
        return out

    def emission(self, col):
        e = self.n('ShaderNodeEmission')
        self.put(e.inputs['Color'], col)
        e.inputs['Strength'].default_value = 1.0
        return e.outputs[0]


class Torus:
    """Seamless coordinates: UV (0..1) wrapped onto a flat 4D torus, so 4D noise tiles exactly."""

    def __init__(self, g):
        self.g = g
        tc = g.n('ShaderNodeTexCoord')
        sep = g.n('ShaderNodeSeparateXYZ')
        g.links.new(tc.outputs['UV'], sep.inputs[0])
        self.u, self.v = sep.outputs[0], sep.outputs[1]
        a = g.mul(self.u, 2 * math.pi)
        b = g.mul(self.v, 2 * math.pi)
        self.cu, self.su = g.math('COSINE', a), g.math('SINE', a)
        self.cv, self.sv = g.math('COSINE', b), g.math('SINE', b)

    def at(self, fu, fv, off=(0, 0, 0, 0)):
        """fu features per tile across the picture (u), fv along it (v)."""
        g = self.g
        ru, rv = fu / (2 * math.pi), fv / (2 * math.pi)
        vec = g.xyz(g.madd(self.cu, ru, off[0]), g.madd(self.su, ru, off[1]), g.madd(self.cv, rv, off[2]))
        return vec, g.madd(self.sv, rv, off[3])

    def phase(self, n):
        return self.g.mul(self.u, 2 * math.pi * n)


# GLB post-processing ----------------------------------------------------------------------------

def glb_read(path):
    b = open(path, 'rb').read()
    assert struct.unpack_from('<I', b, 0)[0] == 0x46546C67
    jl = struct.unpack_from('<I', b, 12)[0]
    js = json.loads(b[20:20 + jl])
    rest = b[20 + jl:]
    binc = rest[8:8 + struct.unpack_from('<I', rest, 0)[0]] if rest else b''
    return js, binc


def glb_write(path, js, binc):
    jb = json.dumps(js, separators=(',', ':')).encode()
    jb += b' ' * (-len(jb) % 4)
    binc = binc + b'\0' * (-len(binc) % 4)
    total = 12 + 8 + len(jb) + 8 + len(binc)
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, total))
        f.write(struct.pack('<II', len(jb), 0x4E4F534A) + jb)
        f.write(struct.pack('<II', len(binc), 0x004E4942) + binc)


def glb_replace_images(js, binc, files):
    """Swap embedded image bytes for our own JPEG files (by glTF image name) and rebuild the buffer."""
    views = js['bufferViews']
    chunks = []
    img_view = {}
    for i, im in enumerate(js.get('images', [])):
        if im.get('name') in files:
            img_view[im['bufferView']] = open(files[im['name']], 'rb').read()
            im['mimeType'] = 'image/jpeg'
    out = bytearray()
    for vi, v in enumerate(views):
        data = img_view.get(vi, binc[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])
        out += b'\0' * (-len(out) % 4)
        v['byteOffset'] = len(out)
        v['byteLength'] = len(data)
        out += data
    js['buffers'][0]['byteLength'] = len(out)
    return js, bytes(out)
