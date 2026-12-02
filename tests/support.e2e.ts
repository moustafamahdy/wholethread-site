/**
 * Support page: reachable from the home navigation and its screenshots load.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

describe('support page', { tags: ['support'] }, () => {
  test('is reached from the home navigation', async ({ app, browser, screen }) => {
    await app.open('/');
    await screen.getByRole('navigation', 'Main').getByRole('link', 'Support').tap();

    await expect(browser).toHaveURL('/support/');
    await expect(screen.getByRole('heading', 'Wholethread support', { level: 1 })).toBeVisible();
  });

  test('loads its three screenshots', async ({ app, browser, screen }) => {
    await app.open('/support/');
    await screen.getByRole('heading', 'Wholethread support', { level: 1 }).waitFor();
    const shotCount = await browser.evaluate(() => document.querySelectorAll('main img').length);
    expect(shotCount).toBe(3);

    for (let i = 0; i < shotCount; i++) {
      await browser.evaluate((n: number) => { document.querySelectorAll('main img')[n].scrollIntoView({ block: 'center' }); return null; }, i);
      await expect
        .poll(() => browser.evaluate((n: number) => (document.querySelectorAll('main img')[n] as HTMLImageElement).naturalWidth, i))
        .toBeGreaterThan(0);
    }
  });
});
