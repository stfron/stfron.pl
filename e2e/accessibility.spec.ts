import { expect, test } from '@playwright/test';
import { expectNoA11yViolations } from './axe';

test.describe('accessibility panel', () => {
  test('opens, applies settings and remembers them', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Dostępność' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const panel = page.getByRole('region', { name: 'Ustawienia dostępności' });
    await panel.getByRole('button', { name: 'Ciemny' }).click();
    await panel.getByRole('button', { name: 'Tekst największy' }).click();
    await panel.getByRole('button', { name: 'Bez animacji' }).click();

    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveAttribute('data-text', '2');
    await expect(html).toHaveAttribute('data-motion', 'reduce');
    await expect(panel.getByRole('button', { name: 'Bez animacji' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(
      '20.8px',
    );

    // Applied before hydration on the next page view (no flash of the wrong theme).
    await page.reload({ waitUntil: 'commit' });
    await page.waitForSelector('body');
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.getByRole('button', { name: 'Dostępność' }).click();
    await page.getByRole('button', { name: 'przywróć domyślne' }).click();
    await expect(html).not.toHaveAttribute('data-text', /.+/);
    await expect(html).not.toHaveAttribute('data-motion', /.+/);
  });

  test('Esc closes the panel and returns focus', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Dostępność' });
    await trigger.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('region', { name: 'Ustawienia dostępności' })).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('follows prefers-color-scheme by default', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  for (const scheme of ['light', 'dark'] as const) {
    for (const contrast of [false, true]) {
      test(`no axe violations: ${scheme}${contrast ? ' + high contrast' : ''}`, async ({
        page,
      }) => {
        await page.addInitScript(
          ([theme, hc]) => localStorage.setItem('a11y', JSON.stringify({ theme, contrast: hc })),
          [scheme, contrast] as const,
        );
        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
        await expectNoA11yViolations(page);
      });
    }
  }
});
