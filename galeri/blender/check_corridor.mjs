// Reads a corridor GLB's JSON chunk: nodes (with translations), materials (factors and texture slots),
// triangles, bytes spent on images versus geometry. Usage: node check_corridor.mjs <file.glb> [maxKB maxTris maxMats]
import {readFileSync, statSync} from 'node:fs'
const [file, maxKB, maxTris, maxMats] = process.argv.slice(2)
const buf = readFileSync(file), size = statSync(file).size
if (buf.readUInt32LE(0) !== 0x46546c67) { console.error('not a GLB'); process.exit(1) }
const json = JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString('utf8'))
const acc = json.accessors ?? [], views = json.bufferViews ?? []
let tris = 0, verts = 0
const perMat = {}
for (const m of json.meshes ?? []) for (const p of m.primitives) {
  const n = (p.indices !== undefined ? acc[p.indices].count : acc[p.attributes.POSITION].count) / 3
  tris += n; verts += acc[p.attributes.POSITION].count
  const name = json.materials?.[p.material]?.name ?? '-'
  perMat[name] = (perMat[name] ?? 0) + n
}
const imgBytes = (json.images ?? []).reduce((s, i) => s + (views[i.bufferView]?.byteLength ?? 0), 0)
const tex = i => i && {image: json.images[json.textures[i.index].source].name, texCoord: i.texCoord ?? 0}
const out = {
  file, sizeKB: +(size / 1024).toFixed(0), imageKB: +(imgBytes / 1024).toFixed(0), geometryKB: +((size - imgBytes) / 1024).toFixed(0),
  triangles: Math.round(tris), vertices: verts,
  nodes: (json.nodes ?? []).map(n => ({name: n.name, t: n.translation?.map(v => +v.toFixed(4)), mesh: n.mesh !== undefined})),
  materials: (json.materials ?? []).map(m => ({
    name: m.name, factor: m.pbrMetallicRoughness?.baseColorFactor?.map(v => +v.toFixed(4)),
    rough: m.pbrMetallicRoughness?.roughnessFactor, metal: m.pbrMetallicRoughness?.metallicFactor,
    base: tex(m.pbrMetallicRoughness?.baseColorTexture), normal: tex(m.normalTexture),
    emissive: m.emissiveFactor, doubleSided: !!m.doubleSided, tris: Math.round(perMat[m.name] ?? 0)})),
  images: (json.images ?? []).map(i => [i.name, i.mimeType, +(views[i.bufferView].byteLength / 1024).toFixed(0) + ' KB']),
  extensionsUsed: json.extensionsUsed ?? []
}
console.log(JSON.stringify(out, null, 1))
const problems = []
if (maxKB && size > maxKB * 1024) problems.push(`size ${out.sizeKB} KB > ${maxKB} KB`)
if (maxTris && tris > +maxTris) problems.push(`triangles ${Math.round(tris)} > ${maxTris}`)
if (maxMats && (json.materials ?? []).length > +maxMats) problems.push(`materials ${json.materials.length} > ${maxMats}`)
if (problems.length) { console.error('BUDGET BROKEN: ' + problems.join('; ')); process.exit(1) }
console.log('OK')
