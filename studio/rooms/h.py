"""Room H: the opening. Card P-17 held by a spring clip above a slotted steel guide, plus a 24-hour steel ruler.

Motion (plan): H01 ReleaseCard, H02 PeelCorner, H03 ExplodeContact. Runtime anchors: H04 foil and light,
H05 title and line anchors, H06 ruler markers.
"""
import math
import bpy
from mathutils import Vector
import smki as K
import card as C

F = 0.032          # units per mm: the stand is 110 mm wide, about 3.5 units
DROP = 16.0        # card slides 16 mm into the guide
REST_Z = DROP      # card bottom edge above the table while held
HINGE = (0.0, 0.0, 81.5)
JAW_OPEN = math.radians(12)
VFOV = 55.0       # vertical field of view the runtime uses for paragraph shots


def build():
    root = K.setup('H', F)
    steel = K.mat('H_Steel', color=K.srgb('#8B9496'), rough=0.3, metal=1.0, aniso=0.6)
    black = K.mat('H_Blackened', color=K.srgb('#2B2825'), rough=0.42, metal=0.85, aniso=0.3)
    heat = K.mat('H_Heat', color=K.srgb('#FF5638'), rough=0.48)
    ink = K.mat('H_InkMetal', color=K.srgb('#1A1A19'), rough=0.38, metal=0.7)

    h01 = K.empty('H01', root)
    # Guide: a low steel bar with a 1.2 mm through-slot (7 mm tall, so it reads as a desk tool, not a base).
    # The card ends standing in the slot on the table (z = 0); while held it floats 9 mm above the bar.
    parts = [K.box('H01_gF', (112, 9.4, 7), (0, -5.3, 3.5), black, h01, bevel=0.6, segs=3),
             K.box('H01_gB', (112, 9.4, 7), (0, 5.3, 3.5), black, h01, bevel=0.6, segs=3),
             K.box('H01_gL', (11.5, 1.4, 7), (-50.25, 0, 3.5), black, h01, bevel=0.2),
             K.box('H01_gR', (11.5, 1.4, 7), (50.25, 0, 3.5), black, h01, bevel=0.2),
             K.cyl('H01_post', 3.0, 79, (0, 6.2, 46.5), 'Z', steel, h01, segs=36, bevel=0.6),
             K.cyl('H01_foot', 4.6, 1.2, (0, 6.2, 7.6), 'Z', steel, h01, segs=36, bevel=0.35),
             K.box('H01_arm', (12, 4.8, 6), (0, 3.6, 79), steel, h01, bevel=0.8, segs=3),
             K.cyl('H01_barrel', 1.8, 40, HINGE, 'X', steel, h01, segs=28, bevel=0.3)]
    for sx in (-44.0, 44.0):
        parts.append(K.cyl(f'H01_screw{sx}', 1.6, 0.6, (sx, -5.3, 7.15), 'Z', steel, h01, segs=20, bevel=0.2))
        parts.append(K.box(f'H01_slot{sx}', (2.2, 0.35, 0.3), (sx, -5.3, 7.4), black, h01, bevel=0.05))
    # Fixed rear jaw (behind the card) with its lever tab.
    rear = [(0.45, 62.6), (1.45, 62.6), (1.45, 80.4), (6.4, 88.6), (5.5, 89.3), (0.45, 81.2)]
    parts.append(K.prism('H01_rearJaw', rear, 26, 'YZ', (0, 0, 0), steel, h01, bevel=0.25))
    # Torsion springs sit on the barrel ends, outside the jaws.
    for x0 in (-19.6, 13.6):
        coil = []
        for i in range(121):
            a = i / 120 * 2 * math.pi * 5
            coil.append((x0 + 6 * i / 120, 2.3 * math.cos(a), HINGE[2] + 2.3 * math.sin(a)))
        parts.append(K.tube(f'H01_coil{x0}', coil, 0.4, steel, h01, segs=8))
    stand = K.join('H01_Stand', parts)

    # Moving front jaw, pivot on the hinge axis (X).
    jaw = K.empty('H01_Jaw', h01, HINGE)
    # Inner face at y = -0.62 leaves 0.04 mm over the laminate flap (y -0.58).
    front = [(-0.62, -18.9), (-1.62, -18.9), (-1.62, -1.1), (-6.4, 7.1), (-5.5, 7.8), (-0.62, -0.3)]
    jaw_mesh = K.prism('H01_JawPlate', front, 26, 'YZ', (0, 0, 0), steel, jaw, bevel=0.25)
    grip = K.box('H01_JawGrip', (24, 0.5, 1.2), (0, -0.88, -18.2), black, jaw, bevel=0.15)
    rivets = [K.cyl(f'H01_rivet{x}', 1.1, 0.5, (x, -1.75, -4.0), 'Y', steel, jaw, segs=20, bevel=0.2) for x in (-8.0, 8.0)]
    K.join('H01_JawPlate', [jaw_mesh, grip, *rivets])

    # The card, pivot at its bottom centre.
    cardroot = K.empty('H01_Card', h01, (0, 0, REST_Z))
    h02 = K.empty('H02', cardroot)
    h03 = K.empty('H03', cardroot)
    parts = C.build('P17', cardroot, rig=True)
    swap_normal()
    bpy.context.view_layer.update()
    for k in ('contact', 'substrate', 'die'):
        o = parts[k]
        mw = o.matrix_world.copy(); o.parent = h03; o.matrix_world = mw
    flap = parts['flap']
    bones, stations = C.peel_bones(parts['hinge'])
    y = C.FRONT - 0.20
    spec = []
    for i, (bn, (u0, v0), (u1, v1)) in enumerate(bones):
        spec.append((bn, C.face(u0, v0, y), C.face(u1, v1, y), (0, -1, 0), bones[i - 1][0] if i else None))
    rig = K.armature('H02_Rig', h02, spec)
    s2 = math.sqrt(2)

    def weights(co):
        u, v = co.x + C.W / 2, C.H - co.z
        p = (u + v) / s2
        out = {}
        for i in range(len(bones)):
            hi, lo = stations[i], stations[i + 1]
            if lo - 0.8 <= p <= hi + 0.8:
                w = 1.0
                if p > hi - 0.8 and i > 0:
                    w = 0.5 + (hi - p) / 1.6
                if p < lo + 0.8 and i < len(bones) - 1:
                    w = min(w, 0.5 + (p - lo) / 1.6)
                out[bones[i][0]] = max(0.0, min(1.0, w))
        tot = sum(out.values()) or 1
        return {k: v / tot for k, v in out.items()}
    K.skin(flap, rig, weights)

    K.empty('H05_Title', cardroot, C.face(62.0, 17.0, C.FRONT))
    K.empty('H05_Line', cardroot, C.face(4.5, 30.0, C.FRONT))
    K.empty('H05_Date', cardroot, C.face(62.0, 45.0, C.FRONT))
    K.empty('H04_Light', root, (-70, -60, 95))

    # H06: steel ruler lying on the table in front of the guide, 3 mm per hour from x0. It is 18 mm wide and
    # grows towards the guide only (y -6..12), so the room bounds the runtime normalises by stay the same.
    h06 = K.empty('H06', root, (0, -34, 0))
    ruler_m = K.mat('H06_Ruler', tex='h_ruler_color.jpg', mr='h_ruler_mr.png', rough=0.35, metal=1.0, aniso=0.4)
    ruler = K.grid_sheet('H06_Ruler', 100, 18, 1, 1, 'XY', (0, 3, 0.9), ruler_m, h06, thick_mm=0.9)
    x0 = -50 + 5.0
    marks = []
    for i, (mtl, lane) in enumerate(((ink, -3.6), (steel, 0.0), (heat, 3.6))):
        mk = K.empty(f'H06_Mark{i}', h06, (x0, lane, 0.9))
        K.cyl(f'H06_Mark{i}Body', 1.5, 2.6, (0, 0, 1.3), 'Z', mtl, mk, segs=28, bevel=0.35)
        marks.append(mk)

    # Clips --------------------------------------------------------------------------------------
    # ReleaseCard 1200 ms: jaw opens 12 deg (0-180), card slides 16 mm (160-640), jaw snaps shut (760-1200).
    def jaw_rx(ms):
        if ms <= 180:
            return -JAW_OPEN * K.ease(ms / 180, 'out')
        if ms < 760:
            return -JAW_OPEN
        return -JAW_OPEN * (1 - K.spring((ms - 760) / 440))
    K.track('ReleaseCard', jaw, 'rotation_euler', jaw_rx, 1200, index=0)
    K.track('ReleaseCard', cardroot, 'location', K.segs((160, 640, K.mm(REST_Z), 0.0, 'inout')), 1200, index=2)

    # PeelCorner 620 ms: the tip lifts first, the release travels back to the 6 mm band at the adhesive line.
    # The flap ends standing about 110 deg from the card: edge-on from the front camera, never over the contact.
    final = [10, 80, 6, 5, 5, 4]
    sign = _peel_sign(rig, flap)
    starts = [290, 190, 140, 90, 40, 0]
    for i, (bn, _, _) in enumerate(bones):
        a = sign * math.radians(final[i])
        K.track('PeelCorner', rig, 'rotation_euler', K.segs((starts[i], starts[i] + 330, 0.0, a, 'inout')), 620, index=0, bone=bn)

    # ExplodeContact 720 ms: contact 5 mm, substrate 3 mm, die 1 mm outwards (-Y), outermost first.
    for o, dist, t0 in ((parts['contact'], 5.0, 0), (parts['substrate'], 3.0, 120), (parts['die'], 1.0, 240)):
        y0 = o.location.y
        K.track('ExplodeContact', o, 'location', K.segs((t0, t0 + 480, y0, y0 - K.mm(dist), 'out')), 720, index=1)

    # Paragraph shots (design/beats/0.json). All are framed on the released card (ReleaseCard at its end).
    face = [(sx * C.W / 2, C.FRONT, z) for sx in (-1, 1) for z in (7.0, C.H)]   # part above the guide
    rule = [(sx * 50, -34 + y, z) for sx in (-1, 1) for y in (-6, 12) for z in (0, 3.5)]
    fields = [(sx * C.W / 2, C.FRONT, z) for sx in (-1, 1) for z in (7.0, 26.0)]  # NAMA, UNIT, PERAN rows
    room = [(sx * 56, y, z) for sx in (-1, 1) for y in (-40, 10) for z in (0, 89.3)]
    shots = {
        'CAM_H_s01': shot('H_s01', root, face + rule, 0, 48, paragraphs='0.0: card fields (Pegawai P-17, Staf Arsip, Biro Administrasi) and the ruler dates 3 Mei pukul 08.00 / 4 Mei pukul 08.00 with BATAS 24 JAM'),
        'CAM_H06_s01': shot('H06_s01', h06, rule + fields, 0, 58, paragraphs='1.0: the three lanes Surat keluar, Persetujuan, Log akun with the markers parked at 0 h; the card field rows stay at the top edge of the frame'),
        'CAM_H_s02': shot('H_s02', root, room, -32, 26, margin=0.04, paragraphs='2.0: whole room, card, guide and ruler (rule, record, time)'),
    }
    _catalog(rig, bones, cardroot, jaw, parts, marks, x0)
    K.S['notes']['shots'] = shots
    K.export('H')


def swap_normal():
    """Use the JPEG copy of the laminate normal map (studio/tex_h.py) on the card materials; it saves about
    0.4 MB per GLB, which pays for the new ruler and index prints. Shared with room F."""
    im = K.img('h_card_normal.jpg', True)
    for name in ('P17_Front', 'P17_Back'):
        for n in bpy.data.materials[name].node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image and n.image.name.startswith('card_normal'):
                n.image = im


def shot(name, parent, pts, azim, elev, margin=0.05, paragraphs=''):
    """Camera empty CAM_<name> and target CAM_<name>_t under parent. The camera looks from azimuth azim (0 = from
    the front, -Y; positive towards +X) and elevation elev (degrees above the table) and sits at the distance at
    which the points (room mm, Blender axes) fill a 16:9 frame at 55 deg vertical FOV with the given margin on
    the tighter side. The runtime keeps the direction and derives its framing radius from this distance."""
    a, e = math.radians(azim), math.radians(elev)
    d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    f = -d
    r = f.cross(Vector((0, 0, 1))).normalized()
    u = r.cross(f)
    P = [Vector(p) for p in pts]
    tv = math.tan(math.radians(VFOV) / 2)
    th = tv * 16 / 9

    def ndc(T, D):
        C = T + d * D
        q = [(p - C) for p in P]
        xs = [v.dot(r) / (v.dot(f) * th) for v in q]
        ys = [v.dot(u) / (v.dot(f) * tv) for v in q]
        return min(xs), max(xs), min(ys), max(ys)

    T = sum(P, Vector()) / len(P)
    D = 3 * max((p - T).length for p in P)
    for _ in range(60):
        x0, x1, y0, y1 = ndc(T, D)
        T = T + r * ((x0 + x1) / 2 * D * th) + u * ((y0 + y1) / 2 * D * tv)
        x0, x1, y0, y1 = ndc(T, D)
        D *= max(x1 - x0, y1 - y0) / 2 / (1 - margin)
    C = T + d * D
    near = min((p - C).length for p in P)
    assert near > 4.0, (name, near)
    bpy.context.view_layer.update()
    inv = parent.matrix_world.inverted()
    cam, tgt = K.empty(f'CAM_{name}', parent), K.empty(f'CAM_{name}_t', parent)
    cam.location, tgt.location = inv @ K.mm(C), inv @ K.mm(T)
    return {'camera': K.gl(K.mm(C)), 'target': K.gl(K.mm(T)), 'distance_mm': round(D, 1),
            'radius': round(K.mm(D) * math.sin(math.radians(VFOV) / 2), 5), 'azimuth_deg': azim, 'elevation_deg': elev,
            'parent': parent.name, 'paragraphs': paragraphs}


def _peel_sign(rig, flap):
    """Return +1 or -1 so that a positive peel lifts the flap towards the front (-Y)."""
    dg = bpy.context.evaluated_depsgraph_get()
    pb = rig.pose.bones['H02_Peel0']
    tip_rest = _min_y(flap, dg)
    pb.rotation_euler[0] = 0.4
    bpy.context.view_layer.update()
    tip = _min_y(flap, bpy.context.evaluated_depsgraph_get())
    pb.rotation_euler[0] = 0.0
    bpy.context.view_layer.update()
    return 1 if tip < tip_rest - 1e-6 else -1


def _min_y(o, dg):
    ev = o.evaluated_get(dg)
    me = ev.to_mesh()
    y = min((ev.matrix_world @ v.co).y for v in me.vertices)
    ev.to_mesh_clear()
    return y


def _catalog(rig, bones, cardroot, jaw, parts, marks, x0):
    bpy.context.view_layer.update()
    w = lambda o: K.world_pivot(o)
    card_face = lambda u, v, drop=0.0: K.gl(cardroot.matrix_world @ K.mm(Vector(C.face(u, v, C.FRONT))) - Vector((0, 0, K.mm(drop))))
    K.S['notes'] = {
        'orientation': 'glTF +Y up; the card front faces +Z (towards a camera at 0,0,5); room centred on X, table at y = 0.',
        'scale': 'Real millimetres times 0.032. Card 85.60 x 53.98 x 0.76 mm = 2.739 x 1.727 x 0.024 units.',
        'lights': 'No lights in the GLB. Key: large area light from upper left front (-0.55, 0.75, 0.38 direction to light); rim: thin strip from upper right behind for the edge sweep (H04_Light marks its start).',
        'camera': {
            'start': {'lens_mm_equiv': 50, 'vfov_deg': 27.0, 'target': card_face(42.8, 27.0), 'dir_to_camera': [0.0, 0.14, 0.99]},
            'macro_date': {'lens_mm_equiv': 95, 'vfov_deg': 14.4, 'target': card_face(62.0, 45.0, 16.0), 'note': 'after ReleaseCard; date "31.12.2027"'},
            'contact': {'lens_mm_equiv': 95, 'vfov_deg': 14.4, 'target': card_face(12.9, 13.7, 16.0), 'dir_to_camera': [-0.42, 0.18, 0.89]},
        },
        'content': 'Fictional print only: ORGANISASI FIKTIF, KARTU AKSES, P-17, ID 0017-2025, Pegawai P-17, Biro Administrasi, Staf Arsip, BERLAKU S/D 31.12.2027, LATIHAN FIKTIF P-17, ITF barcode 00172025. Ruler (H06): 0 6 12 18 24 30, Log akun, Persetujuan, Surat keluar, 3 Mei pukul 08.00, 4 Mei pukul 08.00, BATAS 24 JAM. No 4 Mei 12.00, 28 jam or 4 jam anywhere.',
    }
    K.register('H01', engine='GLB', clip='ReleaseCard', durationMs=1200, targetNode='H01_Card',
               nodes={'H01_Card': {'pivot': w(cardroot), 'motion': 'translation -Y (glTF) 16 mm = 0.512 units, 160-640 ms, smootherstep, no bounce; held 9 mm above the guide bar'},
                      'H01_Jaw': {'pivot': w(jaw), 'axis': [1, 0, 0], 'motion': 'rotation about X: opens 12 deg (front lip moves +Z) 0-180 ms, holds, closes 760-1200 ms with one small spring overshoot'},
                      'H01_Stand': {'static': True}},
               rest='card held in the clip, bottom edge 16 mm above the table', end='card standing in the guide slot on the table, jaw closed on air',
               reset='play the clip backwards or set time 0; time 0 is the held pose')
    K.register('H02', engine='GLB', clip='PeelCorner', durationMs=620, targetNode='H02_Peel1',
               nodes={'H02_Rig': {'parent': 'H01_Card > H02'}, 'H02_Flap': {'skinned': True, 'bones': [b[0] for b in bones]},
                      **{b[0]: {'pivot': K.gl((rig.matrix_world @ rig.data.bones[b[0]].head_local)), 'axis': 'bone local X = hinge line direction'} for b in bones}},
               motion='Front skin corner (u+v < 48.5 mm from the top-left corner) peels: tip first, release ends on a 6 mm band beyond the adhesive line (u+v = 40). Final pose: band 10 deg, then the flap stands at 90 to 110 deg from the card (edge-on from the front camera); its reach over the card is at most 5.9 mm from the hinge, so it never hangs over the contact module.',
               rest='flat on the card', end='curled back, contact module exposed', reset='reverse plays the re-adhesion')
    K.register('H03', engine='GLB', clip='ExplodeContact', durationMs=720, targetNode='H03_Contact',
               nodes={'H03_Contact': {'pivot': w(parts['contact']), 'motion': '+Z 5 mm, 0-480 ms'},
                      'H03_Substrate': {'pivot': w(parts['substrate']), 'motion': '+Z 3 mm, 120-600 ms'},
                      'H03_Die': {'pivot': w(parts['die']), 'motion': '+Z 1 mm, 240-720 ms'}},
               rest='module seated in its cavity', end='three layers separated 1, 3 and 5 mm in front of the card', reset='reverse closes in the opposite order',
               requires='Play after PeelCorner has finished (or with the flap hidden); the flap clears the module only when peeled.')
    K.register('H04', engine='RT', track='sweepFoil', nodes={'H04_Foil': {'pivot': w(parts['foil']), 'material': 'P17_Foil (metallic, anisotropy 0.8)'}, 'H04_Light': {'pivot': w(bpy.data.objects['H04_Light'])}},
               note='Runtime drives the foil sheen and the edge light; drag limit +-12 deg about Y on the card front.')
    K.register('H05', engine='RT', track='cutTitle', nodes={n: {'pivot': w(bpy.data.objects[n])} for n in ('H05_Title', 'H05_Line', 'H05_Date')},
               note='Anchors on the card front at rest (held). They move with H01_Card. H05_Line marks the start of the printed orange line.')
    K.register('H06', engine='RT', track='reconcileClock', nodes={**{m.name: {'pivot': w(m), 'axis': [1, 0, 0]} for m in marks}, 'H06_Ruler': {'static': True}},
               unitsPerHour=round(K.mm(3.0), 5), hourZeroX=round(K.mm(x0), 5),
               note='Markers rest at 0 h in three lanes (z = -3.6, 0, +3.6 mm). Runtime sets local x = hourZeroX + hours * unitsPerHour (0, 2, 28). Ruler (100 x 18 mm, glTF z -12..6 mm in H06 space) is printed 0 to 30 h with lane labels Surat keluar (Mark0), Persetujuan (Mark1), Log akun (Mark2), the 24 h limit line, hatching 24 to 30 h and the dates 3 Mei pukul 08.00 / 4 Mei pukul 08.00. The 4 h label stays a runtime overlay: printing it would give away the answer.')


if __name__ == '__main__':
    build()
