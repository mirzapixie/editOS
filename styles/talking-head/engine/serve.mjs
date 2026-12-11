#!/usr/bin/env node
// Serves the kit so the picker and the stages can load (they need http, not file://): node engine/serve.mjs [port]
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const port = +(process.argv[2] || 8080);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.webm': 'video/webm', '.md': 'text/plain' };
http.createServer((q, r) => { let p = path.join(KIT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(KIT)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); if (!fs.existsSync(p)) { r.writeHead(404); return r.end('not found'); }
  const st = fs.statSync(p), type = types[path.extname(p)] || 'application/octet-stream', rg = /bytes=(\d*)-(\d*)/.exec(q.headers.range || '');
  if (rg) { const a = rg[1] ? +rg[1] : 0, b = rg[2] ? +rg[2] : st.size - 1; r.writeHead(206, { 'content-type': type, 'content-range': `bytes ${a}-${b}/${st.size}`, 'accept-ranges': 'bytes', 'content-length': b - a + 1 }); return fs.createReadStream(p, { start: a, end: b }).pipe(r); }
  r.writeHead(200, { 'content-type': type, 'content-length': st.size, 'accept-ranges': 'bytes', 'cache-control': 'no-store' }); fs.createReadStream(p).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`Talking head kit: http://127.0.0.1:${port}/`));
