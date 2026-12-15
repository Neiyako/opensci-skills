#!/usr/bin/env node
/**
 * Checks the built site in dist/: every local href/src resolves to a file,
 * the sitemap only lists built pages, and no asset attribute points at a
 * development host.
 */
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

const ROOT = resolve('dist');
const failures = [];
let linkCount = 0;
let pageCount = 0;

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

function targetFor(file, url) {
  const clean = url.split('#')[0].split('?')[0];
  if (!clean) return null;
  let target = clean.startsWith('/') ? join(ROOT, clean) : resolve(dirname(file), clean);
  if (clean.endsWith('/')) target = join(target, 'index.html');
  return target;
}

if (!existsSync(ROOT)) {
  console.error('dist/ is missing — run npm run build first');
  process.exit(2);
}

const htmlFiles = await walk(ROOT);
for (const file of htmlFiles) {
  pageCount += 1;
  const html = await readFile(file, 'utf8');
  const rel = relative(ROOT, file) || 'index.html';

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(url)) continue;
    const target = targetFor(file, url);
    if (!target) continue;
    linkCount += 1;
    if (!existsSync(target) && !existsSync(join(target, 'index.html'))) {
      failures.push(`${rel}: ${url} → missing ${relative(ROOT, target)}`);
    }
  }

  for (const match of html.matchAll(/\b(?:href|src)="(https?:\/\/(?:localhost|127\.0\.0\.1)[^"]*)"/gi)) {
    failures.push(`${rel}: development host in asset attribute: ${match[1]}`);
  }

  for (const match of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    failures.push(`${rel}: root-absolute local URL breaks subpath mirror: ${match[1]}`);
  }
}

const sitemap = await readFile(join(ROOT, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
for (const loc of locs) {
  const path = new URL(loc).pathname;
  const target = path.endsWith('/') ? join(ROOT, path, 'index.html') : join(ROOT, path);
  if (!existsSync(target)) failures.push(`sitemap: ${loc} → missing ${relative(ROOT, target)}`);
}

for (const path of [
  'robots.txt',
  'sitemap.xml',
  'manifest.webmanifest',
  '404.html',
  'og/opensci-og.png',
  'favicon.ico',
  'favicon.svg',
  'apple-touch-icon.png',
]) {
  if (!existsSync(join(ROOT, path))) failures.push(`missing built file: ${path}`);
}

if (failures.length > 0) {
  console.error(`Links: FAIL (${failures.length})`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `Links: PASS (${pageCount} pages, ${linkCount} local links, ${locs.length} sitemap URLs, 0 development hosts, 0 root-absolute local URLs)`,
);
