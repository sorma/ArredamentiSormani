import { test, expect } from '@playwright/test';

const publicOrigin = (process.env.NEXT_PUBLIC_SITE_URL ||
  'https://arredamentisormani.francesco-sorma03.workers.dev').replace(/\/$/, '');
const routes = [
  ['/', 'Arredamenti Sormani'],
  ['/armadi', 'Armadi su misura'],
  ['/cucine', 'Cucine su misura'],
  ['/piani', 'Piani da lavoro'],
  ['/prodotti', 'Prodotti e marchi'],
  ['/lavori', 'I nostri lavori'],
  ['/contatti', 'Contatti e showroom'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Termini di Servizio'],
];

test.describe('Pagine disponibili senza JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  for (const [path, title] of routes) {
    test(`${path}: contenuti visibili, layout comune e metadati`, async ({ page }, testInfo) => {
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page.locator('header')).toHaveCount(1);
      await expect(page.locator('footer')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main')).toHaveCSS('opacity', '1');
      await expect(page.locator('h1')).toHaveCSS('opacity', '1');
      await expect(page).toHaveTitle(path === '/' ? title : `${title} | Arredamenti Sormani`);
      const canonical = new URL(path, publicOrigin).href;
      expect(new URL(await page.locator('link[rel="canonical"]').getAttribute('href')).href).toBe(canonical);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      expect(new URL(await page.locator('meta[property="og:url"]').getAttribute('content')).href).toBe(canonical);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      for (const [href] of routes) {
        await expect(page.locator(`footer a[href="${href}"]`).first()).toBeVisible();
      }
      const assets = await page.locator('main img').evaluateAll(images => images.map(image => ({ loaded: image.complete && image.naturalWidth > 0, src: image.getAttribute('src'), lazy: image.loading === 'lazy' })));
      for (const asset of assets.filter(asset => !asset.lazy)) expect(asset.loaded, asset.src).toBe(true);
      if (path === '/' || path === '/cucine') {
        await page.screenshot({ path: testInfo.outputPath('mobile.png'), fullPage: true });
      }
    });
  }
});

test('Sitemap e robots usano il dominio pubblico e tutte le pagine', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  expect(urls.sort()).toEqual(routes.map(([path]) => new URL(path, publicOrigin).href).sort());
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${publicOrigin}/sitemap.xml`);
});

test('Il menu mobile si chiude con Escape e dopo la navigazione', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Apri menu', exact: true });
  await toggle.click();
  const menu = page.getByRole('navigation', { name: 'Navigazione mobile', exact: true });
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole('link', { name: 'Cucine', exact: true }).click();
  await expect(page).toHaveURL(/\/cucine$/);
  await expect(page.getByRole('button', { name: 'Apri menu', exact: true })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Apri menu', exact: true }).click();
  await expect(menu.getByRole('link', { name: 'Cucine', exact: true })).toHaveAttribute('aria-current', 'page');
  expect(errors).toEqual([]);
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test.describe(`Carosello: movimento ${reducedMotion}`, () => {
    test.use({ reducedMotion });
    test('Slide corrente, avanzamento e ritorno circolare', async ({ page }) => {
      await page.goto('/lavori');
      const carousel = page.getByRole('region', { name: 'Armadi, cabine e soggiorni', exact: true });
      const currentSlide = carousel.locator('article[aria-hidden="false"]');
      await expect(currentSlide.getByRole('heading')).toHaveText('Camera da letto su misura');
      // Selecting the current dot must not lock subsequent navigation.
      await carousel.getByRole('button', { name: 'Vai alla slide 1', exact: true }).click();
      await carousel.getByRole('button', { name: 'Successivo', exact: true }).first().click();
      await expect(currentSlide.getByRole('heading')).toHaveText('Armadio in mansarda');
      await carousel.getByRole('button', { name: 'Vai alla slide 5', exact: true }).click();
      await expect(currentSlide.getByRole('heading')).toHaveText('Letto e camera coordinata');
      await carousel.getByRole('button', { name: 'Successivo', exact: true }).first().click();
      await expect(currentSlide.getByRole('heading')).toHaveText('Camera da letto su misura');
      await carousel.getByRole('button', { name: 'Precedente', exact: true }).first().click();
      await expect(currentSlide.getByRole('heading')).toHaveText('Letto e camera coordinata');
    });
  });
}
