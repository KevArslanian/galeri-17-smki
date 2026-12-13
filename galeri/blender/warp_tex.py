"""Face art for the archive cards of the SMKI light jump: eight index cards in one 4 x 2 atlas.

Run with the system Python (Pillow); warp_card.py then packs the atlas into CARD.glb.
Each cell is a whole card seen from the front: a 54 px tab strip on top (transparent unless the card is a divider)
and a 512 x 306 body, the 127 x 76 mm proportion of a library catalogue card. Alpha cuts the rounded corners,
the tab and the punched hole, so one bent quad in Blender carries every shape.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).with_name('tex') / 'warp_cards.png'
CW, CH, TAB = 512, 360, 54
FONT = '/System/Library/Fonts/Supplemental/'
typed = ImageFont.truetype(FONT + 'Courier New Bold.ttf', 22)
typed_s = ImageFont.truetype(FONT + 'Courier New.ttf', 17)
head = ImageFont.truetype(FONT + 'Georgia Bold.ttf', 25)
small = ImageFont.truetype(FONT + 'Georgia.ttf', 17)
stamp_f = ImageFont.truetype(FONT + 'Courier New Bold.ttf', 19)

annex = {c['code']: c for c in json.loads((ROOT / 'data' / 'annex.json').read_text())}
PAPER, KRAFT, INK, RULE, MARGIN = (239, 231, 212), (214, 191, 150), (38, 36, 40), (150, 176, 196), (196, 70, 52)
HOT, GREEN = (232, 92, 46), (28, 86, 78)


def body(d, x, fill, tab=None):
    """Card outline in one cell: rounded body and, for dividers, a tab rising above it on the left third."""
    d.rounded_rectangle([x + 2, TAB, x + CW - 3, CH - 3], 14, fill=fill)
    if tab:
        d.rounded_rectangle([x + 22, 8, x + 210, TAB + 16], 12, fill=tab)


def ruled(d, x, top, rows, step=30):
    for i in range(rows):
        y = top + i * step
        d.line([x + 26, y, x + CW - 26, y], fill=RULE, width=2)
    d.line([x + 62, TAB + 14, x + 62, CH - 16], fill=MARGIN, width=2)


def hole(d, x):
    d.ellipse([x + CW // 2 - 13, CH - 46, x + CW // 2 + 13, CH - 20], fill=(0, 0, 0, 0))


def wrap(text, width):
    words, lines, line = text.split(), [], ''
    for w in words:
        if len(line) + len(w) + 1 > width:
            lines.append(line)
            line = w
        else:
            line = (line + ' ' + w).strip()
    return lines + [line]


def control(d, x, code, y0=TAB + 18):
    c = annex[code]
    d.text((x + 74, y0), 'A.' + code, font=typed, fill=INK)
    d.text((x + CW - 30, y0 + 2), c['theme'].upper(), font=typed_s, fill=HOT, anchor='ra')
    for i, line in enumerate(wrap(c['title_id'], 30)[:2]):
        d.text((x + 74, y0 + 40 + i * 30), line, font=typed_s, fill=INK)


img = Image.new('RGBA', (CW * 4, CH * 2), (0, 0, 0, 0))
cells = [(i % 4 * CW, i // 4 * CH) for i in range(8)]


def cell(i):
    layer = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    return layer, ImageDraw.Draw(layer)


def put(i, layer):
    img.alpha_composite(layer, cells[i])


# 0 and 5: catalogue cards for real controls.
for i, code in [(0, '5.15'), (5, '8.5')]:
    layer, e = cell(i)
    body(e, 0, PAPER)
    ruled(e, 0, TAB + 120, 6)
    control(e, 0, code)
    hole(e, 0)
    put(i, layer)

# 1 kraft divider with an orange tab for theme A.5.
layer, e = cell(1)
body(e, 0, KRAFT, tab=HOT)
e.text((116, 30), 'A.5', font=head, fill=(255, 246, 232), anchor='mm')
e.text((40, TAB + 40), 'Organisasi', font=head, fill=INK)
e.text((40, TAB + 84), '37 kontrol', font=small, fill=(92, 70, 44))
for i in range(4):
    e.line([40, TAB + 140 + i * 34, CW - 40, TAB + 140 + i * 34], fill=(176, 150, 110), width=2)
put(1, layer)

# 2 evidence card with a round red stamp over the typed lines.
layer, e = cell(2)
body(e, 0, PAPER)
ruled(e, 0, TAB + 120, 6)
control(e, 0, '5.28')
st = Image.new('RGBA', (190, 190), (0, 0, 0, 0)); s = ImageDraw.Draw(st)
s.ellipse([6, 6, 184, 184], outline=MARGIN + (210,), width=7)
s.ellipse([24, 24, 166, 166], outline=MARGIN + (190,), width=3)
s.text((95, 84), 'TERVERIFIKASI', font=stamp_f, fill=MARGIN + (220,), anchor='mm')
s.text((95, 110), 'AUDIT', font=stamp_f, fill=MARGIN + (220,), anchor='mm')
layer.alpha_composite(st.rotate(-14, resample=Image.BICUBIC), (290, 140))
hole(e, 0)
put(2, layer)

# 3 audit plan checklist.
layer, e = cell(3)
body(e, 0, PAPER)
e.text((40, TAB + 20), 'Rencana audit', font=head, fill=INK)
for i, (label, done) in enumerate([('Tujuan dan ruang lingkup', 1), ('Kriteria audit', 1), ('Jadwal wawancara', 1), ('Daftar bukti', 0), ('Rapat penutup', 0)]):
    yy = TAB + 70 + i * 40
    e.rectangle([40, yy, 62, yy + 22], outline=INK, width=2)
    if done:
        e.line([43, yy + 11, 50, yy + 19, 60, yy + 3], fill=HOT, width=4)
    e.text((78, yy - 1), label, font=typed_s, fill=INK)
put(3, layer)

# 4 graph-paper card with a small likelihood by impact matrix.
layer, e = cell(4)
body(e, 0, (233, 238, 230))
for gx in range(14, CW, 18):
    e.line([gx, TAB + 4, gx, CH - 6], fill=(198, 214, 204), width=1)
for gy in range(TAB + 10, CH, 18):
    e.line([6, gy, CW - 6, gy], fill=(198, 214, 204), width=1)
e.text((36, TAB + 16), 'Matriks risiko', font=head, fill=INK)
heat = [(120, 170, 110), (214, 196, 96), (232, 140, 70), (210, 72, 52)]
for r in range(4):
    for c in range(4):
        e.rectangle([300 + c * 42, TAB + 60 + r * 42, 338 + c * 42, TAB + 98 + r * 42], fill=heat[min(3, (3 - r + c) // 2)])
e.text((36, TAB + 70), 'Kemungkinan', font=typed_s, fill=INK)
e.text((36, TAB + 100), 'x Dampak', font=typed_s, fill=INK)
put(4, layer)

# 6 green divider for clause 6.
layer, e = cell(6)
body(e, 0, (224, 230, 222), tab=GREEN)
e.text((116, 30), 'Klausul 6', font=small, fill=(236, 244, 238), anchor='mm')
e.text((40, TAB + 40), 'Perencanaan', font=head, fill=INK)
e.text((40, TAB + 84), 'Risiko dan peluang', font=small, fill=(52, 70, 64))
put(6, layer)

# 7 finding card, typed with a red underline.
layer, e = cell(7)
body(e, 0, PAPER)
ruled(e, 0, TAB + 120, 6)
e.text((74, TAB + 18), 'TEMUAN', font=typed, fill=MARGIN)
for i, line in enumerate(wrap('Hak akses pegawai keluar tidak dicabut dalam 24 jam.', 34)[:3]):
    e.text((74, TAB + 58 + i * 30), line, font=typed_s, fill=INK)
e.line([74, TAB + 150, 330, TAB + 146], fill=MARGIN, width=3)
hole(e, 0)
put(7, layer)

OUT.parent.mkdir(exist_ok=True)
img.save(OUT, optimize=True)
print(OUT, OUT.stat().st_size)
