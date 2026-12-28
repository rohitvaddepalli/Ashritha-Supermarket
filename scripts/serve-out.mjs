import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'out');
const PORT = Number(process.env.PORT ?? 4173);
const HOST = process.env.HOST ?? '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.css',
  '.js',
  '.mjs',
  '.json',
  '.svg',
  '.txt',
  '.xml',
]);

function safeResolve(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] ?? '/');
  const normalized = path.normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidate = path.join(OUT_DIR, normalized);
  if (!candidate.startsWith(OUT_DIR)) {
    return null;
  }
  return candidate;
}

function getCacheControl(filePath, ext) {
  const relative = path.relative(OUT_DIR, filePath).replace(/\\/g, '/');
  if (relative.startsWith('_next/static/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (relative.startsWith('images/') || ext === '.woff2' || ext === '.woff' || ext === '.svg') {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  if (ext === '.html' || ext === '.txt') {
    return 'public, max-age=0, must-revalidate';
  }
  return 'public, max-age=3600';
}

function sendFile(req, res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
  const stat = fs.statSync(filePath);
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': getCacheControl(filePath, ext),
    ETag: etag,
    Vary: 'Accept-Encoding',
  };

  if (statusCode === 200 && req.headers['if-none-match'] === etag) {
    res.writeHead(304, headers);
    res.end();
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] ?? '');
  const shouldCompress =
    COMPRESSIBLE_EXTS.has(ext) && stat.size > 512 && /\bgzip\b/i.test(acceptEncoding);

  if (shouldCompress) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(statusCode, headers);
    fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
    return;
  }

  headers['Content-Length'] = String(stat.size);
  res.writeHead(statusCode, headers);
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const reqUrl = req.url ?? '/';
  const resolved = safeResolve(reqUrl);
  if (!resolved) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    sendFile(req, res, resolved, 200);
    return;
  }

  const indexInDir = path.join(resolved, 'index.html');
  if (fs.existsSync(indexInDir) && fs.statSync(indexInDir).isFile()) {
    sendFile(req, res, indexInDir, 200);
    return;
  }

  const htmlFile = `${resolved}.html`;
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) {
    sendFile(req, res, htmlFile, 200);
    return;
  }

  const notFoundPath = path.join(OUT_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    sendFile(req, res, notFoundPath, 404);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(PORT, HOST, () => {
  console.log(`Static preview serving ${OUT_DIR} at http://${HOST}:${PORT}`);
});
