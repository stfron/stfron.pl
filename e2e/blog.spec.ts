import { expect, test } from '@playwright/test';
import { expectNoA11yViolations } from './axe';

test.describe('blog', () => {
  test('lists published posts and filters them', async ({ page }) => {
    await page.goto('/blog');
    await expect(page).toHaveTitle('Blog – Stanisław (stfron)');
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    const posts = page.getByRole('region', { name: 'Wpisy' }).getByRole('link');
    await expect(posts).toHaveCount(3);
    await expect(posts.first()).toContainText('min czytania');
    await expect(posts.first()).toContainText('Jak wyprowadziłem projekt legacy na prostą');

    const all = page.getByRole('button', { name: 'Wszystko' });
    const projects = page.getByRole('button', { name: 'Projekty' });
    await expect(all).toHaveAttribute('aria-pressed', 'true');

    await projects.click();
    await expect(projects).toHaveAttribute('aria-pressed', 'true');
    await expect(all).toHaveAttribute('aria-pressed', 'false');
    await expect(posts).toHaveCount(0);
    await expect(page.getByText('Brak wpisów w tej kategorii.')).toBeVisible();

    await page.getByRole('button', { name: 'Doświadczenie' }).click();
    await expect(posts).toHaveCount(3);
    await expectNoA11yViolations(page);
  });

  test('renders a post with its closing question', async ({ page }) => {
    await page.goto('/blog');
    await page.getByRole('link', { name: /Jak wyprowadziłem projekt legacy/ }).click();
    await expect(page).toHaveURL(/\/blog\/legacy$/);
    await expect(page).toHaveTitle('Jak wyprowadziłem projekt legacy na prostą – Blog');
    await expect(page.getByText('~/stfron/blog/legacy')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: '3. CI/CD' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Masz projekt, którego wszyscy boją się dotknąć?' }),
    ).toBeVisible();
    await expectNoA11yViolations(page);

    await page.getByRole('link', { name: '← wszystkie wpisy' }).click();
    await expect(page).toHaveURL(/\/blog$/);
  });

  test('home "O mnie" links lead to posts', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', { name: /Z PHP 5\.6 do 8\.2: jak przeprowadziłem migrację/ })
      .click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Z PHP 5.6 do 8.2');
  });

  test('drafts are not published', async ({ request }) => {
    const res = await request.get('/blog/crm');
    expect(res.status()).toBe(404);
  });
});
