#!/usr/bin/env node
// Zero-dependency static server for offline presentation day.
// Usage: node scripts/serve.mjs [--dir dist] [--port 4173]
import { createServer } from 'node:http';
import { stat, readFile, realpath } from 'node:fs/promises';
import { extname, join, normalize, relative, resolve, sep } from 'node:path';

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const root = resolve(arg('dir', 'dist'));
const rootReal = await realpath(root).catch(() => root);
const port = Number(arg('port', process.env.PORT || 4173));
const host = arg('host', '127.0.0.1');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.map': 'application/json',
};

async function resolveFile(urlPath) {
  let clean;
  try {
    clean = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }
  const normalized = normalize(clean).replace(/^([/\\])+/, '');
  const candidate = resolve(rootReal, normalized || '.');
  const candidateReal = await realpath(candidate).catch(() => candidate);
  if (candidateReal !== rootReal && !candidateReal.startsWith(rootReal + sep)) return null;

  try {
    const info = await stat(candidateReal);
    if (info.isDirectory()) {
      const index = join(candidateReal, 'index.html');
      return await stat(index).then(() => index).catch(() => null);
    }
    return candidateReal;
  } catch {
    if (!extname(candidateReal)) {
      const html = `${candidateReal}.html`;
      return await stat(html).then(() => html).catch(() => null);
    }
    return null;
  }
}

async function sendNotFound(res, path) {
  try {
    const body = await readFile(join(rootReal, '404.html'));
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(body);
  } catch {
    res.writeHead(404, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    });
    res.end(`Not found: ${path}\nIf this is a fresh clone, run: npm run build\n`);
  }
}

const server = createServer(async (req, res) => {
  const path = req.url || '/';
  const file = await resolveFile(path);
  if (!file) {
    await sendNotFound(res, path);
    return;
  }
  try {
    const body = await readFile(file);
    const rel = relative(rootReal, file).split(sep).join('/');
    const immutable = rel.startsWith('assets/');
    res.writeHead(200, {
      'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(body);
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Read error: ${error.message}\n`);
  }
});

server.listen(port, host, () => {
  console.log(`OpenSci offline server: http://${host}:${port}`);
  console.log(`Serving: ${root}`);
  console.log('Press Ctrl+C to stop.');
});
