/**
 * Guide page "save teams voice message as text": heading, Store link campaign, canonical link and the way home.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

const storeUrl = 'https://chromewebstore.google.com/detail/njbmphidffjmmobbdnebbeneedmhhljn';
const h1 = 'How do I get the text of a Teams voice message?';

describe('save-teams-voice-message-as-text guide', { tags: ['guides'] }, () => {
  test.beforeEach(async ({ app, screen }) => {
    await app.open('/save-teams-voice-message-as-text/');
    await screen.getByRole('heading', h1, { level: 1 }).waitFor();
  });

  test('shows the question as its main heading', async ({ screen }) => {
    await expect(screen.getByRole('heading', h1, { level: 1 })).toBeVisible();
  });

  test('links the Store button with this page\'s campaign tags', async ({ screen }) => {
    const button = screen.getByRole('link', 'Add Wholethread to Chrome');

    await expect(button).toHaveAttribute('href', new RegExp(`^${storeUrl}`));
    await expect(button).toHaveAttribute('href', /\?utm_source=teamsexport\.com&utm_medium=site&utm_campaign=guide-voice$/);
  });

  test('declares its own canonical URL', async ({ browser }) => {
    const canonical = await browser.evaluate(() => document.querySelector('link[rel="canonical"]')?.getAttribute('href'));

    expect(canonical).toBe('https://teamsexport.com/save-teams-voice-message-as-text/');
  });

  test('links back to the home page', async ({ browser, screen }) => {
    await screen.getByRole('navigation', 'Main').getByRole('link', 'Home').tap();

    await expect(browser).toHaveURL('/');
  });
});
