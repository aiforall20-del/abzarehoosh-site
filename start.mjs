// سرور ساده و بدون وابستگی برای لیارا — فایل‌های پوشه public را سرو می‌کند
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = join(process.cwd(), 'public');
const PORT = process.env.PORT || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.woff2': 'font/woff2'
};
const PRETTY = { '/crypto': 'crypto.html', '/market': 'market.html', '/news': 'news.html', '/converter': 'converter.html', '/about': 'about.html' };

async function resolve(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/';
  if (p === '/') p = '/index.html';
  else if (PRETTY[p]) p = '/' + PRETTY[p];
  const file = normalize(join(ROOT, p));
  if (!file.startsWith(ROOT)) return null;
  try { if ((await stat(file)).isFile()) return file; } catch {}
  try { const f = file + '.html'; if ((await stat(f)).isFile()) return f; } catch {}
  return null;
}

createServer(async (req, res) => {
  try {
    let file = await resolve(req.url);
    let status = 200;
    if (!file) { file = join(ROOT, '404.html'); status = 404; }
    const ext = extname(file);
    let body = await readFile(file);
    const headers = {
      'content-type': TYPES[ext] || 'application/octet-stream',
      'cache-control': ext === '.json' || ext === '.html' ? 'no-cache' : 'public, max-age=86400',
      'x-content-type-options': 'nosniff'
    };
    if (/gzip/.test(req.headers['accept-encoding'] || '') && /html|css|javascript|json|svg|xml/.test(headers['content-type'])) {
      body = gzipSync(body); headers['content-encoding'] = 'gzip'; headers.vary = 'Accept-Encoding';
    }
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (e) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('خطای سرور');
  }
}).listen(PORT, () => console.log('Server running on port', PORT));
