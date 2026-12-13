// Local static server for QA of smki-anatomy-v2. Binds 127.0.0.1 only; no build step, no external requests.
import { createServer } from 'node:http';
import { createReadStream, readdirSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const PORT = Number(process.env.PORT || 5192);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.wasm': 'application/wasm',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ktx2': 'image/ktx2',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav',
  '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};
// Blender sources and server internals are not part of the site.
const BLOCKED = ['/studio/', '/node_modules/', '/.git/', '/qa/serve.mjs'];

const listing = (dir, path) => {
  const rows = readdirSync(dir).filter((n) => !n.startsWith('.')).sort()
    .map((n) => { const d = statSync(join(dir, n)).isDirectory(); return `<li><a href="${encodeURI(path.replace(/\/?$/, '/') + n)}${d ? '/' : ''}">${n}${d ? '/' : ''}</a></li>`; });
  return `<!doctype html><meta charset="utf-8"><title>${path}</title><h1>${path}</h1><ul>${rows.join('')}</ul>`;
};

createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end('Bad request'); return; }
  const file = normalize(join(ROOT, path));
  if (!(file === ROOT || file.startsWith(ROOT + sep)) || BLOCKED.some((b) => (path + '/').startsWith(b))) { res.writeHead(403).end('Forbidden'); return; }
  let st;
  try { st = statSync(file); } catch { res.writeHead(404).end('Not found'); return; }
  if (st.isDirectory()) {
    const index = join(file, 'index.html');
    try { if (statSync(index).isFile()) { res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' }); createReadStream(index).pipe(res); return; } } catch {}
    res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' }).end(listing(file, path));
    return;
  }
  const type = TYPES[extname(file).toLowerCase()] || 'application/octet-stream';
  const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
  if (range && (type.startsWith('video/') || type.startsWith('audio/'))) {
    const start = range[1] ? Number(range[1]) : 0, end = range[2] ? Math.min(Number(range[2]), st.size - 1) : st.size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' });
  createReadStream(file).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`smki-anatomy-v2 QA: http://127.0.0.1:${PORT}/`));
