// Search over the 93 Annex A controls (data/annex.json, parsed from the class PDF).
export const THEMES = {
  '5': { label: 'Organisasi', en: 'Organizational controls', count: 37 },
  '6': { label: 'Orang', en: 'People controls', count: 8 },
  '7': { label: 'Fisik', en: 'Physical controls', count: 14 },
  '8': { label: 'Teknologi', en: 'Technological controls', count: 34 },
};

export function normalizeCode(q) {
  const m = String(q).trim().toLowerCase().replace(/^a\s*\.?\s*/, '').match(/^([5-8])\s*[.,\s]\s*(\d{1,2})$/);
  return m ? `${m[1]}.${Number(m[2])}` : null;
}

const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Common abbreviations students type that appear in neither the English nor the Indonesian control name.
export const ALIASES = {
  '8.5': ['MFA', 'multi-factor', 'autentikasi multifaktor', '2FA'],
  '8.13': ['cadangan'],
  '8.24': ['enkripsi', 'encryption'],
  '5.23': ['AWS'],
};

// Searches code, English title and text, Indonesian title (Template SoA.xlsx), and ALIASES.
export function search(controls, query, terms = ALIASES) {
  const q = fold(query || '').trim();
  if (!q) return [];
  const code = normalizeCode(q);
  if (code) return controls.filter((c) => c.code === code);
  const words = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const c of controls) {
    const title = `${fold(c.title)} ${fold(c.title_id || '')} ${(terms[c.code] || []).map(fold).join(' ')}`;
    const hay = `${title} ${fold(c.text)}`;
    if (!words.every((w) => hay.includes(w))) continue;
    const rank = words.every((w) => title.includes(w)) ? 0 : 1;
    scored.push({ c, rank });
  }
  return scored.sort((a, b) => a.rank - b.rank || compareCode(a.c.code, b.c.code)).map((s) => s.c);
}

export function compareCode(a, b) {
  const [a1, a2] = a.split('.').map(Number);
  const [b1, b2] = b.split('.').map(Number);
  return a1 - b1 || a2 - b2;
}

export function byTheme(controls, theme) {
  return controls.filter((c) => c.code.startsWith(`${theme}.`)).sort((a, b) => compareCode(a.code, b.code));
}
