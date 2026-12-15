# Release Report — 2026-12-09

> 2026-12-15 维护注记：仓库已从 `Neiyako/opensci-presentation` 重命名为 `Neiyako/opensci-skills`，GitHub Pages 镜像迁至 <https://neiyako.github.io/opensci-skills/>；下文中的链接已同步更新。

Release commit: `56503a6` (`feat: ship release-ready bilingual site`)
Deployment release: `/var/www/opensci-presentation/releases/20261209132259` (redeployed 2026-12-09; live checks re-run)
Live site: <https://opensci.icu/> · English: <https://opensci.icu/en/> · Gallery: <https://opensci.icu/gallery.html>
GitHub Pages mirror: <https://neiyako.github.io/opensci-skills/>

## Shipped

- Bilingual editorial landing at `/` (Chinese) and `/en/` (English), with hero CTAs, seven-entry case gallery, live motion-engine sampler, skills/evidence sections, developer entry and expanded footer.
- English default `README.md` and mirrored `README.zh-CN.md`; installation and QA docs refreshed.
- SEO: unique title/description/canonical/OG/Twitter for 10 indexable pages, `hreflang` pair, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `CollectionPage`, `CreativeWork`), `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, branded `404.html`, 1200×630 OG image and favicon set.
- Real social assets captured from the build: `assets/brand/opensci-og.png`, `assets/brand/logo.svg`, `assets/motion/opensci-motion.gif`, editorial and east-climate previews.
- CI workflow (`.github/workflows/ci.yml`), SEO/link gates, OG renderer, deployment script and QA evidence updates.

## Verification

| Check | Result |
| --- | --- |
| `npm run check` | PASS — 81/81 project checks, 17 SEO checks, 2 asset manifests, ACQAS 14/14 |
| `npm run test` | PASS — 24/24 |
| `npm run qa` | PASS — 6 decks, 62 slides, 0 console errors, 0 failed requests, 0 content overflow |
| `npm run audit:assets` | PASS |
| `npm run build` | PASS |
| `scripts/check-links.mjs` | PASS — 13 pages, 407 local links, 10 sitemap URLs, 0 development hosts |
| Local production browser audit | PASS — 11 routes × 2 viewports, all 200, 0 errors, 0 failed requests, 0 overflow |
| Live browser audit | PASS — 10 routes × 2 viewports, all 200, 0 errors, 0 failed requests, 0 overflow, OG image 200 |
| Live SEO spot checks | PASS — canonical/hreflang pair, manifest `application/manifest+json`, unknown path 404 with branded page, HTTP→HTTPS 301, `www`→apex 301 |

Notes: the five WebGL decks remain `CONDITIONAL_PASS` in `deck-audit` for non-clipped glyph overflow (0 clipped text, 0 duplicate screenshots, 0 console errors). Robotics remains `BLOCKED` under ACQAS R003 because the 3D/SLAM requirement is not met; this is recorded, not reworded.

## Deployment

- Host: Aliyun ECS (`aliyun-ecs`), nginx 1.24.0.
- Root: `/var/www/opensci-presentation/current` → `releases/20261209125443` (atomic symlink switch).
- nginx changes, each preceded by a timestamped backup:
  - `error_page 404 /404.html;`
  - `www.opensci.icu` → `https://opensci.icu` 301.
  - `manifest.webmanifest` served as `application/manifest+json`.
- `nginx -t` passed before every reload.
- HTTPS certificate unchanged (existing Let's Encrypt configuration).

Backups: `/etc/nginx/conf.d/zaku.conf.bak-20261209-404`, `zaku.conf.bak-20261209-redirect`.

## GitHub

- Repository description, homepage (`https://opensci.icu/`) and 10 topics updated.
- GitHub Pages enabled from the `Pages` workflow (`.github/workflows/pages.yml`); every push to `main` builds `dist/` and publishes the mirror at <https://neiyako.github.io/opensci-skills/>.
- Release: [v3.0.0 — Beyond Slides](https://github.com/Neiyako/opensci-skills/releases/tag/v3.0.0).
- CI (`.github/workflows/ci.yml`) runs checks, the 24-test Playwright suite, visual QA and the static build on every push to `main` and every pull request.

## Evidence

- Local screenshots: `qa/release-audit/prod/` (desktop/mobile, full-page landing and gallery).
- Live screenshots: `qa/release-audit/live/`.
- QA report: `docs/qa-results.md` / `docs/zh-CN/qa-results.md`.
- Deck audit: `qa/deck-audit/<deck>.json`; performance: `qa/perf/<deck>.json`.
- These evidence folders are local-only (`qa/release-audit/` is git-ignored); the JSON verdicts that ship in git live under `qa/deck-audit/` and `qa/perf/`.

## Open issues

- Build warning: shared deck chunk `src-*.js` is ~1.1 MB (359 KB gzip). It is not loaded by the landing page; code-splitting remains a future optimization.
- Firefox/Safari rendering, screen-reader pass and low-end hardware benchmarks are `NOT_RUN`.
- External link availability is not polled by the gate; local link integrity is covered.
- The old landing-page `audit-visual` report predates the redesign and is `NOT_RUN` for the current landing; the editorial report audit remains valid.
- Deck audit soft-overflow warnings (123 total across five decks) remain visible in evidence; none clips content.
