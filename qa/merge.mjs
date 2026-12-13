// Rebuilds data/lesson, design/beats and data/quiz from design/base plus the writers' fragments in design/write.
// Rerunnable: it always starts from design/base. Then run beats-check, lesson-check and quiz-check.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadFragments, mergeLesson } from './fragments.mjs';

const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const write = (f, x) => fs.writeFileSync(path.join(ROOT, f), JSON.stringify(x, null, 1) + '\n');
const annex = read('data/annex.json').map((c) => c.code);
const frags = loadFragments();
console.log('fragments', frags.map((f) => path.basename(f.file)).join(' '));

// A control paragraph lifts its own folio on the desk 3 rails and the camera frames that folio,
// so reading down the list walks the shelf one control at a time. The direction copies the authored CAM_B32 close-ups
// (72 degrees round to the folio's +X side, 26 degrees down) so the side label with code and title is readable.
function controlBeat(text, part) {
  const m = text.slice(0, 60).match(/A\.([5-8])\.(\d{1,2})\b/);
  const sel = m ? annex.indexOf(`${m[1]}.${+m[2]}`) : -1;
  const rail = sel >= 0 ? (sel < 37 ? 0 : sel < 45 ? 1 : sel < 59 ? 2 : 3) : part ?? 0;
  const base = { cam: rail < 2 ? 'CAM_B31_s02' : 'CAM_B31_s03', play: ['OpenRail', 'LiftFolio'], set: { sel } };
  return sel >= 0 ? { frame: `B32_Folio_${String(sel).padStart(3, '0')}`, dir: [0.951, 0.49, 0.309], pad: 1.15, play: base.play, set: base.set, why: `folio A.${annex[sel]} lifted and framed` } : { ...base, why: 'rail overview for a section lead' };
}

const quiz = {};
for (let d = 0; d <= 8; d++) {
  const base = read(`design/base/lesson/${d}.json`), B = read(`design/base/beats/${d}.json`);
  const { lesson } = mergeLesson(base, frags, d);
  const baseRow = new Map(base.bagian.map((b, j) => [b.h, B.beats[j]]));
  let prev = B.beats[0];
  const rows = lesson.bagian.map((b) => {
    if (baseRow.has(b.h)) return (prev = baseRow.get(b.h));
    if (d === 3) return b.p.map((t) => controlBeat(t, b.part));
    // New sections elsewhere keep the shot of the section above them; their topic has no object of its own.
    const last = prev.at(-1);
    return b.p.map(() => ({ ...last, why: `kept from the section above: ${last.why || ''}`.trim() }));
  });
  write(`data/lesson/${d}.json`, lesson);
  write(`design/beats/${d}.json`, { ...B, beats: rows });
}
for (const f of frags) for (const q of f.quiz || []) (quiz[q.desk] ??= []).push(q);
fs.mkdirSync(path.join(ROOT, 'data/quiz'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'data/quiz'))) fs.unlinkSync(path.join(ROOT, 'data/quiz', f));
for (const [d, list] of Object.entries(quiz)) write(`data/quiz/${d}.json`, list);
console.log('questions', Object.entries(quiz).map(([d, l]) => `${d}:${l.length}`).join(' '));
