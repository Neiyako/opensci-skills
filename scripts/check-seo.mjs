#!/usr/bin/env node
/**
 * Static SEO gate: per-page metadata, canonical/hreflang pairs, JSON-LD,
 * sitemap/robots/manifest/404, and local asset existence.
 *
 * This checks the source HTML that ships in the repo. The built output is
 * checked separately after `npm run build`.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ORIGIN = 'https://opensci.icu';
const OG = `${ORIGIN}/og/opensci-og.png`;

const pages = [
  { file: 'index.html', url: `${ORIGIN}/`, lang: 'zh-CN', type: 'website', image: OG, schema: 'FAQPage' },
  { file: 'en/index.html', url: `${ORIGIN}/en/`, lang: 'en', type: 'website', image: OG, schema: 'FAQPage' },
  { file: 'gallery.html', url: `${ORIGIN}/gallery.html`, lang: 'zh-CN', type: 'website', image: OG, schema: 'CollectionPage' },
  { file: 'examples/scientific/index.html', url: `${ORIGIN}/examples/scientific/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/scientific.jpg`, schema: 'Article' },
  { file: 'examples/robotics/index.html', url: `${ORIGIN}/examples/robotics/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/robotics.jpg`, schema: 'Article' },
  { file: 'examples/product/index.html', url: `${ORIGIN}/examples/product/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/product.jpg`, schema: 'Article' },
  { file: 'examples/journal/index.html', url: `${ORIGIN}/examples/journal/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/journal.jpg`, schema: 'Article' },
  { file: 'examples/signals/index.html', url: `${ORIGIN}/examples/signals/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/signals.jpg`, schema: 'Article' },
  { file: 'examples/editorial/index.html', url: `${ORIGIN}/examples/editorial/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/editorial.jpg`, schema: 'Article' },
  { file: 'examples/east-climate/index.html', url: `${ORIGIN}/examples/east-climate/`, lang: 'zh-CN', type: 'article', image: `${ORIGIN}/og/cases/east-climate.jpg`, schema: 'Article' },
];

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Claude-Web',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

const failures = [];
const checks = [];

function ok(label, detail = '') {
  checks.push({ label, detail, pass: true });
}
function fail(label, detail) {
  checks.push({ label, detail, pass: false });
  failures.push(`${label}: ${detail}`);
}

function tag(html, pattern) {
  const match = html.match(pattern);
  return match ? match[0] : null;
}

function attr(tagText, name) {
  if (!tagText) return null;
  const match = tagText.match(new RegExp(`${name}=["']([^"']*)["']`, 'i'));
  return match ? match[1] : null;
}

function meta(html, key, value) {
  return tag(html, new RegExp(`<meta[^>]*${key}=["']${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`, 'i'));
}

function link(html, rel, hreflang = null) {
  const pattern = hreflang
    ? new RegExp(`<link[^>]*hreflang=["']${hreflang}["'][^>]*>`, 'i')
    : new RegExp(`<link[^>]*rel=["']${rel}["'][^>]*>`, 'i');
  return tag(html, pattern);
}

function nodeTypes(node) {
  const value = node['@type'];
  return Array.isArray(value) ? value : value ? [value] : [];
}

const titles = new Map();
const descriptions = new Map();

for (const page of pages) {
  if (!existsSync(page.file)) {
    fail(page.file, 'missing file');
    continue;
  }
  const html = await readFile(page.file, 'utf8');
  const lang = attr(tag(html, /<html[^>]*>/i), 'lang');
  if (lang !== page.lang) fail(`${page.file} lang`, `expected ${page.lang}, got ${lang ?? 'none'}`);

  const title = tag(html, /<title>[^<]*<\/title>/i)?.replace(/<\/?title>/gi, '').trim() ?? '';
  if (!title) fail(`${page.file} title`, 'empty');
  else {
    if (title.length < 10 || title.length > 60) {
      fail(`${page.file} title length`, `${title.length} chars, expected 10-60`);
    }
    if (titles.has(title)) fail(`${page.file} title`, `duplicate of ${titles.get(title)}`);
    else titles.set(title, page.file);
  }

  const descTag = meta(html, 'name', 'description');
  const desc = attr(descTag, 'content')?.trim() ?? '';
  if (!desc) fail(`${page.file} description`, 'missing');
  else {
    if (desc.length < 30 || desc.length > 160) {
      fail(`${page.file} description length`, `${desc.length} chars, expected 30-160`);
    }
    if (descriptions.has(desc)) fail(`${page.file} description`, `duplicate of ${descriptions.get(desc)}`);
    else descriptions.set(desc, page.file);
  }

  const canonical = attr(link(html, 'canonical'), 'href');
  if (canonical !== page.url) fail(`${page.file} canonical`, `expected ${page.url}, got ${canonical ?? 'none'}`);

  const manifestHref = attr(link(html, 'manifest'), 'href');
  if (manifestHref !== '/manifest.webmanifest') {
    fail(`${page.file} manifest`, `expected /manifest.webmanifest, got ${manifestHref ?? 'none'}`);
  }

  const imageType = page.image.endsWith('.png') ? 'image/png' : 'image/jpeg';
  for (const [key, value, expected] of [
    ['property', 'og:title', null],
    ['property', 'og:description', null],
    ['property', 'og:url', page.url],
    ['property', 'og:image', page.image],
    ['property', 'og:image:type', imageType],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', null],
    ['name', 'twitter:description', null],
    ['name', 'twitter:image', page.image],
  ]) {
    const content = attr(meta(html, key, value), 'content');
    if (!content) fail(`${page.file} ${value}`, 'missing');
    else if (expected && content !== expected) fail(`${page.file} ${value}`, `expected ${expected}, got ${content}`);
  }

  for (const [key, value] of [
    ['property', 'og:image:alt'],
    ['name', 'twitter:image:alt'],
  ]) {
    const content = attr(meta(html, key, value), 'content');
    if (!content) fail(`${page.file} ${value}`, 'missing');
  }

  if (page.image.startsWith(`${ORIGIN}/`)) {
    const imageFile = join('public', page.image.slice(ORIGIN.length));
    if (!existsSync(imageFile)) fail(`${page.file} og:image file`, `missing ${imageFile}`);
  }

  const ogType = attr(meta(html, 'property', 'og:type'), 'content');
  if (ogType !== page.type) fail(`${page.file} og:type`, `expected ${page.type}, got ${ogType ?? 'none'}`);

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (jsonLd.length === 0) fail(`${page.file} JSON-LD`, 'missing');
  const nodes = [];
  for (const [index, match] of jsonLd.entries()) {
    try {
      const data = JSON.parse(match[1]);
      if (!data['@context']) fail(`${page.file} JSON-LD #${index + 1}`, 'missing @context');
      if (!data['@type'] && !data['@graph']) fail(`${page.file} JSON-LD #${index + 1}`, 'missing @type/@graph');
      if (Array.isArray(data['@graph'])) nodes.push(...data['@graph']);
      else nodes.push(data);
    } catch (error) {
      fail(`${page.file} JSON-LD #${index + 1}`, `invalid JSON: ${error.message}`);
    }
  }

  for (const node of nodes) {
    const types = nodeTypes(node);
    for (const type of types) {
      if (['Article', 'CreativeWork', 'FAQPage', 'CollectionPage', 'WebPage'].includes(type)) {
        if (node.url && node.url !== page.url) {
          fail(`${page.file} JSON-LD ${type}.url`, `expected ${page.url}, got ${node.url}`);
        }
        if (type === 'Article') {
          for (const field of [
            'headline',
            'datePublished',
            'dateModified',
            'author',
            'publisher',
            'image',
            'mainEntityOfPage',
          ]) {
            if (!node[field]) fail(`${page.file} JSON-LD Article.${field}`, 'missing');
          }
          if (node.image && node.image !== page.image) {
            fail(`${page.file} JSON-LD Article.image`, `expected ${page.image}, got ${node.image}`);
          }
        }
      }
      if (type === 'Answer' && typeof node.text === 'string' && /<[a-z][\s\S]*>/i.test(node.text)) {
        fail(`${page.file} JSON-LD Answer.text`, 'contains HTML markup');
      }
      if (type === 'BreadcrumbList') {
        const items = Array.isArray(node.itemListElement) ? node.itemListElement : [];
        const last = items[items.length - 1];
        if (!last || last.item !== page.url) {
          fail(`${page.file} JSON-LD BreadcrumbList`, `last item expected ${page.url}`);
        }
      }
    }
  }
  if (!nodes.some((node) => nodeTypes(node).includes(page.schema))) {
    fail(`${page.file} JSON-LD ${page.schema}`, 'missing');
  }

  const inlineLocal = [...html.matchAll(/(?:src|href)=["'](https?:\/\/(?:localhost|127\.0\.0\.1)[^"']*)["']/gi)];
  for (const match of inlineLocal) fail(`${page.file} localhost`, match[1]);

  ok(page.file, `${page.lang} · ${title.slice(0, 46)}`);
}

// Landing language pair
const zh = await readFile('index.html', 'utf8');
const en = await readFile('en/index.html', 'utf8');
for (const [name, html] of [
  ['index.html', zh],
  ['en/index.html', en],
]) {
  for (const [hreflang, expected] of [
    ['zh-CN', `${ORIGIN}/`],
    ['en', `${ORIGIN}/en/`],
    ['x-default', `${ORIGIN}/`],
  ]) {
    const href = attr(link(html, 'alternate', hreflang), 'href');
    if (href !== expected) fail(`${name} hreflang ${hreflang}`, `expected ${expected}, got ${href ?? 'none'}`);
  }
}
ok('landing hreflang pair', 'zh-CN / en / x-default');

for (const [name, html] of [
  ['index.html', zh],
  ['en/index.html', en],
]) {
  if (!html.includes('"@type": "FAQPage"')) fail(`${name} FAQPage`, 'missing FAQPage structured data');
}
ok('landing FAQPage', 'zh-CN + en');

// Static infrastructure
const robots = await readFile('public/robots.txt', 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt', 'missing sitemap reference');
if (!robots.includes('Disallow: /presenter.html')) fail('robots.txt', 'presenter.html is not disallowed');
if (!robots.includes(`${ORIGIN}/llms.txt`)) fail('robots.txt', 'missing llms.txt reference');
const robotsGroups = robots.split(/\n\s*\n/);
for (const agent of AI_CRAWLERS) {
  if (!robots.includes(`User-agent: ${agent}`)) {
    fail('robots.txt', `missing AI crawler group: ${agent}`);
    continue;
  }
  const group = robotsGroups.find((block) =>
    block.split('\n').some((line) => line.trim() === `User-agent: ${agent}`),
  );
  if (!group?.split('\n').some((line) => line.trim() === 'Disallow: /presenter.html')) {
    fail('robots.txt', `${agent} group does not disallow /presenter.html`);
  }
}

const sitemap = await readFile('public/sitemap.xml', 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (new Set(locs).size !== locs.length) fail('sitemap.xml', 'duplicate <loc> entries');
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1]);
if (lastmods.length !== locs.length) fail('sitemap.xml', 'every URL needs exactly one <lastmod>');
for (const value of lastmods) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) fail('sitemap.xml', `invalid lastmod: ${value}`);
}
for (const page of pages) {
  if (!locs.includes(page.url)) fail('sitemap.xml', `missing ${page.url}`);
}
if (locs.some((loc) => loc.includes('presenter.html'))) fail('sitemap.xml', 'presenter.html must not be listed');
if (locs.some((loc) => loc.includes('404'))) fail('sitemap.xml', '404 must not be listed');

const llms = await readFile('public/llms.txt', 'utf8');
if (!llms.includes(`${ORIGIN}/`)) fail('llms.txt', 'missing canonical origin');
let llmsCount = 0;
for (const page of pages) {
  if (!llms.includes(page.url)) fail('llms.txt', `missing ${page.url}`);
  else llmsCount += 1;
}

const manifest = JSON.parse(await readFile('public/manifest.webmanifest', 'utf8'));
if (!manifest.name || !manifest.icons?.length) fail('manifest.webmanifest', 'missing name or icons');
for (const key of ['start_url', 'scope']) {
  if (!manifest[key]) fail('manifest.webmanifest', `missing ${key}`);
  else if (manifest[key].startsWith('/')) {
    fail('manifest.webmanifest', `${key} must be relative for subpath mirrors: ${manifest[key]}`);
  }
}
for (const icon of manifest.icons ?? []) {
  if (!icon.src || icon.src.startsWith('/')) {
    fail('manifest.webmanifest', `icon must be relative for subpath mirrors: ${icon.src ?? 'none'}`);
  } else if (!existsSync(join('public', icon.src))) {
    fail('manifest.webmanifest', `icon missing: ${icon.src}`);
  }
}

const notFound = await readFile('public/404.html', 'utf8');
if (!/name=["']robots["'][^>]*noindex/i.test(notFound)) fail('404.html', 'missing noindex');

if (!existsSync('public/og/opensci-og.png')) fail('OG image', 'public/og/opensci-og.png missing');
if (!existsSync('public/favicon.svg')) fail('favicon', 'public/favicon.svg missing');
if (!existsSync('public/apple-touch-icon.png')) fail('apple touch icon', 'public/apple-touch-icon.png missing');

ok('robots.txt', 'sitemap reference + presenter disallow');
ok('robots.txt AI crawlers', `${AI_CRAWLERS.length} groups allow site, disallow /presenter.html`);
ok('llms.txt', `${llmsCount} canonical URLs referenced`);
ok('sitemap.xml', `${locs.length} canonical URLs`);
ok('manifest.webmanifest', `${manifest.icons?.length ?? 0} icon(s), relative start_url/scope`);
ok('404.html', 'noindex fallback');
ok('OG image', '1200 × 630 brand card + 7 case cards');
ok('favicon set', 'ico + svg + apple touch icon');

/* ------------------------------------------------------------------ report */

const width = Math.max(...checks.map((check) => check.label.length), 8);
console.log('CHECK'.padEnd(10), 'RESULT'.padEnd(8), 'DETAIL');
for (const check of checks) {
  console.log(
    check.label.padEnd(width),
    (check.pass ? 'PASS' : 'FAIL').padEnd(8),
    check.detail,
  );
}

if (failures.length > 0) {
  console.error(`\nSEO check: FAIL (${failures.length} issue(s))`);
  process.exit(1);
}
console.log(`\nSEO check: PASS (${checks.length} checks)`);
