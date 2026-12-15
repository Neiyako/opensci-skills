<p align="center">
  <img src="assets/brand/logo.svg" alt="OpenSci Presentation" width="360" />
</p>

<h1 align="center">OpenSci Presentation</h1>

<p align="center">
  <strong>Beyond Slides. Beyond Static Pages.</strong><br />
  An AI-native presentation design system for research, engineering and product narratives.
</p>

<p align="center">
  <a href="https://opensci.icu/">Live Demo</a> ·
  <a href="https://neiyako.github.io/opensci-skills/">Pages mirror</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="docs/README.md">Documentation</a> ·
  <a href="#install-as-an-agent-skill">Install</a> ·
  <a href="https://opensci.icu/gallery.html">Motion Gallery</a> ·
  <a href="https://github.com/Neiyako/opensci-skills">GitHub</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Neiyako/opensci-skills?color=0d5c50" alt="License: MIT" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/releases"><img src="https://img.shields.io/github/v/release/Neiyako/opensci-skills?color=b8412a" alt="Latest release" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/actions/workflows/ci.yml"><img src="https://github.com/Neiyako/opensci-skills/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/Neiyako/opensci-skills/stargazers"><img src="https://img.shields.io/github/stars/Neiyako/opensci-skills?color=c58a2e" alt="GitHub stars" /></a>
</p>

<p align="center">
  <a href="https://opensci.icu/">
    <img src="assets/brand/opensci-og.png" alt="OpenSci Presentation — Beyond Slides. Beyond Static Pages." width="1200" />
  </a>
</p>

Most AI deck tools stop once the slides exist. The hard parts come before and after that. You still have to decide what the deck argues, find a visual language that belongs to the material, and prove the result renders the way you meant it to.

OpenSci Presentation treats a presentation as a small frontend project with an editorial argument: a claim, the evidence behind it, a visual world, motion, interaction, and a browser check at the end. It ships two ways, as an Agent Skill (one director plus 22 specialists) and as a runnable Vite project with seven entries. Every slide is real DOM, and every chart, 3D scene and interaction is code. The repo also keeps the evidence and the commands that produced it, so you can rerun the checks yourself.

## Why this exists

Decks usually get judged after they're finished. By then the argument is locked, the visual language is borrowed, and the only open question is whether the template looks expensive. I wanted the order reversed: decide what the deck is for, let the material suggest its own visual language, then build the thing and look at it in a browser.

That order is what the skills encode. It's also why the repo contains seven complete entries instead of one showcase: a research talk, an engineering defense, a product walkthrough, a course lecture, a visual essay, a system demo and a climate field note. They share an engine, not a skin.

## What is in the box

- **Art direction comes from the content.** The research deck uses journal plates and error bars. The robotics deck borrows from control-room blueprints. The product deck reads like a pricing page. No shared palette, type system or layout between them.
- **23 skills, read on demand.** A director skill sequences the work; specialists cover content analysis, storytelling, art direction, style selection, design language, typography, color, layout, scientific visualization, diagrams, 3D, infographics, assets, motion, interaction, navigation, frontend engineering, accessibility, visual QA, editable PowerPoint export and delivery. A skill is loaded when a task hits its domain, not pasted into context at the start.
- **A reference library with numbers behind it.** 15 deep visual styles plus 30 style recipes, 30 layout patterns, 20 palettes, 15 type pairings, 20 chart cases, 25 motion patterns, 25 interaction patterns, 12 diagram structures and 10 3D patterns.
- **A deck runtime that behaves like software.** Fixed 1600×900 canvas, fit-to-window scaling, speaker-driven fragments, layer transitions, slide lifecycle and resource disposal, overview thumbnails, speaker notes, timer, presenter sync, hash routing, black screen, fullscreen HUD and print/PDF mode.
- **Motion that is actually running.** The V5 engine runs on one orchestrator clock with three quality tiers, six particle modes, SVG/network/radar line engines, nine ambient backgrounds, CJK-aware kinetic type, scroll motion and 15 demos. The GIF below is a capture; the demo is live.
- **Real scenes and interactions.** Six Three.js scenes with quality caps, reduced-motion frames, CSS fallback and disposal. Nine keyboard-operable components: tabs, disclosure, reveal, range, compare, hotspots, lightbox, stepper and timeline.
- **Two output modes.** Fixed-canvas decks and a responsive editorial report, both built from the same visual-engine contract.
- **Verification you can rerun.** Playwright smoke tests, per-slide screenshots, overflow and console checks, interaction assertions, motion pixel proofs, performance budgets and deck audits. The release gate refuses to count `NOT_RUN` as `PASS`.

The pipeline behind all of this fits on one line:

```
Content Analysis → Storytelling → Art Direction → Design System → Motion
→ Interaction → Frontend Engineering → Visual QA → Delivery
```

## Gallery

Five disciplines, plus two more entries. Every image below comes from a real build. None of it is a mockup.

| Scientific research | Engineering / Robotics | Product narrative |
| --- | --- | --- |
| <a href="https://opensci.icu/examples/scientific/"><img src="assets/previews/scientific-data.webp" alt="Scientific data plate with error bars and log axes" width="380" /></a> | <a href="https://opensci.icu/examples/robotics/"><img src="assets/previews/robotics-hardware.webp" alt="ORCA-1 exploded hardware view" width="380" /></a> | <a href="https://opensci.icu/examples/product/"><img src="assets/previews/product-insight.webp" alt="Aperture knowledge graph" width="380" /></a> |
| **Microplastics at the tidal margin**<br>Journal plates, error bars, linked panels, residual diagnostics and labelled synthetic data. | **ORCA-1 inspection robot**<br>A procedural Three.js rover, exploded view, sensor FOV, SLAM grid, PID control and a timing budget. | **Aperture spatial knowledge desk**<br>An interactive knowledge graph, a READ / MAP / COMPOSE demo, a pricing toggle and stated assumptions. |

| Signals & Systems | Editorial report | Data field note |
| --- | --- | --- |
| <a href="https://opensci.icu/examples/signals/"><img src="assets/previews/signals-frequency.webp" alt="Signals frequency domain slide" width="380" /></a> | <a href="https://opensci.icu/examples/editorial/"><img src="assets/previews/editorial-cover.webp" alt="The Testimony of Images editorial report" width="380" /></a> | <a href="https://opensci.icu/examples/east-climate/"><img src="assets/previews/east-climate-cover.webp" alt="East China 2024 climate field note" width="380" /></a> |
| **One world, six notations**<br>Six visual languages are the argument: time, convolution, spectrum, complex plane, sampling and systems. | **The Testimony of Images**<br>A scrollable visual essay. Desktop and phone layouts are both first-class; public-domain plates are recorded in a manifest. | **East China's 2024**<br>Real ERA5 and GISTEMP data shown through maps, anomalies, extreme days and global context. |

There is also **A deck is not a template**, a print-proof system demo with fragments, speaker notes and a runtime walkthrough. Open it at [examples/journal](https://opensci.icu/examples/journal/).

The art direction changes between entries on purpose. Research gets paper, teal, ochre and vermillion. Engineering gets navy, cyan and amber. Product gets warm black, cream and vermillion. The editorial report sits in a deep green archival field.

## Motion Design Engine (V5)

<p align="center">
  <img src="assets/motion/opensci-motion.gif" alt="Real-time ambient particle field from the OpenSci motion engine" width="640" />
</p>

The GIF is a capture of the real component. The component itself runs at [opensci.icu/gallery.html](https://opensci.icu/gallery.html): 15 demos, each with its own start, pause, reset and parameter controls. No video, no pre-rendered animation.

- One orchestrator clock with named pause reasons, visibility handling and a shared FPS budget.
- Three quality tiers (`high`, `balanced`, `lite`) that rescale particle counts, DPR, links, glow and WebGL availability.
- Six particle modes (ambient, flow, network, morph, interactive, scientific), SVG line engines, network fields and radar sweeps.
- Nine ambient backgrounds, CJK-aware kinetic type, scroll-linked motion and cinematic transitions.
- Reduced-motion frames and static fallbacks are part of the component contract.

```bash
npm run motion:audit    # pixel-level motion evidence for every deck
npm run motion:shots    # baseline screenshots
```

## Presentation Runtime (V3)

| Key | Action |
| --- | --- |
| → / ↓ / Space / PageDown / Enter | next fragment, then next slide |
| ← / ↑ / Backspace / PageUp | previous fragment, then previous slide |
| Shift + → / Shift + ← | skip fragments, change slide |
| Home / End | first / last |
| G / O | overview |
| N / S | speaker notes |
| P | presenter window |
| F | fullscreen |
| H | toggle HUD while presenting |
| B | black screen |
| T | timer |
| ? | shortcut help |
| Esc | exit black / close overlay |

Append `?print=1` to any deck URL and it prints as a 16:9 sequence; fragments print in their final state. Use the browser's "Save as PDF". What you get is the browser's print output, not a fabricated vector document.

Both artifact modes share one contract:

- **Deck**: fixed 1600×900 canvas, fit-to-window scaling, slide lifecycle and resource disposal.
- **Report**: no fixed canvas; responsive desktop and phone layouts, scroll-driven reading rhythm.

## Agent Skills architecture

The repository root is a valid Agent Skill: `SKILL.md` + `skills/<name>/SKILL.md` + `references/`.

```
SKILL.md                         main skill: routing + hard rules
skills/                          22 sub-skills
  presentation-director/         workflow, evidence ledger, release gate
  content-analysis/              claims, evidence, tension, cuts
  storytelling/                  narrative arcs, beats, opening and close
  art-direction/                 concept, type voices, color fields
  design-language/               tokens, components, materials, states
  style-atlas/                   30 recipes, fusions, chapter rotation
  typography/ color-design/ layout-engine/
  scientific-visualization/ diagram-engineering/ three-dimensional/
  infographic-design/ visual-assets/ motion-design/
  interaction-design/ presentation-navigation/
  frontend-engineering/ accessibility/ visual-qa/ deployment-delivery/
references/                      loaded on demand: styles, layouts, palettes,
                                 charts, motion, interaction, diagrams, 3D, QA
```

The main skill keeps only routing and hard rules. When a task hits a domain, the matching `SKILL.md` and reference entries are read. That's how a 200-page catalogue stays out of the context until it's needed.

## QA & verification

```bash
npm run check         # TypeScript + project structure + skill/frontmatter + assets + SEO
npm run test          # Playwright smoke suite (six decks, landing, English home, editorial)
npm run qa            # per-slide screenshots, overflow, console/network, interactions
npm run audit:assets  # static asset-manifest validation across the examples
npm run audit:visual  # browser audit of the editorial report (dev server running)
npm run build         # static output in dist/
```

For a WebGL deck, run `npm run perf` and `npm run audit:deck` with the dev server running. Evidence lands in `qa/perf/` and `qa/deck-audit/`; the verdict rubric is in `references/presentation-engine/performance.md`.

Current evidence, recorded on 2026-12-09:

- Playwright QA: 62 slides, six decks, 0 blocking console errors, 0 failed local asset/font requests, 15 interaction readouts with 0 errors, 0 mobile overflow.
- Performance audit: PASS for scientific, robotics, journal, signals and east-climate (0 console errors, 0 failed requests, 0 mobile overflow). FPS is advisory under headless SwiftShader.
- Deck audit: CONDITIONAL_PASS for five decks, 0 clipped text, 0 duplicate screenshots, 0 zero-opacity slides. Only non-clipped glyph-bounding-box warnings remain.
- ACQAS self-test: 14/14. Scientific and east-climate reach `PASSED WITH LIMITATIONS`; robotics stays `BLOCKED` because R003's 3D perception/SLAM/planning requirement is unmet (Canvas2D). The harness keeps it blocked instead of rewording the requirement.

`IMPLEMENTED` is not `VERIFIED`, and `NOT_RUN` is never `PASS`. Synthetic data is labelled in every deck and every `data.ts`. Every asset is used once, with its source, license, sha256 hash and score recorded in the work's manifest. If a check fails, it is reported as `FAIL` or `NOT_RUN`. A slide nobody has looked at is not done. The three pressure-test works are labelled `simulated-pressure-test`: they prove the harness rejects incomplete delivery, not that a third-party agent was tested.

## Quick start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173` for the landing page, or go directly to:

- [Scientific research](http://127.0.0.1:5173/examples/scientific/) — microplastics at the tidal margin
- [Engineering / Robotics](http://127.0.0.1:5173/examples/robotics/) — ORCA-1 inspection robot
- [Product narrative](http://127.0.0.1:5173/examples/product/) — Aperture spatial knowledge desk
- [Signals & Systems](http://127.0.0.1:5173/examples/signals/) — one world, six notations
- [Editorial report](http://127.0.0.1:5173/examples/editorial/) — The Testimony of Images
- [System demo](http://127.0.0.1:5173/examples/journal/) — A deck is not a template
- [Data field note](http://127.0.0.1:5173/examples/east-climate/) — East China's 2024

Build and serve offline:

```bash
npm run build
npm run serve          # serves dist/ at http://127.0.0.1:4173
```

The build uses relative asset paths and bundles every Latin font. CJK falls back to the platform's system faces. There are no API calls, CDN fonts or remote images at runtime.

## Install as an Agent Skill

```bash
npm run install:skills
```

Default destination:

```
${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}/opensci-presentation
```

The installer copies `SKILL.md`, `skills/`, `references/` and `LICENSE`. It refuses to overwrite an existing install unless you pass `--force`:

```bash
npm run install:skills -- --force
```

Preview without writing:

```bash
npm run install:skills -- --dry-run
```

Restart the agent session after installing. Other Agent Skills-compatible hosts can copy the same four paths into their own skills directory.

## FAQ

**Is this a PowerPoint replacement?** No. It produces web decks (HTML/CSS/TS) that run in a browser and export to PDF through print. When the deliverable must be an editable `.pptx`, use the bundled `pptx-export` skill: it rebuilds the designed slides as native PowerPoint text, shapes, images and charts — not slide screenshots. Motion, 3D and interactions become a static state.

**What do I need to run it?** Node.js and npm. Run `npm install`, then `npm run dev`. The static build works offline; there are no API keys or cloud services.

**How do I use it with Claude Code or another agent?** Run `npm run install:skills`, restart the session, then ask the agent for a deck. Any host that supports Agent Skills can use the same files.

**Does it work with real data?** Yes. The climate entry ships with real ERA5 and GISTEMP data; synthetic or demo values are labelled in every deck and `data.ts`. Every asset records its source, license, sha256 and score in the work's manifest.

**What license is it under?** MIT for the project. Third-party fonts, images and data keep their own licenses, listed in [docs/attributions.md](docs/attributions.md).

## Project structure

```
SKILL.md                  main skill: routing + hard rules
skills/                   22 sub-skills
references/               visual styles, layouts, palettes, charts, QA,
                          visual-engine, presentation-engine, acqas
design-system/            tokens, fonts, color themes, materials, grids,
                          backgrounds, cards
engine/src/               deck runtime, steps, presenter, scenes,
                          interactions, charts, 3D, motion
examples/                 seven runnable entries
assets/previews/          real WebP stills used by the landing page and README
assets/brand/             logo and 1200×630 social card
assets/motion/            captured motion GIF
scripts/                  QA capture, interaction tests, checks, audits,
                          SEO gate, OG renderer, installer, deploy
tests/                    Playwright smoke suite
docs/                     install, usage, skills, architecture, QA, credits
public/                   robots.txt, sitemap.xml, llms.txt, manifest, 404, OG image
```

## Documentation

- [Install and deploy](docs/install.md)
- [Usage guide](docs/usage.md)
- [Skills index](docs/skills-index.md)
- [Architecture](docs/architecture.md)
- [Presentation Engine reference](references/presentation-engine/README.md)
- [QA results](docs/qa-results.md)
- [Licenses and attributions](docs/attributions.md)

中文文档：[安装](docs/zh-CN/install.md) · [使用](docs/zh-CN/usage.md) · [技能](docs/zh-CN/skills-index.md) · [架构](docs/zh-CN/architecture.md) · [验收](docs/zh-CN/qa-results.md) · [许可](docs/zh-CN/attributions.md)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions must keep the evidence and licensing rules; a visually attractive slide that fabricates data will not be merged.

## License

MIT. See [LICENSE](LICENSE).
