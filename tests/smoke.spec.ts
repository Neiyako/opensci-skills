import { expect, test } from '@playwright/test';

type Deck = { id: string; path: string; minSlides: number };

const decks: Deck[] = [
  { id: 'scientific', path: '/examples/scientific/', minSlides: 10 },
  { id: 'robotics', path: '/examples/robotics/', minSlides: 10 },
  { id: 'east-climate', path: '/examples/east-climate/', minSlides: 10 },
  { id: 'product', path: '/examples/product/', minSlides: 9 },
  { id: 'journal', path: '/examples/journal/', minSlides: 8 },
  { id: 'signals', path: '/examples/signals/', minSlides: 8 },
];

const journalDeck = decks.find((deck) => deck.id === 'journal') as Deck;

async function openDeck(page: import('@playwright/test').Page, deck: Deck): Promise<number> {
  await page.goto(deck.path);
  await expect(page.locator('.deck[data-ready="true"]')).toBeVisible();
  const count = await page.evaluate(
    () => window.__OPENSCI_DECK__?.options.slides.length ?? 0,
  );
  expect(count).toBeGreaterThanOrEqual(deck.minSlides);
  return count;
}

async function deckState(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const api = window.__OPENSCI_DECK__;
    return {
      index: api?.index ?? -1,
      step: api?.step ?? -1,
      steps: api?.steps ?? -1,
      total: api?.options.slides.length ?? 0,
    };
  });
}

for (const deck of decks) {
  test(`${deck.id}: every slide renders on the 1600×900 canvas`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('favicon')) {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    const count = await openDeck(page, deck);

    for (let index = 0; index < count; index += 1) {
      const id = await page.evaluate(async (target) => {
        const api = window.__OPENSCI_DECK__;
        const slideId = api?.options.slides[target]?.id ?? '';
        await api?.go(target);
        return slideId;
      }, index);

      await expect(page.locator('.deck-canvas')).toHaveAttribute('data-slide', id);
      const box = await page.locator('.deck-canvas').boundingBox();
      expect(box?.width).toBeGreaterThan(100);
      expect(box?.height).toBeGreaterThan(100);
    }

    expect(errors).toEqual([]);
  });

  test(`${deck.id}: keyboard navigation, overview, notes and hash restore`, async ({ page }) => {
    await openDeck(page, deck);
    const first = await page.evaluate(() => window.__OPENSCI_DECK__?.options.slides[0]?.id);

    // Shift skips any cover fragments; plain → would stay on a slide with steps.
    await page.keyboard.press('Shift+ArrowRight');
    await expect(page.locator('.deck-canvas')).not.toHaveAttribute('data-slide', first ?? '');

    await page.keyboard.press('End');
    const lastId = await page.evaluate(() => {
      const api = window.__OPENSCI_DECK__;
      return api?.options.slides[api.options.slides.length - 1]?.id ?? '';
    });
    await expect(page.locator('.deck-canvas')).toHaveAttribute('data-slide', lastId);

    await page.keyboard.press('g');
    await expect(page.locator('.deck-overview')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.deck-overview')).toBeHidden();

    await page.keyboard.press('s');
    await expect(page.locator('.deck-notes')).toBeVisible();
    await page.keyboard.press('Escape');

    const hashBefore = await page.evaluate(() => location.hash);
    await page.reload();
    await expect(page.locator('.deck[data-ready="true"]')).toBeVisible();
    await expect.poll(() => page.evaluate(() => location.hash)).toBe(hashBefore);
  });
}

test('journal: steps advance in place, Shift skips to the next slide, End/Home jump', async ({
  page,
}) => {
  await openDeck(page, journalDeck);
  const start = await deckState(page);
  expect(start.steps).toBeGreaterThan(0);

  await page.keyboard.press('ArrowRight');
  await expect
    .poll(() => page.evaluate(() => window.__OPENSCI_DECK__?.step ?? -1), { timeout: 15_000 })
    .toBeGreaterThan(0);
  expect((await deckState(page)).index).toBe(start.index);

  await page.keyboard.press('Shift+ArrowRight');
  await expect
    .poll(() => page.evaluate(() => window.__OPENSCI_DECK__?.index ?? -1), { timeout: 15_000 })
    .toBe(start.index + 1);

  await page.keyboard.press('End');
  await expect
    .poll(() => page.evaluate(() => window.__OPENSCI_DECK__?.index ?? -1), { timeout: 15_000 })
    .toBe(start.total - 1);

  await page.keyboard.press('Home');
  await expect
    .poll(() => page.evaluate(() => window.__OPENSCI_DECK__?.index ?? -1), { timeout: 15_000 })
    .toBe(0);
});

test('journal: B toggles black screen, N and S open speaker notes', async ({ page }) => {
  await openDeck(page, journalDeck);

  await page.keyboard.press('b');
  await expect(page.locator('.deck-black')).toBeVisible();
  await expect(page.locator('.deck-black')).toHaveClass(/is-active/);

  await page.keyboard.press('b');
  await expect(page.locator('.deck-black')).toBeHidden();
  await expect(page.locator('.deck-black')).not.toHaveClass(/is-active/);

  await page.keyboard.press('n');
  await expect(page.locator('.deck-notes')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.deck-notes')).toBeHidden();

  await page.keyboard.press('s');
  await expect(page.locator('.deck-notes')).toBeVisible();
});

test('journal: overview shows captured thumbnails for visited slides', async ({ page }) => {
  await openDeck(page, journalDeck);
  await page.evaluate(() => window.__OPENSCI_DECK__?.go(1));
  await expect
    .poll(() => page.evaluate(() => window.__OPENSCI_DECK__?.index ?? -1), { timeout: 15_000 })
    .toBe(1);

  await page.keyboard.press('g');
  await expect(page.locator('.deck-overview')).toBeVisible();
  await expect
    .poll(() => page.locator('.deck-thumb__slide').count(), { timeout: 15_000 })
    .toBeGreaterThanOrEqual(1);
});

test('journal: presenter window mirrors steps and can drive the deck', async ({ page }) => {
  await openDeck(page, journalDeck);

  const popupPromise = page.waitForEvent('popup');
  await page.keyboard.press('p');
  const presenter = await popupPromise;
  await presenter.waitForLoadState('domcontentloaded');

  await expect(presenter.locator('.presenter__step')).toHaveText(/STEP \d+\/\d+/, {
    timeout: 20_000,
  });
  await expect(presenter.locator('.presenter__status')).toContainText('已连接', {
    timeout: 20_000,
  });

  const initialStep = await presenter.locator('.presenter__step').textContent();
  await page.keyboard.press('ArrowRight');
  await expect
    .poll(() => presenter.locator('.presenter__step').textContent(), { timeout: 20_000 })
    .not.toBe(initialStep);

  const before = await deckState(page);
  await presenter.getByRole('button', { name: '下一步' }).click();
  await expect
    .poll(
      async () => {
        const state = await deckState(page);
        return state.step !== before.step || state.index !== before.index;
      },
      { timeout: 20_000 },
    )
    .toBe(true);

  await presenter.close();
});

test('webgl fallback: journal uses old slide class, engine scenes use data-mode fallback', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 1600, height: 900 },
    reducedMotion: 'reduce',
  });
  await context.addInitScript(() => {
    const proto = HTMLCanvasElement.prototype;
    const original = proto.getContext;
    proto.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
        return null;
      }
      return (
        original as unknown as (
          this: HTMLCanvasElement,
          contextType: string,
          ...rest: unknown[]
        ) => RenderingContext | null
      ).call(this, type, ...args);
    } as typeof proto.getContext;
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/examples/journal/');
  await expect(page.locator('.deck[data-ready="true"]')).toBeVisible();
  // Journal cover and runtime scenes still use the slide-root fallback class.
  await expect(page.locator('.slide.is-fallback')).toHaveCount(1);

  await page.goto('/examples/scientific/');
  await expect(page.locator('.deck[data-ready="true"]')).toBeVisible();
  await page.evaluate(async () => {
    await window.__OPENSCI_DECK__?.goTo('methods');
  });
  await expect(page.locator('.scene[data-mode="fallback"]')).toHaveCount(1);
  await expect(page.locator('.deck-layer.is-current .scene canvas')).toHaveCount(0);

  expect(errors).toEqual([]);
  await context.close();
});

test('landing: index loads and preview tabs switch', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('演示不是');
  await expect(page.locator('[data-plate="scientific"]')).toBeVisible();

  const tabs = page.locator('[data-plate="scientific"] .plate__tabs button');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-plate="scientific"] .plate__img[data-view="1"]')).toHaveClass(
    /is-active/,
  );

  await expect(page.locator('.spec__list li')).toHaveCount(9);
  await expect(page.locator('.skills__list .skill')).toHaveCount(23);
});

test('landing: no horizontal overflow at desktop and mobile widths', async ({ page }) => {
  for (const width of [1600, 1280, 820, 390]) {
    for (const path of ['/', '/en/']) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px on ${path}`).toBeLessThanOrEqual(2);
    }
  }
});

test('editorial: responsive report loads, cards render, tabs work', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('favicon')) {
      errors.push(message.text());
    }
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/examples/editorial/');
  await expect(page.locator('h1')).toContainText('图像的证词');
  await expect(page.locator('[data-card]')).toHaveCount(10);
  await expect(page.locator('[data-bg-system]')).toHaveCount(6);

  await page.locator('#tab-1543').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#tab-1843')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-panel-year]')).toHaveText('1843');

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.reload();
    await expect(page.locator('h1')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `editorial horizontal overflow at ${width}px`).toBeLessThanOrEqual(2);
  }

  expect(errors).toEqual([]);
});

test('landing: English page mirrors the Chinese entry and links back', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('h1')).toContainText('Slides');
  await expect(page.locator('.masthead__lang')).toHaveAttribute('href', '../');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://opensci.icu/en/',
  );
  await expect(page.locator('.field-index .index-card')).toHaveCount(4);
  await expect(page.locator('.engine-card')).toHaveCount(6);
  await expect(page.locator('.skills__list .skill')).toHaveCount(23);
});

test.describe('landing engine and mobile menu', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('engine renders a real canvas and the pause control works', async ({ page }) => {
    await page.goto('/');
    await page.locator('#engine').scrollIntoViewIfNeeded();
    await expect(page.locator('#engine-canvas canvas')).toBeVisible();
    await expect(page.locator('#engine-status')).toContainText('MOTION ON', { timeout: 15_000 });
    await page.locator('#engine-toggle').click();
    await expect(page.locator('#engine-status')).toContainText('MOTION OFF');
    await page.locator('#engine-tier').selectOption('lite');
    await expect(page.locator('#engine-tier')).toHaveValue('lite');
  });

  test('mobile menu opens, closes with Escape and leaves no overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('.masthead__nav')).toBeHidden();
    await page.locator('.masthead__menu').click();
    await expect(page.locator('.masthead__nav')).toBeVisible();
    await expect(page.locator('.masthead__menu')).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(page.locator('.masthead__nav')).toBeHidden();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);
  });
});

test('SEO: canonical pair, robots, sitemap and manifest are served', async ({ request }) => {
  const zh = await request.get('/');
  expect(zh.ok()).toBeTruthy();
  expect(await zh.text()).toContain('rel="canonical" href="https://opensci.icu/"');

  const en = await request.get('/en/');
  expect(en.ok()).toBeTruthy();
  expect(await en.text()).toContain('rel="canonical" href="https://opensci.icu/en/"');

  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: https://opensci.icu/sitemap.xml');

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('https://opensci.icu/examples/editorial/');

  const manifest = await request.get('/manifest.webmanifest');
  expect(manifest.ok()).toBeTruthy();
  expect((await manifest.json()).name).toBe('OpenSci Presentation');

  const notFound = await request.get('/404.html');
  expect(notFound.ok()).toBeTruthy();
  expect(await notFound.text()).toContain('noindex');
});
