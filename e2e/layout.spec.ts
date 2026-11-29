import { expect, test } from '@playwright/test';
import { expectNoA11yViolations } from './axe';

test('home page renders the shared layout', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Stanisław \(stfron\)/);
  await expect(page.getByRole('link', { name: 'Stanisław' }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Porozmawiajmy →' }).first()).toHaveAttribute(
    'href',
    '/kontakt',
  );
  await expect(page.locator('main#tresc')).toBeVisible();
  await expectNoA11yViolations(page);
});

test('skip link moves focus to the main content', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'keyboard flow checked once');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Przejdź do treści' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main#tresc')).toBeFocused();
});

test('health endpoint answers', async ({ request }) => {
  const res = await request.get('/api/health');
  expect(res.ok()).toBe(true);
  expect(await res.json()).toEqual({ status: 'ok' });
});

test('unknown pages get a styled 404', async ({ page }) => {
  const res = await page.goto('/nie-ma-takiej-strony');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('404');
  await expect(
    page.getByRole('main').getByRole('link', { name: '← strona główna' }),
  ).toHaveAttribute('href', '/');
  await expectNoA11yViolations(page);
});

test('footer links back from sub-pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('Ta strona: Next.js');
  await page.goto('/blog');
  await expect(
    page.locator('footer').getByRole('link', { name: '← strona główna' }),
  ).toHaveAttribute('href', '/');
  await page.goto('/blog/legacy');
  await expect(page.locator('footer').getByRole('link', { name: '← blog' })).toHaveAttribute(
    'href',
    '/blog',
  );
});
