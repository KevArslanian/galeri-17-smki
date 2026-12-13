// Validates paragraph beats in design/beats/<desk>.json against the lesson and the room GLB, then copies them
// to data/beats/<desk>.json, which world/build.py inlines. Usage: node qa/beats-check.mjs [desk ...]
import fs from 'node:fs';
import path from 'node:path';
import { TOUR } from '../js/data/tour.js';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const room = (n) => (n === 0 ? 'H' : n === 8 ? 'F' : 'B' + n);
// Runtime parameters that js/rig.js reads; anything else would be ignored silently, so it fails here.
// Desks without a TOUR entry (0 and 8) have three steps in the runtime, as world/atrium.js assumes.
const PARAMS = new Set(['a', 'b', 'sel', 'session', 'sheet', 'doc', 'sample', 'answer', 'cycle', 'clause', 'impl', 'lever', 'step', 'align', 'lens', 'zone', 'cmp']);
const desks = process.argv.slice(2).length ? process.argv.slice(2).map(Number)
  : fs.readdirSync(path.join(ROOT, 'design/beats')).filter((f) => /^\d\.json$/.test(f)).map((f) => +f[0]);
let bad = 0;
for (const n of desks) {
  const errs = [];
  const B = JSON.parse(fs.readFileSync(path.join(ROOT, `design/beats/${n}.json`), 'utf8'));
  const L = JSON.parse(fs.readFileSync(path.join(ROOT, `data/lesson/${n}.json`), 'utf8'));
  const b = fs.readFileSync(path.join(ROOT, `models/${room(n)}.glb`));
  const g = JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12)));
  const nodes = new Set(g.nodes.map((x) => x.name)), clips = new Set((g.animations || []).map((a) => a.name));
  if (B.beats?.length !== L.bagian.length) errs.push(`sections: ${B.beats?.length} beats vs ${L.bagian.length} in lesson`);
  L.bagian.forEach((sec, i) => {
    const row = B.beats?.[i] || [];
    if (row.length !== sec.p.length) errs.push(`section ${i}: ${row.length} beats vs ${sec.p.length} paragraphs`);
    row.forEach((x, j) => {
      const at = `${i}.${j}`;
      if (x.cam && x.cam !== 'overview') for (const nm of [x.cam, x.cam + '_t']) if (!nodes.has(nm)) errs.push(`${at}: camera node ${nm} missing`);
      if (!x.cam && !x.frame) errs.push(`${at}: needs cam or frame`);
      if (x.frame && !nodes.has(x.frame)) errs.push(`${at}: frame node ${x.frame} missing`);
      for (const c of x.play || []) if (!clips.has(c)) errs.push(`${at}: clip ${c} missing`);
      for (const k of Object.keys(x.set || {})) if (!PARAMS.has(k)) errs.push(`${at}: unknown parameter ${k}`);
      if (x.part !== undefined && !(Number.isInteger(x.part) && x.part >= 0 && x.part < (TOUR[n]?.length || 3))) errs.push(`${at}: part ${x.part} out of range`);
    });
  });
  if (errs.length) { bad++; console.log(`desk ${n} FAIL\n  ` + errs.join('\n  ')); continue; }
  const shots = new Set(B.beats.flat().map((x) => x.cam || x.frame));
  fs.writeFileSync(path.join(ROOT, `data/beats/${n}.json`), JSON.stringify({ desk: n, beats: B.beats.map((r) => r.map(({ why, ...x }) => x)) }));
  console.log(`desk ${n} OK: ${B.beats.flat().length} beats, ${shots.size} distinct shots`);
}
process.exit(bad ? 1 : 0);
