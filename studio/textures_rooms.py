"""Paper, label, map and screen textures for rooms B1 to B7 and F (system python3, Pillow).

Printed words are limited to labels the plan or the class material already uses (IDs, titles of the
32 UCD documents, E1 to E7, Annex themes). Body text is drawn as grey bars, never invented content.
"""
import math, os, random
import numpy as np
from PIL import Image
from textures_card import Sheet, fibers, guilloche_band, barcode_itf, INK, PAPER, HEAT, RED_INK, STEEL, OUT

GREY = (150, 146, 136)
GREEN = (20, 95, 80)


def bars(s, x, y, w, rows, pitch=3.2, h=1.0, seed=1, tone=GREY, ragged=0.35):
    rnd = random.Random(seed)
    for i in range(rows):
        ww = w * (1 - rnd.random() * ragged) if i % 5 != 4 else w * rnd.uniform(0.2, 0.5)
        s.rect(x, y + i * pitch, x + ww, y + i * pitch + h, tone + (255,))


def table(s, x, y, w, cols, rows, rh, seed=2, header=None):
    s.rect(x, y, x + w, y + 0.25, INK)
    cx = [x + w * c for c in cols]
    if header:
        for c, t in zip(cx, header):
            s.text(c + 0.8, y - 1.0, t, 1.25, INK, 650, tracking=0.08)
    rnd = random.Random(seed)
    for r in range(rows):
        yy = y + 1.2 + r * rh
        for i, c in enumerate(cx):
            nxt = cx[i + 1] if i + 1 < len(cx) else x + w
            s.rect(c + 0.8, yy + rh * 0.3, c + 0.8 + (nxt - c - 2) * rnd.uniform(0.35, 0.9), yy + rh * 0.3 + 1.0, GREY + (255,))
        s.rect(x, yy + rh - 0.1, x + w, yy + rh, (205, 200, 188))


def page(name, title, sub=None, w=210, h=297, px=1024, seed=3, rows=34, kind='text', header=None, mark=None):
    s = Sheet(w, h, px, PAPER)
    fibers(s, int(w * h / 30), seed, alpha=8)
    m = w * 0.09
    s.text(m, m + 6, title, w * 0.032, INK, 700, tracking=0.05)
    if sub:
        s.text(m, m + 6 + w * 0.05, sub, w * 0.017, INK + (170,), 500, tracking=0.08)
    s.rect(m, m + 6 + w * 0.075, w - m, m + 6 + w * 0.075 + 0.35, INK)
    top = m + 6 + w * 0.11
    if kind == 'table':
        table(s, m, top + 8, w - 2 * m, header and [i / len(header) for i in range(len(header))] or [0, 0.3, 0.6], rows, (h - top - m - 12) / rows, seed, header)
    else:
        bars(s, m, top, w - 2 * m, rows, pitch=(h - top - m) / rows, h=w * 0.0075, seed=seed)
    if mark:
        s.text(w - m, h - m * 0.5, mark, w * 0.016, RED_INK, 650, anchor='rs', tracking=0.1)
    return s.save(name, px, 88)


def revision_overlay():
    """Transparent revision layer for B13: red-ink corrections and register crosses (PNG with alpha)."""
    w, h = 210, 297
    s = Sheet(w, h, 1024, (255, 255, 255))
    s.img = s.img.convert('RGBA'); s.img.putalpha(0)
    from PIL import ImageDraw
    s.d = ImageDraw.Draw(s.img, 'RGBA')
    for (x, y) in ((12, 12), (198, 12), (12, 285), (198, 285)):
        s.line([(x - 6, y), (x + 6, y)], INK + (255,), 0.35); s.line([(x, y - 6), (x, y + 6)], INK + (255,), 0.35)
        s.d.ellipse([*s.p(x - 3, y - 3), *s.p(x + 3, y + 3)], outline=INK + (255,), width=max(1, int(0.35 * s.k)))
    rnd = random.Random(9)
    for i in range(7):
        y = 70 + i * 28 + rnd.uniform(-3, 3)
        s.line([(120, y), (150, y + 1.5)], RED_INK + (230,), 0.5)
    s.d.ellipse([*s.p(118, 150), *s.p(160, 166)], outline=HEAT + (255,), width=int(0.6 * s.k))
    s.save('revision_overlay.png', 1024)


def labels():
    """Label strips: drawer fronts A.5 to A.8, levers, folders, zones, workpaper tabs."""
    items = {
        'label_rails.png': [('A.5', 'Organisasi · 37'), ('A.6', 'Orang · 8'), ('A.7', 'Fisik · 14'), ('A.8', 'Teknologi · 34')],
        'label_levers.png': [('01', 'Kriteria'), ('02', 'Kondisi'), ('03', 'Bukti'), ('04', 'Kesenjangan')],
        'label_folders.png': [('', 'Program'), ('', 'Prosedur'), ('', 'Rencana'), ('', '')],
    }
    for name, rows in items.items():
        s = Sheet(160, 160, 1024, PAPER)
        for i, (code, txt) in enumerate(rows):
            y = i * 40
            s.rect(0, y + 39.4, 160, y + 40, INK)
            if code:
                s.text(8, y + 25, code, 13, INK, 760, tracking=-0.2)
            s.text(8 if not code else 62, y + 24, txt, 7.2 if code else 10, INK, 560)
        s.save(name, 1024)
    s = Sheet(160, 40, 1024, PAPER)  # workpaper tabs: E1..E7 in 7 cells
    for i in range(7):
        x = i * 160 / 7
        s.rect(x, 0, x + 0.4, 40, INK)
        s.text(x + 160 / 14, 26, f'E{i + 1}', 12, INK, 760, anchor='ms')
    s.save('label_tabs.png', 1024)
    s = Sheet(160, 20, 1024, PAPER)  # zone codes for the eight UCD locations
    for i, c in enumerate(['AC', 'AM', 'HR', 'PS', 'EP', 'LM', 'BC', 'ND']):
        x = i * 20
        s.rect(x, 0, x + 0.3, 20, INK)
        s.text(x + 10, 14, c, 8.5, INK, 780, anchor='ms')
    s.save('label_zones.png', 1024)


def graph_sheet():
    """B2 drafting sheet: fine grid, register line in orange as the matrix axes, row and column scale labels."""
    w, h = 800, 600
    s = Sheet(w, h, 2048, PAPER)
    fibers(s, 9000, 21, alpha=7)
    for x in range(0, w + 1, 10):
        s.rect(x - 0.15, 0, x + 0.15, h, (214, 208, 196) if x % 50 else (190, 184, 170))
    for y in range(0, h + 1, 10):
        s.rect(0, y - 0.15, w, y + 0.15, (214, 208, 196) if y % 50 else (190, 184, 170))
    ox, oy = 150, 520
    s.rect(ox - 1.2, 60, ox + 1.2, oy, HEAT)       # vertical axis: likelihood
    s.rect(ox, oy - 1.2, w - 60, oy + 1.2, HEAT)   # horizontal axis: impact
    for i, v in enumerate([1, 2, 4, 8, 10]):
        y = oy - 40 - i * 90
        s.text(ox - 22, y + 6, str(v), 18, INK, 650, anchor='rs')
    for i, v in enumerate([1, 10, 50, 100, 200]):
        x = ox + 50 + i * 110
        s.text(x, oy + 40, str(v), 18, INK, 650, anchor='ms')
    s.text(ox - 22, 50, 'KEMUNGKINAN', 9, INK, 650, anchor='rs', tracking=0.4)
    s.text(w - 60, oy + 72, 'DAMPAK', 9, INK, 650, anchor='rs', tracking=0.4)
    s.save('graph_sheet.jpg', 2048, 86)


def campus_map():
    """B7 fictional campus: contours, roads, route in orange, 8 numbered sites. 1200 x 800 mm."""
    w, h = 1200, 800
    s = Sheet(w, h, 2048, (233, 230, 221))
    fibers(s, 12000, 31, alpha=6)
    rnd = np.random.default_rng(4)
    for k in range(22):
        cx, cy, r0 = 600 + 380 * math.cos(k), 400 + 220 * math.sin(k * 1.7), 40 + k * 22
        pts = [(cx + (r0 + 18 * math.sin(a * 3 + k)) * math.cos(a), cy + (r0 * 0.62 + 12 * math.cos(a * 2 - k)) * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 400)]
        s.line(pts, (196, 190, 176, 255), 0.6)
    roads = [[(0, 300), (400, 320), (800, 260), (1200, 300)], [(0, 560), (500, 540), (1200, 600)], [(320, 0), (340, 800)], [(860, 0), (840, 800)]]
    for r in roads:
        s.line(r, (250, 249, 245, 255), 26)
        s.line(r, (205, 199, 186, 255), 1.0)
    sites = [(180, 200), (470, 180), (720, 160), (1020, 200), (170, 640), (470, 680), (730, 650), (1030, 660)]
    s.line(sites[:4] + sites[::-1][:4], HEAT + (255,), 4)
    for i, (x, y) in enumerate(sites):
        s.d.ellipse([*s.p(x - 26, y - 26), *s.p(x + 26, y + 26)], fill=INK + (255,))
        s.text(x, y + 9, str(i + 1), 24, PAPER, 760, anchor='ms')
    s.save('campus_map.jpg', 2048, 86)
    return sites


def scroll_plan():
    """B4 audit plan scroll, 420 x 297 mm: title, a table of sessions as bars, signature boxes."""
    w, h = 420, 297
    s = Sheet(w, h, 2048, PAPER)
    fibers(s, 5000, 41, alpha=8)
    s.text(24, 36, 'Rencana Audit', 12, INK, 720)
    s.text(24, 50, 'Kasus UDN · Lembar kerja latihan', 4.2, INK + (170,), 520, tracking=0.08)
    s.rect(24, 58, w - 24, 58.6, INK)
    table(s, 24, 76, w - 48, [0, 0.16, 0.42, 0.7], 9, 18, 6, ['Sesi', 'Kegiatan', 'Auditee', 'Metode'])
    s.rect(24, 260, 140, 261, INK); s.rect(160, 260, 276, 261, INK)
    s.text(24, 270, 'Ketua tim audit', 3.6, INK + (160,), 520); s.text(160, 270, 'Auditee', 3.6, INK + (160,), 520)
    s.rect(w - 30, 66, w - 26, 280, HEAT)
    s.save('scroll_plan.jpg', 2048, 86)


def screen():
    """B53 terminal screen: dark glass, faint list rows; the readable text is DOM."""
    s = Sheet(300, 190, 1024, (18, 21, 21))
    for i in range(14):
        y = 30 + i * 11
        s.rect(16, y, 16 + 40, y + 3, (70, 78, 78))
        s.rect(66, y, 66 + 120 * (0.5 + 0.5 * math.sin(i * 1.7) ** 2), y + 3, (52, 60, 60))
        s.rect(250, y, 284, y + 3, (34, 120, 100) if i % 4 else (180, 70, 50))
    s.rect(16, 16, 284, 17, (70, 78, 78))
    s.save('screen.jpg', 1024, 86)


if __name__ == '__main__':
    page('sheet_record.jpg', 'Daftar Nilai', 'Berkas latihan · nama mahasiswa fiktif', kind='table', rows=22, header=['NIM fiktif', 'Nama fiktif', 'Nilai'], seed=11, mark='LATIHAN')
    page('sheet_reference.jpg', 'Lembar Acuan', 'Salinan terdaftar', kind='table', rows=22, header=['Baris', 'Nilai', 'Paraf'], seed=12)
    page('sheet_text.jpg', 'Catatan', None, seed=13, rows=36)
    page('sheet_hr.jpg', 'AC-03 HR Termination Summary', 'Kelompok 1 UCD · dokumen awal', kind='table', rows=16, header=['User ID', 'Unit', 'Tanggal efektif'], seed=14)
    page('sheet_form.jpg', 'Formulir Permintaan Akses', 'Isi sesuai paket bukti', kind='table', rows=12, header=['Bagian', 'Isian', 'Paraf'], seed=15)
    page('sheet_report.jpg', 'Laporan Temuan', 'Kriteria · Kondisi · Bukti · Kesenjangan', seed=16, rows=30)
    page('sheet_note.jpg', 'Catatan Klasifikasi', None, seed=17, rows=26)
    page('sheet_soa.jpg', 'Statement of Applicability', 'Latihan FintechPintar', kind='table', rows=18, header=['Kontrol', 'Berlaku', 'Alasan', 'Status'], seed=18)
    page('sheet_folio.jpg', 'Folio Kontrol', 'Istilah · maksud · contoh bukti', seed=19, rows=32)
    page('sheet_diagram.jpg', 'ND-03 Network Diagram Register', 'Kelompok 8 UCD', seed=20, rows=20)
    page('sheet_workpaper.jpg', 'Kertas Kerja Audit', 'E1 sampai E7', kind='table', rows=18, header=['Ref', 'Uraian', 'Bukti'], seed=21)
    page('sheet_tujuan.jpg', 'Tujuan Audit', 'Kasus UDN', seed=22, rows=28)
    page('sheet_lingkup.jpg', 'Lingkup Audit', 'Kasus UDN', seed=23, rows=28)
    page('sheet_kriteria.jpg', 'Kriteria Audit', 'Kasus UDN', seed=24, rows=28)
    revision_overlay(); labels(); graph_sheet(); campus_map(); scroll_plan(); screen()
