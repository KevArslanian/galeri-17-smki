// Structural check of the exported room GLBs against the builder fragments in studio/build/<room>.json.
// Usage: node qa/check-glb.mjs [H B1 ...]   (default: every fragment present)
// Checks per clip: exact name, starts at 0, duration equals the plan, target node animated with >= 2 keys on
// every channel, values really change, float32 accessors without sparse or compression, no constant tracks,
// no two clips writing the same node+path, no clip on the room root. Also reports size, triangles, draw calls.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const frags = fs.readdirSync(path.join(ROOT, 'studio/build')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const rooms = process.argv.slice(2).length ? process.argv.slice(2) : frags;
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, '../SMKI_V2_Brief/SMKI_V2.plan.json'), 'utf8'));
const planById = Object.fromEntries(plan.assets.map((a) => [a.id, a]));
let failures = 0;
const summary = [];

function load(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'glTF' || b.readUInt32LE(4) !== 2 || b.readUInt32LE(8) !== b.length) throw new Error('bad GLB header');
  const end = 20 + b.readUInt32LE(12);
  return { g: JSON.parse(b.toString('utf8', 20, end)), buf: b.subarray(end + 8), size: b.length };
}
function rows({ g, buf }, idx) {
  const a = g.accessors[idx], v = g.bufferViews[a.bufferView], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
  if (a.componentType !== 5126 || a.sparse || v.extensions?.EXT_meshopt_compression) throw new Error('accessor not plain float32');
  const stride = v.byteStride || 4 * n, off = (v.byteOffset || 0) + (a.byteOffset || 0);
  return Array.from({ length: a.count }, (_, i) => Array.from({ length: n }, (_, j) => buf.readFloatLE(off + i * stride + j * 4)));
}
const changes = (out, rot) => out.some((w) => rot
  ? 1 - Math.abs(w.reduce((t, x, j) => t + x * out[0][j], 0) / (Math.hypot(...w) * Math.hypot(...out[0]))) > 1e-7
  : w.some((x, j) => Math.abs(x - out[0][j]) > 1e-7));

for (const room of rooms) {
  const frag = JSON.parse(fs.readFileSync(path.join(ROOT, 'studio/build', room + '.json'), 'utf8'));
  const file = path.join(ROOT, frag.glb);
  const d = load(file), g = d.g;
  const errs = [], warns = [];
  const names = g.nodes.map((n) => n.name);
  const dup = names.filter((n, i) => names.indexOf(n) !== i);
  if (dup.length) errs.push('duplicate node names: ' + [...new Set(dup)].join(', '));
  const rootIdx = names.indexOf(room);
  if (rootIdx < 0) errs.push('room root node missing');
  const written = new Map();
  const clips = Object.fromEntries((g.animations || []).map((a) => [a.name, a]));
  for (const [id, info] of Object.entries(frag.ids)) {
    const p = planById[id];
    if (!p) { errs.push(`${id}: not in plan`); continue; }
    if (info.engine !== p.engine) errs.push(`${id}: engine ${info.engine} != plan ${p.engine}`);
    if (p.engine !== 'GLB') {
      for (const n of Object.keys(info.nodes || {})) if (!names.includes(n)) errs.push(`${id}: anchor ${n} missing`);
      continue;
    }
    if (info.clip !== p.track) errs.push(`${id}: clip ${info.clip} != plan ${p.track}`);
  }
  for (const [name, a] of Object.entries(clips)) {
    let tmax = 0, tmin = Infinity;
    const targets = new Set();
    for (const c of a.channels) {
      const s = a.samplers[c.sampler];
      const t = rows(d, s.input).flat(), out = rows(d, s.output);
      tmin = Math.min(tmin, t[0]); tmax = Math.max(tmax, t.at(-1));
      const node = g.nodes[c.target.node].name;
      if (c.target.node === rootIdx) errs.push(`${name}: animates the room root`);
      if (t.length < 2) errs.push(`${name}: ${node}.${c.target.path} has ${t.length} key`);
      if (!changes(out, c.target.path === 'rotation')) errs.push(`${name}: constant track ${node}.${c.target.path}`);
      if (t.some((x, i) => i && x <= t[i - 1])) errs.push(`${name}: times not increasing on ${node}`);
      const key = node + '.' + c.target.path;
      if (written.has(key) && written.get(key) !== name) errs.push(`${key} written by ${written.get(key)} and ${name}`);
      written.set(key, name);
      targets.add(node);
    }
    if (tmin !== 0) errs.push(`${name}: starts at ${tmin}`);
    const want = frag.clips[name];
    if (want === undefined) warns.push(`${name}: clip not registered in fragment`);
    else if (Math.abs(tmax * 1000 - want) > 1) errs.push(`${name}: duration ${Math.round(tmax * 1000)} ms != ${want} ms`);
    const owner = Object.entries(frag.ids).find(([, v]) => v.clip === name || (v.variants || []).some((x) => x.clip === name));
    const tgt = owner && (owner[1].clip === name ? owner[1].targetNode : owner[1].variants.find((x) => x.clip === name).targetNode);
    if (owner && !targets.has(tgt)) errs.push(`${name}: target node ${tgt} not animated`);
    summary.push({ room, clip: name, ms: Math.round(tmax * 1000), channels: a.channels.length, targets: [...targets].length });
  }
  for (const [id, info] of Object.entries(frag.ids)) if (info.engine === 'GLB' && !clips[info.clip]) errs.push(`${id}: clip ${info.clip} missing from GLB`);
  let tris = 0, prims = 0;
  for (const n of g.nodes) if (n.mesh !== undefined) for (const p of g.meshes[n.mesh].primitives) { prims++; tris += (p.indices !== undefined ? g.accessors[p.indices].count : g.accessors[p.attributes.POSITION].count) / 3; }
  const imgs = (g.images || []).map((im) => g.bufferViews[im.bufferView].byteLength);
  console.log(`${room}: ${(d.size / 1048576).toFixed(2)} MB, ${Math.round(tris)} tris, ${prims} draw calls, ${g.materials?.length || 0} materials, ${imgs.length} images (${(imgs.reduce((a, b) => a + b, 0) / 1048576).toFixed(2)} MB), ${Object.keys(clips).length} clips, ${g.skins?.length || 0} skins, extensions: ${(g.extensionsUsed || []).join(' ') || '-'}`);
  for (const w of warns) console.log('  warn', w);
  for (const e of errs) console.log('  FAIL', e);
  failures += errs.length;
}
console.table(summary);
console.log(failures ? `${failures} problem(s)` : 'all clip checks passed');
process.exitCode = failures ? 1 : 0;
