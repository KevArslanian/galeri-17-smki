"""Bakes the seamless corridor PBR sets from Blender procedural shaders.

/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python galeri/blender/corridor_tex.py [-- name ...]

Writes galeri/models/corridor/tex/<name>_{albedo,normal,rough}.jpg and scale.json, plus the neutral paint and
black lacquer sets the GLB atlases use (galeri/blender/corridor_cache/). UV is wrapped onto a flat 4D torus,
so every noise is periodic and the tiles have no seam. Wood grain runs along the picture's vertical (V) axis.
"""
import bpy, json, math, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import corridor_lib as L
from corridor_lib import hexl

BAKE = 2048  # baked at 2x and box-filtered to 1024 to avoid aliasing
RES = 1024


def stone_floor(g, T):
    n1 = g.noise(T.at(2.5, 2.5, (3, 1, 7, 2)), 5, .5)
    n2 = g.noise(T.at(1.3, 1.3, (9, 4, 1, 5)), 2.5, .45, dist=.6)
    n3 = g.noise(T.at(2.2, 2.2, (1, 7, 4, 2)), 2, .4, dist=.4)
    vein = g.math('SUBTRACT', 1, g.sstep(g.math('ABSOLUTE', g.math('SUBTRACT', n2, .5)), 0, .012))
    thin = g.math('SUBTRACT', 1, g.sstep(g.math('ABSOLUTE', g.math('SUBTRACT', n3, .5)), 0, .005))
    fine = g.noise(T.at(70, 70, (2, 8, 3, 1)), 2, .5)
    col = g.ramp(n1, [(.3, hexl('817f75')), (.7, hexl('98968b'))])
    col = g.mix(g.mul(vein, .35), col, hexl('6e6c63'))
    col = g.mix(g.mul(thin, .3), col, hexl('b2b0a5'))
    col = g.mix(g.mul(fine, .1), col, hexl('a9a79b'))
    rough = g.add(.17, g.mul(g.noise(T.at(5, 5, (1, 1, 1, 9)), 3, .5), .12), g.mul(vein, .05))
    height = g.add(g.mul(fine, .35), g.mul(vein, -.06))
    return col, rough, height, .05


def stone_tile(g, T):
    n1 = g.noise(T.at(2, 6, (5, 2, 4, 1)), 7, .6)
    fine = g.noise(T.at(60, 60, (7, 3, 2, 2)), 3, .55)
    col = g.ramp(n1, [(.25, hexl('4a4e48')), (.75, hexl('646962'))])
    col = g.mix(g.mul(fine, .18), col, hexl('767b72'))
    rough = g.add(.5, g.mul(n1, .12), g.mul(fine, .06))
    height = g.add(g.mul(n1, .5), g.mul(fine, .5))
    return col, rough, height, .3


def limestone(g, T):
    n1 = g.noise(T.at(3, 3, (2, 5, 1, 3)), 5, .55)
    fossil, _ = g.voronoi(T.at(16, 16, (4, 4, 4, 4)), 1)
    pore, _ = g.voronoi(T.at(45, 45, (1, 6, 2, 7)), 1)
    fos = g.math('SUBTRACT', 1, g.sstep(fossil, .04, .12))
    por = g.math('SUBTRACT', 1, g.sstep(pore, .03, .07))
    fine = g.noise(T.at(90, 90, (3, 3, 9, 1)), 2, .5)
    col = g.ramp(n1, [(.25, hexl('b4a68c')), (.75, hexl('d2c5ab'))])
    col = g.mix(g.mul(fos, .35), col, hexl('dccfb5'))
    col = g.mix(g.mul(por, .75), col, hexl('8a7b60'))
    col = g.mix(g.mul(fine, .1), col, hexl('a89a80'))
    rough = g.add(.7, g.mul(por, .15), g.mul(fine, .05))
    height = g.add(g.mul(n1, .3), g.mul(fine, .2), g.mul(por, -1), g.mul(fos, .15))
    return col, rough, height, .35


def travertine(g, T):
    band = g.noise(T.at(1.2, 9, (6, 1, 3, 3)), 5, .55)
    voids = g.noise(T.at(5, 38, (2, 2, 8, 5)), 4, .6)
    v = g.sstep(voids, .64, .72)
    fine = g.noise(T.at(80, 80, (5, 1, 1, 4)), 2, .5)
    col = g.ramp(band, [(.3, hexl('d6c8a9')), (.7, hexl('f0e6cc'))])
    col = g.mix(g.mul(v, .7), col, hexl('b29e7e'))
    col = g.mix(g.mul(fine, .08), col, hexl('c9b998'))
    rough = g.add(.62, g.mul(v, .2), g.mul(fine, .05))
    height = g.add(g.mul(band, .15), g.mul(v, -1), g.mul(fine, .15))
    return col, rough, height, .4


def wood(dark, mid, light, lines, pore_amt, fleck=0.0, streak=None, off=0):
    def f(g, T):
        o = (off, off * 2, off * 3, off)
        warp1 = g.noise(T.at(3, 1.4, o), 3, .5)
        warp2 = g.noise(T.at(11, 3.5, (o[1], 5, 1, 2)), 2, .5)
        rings = g.math('SINE', g.add(T.phase(lines), g.mul(warp1, 22), g.mul(warp2, 3)))
        r = g.math('POWER', g.madd(rings, .5, .5), 3)
        figure = g.sstep(g.noise(T.at(1.6, .5, (2, o[0], 6, 1)), 3, .5), .35, .65)
        r = g.mul(r, g.madd(figure, .7, .3))
        broad = g.noise(T.at(2.2, .35, (o[1], 1, 2, 3)), 3, .5)
        pores = g.sstep(g.noise(T.at(230, 3, (o[2], 7, 1, 1)), 2, .5), .63, .7)
        col = g.ramp(broad, [(.3, dark), (.7, mid)])
        col = g.mix(g.mul(g.math('SUBTRACT', 1, r), .35), col, light)
        col = g.mix(g.mul(r, .55), col, tuple(c * .7 for c in dark))
        col = g.mix(g.mul(pores, pore_amt), col, tuple(c * .55 for c in dark))
        rough = g.add(.42, g.mul(pores, .12), g.mul(r, .04))
        height = g.add(g.mul(r, .45), g.mul(pores, -.7))
        if fleck:
            fl = g.sstep(g.noise(T.at(9, 60, (1, o[3], 5, 2)), 2, .5), .7, .76)
            col = g.mix(g.mul(fl, fleck), col, light)
            height = g.add(height, g.mul(fl, .3))
        if streak:
            st = g.sstep(g.noise(T.at(5, .3, (3, 3, o[0], 8)), 3, .5), .64, .74)
            col = g.mix(g.mul(st, .5), col, streak)
        return col, rough, height, .25
    return f


def metal(dark, light, rough0, patina=None):
    def f(g, T):
        tarn = g.noise(T.at(3, 3, (1, 2, 3, 4)), 5, .55)
        brush = g.noise(T.at(1.5, 260, (4, 3, 2, 1)), 2, .45)
        col = g.ramp(tarn, [(.2, dark), (.8, light)])
        col = g.mix(.55, col, tuple((a + b) * .5 for a, b in zip(dark, light)))
        col = g.mix(g.mul(brush, .35), col, tuple(min(1, c * 1.3) for c in light))
        if patina:
            p = g.sstep(g.noise(T.at(6, 6, (8, 1, 1, 2)), 4, .6), .62, .72)
            col = g.mix(g.mul(p, .4), col, patina)
        rough = g.add(rough0, g.mul(tarn, .1), g.mul(brush, .08))
        height = g.mul(brush, .5)
        return col, rough, height, .1
    return f


def basalt(g, T):
    n1 = g.noise(T.at(4, 4, (2, 2, 6, 1)), 6, .55)
    sp, _ = g.voronoi(T.at(110, 110, (1, 8, 3, 3)), 1)
    ves, _ = g.voronoi(T.at(28, 28, (5, 5, 5, 2)), 1)
    s = g.math('SUBTRACT', 1, g.sstep(sp, .05, .12))
    v = g.math('SUBTRACT', 1, g.sstep(ves, .025, .06))
    col = g.ramp(n1, [(.3, hexl('1b1f1e')), (.7, hexl('2b302e'))])
    col = g.mix(g.mul(s, .5), col, hexl('4f5451'))
    col = g.mix(g.mul(v, .8), col, hexl('0d0f0f'))
    rough = g.add(.52, g.mul(v, .25), g.mul(n1, .06))
    height = g.add(g.mul(n1, .03), g.mul(v, -1), g.mul(s, .12))
    return col, rough, height, .16


def paint(base, rough0):
    def f(g, T):
        mott = g.noise(T.at(3, 3, (1, 5, 2, 2)), 4, .5)
        brush = g.noise(T.at(220, 4, (3, 1, 6, 2)), 2, .5)
        peel = g.noise(T.at(140, 140, (2, 2, 2, 8)), 2, .5)
        col = g.ramp(mott, [(.3, tuple(c * .93 for c in base)), (.7, base)])
        col = g.mix(g.mul(brush, .1), col, tuple(c * .9 for c in base))
        rough = g.add(rough0, g.mul(mott, .06), g.mul(brush, .05))
        height = g.add(g.mul(brush, .6), g.mul(peel, .4))
        return col, rough, height, .08
    return f


SETS = {
    'floor': (stone_floor, 0.22),
    'tile': (stone_tile, 0.55),
    'limestone': (limestone, 0.74),
    'travertine': (travertine, 0.68),
    'walnut': (wood(hexl('3f2618'), hexl('5f3a27'), hexl('7a5136'), 28, .35, streak=hexl('2c1a10'), off=1), 0.45),
    'teak': (wood(hexl('6a4a2b'), hexl('8f6640'), hexl('a8804f'), 34, .3, streak=hexl('4f3520'), off=2), 0.45),
    'oak': (wood(hexl('7b5233'), hexl('9f6f47'), hexl('c09062'), 24, .45, fleck=.5, off=3), 0.5),
    'brass': (metal(hexl('9c733f'), hexl('c09257'), .26), 0.3),
    'bronze': (metal(hexl('6a4c33'), hexl('8f6b4b'), .32, patina=hexl('5a4a38')), 0.36),
    'basalt': (basalt, 0.56),
    # GLB atlas sources only (not part of tex/)
    'paint': (paint((0.86, 0.85, 0.83), .38), 0.42),
    'lacquer': (paint(hexl('101816'), .26), 0.3),
}
TARGET = dict(L.M, paint='edebe6', lacquer='101816')  # mean sRGB colour each albedo is calibrated to
DELIVER = ['floor', 'tile', 'limestone', 'travertine', 'walnut', 'teak', 'oak', 'brass', 'bronze', 'basalt']
# bytes per map, total stays under 4 MB for the ten delivered sets
LIMIT = {'albedo': 165_000, 'normal': 225_000, 'rough': 52_000}


def bake_set(name, plane, img):
    fn, rough_mean = SETS[name]
    mat = bpy.data.materials.new('tex_' + name)
    g = L.NG(mat)
    for n in list(g.nodes):
        g.nodes.remove(n)
    T = L.Torus(g)
    col, rough, height, k = fn(g, T)
    node = g.n('ShaderNodeTexImage')
    node.image = img
    g.nodes.active = node
    plane.data.materials.clear()
    plane.data.materials.append(mat)
    out = {}
    for key, s in (('albedo', col), ('rough', rough), ('height', height)):
        g.output(g.emission(s))
        bpy.ops.object.bake(type='EMIT', margin=0, use_clear=True)
        out[key] = L.pixels(img)[..., :3].copy()
    alb = out['albedo']
    gain = np.array(L.s2l(L.hexs(TARGET[name]))) / alb.reshape(-1, 3).mean(0)
    alb = np.clip(alb * gain, 0, 1)
    h = out['height'][..., 0]
    h = (h - h.mean()) / (h.std() + 1e-6)
    gx = np.roll(h, -1, 1) - np.roll(h, 1, 1)
    gy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
    p90 = np.percentile(np.hypot(gx, gy) * 0.5, 90)
    nrm = L.normal_from_height(h, k / p90)  # k = slope reached by the steepest tenth of the surface
    r = out['rough'][..., 0]
    r = np.clip(r - r.mean() + rough_mean, 0.04, 1)
    alb, nrm, r = L.down2(alb), L.down2(nrm), L.down2(r)
    dest = L.TEX if name in DELIVER else L.CACHE
    res = {}
    res['albedo'] = L.fit_jpg(os.path.join(dest, name + '_albedo.jpg'), L.l2s(alb), LIMIT['albedo'])
    res['normal'] = L.fit_jpg(os.path.join(dest, name + '_normal.jpg'), L.encode_normal(nrm), LIMIT['normal'], sample444=True)
    res['rough'] = L.fit_jpg(os.path.join(dest, name + '_rough.jpg'), r, LIMIT['rough'])
    chk = L.read_jpg(os.path.join(dest, name + '_albedo.jpg')).reshape(-1, 3).mean(0) * 255
    nchk = L.read_jpg(os.path.join(dest, name + '_normal.jpg')).reshape(-1, 3).mean(0) * 255
    print('TEX', name, res, 'albedo mean', np.round(chk), 'target', L.hexs(TARGET[name]) * 255, 'normal mean', np.round(nchk))
    bpy.data.materials.remove(mat)


def main():
    names = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else list(SETS)
    L.clean_scene()
    L.cycles(samples=1, threads=3)
    me = bpy.data.meshes.new('plane')
    me.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name='UVMap')
    for i, l in enumerate(me.loops):
        uv.data[i].uv = [(0, 0), (1, 0), (1, 1), (0, 1)][l.vertex_index]
    plane = bpy.data.objects.new('plane', me)
    bpy.context.scene.collection.objects.link(plane)
    bpy.context.view_layer.objects.active = plane
    plane.select_set(True)
    img = L.float_image('bake', BAKE)
    for name in names:
        bake_set(name, plane, img)
    json.dump({n: L.SCALE[n] for n in DELIVER}, open(os.path.join(L.TEX, 'scale.json'), 'w'), indent=1)
    total = sum(os.path.getsize(os.path.join(L.TEX, f)) for f in os.listdir(L.TEX))
    print('TEX total bytes', total)


main()
