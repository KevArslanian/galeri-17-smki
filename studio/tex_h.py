"""Room H ruler print (H06): 0 to 30 h at 3 mm per hour, three labelled marker lanes, the 24 h limit and the
dates the lesson gives at the start (3 Mei pukul 08.00, 4 Mei pukul 08.00). Nothing here may show the later
reveal (4 Mei 12.00, 28 jam, 4 jam).
Ruler local frame: x -50..50 mm, y -6..12 mm (front to back); lanes sit at y = -3.6, 0, 3.6 (H06_Mark0..2).
Image: u = x + 50, t = 12 - y (top of the image is the back edge). Run: python3 studio/tex_h.py
"""
from PIL import Image, ImageDraw
from textures_card import Sheet, INK, HEAT, STEEL

L, W = 100.0, 18.0
MR_STEEL, MR_PRINT = (0, 90, 255), (0, 170, 0)   # G roughness 0.35 / 0.67, B metallic 1 / 0


def ux(h):
    return 5.0 + 3.0 * h


def draw(s, ink, heat, bg):
    """Same shapes on the colour sheet and on the metallicRoughness sheet (ink and heat are the print colour)."""
    a = lambda c, k: c + (int(255 * k),)
    lanes = {'heat': 8.4, 'steel': 12.0, 'ink': 15.6}
    for h in range(31):  # faint hour grid across the lanes, a little stronger every 6 h
        s.rect(ux(h) - 0.05, 6.6, ux(h) + 0.05, 17.4, a(ink, 0.18 if h % 6 == 0 else 0.09))
    for t in (10.2, 13.8, 17.4):
        s.rect(ux(0), t - 0.05, ux(30), t + 0.05, a(ink, 0.22))
    # Past the limit: hatching over the lanes, clipped to 24..30 h.
    hatch = Image.new('L', s.img.size, 0)
    hd = ImageDraw.Draw(hatch)
    x0, x1 = s.p(ux(24), 6.6)[0], s.p(ux(30), 6.6)[0]
    y0, y1 = s.p(0, 6.6)[1], s.p(0, 17.4)[1]
    step, w = 1.1 * s.k, max(1, int(0.14 * s.k))
    x = x0 - (y1 - y0)
    while x < x1:
        hd.line([(x, y1), (x + (y1 - y0), y0)], fill=int(255 * 0.55), width=w)
        x += step
    clip = Image.new('L', s.img.size, 0)
    ImageDraw.Draw(clip).rectangle([x0, y0, x1, y1], fill=255)
    from PIL import ImageChops
    s.img.paste(Image.new('RGB', s.img.size, heat), (0, 0), ImageChops.multiply(hatch, clip))
    # Lane labels on a clean backing so the grid does not run through the letters.
    for key, text in (('heat', 'Log akun'), ('steel', 'Persetujuan'), ('ink', 'Surat keluar')):
        t = lanes[key]
        s.rect(ux(3.5) - 0.5, t - 1.25, ux(3.5) + 15.5, t + 1.25, bg + (255,))
        s.text(ux(3.5), t + 0.75, text, 1.5, heat if key == 'heat' else ink, 600)
    # Scale: axis, ticks, numerals.
    s.rect(ux(0), 6.43, ux(30), 6.57, ink)
    for h in range(31):
        ln, wd = (2.0, 0.10) if h % 6 == 0 else ((1.4, 0.08) if h % 3 == 0 else (0.9, 0.08))
        s.rect(ux(h) - wd, 6.5 - ln, ux(h) + wd, 6.5, ink)
        if h % 6 == 0:
            s.text(ux(h), 4.05, str(h), 1.4, ink, 600, anchor='ms')
    # Limit line across the whole width (broken around its numeral), then the dates known at the start of the case.
    s.rect(ux(24) - 0.15, 0.4, ux(24) + 0.15, 2.45, heat)
    s.rect(ux(24) - 0.15, 4.35, ux(24) + 0.15, 17.6, heat)
    s.text(ux(0) - 0.2, 2.1, '3 Mei pukul 08.00', 1.5, ink, 600)
    s.text(ux(24) - 0.7, 2.1, '4 Mei pukul 08.00', 1.5, ink, 600, anchor='rs')
    s.text(ux(24) + 0.7, 2.1, 'BATAS 24 JAM', 1.5, heat, 700, tracking=0.08)


def ruler():
    s = Sheet(L, W, 2048, STEEL)
    draw(s, INK, HEAT, STEEL)
    s.save('h_ruler_color.jpg', 2048, quality=90)
    m = Sheet(L, W, 2048, MR_STEEL)
    draw(m, MR_PRINT, MR_PRINT, MR_STEEL)
    m.save('h_ruler_mr.png', 1024)


def card_normal_jpg():
    """The laminate normal map re-encoded as a 4:4:4 JPEG for rooms H and F: the PNG costs about 0.6 MB per GLB
    and the new ruler and index prints have to fit inside the existing GLB size."""
    import os
    from textures_card import OUT
    im = Image.open(os.path.join(OUT, 'card_normal.png')).convert('RGB')
    im.save(os.path.join(OUT, 'h_card_normal.jpg'), quality=93, subsampling=0)
    print('wrote h_card_normal.jpg', im.size)


if __name__ == '__main__':
    ruler()
    card_normal_jpg()
