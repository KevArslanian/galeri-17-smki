"""Room F: the closing. The same card P-17 stands in the guide slot; F01 ReturnCard lifts it, turns it to its
back face and lays it, back up, on a desk reader. F02 (closeCase) is runtime; this file gives it the closing
timeline line, the evidence index card (lesson 8 timeline and finding) and an anchor."""
import math
import bpy
from mathutils import Vector
import smki as K
import card as C
from h import shot, swap_normal

F = 0.015
START = (-45.0, 0.0, 0.0)          # card bottom centre, standing in the slot
READER = (70.0, -30.0)             # reader centre (x, y), top at z = 12
PAD_TOP = 12.0
INDEX = (-44.5, -48.0)             # F02 index card centre (x, y): ISO A7, 105 x 74 x 0.25 mm, top edge at the back
ATLAS_H = 78.75                    # studio/tex_f.py: card face 0..74 mm, orange patch 75..78.75 mm


def build():
    root = K.setup('F', F)
    steel = K.mat('H_Steel', color=K.srgb('#8B9496'), rough=0.3, metal=1.0, aniso=0.6)
    black = K.mat('H_Blackened', color=K.srgb('#2B2825'), rough=0.42, metal=0.85, aniso=0.3)
    glass = K.mat('F_ReaderGlass', color=K.srgb('#0E0F0F'), rough=0.08, specular=0.8)
    heat = K.mat('H_Heat', color=K.srgb('#FF5638'), rough=0.48, emission=K.srgb('#FF5638'), emission_strength=0.4)

    f01 = K.empty('F01', root)
    gx = START[0]
    K.join('F01_Guide', [K.box('g_F', (112, 9.4, 7), (gx, -5.3, 3.5), black, f01, bevel=0.6, segs=3),
                         K.box('g_B', (112, 9.4, 7), (gx, 5.3, 3.5), black, f01, bevel=0.6, segs=3),
                         K.box('g_L', (11.5, 1.4, 7), (gx - 50.25, 0, 3.5), black, f01, bevel=0.2),
                         K.box('g_R', (11.5, 1.4, 7), (gx + 50.25, 0, 3.5), black, f01, bevel=0.2),
                         *[K.cyl(f'g_s{sx}', 1.6, 0.6, (gx + sx, -5.3, 7.15), 'Z', steel, f01, segs=20, bevel=0.2) for sx in (-44.0, 44.0)]])
    rx, ry = READER
    K.join('F01_Reader', [K.box('rd_body', (110, 80, PAD_TOP - 1), (rx, ry, (PAD_TOP - 1) / 2), black, f01, bevel=3, segs=3),
                          K.box('rd_glass', (98, 68, 1.2), (rx, ry, PAD_TOP - 0.6), glass, f01, bevel=0.4),
                          K.box('rd_led', (60, 1.2, 1.5), (rx, ry - 40.2, 7.5), heat, f01, bevel=0.3)])

    card = K.empty('F01_Card', f01, START)
    card.rotation_mode = 'ZYX'  # Z (turn to the back) applies first, then X (lay down)
    parts = C.build('F01', card, rig=False)
    swap_normal()

    # ReturnCard 850 ms. Final pose: back face up, card centred on the reader glass.
    end = (rx, ry - C.H / 2, PAD_TOP + C.T / 2 + 0.1)

    def x(ms):
        return K.mm(START[0] + (end[0] - START[0]) * K.ease((ms - 300) / 550, 'inout')) if ms > 300 else K.mm(START[0])

    def y(ms):
        return K.mm(START[1] + (end[1] - START[1]) * K.ease((ms - 300) / 550, 'inout')) if ms > 300 else K.mm(START[1])

    def z(ms):
        if ms <= 260:
            return K.mm(72.0 * K.ease(ms / 260, 'out'))
        if ms <= 600:
            return K.mm(72.0)
        return K.mm(72.0 + (end[2] - 72.0) * K.ease((ms - 600) / 250, 'inout'))
    K.track('ReturnCard', card, 'location', x, 850, index=0)
    K.track('ReturnCard', card, 'location', y, 850, index=1)
    K.track('ReturnCard', card, 'location', z, 850, index=2)
    K.track('ReturnCard', card, 'rotation_euler', K.segs((160, 620, 0.0, math.pi, 'inout')), 850, index=2)
    K.track('ReturnCard', card, 'rotation_euler', K.segs((380, 760, 0.0, -math.pi / 2, 'inout')), 850, index=0)

    # F02: closing timeline, a thin orange line on the table in front, and an anchor at its start. The evidence
    # index card in front of the guide prints the lesson 8 timeline and finding; it shares one atlas material
    # with the line (the line samples the orange patch), so both stay one static mesh and one draw call.
    f02 = K.empty('F02', root)
    paper = K.mat('F02_Index', tex='f_index.jpg', rough=0.86)
    tl = K.box('F02_Timeline', (226, 1.2, 0.3), (12, -88, 0.15), paper, f02, bevel=0)
    patch = (0.5, 1 - (75.0 + ATLAS_H) / 2 / ATLAS_H)
    for lp in tl.data.uv_layers.active.data:
        lp.uv = patch
    idx = K.grid_sheet('F02_Index', 105, 74, 1, 1, 'XY', (*INDEX, 0.25), paper, f02, thick_mm=0.25)
    vb = 1 - 74.0 / ATLAS_H
    for lp in idx.data.uv_layers.active.data:
        lp.uv = (lp.uv[0], vb + lp.uv[1] * (1 - vb))
    K.join('F02_Timeline', [tl, idx])
    K.empty('F02_Anchor', f02, (-101, -88, 0.3))

    # Paragraph shots (design/beats/8.json). Index card: u, v in mm from its top left corner.
    ix, iy = INDEX[0] - 52.5, INDEX[1] + 37.0
    on_index = lambda u0, u1, v0, v1: [(ix + u, iy - v, 0.25) for u in (u0, u1) for v in (v0, v1)]
    # Card back after ReturnCard: back image u, v map to x = rx - W/2 + u, y = ry + H/2 - v, top face z.
    zb = PAD_TOP + C.T / 2 + 0.1 + C.T / 2
    on_back = [(rx - C.W / 2 + u, ry + C.H / 2 - v, zb) for u in (28.0, C.W) for v in (16.0, C.H)]
    shots = {
        'CAM_F02_s01': shot('F02_s01', root, on_index(4, 101, 12.5, 40.5), 0, 72, paragraphs='0.0: index card GARIS WAKTU: 3 Mei pukul 08.00, 3 Mei pukul 10.00, 4 Mei pukul 08.00 (Batas 24 jam), 4 Mei pukul 12.00, 4 jam, 28 jam'),
        'CAM_F01_s01': shot('F01_s01', root, on_back, 0, 68, paragraphs='1.0: card back on the reader after ReturnCard: Kembalikan kartu saat hubungan kerja berakhir. / Menyerahkan kartu tidak sama dengan menonaktifkan akun.'),
        'CAM_F02_s02': shot('F02_s02', root, on_index(4, 101, 41.5, 73.0), 0, 72, paragraphs='2.0: index card RUMUSAN TEMUAN: Kriteria, Kondisi, Bukti, Kesenjangan'),
    }

    bpy.context.view_layer.update()
    w = K.world_pivot
    K.S['notes'] = {
        'shots': shots,
        'orientation': 'glTF +Y up, front +Z; table at y = 0. Card starts upright (front to +Z) in the slot on the left; the reader is on the right, nearer the camera.',
        'scale': 'Real millimetres times 0.015. Card 85.60 x 53.98 mm = 1.284 x 0.810 units. Same card build as room H (lib/card.py), print and materials identical.',
        'lights': 'Same as H: key from upper left front, thin rim from upper right behind.',
        'camera': {'start': {'target': K.gl(K.mm(Vector((10, -10, 25)))), 'dir_to_camera': [0.0, 0.35, 0.94], 'lens_mm_equiv': 50},
                   'end': {'target': K.gl(K.mm(Vector((rx, ry, PAD_TOP)))), 'dir_to_camera': [0.0, 0.72, 0.69], 'lens_mm_equiv': 70, 'note': 'reads the back text: Menyerahkan kartu tidak sama dengan menonaktifkan akun.'}},
    }
    K.register('F01', engine='GLB', clip='ReturnCard', durationMs=850, targetNode='F01_Card',
               nodes={'F01_Card': {'pivot': w(card), 'motion': 'lift 72 mm (0-260 ms), turn 180 deg about the vertical (160-620 ms), lay back (top edge away from the camera, 380-760 ms), move onto the reader (300-850 ms), land 850 ms; back face up'},
                      'F01_Guide': {'static': True}, 'F01_Reader': {'static': True}},
               rest='card upright in the slot, front to the camera', end='card lying on the reader, back face up and readable from the front camera')
    K.register('F02', engine='RT', track='closeCase', nodes={'F02_Anchor': {'pivot': w(bpy.data.objects['F02_Anchor'])}, 'F02_Timeline': {'static': True}},
               note='Runtime builds the decision list. F02_Timeline is one static mesh: the closing line and the A7 evidence index card in front of the guide (x -97..8 mm, z 11..85 mm in glTF), which prints the lesson 8 timeline (3 Mei pukul 08.00, 10.00, 4 Mei pukul 08.00, 4 Mei pukul 12.00, 4 jam, 28 jam) and the finding in four elements.')
    K.export('F')


if __name__ == '__main__':
    build()
