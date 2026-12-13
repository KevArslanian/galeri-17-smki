// Checks KAMAR.glb against the brief without a 3D library: budget, node names and rest poses, single-sided walls
// whose faces turn into the room, texture formats and sizes, and no compression extensions.
// usage: node galeri/blender/kamar/check_kamar.mjs [file.glb]
import {readFileSync, statSync} from 'node:fs'
const file = process.argv[2] ?? new URL('../../models/kamar/KAMAR.glb', import.meta.url).pathname
const buf = readFileSync(file), size = statSync(file).size
if (buf.readUInt32LE(0) !== 0x46546c67) { console.error('not a GLB'); process.exit(1) }
const jl = buf.readUInt32LE(12)
const json = JSON.parse(buf.subarray(20, 20 + jl).toString('utf8'))
const bin = buf.subarray(20 + jl + 8)
const nodes = json.nodes ?? [], meshes = json.meshes ?? [], acc = json.accessors ?? [], mats = json.materials ?? []
const problems = []
const FL = -5.4, RX = 12, ZB = -3.3, ZF = 16, TOP = FL + 19

const byName = n => nodes.findIndex(x => x.name === n)
for (const n of ['ROOM', 'CLOCK_H', 'CLOCK_M', 'CLOCK_S', 'FAN_HEAD', 'FAN_BLADES', 'WALLS', 'FLOOR'])
  if (byName(n) < 0) problems.push('missing node ' + n)
const roots = json.scenes[json.scene ?? 0].nodes
if (roots.length !== 1 || nodes[roots[0]].name !== 'ROOM') problems.push('scene root must be the single node ROOM')
const parentOf = new Map()
nodes.forEach((n, i) => (n.children ?? []).forEach(c => parentOf.set(c, i)))
if (parentOf.get(byName('FAN_BLADES')) !== byName('FAN_HEAD')) problems.push('FAN_BLADES must be a child of FAN_HEAD')
for (const n of ['ROOM', 'CLOCK_H', 'CLOCK_M', 'CLOCK_S', 'FAN_HEAD', 'FAN_BLADES']) {
  const x = nodes[byName(n)]
  if (!x) continue
  const r = x.rotation, s = x.scale
  if (x.matrix || (r && Math.hypot(r[0], r[1], r[2]) > 1e-6) || (s && s.some(v => Math.abs(v - 1) > 1e-6)))
    problems.push(n + ' must have no rotation or scale at rest')
}
// world position of a node (translations only; the checked chain has no rotation)
const world = i => { let p = [0, 0, 0]; for (let k = i; k !== undefined; k = parentOf.get(k)) { const t = nodes[k].translation ?? [0, 0, 0]; p = p.map((v, j) => v + t[j]) } return p }
const near = (a, b, e = 0.02) => a.every((v, i) => Math.abs(v - b[i]) < e)
const expect = {FAN_HEAD: [-7.8, 0, 7.4], FAN_BLADES: [-7.8, 0, 7.52]}
for (const [n, p] of Object.entries(expect)) if (byName(n) >= 0 && !near(world(byName(n)), p)) problems.push(n + ' at ' + world(byName(n)).map(v => v.toFixed(3)) + ', expected ' + p)
for (const n of ['CLOCK_H', 'CLOCK_M', 'CLOCK_S']) if (byName(n) >= 0) { const w = world(byName(n)); if (!near(w.slice(0, 2), [-8, 11.1])) problems.push(n + ' is not on the clock axis') }

// accessor reader (float VEC3 positions and scalar indices)
function read(ai) {
  const a = acc[ai], v = json.bufferViews[a.bufferView], off = (v.byteOffset ?? 0) + (a.byteOffset ?? 0)
  const n = a.count * ({SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4}[a.type])
  const T = {5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array}[a.componentType]
  const stride = v.byteStride
  if (stride && stride !== T.BYTES_PER_ELEMENT * n / a.count) throw new Error('strided accessor')
  return new T(bin.buffer.slice(bin.byteOffset + off, bin.byteOffset + off + n * T.BYTES_PER_ELEMENT))
}
// every wall and ceiling triangle must face into the room
const wn = nodes[byName('WALLS')]
let wallTris = 0, outward = 0
if (wn) {
  const t = wn.translation ?? [0, 0, 0]
  for (const p of meshes[wn.mesh].primitives) {
    const m = mats[p.material]
    if (m.doubleSided === true) problems.push('wall material ' + m.name + ' is double-sided')
    const pos = read(p.attributes.POSITION), idx = read(p.indices)
    for (let i = 0; i < idx.length; i += 3) {
      const P = [0, 1, 2].map(k => [0, 1, 2].map(j => pos[idx[i + k] * 3 + j] + t[j]))
      const e1 = P[1].map((v, j) => v - P[0][j]), e2 = P[2].map((v, j) => v - P[0][j])
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
      const c = P[0].map((v, j) => (v + P[1][j] + P[2][j]) / 3)
      // the window reveal faces point into the opening, so test against the opening's axis for points behind the wall
      const inside = c[2] < ZB - 1e-3 ? [0 - c[0], 6.6 - c[1], 0] : [0 - c[0], 4.1 - c[1], 6.35 - c[2]]
      wallTris++
      if (n[0] * inside[0] + n[1] * inside[1] + n[2] * inside[2] <= 0) outward++
    }
  }
}
if (!wallTris) problems.push('WALLS has no triangles')
if (outward) problems.push(outward + ' wall or ceiling triangles face out of the room')

// the right wall, front wall and ceiling vanish from the outside camera, so nothing above the floor may pass them
const nodeMatrix = i => { const t = world(i); return p => [p[0] + t[0], p[1] + t[1], p[2] + t[2]] }
let poking = {}
nodes.forEach((n, i) => {
  if (n.mesh === undefined) return
  const tf = nodeMatrix(i)
  for (const p of meshes[n.mesh].primitives) {
    const pos = read(p.attributes.POSITION)
    for (let k = 0; k < pos.length; k += 3) {
      const [x, y, z] = tf([pos[k], pos[k + 1], pos[k + 2]])
      if (y > FL + 0.01 && (x > RX + 0.01 || z > ZF + 0.01 || y > TOP + 0.01)) poking[n.name] = (poking[n.name] || 0) + 1
    }
  }
})
for (const [n, c] of Object.entries(poking)) problems.push(n + ': ' + c + ' vertices outside the right wall, front wall or ceiling')

// the page lays its own desk plane (9 x 5.6) at y = 0; the modelled desk top must stop just under it
let deskTop = -Infinity, deskHit = 0
nodes.forEach((n, i) => {
  if (n.mesh === undefined || n.name !== 'WOOD') return
  const tf = nodeMatrix(i)
  for (const p of meshes[n.mesh].primitives) {
    const pos = read(p.attributes.POSITION)
    for (let k = 0; k < pos.length; k += 3) {
      const [x, y, z] = tf([pos[k], pos[k + 1], pos[k + 2]])
      // the desk top is one box (9.2 x 5.8), so its corners lie just outside the plane's 9 x 5.6
      if (Math.abs(x) > 4.7 || Math.abs(z) > 3.0 || y > 0.05) continue
      deskTop = Math.max(deskTop, y)
      if (y > -0.009) deskHit++
    }
  }
})
if (deskHit || Math.abs(deskTop + 0.01) > 0.003) problems.push('desk top reaches y = ' + deskTop.toFixed(4) + ' under the desk plane, expected -0.01')

let tris = 0
const uses = new Map(); nodes.forEach(n => { if (n.mesh !== undefined) uses.set(n.mesh, (uses.get(n.mesh) || 0) + 1) })
meshes.forEach((m, i) => { for (const p of m.primitives) tris += (p.indices !== undefined ? acc[p.indices].count : acc[p.attributes.POSITION].count) / 3 * (uses.get(i) || 0) })

// images: JPEG only for colour and roughness, sizes from the SOF marker
function jpegSize(b) {
  let i = 2
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue }
    const m = b[i + 1], len = b.readUInt16BE(i + 2)
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]
    i += 2 + len
  }
  return null
}
const imgs = (json.images ?? []).map(im => {
  const v = json.bufferViews[im.bufferView], b = bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength)
  const jpg = b[0] === 0xff && b[1] === 0xd8
  return {name: im.name, mime: im.mimeType, jpg, wh: jpg ? jpegSize(b) : null, kb: Math.round(v.byteLength / 1024)}
})
const big = new Set()
for (const m of mats) if (['FLOOR', 'WALLS'].includes(m.name)) for (const t of [m.pbrMetallicRoughness?.baseColorTexture, m.normalTexture, m.pbrMetallicRoughness?.metallicRoughnessTexture]) if (t) big.add(json.textures[t.index].source)
imgs.forEach((im, i) => {
  if (!im.jpg || im.mime !== 'image/jpeg') problems.push('image ' + im.name + ' is not JPEG')
  const lim = big.has(i) ? 2048 : 1024
  if (im.wh && Math.max(...im.wh) > lim) problems.push('image ' + im.name + ' is ' + im.wh.join('x') + ', limit ' + lim)
})
const bad = (json.extensionsUsed ?? []).filter(e => /draco|ktx|basisu|meshopt|quantiz|webp|avif/i.test(e))
if (bad.length) problems.push('compressed extensions used: ' + bad.join(', '))
if (size > 6 * 1024 * 1024) problems.push('file is ' + (size / 1048576).toFixed(2) + ' MB, limit 6 MB')
if (tris > 150000) problems.push('triangles ' + Math.round(tris) + ' > 150000')
if (mats.length > 24) problems.push(mats.length + ' materials > 24')

const named = ['ROOM', 'CLOCK_H', 'CLOCK_M', 'CLOCK_S', 'FAN_HEAD', 'FAN_BLADES'].map(n => byName(n) >= 0 && [n, world(byName(n)).map(v => +v.toFixed(3))]).filter(Boolean)
console.log(JSON.stringify({file, sizeMB: +(size / 1048576).toFixed(2), triangles: Math.round(tris), materials: mats.map(m => m.name + (m.doubleSided ? ' (double)' : '') + (m.alphaMode === 'BLEND' ? ' (blend)' : '')),
  wallTriangles: wallTris, nodes: nodes.map(n => n.name), animated: Object.fromEntries(named), images: imgs.map(i => `${i.name} ${i.wh?.join('x')} ${i.kb}KB`), extensionsUsed: json.extensionsUsed ?? []}, null, 1))
if (problems.length) { console.error('BRIEF BROKEN:\n- ' + problems.join('\n- ')); process.exit(1) }
console.log('OK')
