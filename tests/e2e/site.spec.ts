import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/departments/',
  '/experience/',
  '/stores/',
  '/about/',
  '/contact/',
  '/privacy/',
];

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 740 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

test.describe('Ashritha Supermarket static brand site', () => {
  test('all routes load directly, refresh cleanly, have one h1, metadata, and no console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    for (const route of ROUTES) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `status for ${route}`).toBe(200);

      const h1Count = await page.locator('h1').count();
      expect(h1Count, `one h1 on ${route}`).toBe(1);

      const title = await page.title();
      expect(title.length, `title on ${route}`).toBeGreaterThan(5);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description?.length ?? 0, `meta description on ${route}`).toBeGreaterThan(15);

      await page.reload({ waitUntil: 'networkidle' });
      expect(await page.locator('h1').count(), `h1 after reload on ${route}`).toBe(1);

      // Scroll through page so lazy-loaded images and reveal blocks load cleanly
      await page.evaluate(async () => {
        const step = Math.max(400, window.innerHeight * 0.7);
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 100));
        }
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 300));
      });
      await page.waitForLoadState('networkidle');

      const brokenImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src')),
      );
      expect(brokenImages, `broken images on ${route}`).toEqual([]);

      const hiddenSections = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.reveal-block')).filter(
          (el) => getComputedStyle(el).opacity === '0',
        ).length,
      );
      expect(hiddenSections, `hidden reveal blocks on ${route}`).toBe(0);
    }

    expect(consoleErrors).toEqual([]);
  });

  test('primary navigation and footer navigation route across all pages', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav.getByRole('link')).toHaveCount(6);

    await nav.getByRole('link', { name: 'Departments' }).click();
    await expect(page).toHaveURL(/\/departments\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Six core departments');

    await nav.getByRole('link', { name: 'Experience' }).click();
    await expect(page).toHaveURL(/\/experience\/$/);
    await expect(page.getByRole('heading', { name: 'Tomato pappu' })).toBeVisible();

    await nav.getByRole('link', { name: 'Stores' }).click();
    await expect(page).toHaveURL(/\/stores\/$/);

    await nav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about\/$/);

    await nav.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/\/contact\/$/);

    const footer = page.getByRole('navigation', { name: 'Footer' });
    await expect(footer.getByRole('link')).toHaveCount(6);
    await footer.getByRole('link', { name: 'Privacy' }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await expect(page.getByText(/Draft Notice/i).first()).toBeVisible();
  });

  test('store directory supports search, area filter, empty state, and reset', async ({
    page,
  }) => {
    await page.goto('/stores/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Demo Market A' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Demo Market B' })).toBeVisible();

    const search = page.getByLabel(/search by store name or area/i);
    await search.fill('Lakeside');
    await expect(page.getByRole('heading', { name: 'Demo Market A' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Demo Market B' })).toBeVisible();

    await search.fill('NoSuchStore123');
    await expect(
      page.getByRole('heading', { name: /no matching sample stores found/i }),
    ).toBeVisible();

    await page.getByRole('button', { name: /show all sample stores/i }).click();
    await expect(page.getByRole('heading', { name: 'Demo Market A' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Demo Market B' })).toBeVisible();
  });

  test('mobile menu opens, closes on Escape, and preserves keyboard focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuButton = page.getByRole('button', { name: /open navigation menu/i });
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await menuButton.click();
    const mobileNav = page.getByRole('navigation', { name: 'Mobile' });
    await expect(mobileNav).toBeVisible();
    await expect(
      page.getByRole('button', { name: /close navigation menu/i }),
    ).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(mobileNav).toHaveCount(0);
    await expect(menuButton).toBeFocused();
  });

  test('returns custom 404 page on unknown routes', async ({ page }) => {
    const response = await page.goto('/does-not-exist/', { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      /couldn’t find that page/i,
    );
    await expect(page.getByRole('link', { name: /back to home/i })).toBeVisible();
  });

  test('no horizontal overflow across required viewports and explicit exclusions upheld', async ({
    page,
  }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ['/', '/departments/', '/experience/', '/stores/', '/contact/']) {
        await page.goto(route, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `horizontal overflow on ${route} at ${vp.name}`).toBeLessThanOrEqual(1);
      }
    }

    // Ensure no forms on contact page and no localStorage persistence
    await page.goto('/contact/', { waitUntil: 'networkidle' });
    expect(await page.locator('form').count()).toBe(0);

    const storageKeys = await page.evaluate(() => ({
      local: Object.keys(window.localStorage),
      session: Object.keys(window.sessionStorage),
    }));
    expect(storageKeys.local).toEqual([]);
    expect(storageKeys.session).toEqual([]);
  });
});
