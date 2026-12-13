// Writers add reading sections and practice questions as fragments in design/write/*.json, never by editing
// data/lesson directly, so several writers can work at once and the merge can be rerun from design/base.
// Fragment shape: { desk, insert: [{ after: '<heading>', bagian: [...] }], quiz: [...] }
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

// Fixed order, so headings a later fragment inserts after already exist when it is applied.
export const ORDER = ['w5', 'w1', 'w2', 'w3', 'w4', 'w6', 'w7', 'w8'];

// Headings that writers may tag questions with before the fragment that adds them exists.
export function outline() {
  const f = path.join(ROOT, 'design/write/outline.json');
  return fs.existsSync(f) ? read(f) : {};
}

export function loadFragments(files) {
  const list = files ?? ORDER.map((n) => path.join(ROOT, `design/write/${n}.json`)).filter((f) => fs.existsSync(f));
  return list.map((f) => ({ file: f, ...read(f) }));
}

export function mergeLesson(lesson, frags, desk) {
  const L = structuredClone(lesson);
  const added = [], tail = {};
  for (const fr of frags) {
    for (const ins of fr.insert || []) {
      if ((ins.desk ?? fr.desk) !== desk) continue;
      // Several fragments may insert after the same heading; each lands after the previous one, in ORDER.
      const anchor = tail[ins.after] ?? ins.after;
      const at = L.bagian.findIndex((b) => b.h === anchor);
      if (at < 0) throw new Error(`${path.basename(fr.file)}: heading "${ins.after}" not found in lesson ${desk}`);
      L.bagian.splice(at + 1, 0, ...ins.bagian);
      added.push(...ins.bagian.map((b) => b.h));
      tail[ins.after] = ins.bagian.at(-1).h;
    }
  }
  return { lesson: L, added };
}

// Pages without a text layer (the Annex 5 deck is all images, week 2 has image pages) get the transcription
// made from their images, so number checks compare against what the slide really says.
export function supplementPages() {
  const out = {};
  const a5 = path.join(ROOT, 'design/sources/annex5_slides.json');
  if (fs.existsSync(a5)) {
    const A = read(a5), pages = {};
    for (const s of A.slides || []) pages[s.slide] = [s.note || '', ...(s.codes || []).map((c) => 'A.' + c)].join(' ');
    for (const [code, c] of Object.entries(A.controls || {})) {
      const text = ['A.' + code, c.control_en, c.purpose_en, ...(c.id_text || []), ...(c.examples || []), ...(c.other_text || [])].join(' ');
      for (const n of c.slides || []) pages[n] = (pages[n] || '') + ' ' + text;
    }
    out['materi - annex 5.pptx'] = pages;
  }
  const k = path.join(ROOT, 'design/sources/klausul6_10.json');
  if (fs.existsSync(k)) {
    const pages = {};
    for (const c of Object.values(read(k).clauses || {})) for (const d of c.dosen || []) pages[d.page] = (pages[d.page] || '') + ' ' + d.text;
    out['week 2.pdf'] = pages;
  }
  return out;
}
