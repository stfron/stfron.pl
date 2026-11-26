import { expect, test } from '@playwright/test';

test.describe('home page', () => {
  test('hero keeps all phrases for screen readers', async ({ page }) => {
    await page.goto('/');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText('Zastępuję Excele aplikacjami.');
    await expect(h1).toContainText('Automatyzuję procesy.');
    await expect(h1).toContainText('Projektuję architekturę.');
  });

  test('hero shows the first phrase without animation for reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForTimeout(1500);
    await expect(page.locator('h1 [aria-hidden="true"]').first()).toHaveText(
      'Zastępuję Excele aplikacjami.',
    );
  });

  test('demo window: terminal, skip, browser, Esc returns focus', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: '>_ uruchom demo' }).first();
    await button.click();

    const terminal = page.getByRole('dialog', { name: 'Uruchamianie demo: CRM' });
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('~/stfron/crm — zsh');

    await page.getByRole('button', { name: 'Pomiń animację' }).click();
    const browser = page.getByRole('dialog', { name: 'Podgląd demo: CRM' });
    await expect(browser).toContainText('[Tu pojawi się działające demo projektu]');
    await expect(browser).toContainText('http://localhost:3000');

    await page.keyboard.press('Escape');
    await expect(browser).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('terminal finishes by itself and opens the browser window', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '>_ uruchom demo' }).nth(1).click();
    await expect(page.getByRole('dialog', { name: /Uruchamianie demo/ })).toContainText(
      'panel-admina $',
      { timeout: 10_000 },
    );
    await expect(
      page.getByRole('dialog', { name: 'Podgląd demo: Panel administratora' }),
    ).toBeVisible({
      timeout: 15_000,
    });
  });

  test('reduced motion opens the result straight away', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.getByRole('button', { name: '>_ uruchom demo' }).first().click();
    await expect(page.getByRole('dialog', { name: 'Podgląd demo: CRM' })).toBeVisible();
  });

  test('"rozwiń" toggles extra text with aria-expanded', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'rozwiń ↓' }).first();
    await toggle.scrollIntoViewIfNeeded();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    const open = page.getByRole('button', { name: 'zwiń ↑' }).first();
    await expect(open).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Klient wie, co się dzieje na każdym etapie')).toBeVisible();
  });

  test('stack is generated from projects', async ({ page }) => {
    await page.goto('/');
    const chips = page.locator('#stack li');
    await expect(chips).toHaveCount(5);
    await expect(chips.first()).toHaveText('Next.js');
    await expect(page.getByRole('img', { name: 'Filament' })).toBeVisible();
  });
});
