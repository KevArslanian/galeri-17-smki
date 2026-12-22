// Risk scale copied from the lecturer's example (week 2.pdf p. 10-11). Pure module: no DOM, testable in Node.
export const LIKELIHOOD = [
  { v: 1, en: 'Very rare', id: 'Sangat jarang' },
  { v: 2, en: 'Rare', id: 'Jarang' },
  { v: 4, en: 'Moderate', id: 'Sedang' },
  { v: 8, en: 'Often', id: 'Sering' },
  { v: 10, en: 'Very often', id: 'Sangat sering' },
];

export const IMPACT = [
  { v: 1, en: 'Insignificant', id: 'Tidak berarti' },
  { v: 10, en: 'Minor', id: 'Kecil' },
  { v: 50, en: 'Medium', id: 'Sedang' },
  { v: 100, en: 'Large', id: 'Besar' },
  { v: 200, en: 'Very large', id: 'Sangat besar' },
];

// Bounds are inclusive upper limits: LOW (1-50); MEDIUM (>50-200); HIGH (>200-500); VERY HIGH (>500-2000).
export const CATEGORIES = [
  { key: 'rendah', label: 'Rendah', en: 'Low', max: 50,
    response: 'Risiko dapat diterima dengan tetap menjalankan kontrol yang ada atau memperbaikinya.' },
  { key: 'sedang', label: 'Sedang', en: 'Moderate', max: 200,
    response: 'Risiko tidak diinginkan dan perlu tindakan korektif jangka menengah (di atas 14 hari).' },
  { key: 'tinggi', label: 'Tinggi', en: 'High', max: 500,
    response: 'Risiko tidak diinginkan dan perlu tindakan korektif segera (3 sampai 14 hari), tetapi pimpinan dapat mengambil keputusan lain.' },
  { key: 'sangat-tinggi', label: 'Sangat tinggi', en: 'Very high', max: 2000,
    response: 'Risiko tidak diinginkan dan perlu tindakan korektif sangat segera (dalam 2 hari).' },
];

export function score(likelihood, impact) {
  return likelihood * impact;
}

export function category(value) {
  if (!Number.isFinite(value) || value < 1 || value > 2000) throw new RangeError(`score out of range: ${value}`);
  return CATEGORIES.find((c) => value <= c.max);
}

export function matrix() {
  return LIKELIHOOD.map((l) => IMPACT.map((i) => {
    const s = score(l.v, i.v);
    return { likelihood: l.v, impact: i.v, score: s, category: category(s).key };
  }));
}

export const TREATMENTS = [
  { key: 'avoid', label: 'Menghindari risiko', en: 'Risk avoidance',
    desc: 'Menghentikan aktivitas yang menimbulkan risiko, misalnya tidak memakai flashdisk atau menutup jaringan dari akses publik.' },
  { key: 'reduce', label: 'Mengurangi risiko', en: 'Risk reduction',
    desc: 'Memasang kontrol seperti antivirus, firewall, enkripsi berkas dengan kata sandi, atau pemantauan log akses jaringan.' },
  { key: 'transfer', label: 'Memindahkan risiko', en: 'Risk transfer',
    desc: 'Mengasuransikan kerugian akibat risiko kepada pihak lain.' },
  { key: 'accept', label: 'Menerima risiko', en: 'Risk acceptance',
    desc: 'Membiarkan risiko terjadi karena kerugiannya sangat kecil.' },
];
