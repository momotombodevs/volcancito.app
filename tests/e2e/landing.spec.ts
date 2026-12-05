import assert from 'node:assert/strict';
import { expect, test, type Page } from '@playwright/test';
import { availableStores, prelaunchNotice } from '../../src/lib/site';

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(30);
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('the first screen explains the app and leads to real game examples', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Su primera app para leer, con palabras de Nicaragua',
  );
  const hero = page.locator('section[aria-labelledby="titulo"]');
  await expect(hero.getByText(/niñas y niños de 3 a 8 años/)).toBeVisible();
  const closing = page.getByRole('region', { name: '¿Jugamos?' });
  for (const section of [hero, closing]) {
    await expect(section.getByRole('link', { name: /^Disponible en/ })).toHaveCount(
      availableStores.length,
    );
    await expect(section.getByText(prelaunchNotice, { exact: true })).toHaveCount(
      availableStores.length === 0 ? 1 : 0,
    );
    for (const store of availableStores) {
      await expect(
        section.getByRole('link', { name: `Disponible en ${store.name}` }),
      ).toHaveAttribute('href', store.url);
    }
  }
  if (availableStores.length === 0) {
    await closing.getByRole('link', { name: 'Ver una ronda de Vocales' }).click();
    await expect(hero.locator('video')).toBeInViewport();
  }
  await page.getByRole('link', { name: 'Ver los juegos' }).click();
  await expect(page).toHaveURL(/#como$/);
  const games = page.getByRole('region', { name: 'Así se juega' });
  await expect(games.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(games.getByRole('heading', { level: 3 })).toHaveText([
    'Encontrar la vocal',
    'Trazar un número',
    'Armar una oración',
    'Los nueve juegos',
  ]);
  await expect(
    games.getByRole('list', { name: 'Los nueve juegos' }).getByRole('listitem'),
  ).toHaveCount(9);
});

test('every phone shows a clip or a screenshot', async ({ page }) => {
  await scrollThrough(page);
  const phones = page.locator('main video[data-clip], main img[src*="_astro"]');
  await expect(phones).toHaveCount(5);
  const posters = await page
    .locator('video[data-clip]')
    .evaluateAll((videos) => (videos as HTMLVideoElement[]).map((video) => video.poster));
  for (const poster of posters) expect(poster).not.toBe('');
});

test('the hero and parent previews fit within the viewport', async ({ page }) => {
  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  for (const selector of ['section[aria-labelledby="titulo"] video', '#papas img']) {
    const preview = page.locator(selector);
    await expect(preview).toBeVisible();
    const rect = await preview.boundingBox();
    assert(rect, `No bounding box for ${selector}`);
    expect(rect.width).toBeGreaterThan(90);
    expect(rect.x).toBeGreaterThanOrEqual(0);
    expect(rect.x + rect.width).toBeLessThanOrEqual(viewportWidth);
  }
});

test('the primer tiles align on tablets', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'tablet', 'checks the tablet layout');

  const tiles = page.locator('#nicaragua > *');

  for (const width of [768, 834]) {
    await page.setViewportSize({ width, height: 1024 });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const tileEdges = await tiles.evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().bottom),
    );
    expect(tileEdges.slice(0, 3)).toEqual(Array(3).fill(tileEdges[0]));
    expect(tileEdges[3]).toBeGreaterThan(tileEdges[0]);
  }
});

test('the hero bird animates for visitors who allow motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const tail = page.locator('[data-bird-tail]');
  await expect(tail).toHaveCSS('animation-iteration-count', '2');
  await expect(tail.locator('rect')).toHaveCSS('stroke', 'rgb(24, 45, 69)');
  const dictionaryBird = page.locator('#palabras figure').filter({ hasText: 'Guardabarranco' });
  await expect(dictionaryBird.locator('rect').first()).toHaveCSS('stroke', 'rgb(24, 45, 69)');
});

test('the FAQ opens and is described for search engines', async ({ page }) => {
  const items = page.locator('#preguntas details');
  await expect(items).toHaveCount(6);
  const price = items.filter({ hasText: '¿Cuánto cuesta Volcancito?' });
  await price.locator('summary').click();
  await expect(price.getByText(/sin anuncios ni compras dentro de la app/)).toBeVisible();
  const devices = items.filter({ hasText: '¿En qué teléfonos y tabletas funciona?' });
  await devices.locator('summary').click();
  await expect(
    devices.getByText('Volcancito está diseñada para iPhone, iPad y teléfonos Android.'),
  ).toBeVisible();
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .evaluate((node) => JSON.parse(node.textContent ?? '[]'));
  const types = (schema as { '@type': string }[]).map((item) => item['@type']);
  expect(types).toEqual(
    expect.arrayContaining(['Organization', 'WebSite', 'MobileApplication', 'FAQPage']),
  );
  await page.getByRole('link', { name: 'Ver ayuda y contacto' }).click();
  await expect(page).toHaveURL(/\/ayuda\/$/);
  const help = page.getByRole('main');
  await expect(page.locator('body')).toHaveClass(/\bprimer\b/);
  await expect(help.getByText(/entra a la Zona de padres/)).toBeVisible();
  await expect(help.getByRole('heading', { name: '¿Cómo agrego a otro niño?' })).toBeVisible();
  await expect(
    help.getByRole('heading', { name: '¿Cómo cambio el tiempo de juego?' }),
  ).toBeVisible();
  await help.getByRole('link', { name: 'Pasos para borrar la cuenta y sus datos' }).click();
  await expect(page.getByRole('heading', { name: 'Borrar cuenta', exact: true })).toBeVisible();
});

test('the menu reaches the dictionary, family controls and help', async ({ page, viewport }) => {
  const mobileMenu = (viewport?.width ?? 0) < 1024;
  const menu = page.getByRole('navigation', {
    name: mobileMenu ? 'Principal móvil' : 'Principal',
    exact: true,
  });
  for (const [label, href, heading] of [
    ['Palabras de Nicaragua', '/#palabras', 'Palabras de Nicaragua'],
    ['Para familias', '/#papas', 'Tiempo de juego y perfiles'],
    ['Ayuda', '/ayuda/', 'Ayuda'],
  ]) {
    if (mobileMenu) await page.getByText('Menú', { exact: true }).click();
    await menu.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(href);
    await expect(
      page.getByRole('main').getByRole('heading', { name: heading, exact: true }),
    ).toBeInViewport();
  }
});

test('pictures and parent features appear', async ({ page }) => {
  await scrollThrough(page);

  const broken = await page
    .locator('img')
    .evaluateAll((images) =>
      (images as HTMLImageElement[])
        .filter((img) => img.offsetParent !== null && !(img.complete && img.naturalWidth > 0))
        .map((img) => img.currentSrc || img.src),
    );
  expect(broken).toEqual([]);

  for (const name of ['Límite diario', 'Un perfil por niño', 'Tiempo de uso']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(
    page.getByRole('img', { name: /^Zona de padres con el tiempo de juego/ }),
  ).toBeVisible();
  const primer = page.locator('#palabras');
  await expect(primer.getByRole('heading', { name: 'Palabras de Nicaragua' })).toBeVisible();
  await expect(primer.locator('figure')).toHaveCount(7);
  for (const label of ['Letra ñ', 'Número tres', 'Sílaba ma']) {
    await expect(primer.getByText(label, { exact: true })).toBeAttached();
  }
});

test('the footer links work', async ({ page, request }) => {
  const footer = page.locator('footer');
  const studioCredit = { name: 'Hecho en Nicaragua por Momotombo Devs' };
  await expect(footer.getByRole('link', studioCredit)).toBeVisible();
  await expect(page.getByRole('link', studioCredit)).toHaveCount(1);
  await expect(footer.getByRole('link', { name: 'Borrar cuenta' })).toHaveAttribute(
    'href',
    '/borrar-cuenta/',
  );
  await expect(footer.getByText('CC BY-SA', { exact: false })).toHaveCount(0);
  await expect(footer.getByText('ElevenLabs', { exact: false })).toHaveCount(0);
  const hrefs = await footer
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  for (const href of new Set(hrefs.map((href) => href.split('#')[0] || '/'))) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
});

test.describe('on a landscape phone', () => {
  test.use({ viewport: { width: 667, height: 375 } });

  test('a distant game clip loads its poster as the visitor approaches', async ({ page }) => {
    const clip = page.locator('#oraciones video');
    await expect(clip).not.toBeInViewport();
    await expect(clip).not.toHaveAttribute('poster');
    await clip.scrollIntoViewIfNeeded();
    await expect(clip).toHaveAttribute('poster', '/clips/oraciones.webp');
  });
});

test('the hero gameplay loop can be paused and played again', async ({ page }) => {
  const hero = page.locator('section[aria-labelledby="titulo"]');
  const video = hero.locator('video[data-clip]');
  await expect(video.locator('source[type="video/mp4"]')).toHaveAttribute('src', '/clips/hero.mp4');
  await video.scrollIntoViewIfNeeded();
  const pause = hero.getByRole('button', { name: 'Pausar video' });
  await expect(pause).toBeVisible();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);

  await pause.click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  const play = hero.getByRole('button', { name: 'Reproducir video' });
  await expect(play).toBeVisible();

  await play.click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);
  await expect(hero.getByRole('button', { name: 'Pausar video' })).toBeVisible();
  expect(await page.locator('button[data-clip-toggle]').count()).toBe(
    await page.locator('video[data-clip]').count(),
  );
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('the hero bird and clip stay still, and the clip offers a play button', async ({ page }) => {
    const hero = page.locator('section[aria-labelledby="titulo"]');
    await expect(hero.locator('[data-bird-tail]')).toHaveCSS('animation-name', 'none');
    await expect(hero.getByRole('button', { name: 'Reproducir video' })).toBeVisible();
    expect(
      await hero.locator('video[data-clip]').evaluate((el: HTMLVideoElement) => el.paused),
    ).toBe(true);
  });
});
