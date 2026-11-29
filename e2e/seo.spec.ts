import { expect, test } from '@playwright/test';

test.describe('SEO', () => {
  test('home has meta, Open Graph and Person JSON-LD', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /3\s?lat/u);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /opengraph-image/,
    );
    const ld = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(ld['@type']).toBe('Person');
  });

  test('post has BlogPosting JSON-LD and canonical URL', async ({ page }) => {
    await page.goto('/blog/legacy');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://stfron.pl/blog/legacy',
    );
    const ld = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(ld).toMatchObject({ '@type': 'BlogPosting', inLanguage: 'pl-PL' });
  });

  test('sitemap, robots and OG image respond', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('https://stfron.pl/blog/legacy');
    expect(sitemap).not.toContain('/blog/crm');
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
    const og = await request.get('/opengraph-image');
    expect(og.headers()['content-type']).toBe('image/png');
  });
});
