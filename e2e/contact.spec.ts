import { expect, test } from '@playwright/test';
import { expectNoA11yViolations } from './axe';

test.describe('contact page', () => {
  test('shows copy cards and an accessible form', async ({ page }) => {
    await page.goto('/kontakt');
    await expect(page).toHaveTitle('Kontakt – Stanisław (stfron)');
    await expect(
      page.getByRole('button', { name: /E-mail.*stanislaw\.szymon\.fron@gmail\.com/ }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: /Telefon/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'polityki prywatności' })).toHaveAttribute(
      'href',
      '/polityka-prywatnosci',
    );
    await expectNoA11yViolations(page);
  });

  test('validates in the browser and focuses the first invalid field', async ({ page }) => {
    await page.goto('/kontakt');
    await page.getByRole('button', { name: 'Wyślij wiadomość →' }).click();

    const name = page.getByLabel('Imię');
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(name).toHaveAccessibleDescription('Podaj imię.');
    await expect(page.getByText('Podaj adres e-mail.')).toBeVisible();
    await expect(page.getByText('Podaj numer telefonu.')).toBeVisible();
    await expect(page.getByText('Napisz kilka słów o swojej sprawie.')).toBeVisible();
    await expect(
      page.getByText('Zaakceptuj politykę prywatności, żeby wysłać wiadomość.'),
    ).toBeVisible();

    await name.fill('Anna');
    await page.getByLabel('Adres e-mail').fill('anna@');
    await page.getByRole('button', { name: 'Wyślij wiadomość →' }).click();
    await expect(page.getByLabel('Adres e-mail')).toBeFocused();
    await expect(page.getByText('Ten adres e-mail wygląda na niepoprawny.')).toBeVisible();
    await expectNoA11yViolations(page);
  });

  test('sends a message and shows the confirmation', async ({ page }) => {
    await page.goto('/kontakt');
    await page.getByLabel('Imię').fill('Anna');
    await page.getByLabel('Nazwa firmy').fill('Rolety Sp. z o.o.');
    await page.getByLabel('Adres e-mail').fill('anna@firma.pl');
    await page.getByLabel('Telefon').fill('+48 600 100 200');
    await page.getByLabel('Wiadomość').fill('Zamówienia liczymy w Excelu.');
    await page.getByRole('checkbox', { name: /Znam i akceptuję/ }).check();
    await page.getByRole('button', { name: 'Wyślij wiadomość →' }).click();

    await expect(page.getByText('✓ wiadomość wysłana')).toBeVisible();
    await expect(page.getByText('Dziękuję, Anna.')).toBeVisible();
    await expect(page.getByText('Odpiszę na adres anna@firma.pl.')).toBeVisible();

    await page.getByRole('button', { name: 'wyślij kolejną wiadomość' }).click();
    await expect(page.getByLabel('Imię')).toHaveValue('');
  });
});

test('privacy policy placeholder is reachable from the form', async ({ page }) => {
  await page.goto('/kontakt');
  await page.getByRole('link', { name: 'polityki prywatności' }).click();
  await expect(page).toHaveTitle('Polityka prywatności – Stanisław (stfron)');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Polityka prywatności');
});
