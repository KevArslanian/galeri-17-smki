"""Merge the builder fragments (studio/build/<room>.json) and facts measured from the exported GLBs into
models/catalog.json. Run with system python3 after any room build: python3 studio/make_catalog.py"""
import json, os, struct
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PLAN = json.load(open(os.path.join(ROOT, '..', 'SMKI_V2_Brief', 'SMKI_V2.plan.json')))
BY_ID = {a['id']: a for a in PLAN['assets']}
ORDER = ['H', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'F']


def read_glb(path):
    b = open(path, 'rb').read()
    n = struct.unpack_from('<I', b, 12)[0]
    g = json.loads(b[20:20 + n])
    return g, b[20 + n + 8:], len(b)


def accessor(g, buf, i):
    a = g['accessors'][i]
    v = g['bufferViews'][a['bufferView']]
    k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    off = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    arr = np.frombuffer(buf, np.float32, a['count'] * k, off) if not v.get('byteStride') else None
    return arr.reshape(-1, k)


def trs(n):
    m = np.eye(4)
    if 'matrix' in n:
        return np.array(n['matrix']).reshape(4, 4).T
    x, y, z, w = n.get('rotation', [0, 0, 0, 1])
    r = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                  [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                  [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
    m[:3, :3] = r * np.array(n.get('scale', [1, 1, 1]))
    m[:3, 3] = n.get('translation', [0, 0, 0])
    return m


def measure(g, buf):
    parent = {}
    for i, n in enumerate(g['nodes']):
        for c in n.get('children', []):
            parent[c] = i
    world = {}

    def W(i):
        if i not in world:
            world[i] = (W(parent[i]) if i in parent else np.eye(4)) @ trs(g['nodes'][i])
        return world[i]
    lo, hi = np.full(3, np.inf), np.full(3, -np.inf)
    skinned = {n.get('mesh') for n in g['nodes'] if 'skin' in n}
    for i, n in enumerate(g['nodes']):
        if 'mesh' not in n:
            continue
        for p in g['meshes'][n['mesh']]['primitives']:
            a = g['accessors'][p['attributes']['POSITION']]
            corners = np.array([[x, y, z, 1] for x in (a['min'][0], a['max'][0]) for y in (a['min'][1], a['max'][1]) for z in (a['min'][2], a['max'][2])])
            m = np.eye(4) if 'skin' in n else W(i)
            if 'skin' in n:  # skinned geometry is in bind space of its skeleton root: use the armature node
                j0 = g['skins'][n['skin']]['joints'][0]
                m = W(parent.get(j0, j0))
            pts = (m @ corners.T).T[:, :3]
            lo, hi = np.minimum(lo, pts.min(0)), np.maximum(hi, pts.max(0))
    return [round(float(x), 4) for x in lo], [round(float(x), 4) for x in hi]


def main():
    rooms = {}
    for room in ORDER:
        fp = os.path.join(HERE, 'build', f'{room}.json')
        if not os.path.exists(fp):
            continue
        frag = json.load(open(fp))
        g, buf, size = read_glb(os.path.join(ROOT, frag['glb']))
        clips = {}
        for a in g.get('animations', []):
            tmax = max(float(accessor(g, buf, a['samplers'][c['sampler']]['input']).max()) for c in a['channels'])
            clips[a['name']] = {'durationMs': round(tmax * 1000), 'channels': sorted({f"{g['nodes'][c['target']['node']]['name']}.{c['target']['path']}" for c in a['channels']})}
        lo, hi = measure(g, buf)
        ids = {}
        for aid, info in frag['ids'].items():
            plan = BY_ID[aid]
            ids[aid] = {'name': plan['name'], 'planBehavior': plan['behavior'], **info}
        tris = 0
        for n in g['nodes']:
            if 'mesh' in n:
                for p in g['meshes'][n['mesh']]['primitives']:
                    tris += g['accessors'][p.get('indices', p['attributes']['POSITION'])]['count'] // 3
        rooms[room] = {
            'glb': frag['glb'], 'blend': frag['blend'], 'bytes': size, 'triangles': tris,
            'drawCalls': sum(len(g['meshes'][n['mesh']]['primitives']) for n in g['nodes'] if 'mesh' in n),
            'unitsPerMm': frag['unitsPerMm'], 'bounds': {'min': lo, 'max': hi},
            'rootNode': room, 'clips': clips, 'ids': ids, **frag.get('notes', {}),
        }
    cat = {
        'status': 'Hasil ekspor nyata dari Blender 5.2.2 (bukan rencana). Diperbarui oleh studio/make_catalog.py.',
        'conventions': {
            'axes': 'glTF: +Y up, the front of every room faces +Z (towards a camera at 0,0,5). Rooms are centred on X; the table plane is y = 0 unless noted.',
            'units': 'Geometry is baked at unitsPerMm (real millimetres times that factor), no root scale. Distances in this file are model units unless marked mm.',
            'clips': 'One glTF animation per clip, named exactly as the plan track. Every clip starts at t = 0, which equals the rest pose stored in the node TRS. Sampled every 10 ms (100 fps), linear between samples. LoopOnce + clampWhenFinished; reverse by playing with timeScale -1 from the end.',
            'ownership': 'Each GLB clip owns the node+path pairs listed under clips.<name>.channels; no two clips in one file write the same node+path. Runtime (RT) code must not write those either; RT anchors listed per ID are free for runtime.',
            'lights': 'GLBs contain no lights or cameras. Suggested light per room in lights.',
            'naming': 'Room root node = room id (H, B1 ... F). ID root nodes = asset id (H01, B11 ...). Moving parts = <ID>_<Part>. Variant clips for shared rigs are named <Track>_<Instance> and listed under ids.<ID>.variants.',
            'textures': 'Card print and other text textures are rasterised with Inter (SIL OFL 1.1, local font). All printed names, IDs and organisations are fictional.',
        },
        'screenSequence': PLAN['screenSequence'],
        'rooms': rooms,
    }
    out = os.path.join(ROOT, 'models', 'catalog.json')
    json.dump(cat, open(out, 'w'), indent=1, ensure_ascii=False)
    print('wrote', out, list(rooms))


if __name__ == '__main__':
    main()
