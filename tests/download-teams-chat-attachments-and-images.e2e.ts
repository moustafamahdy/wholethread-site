/**
 * Guide page "download teams chat attachments and images": heading, Store link campaign, canonical link and the way home.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

const storeUrl = 'https://chromewebstore.google.com/detail/njbmphidffjmmobbdnebbeneedmhhljn';
const h1 = 'How do I download all the files and images from a Teams chat?';

describe('download-teams-chat-attachments-and-images guide', { tags: ['guides'] }, () => {
  test.beforeEach(async ({ app, screen }) => {
    await app.open('/download-teams-chat-attachments-and-images/');
    await screen.getByRole('heading', h1, { level: 1 }).waitFor();
  });

  test('shows the question as its main heading', async ({ screen }) => {
    await expect(screen.getByRole('heading', h1, { level: 1 })).toBeVisible();
  });

  test('links the Store button with this page\'s campaign tags', async ({ screen }) => {
    const button = screen.getByRole('link', 'Add Wholethread to Chrome');

    await expect(button).toHaveAttribute('href', new RegExp(`^${storeUrl}`));
    await expect(button).toHaveAttribute('href', /\?utm_source=teamsexport\.com&utm_medium=site&utm_campaign=guide-attachments$/);
  });

  test('declares its own canonical URL', async ({ browser }) => {
    const canonical = await browser.evaluate(() => document.querySelector('link[rel="canonical"]')?.getAttribute('href'));

    expect(canonical).toBe('https://teamsexport.com/download-teams-chat-attachments-and-images/');
  });

  test('links back to the home page', async ({ browser, screen }) => {
    await screen.getByRole('navigation', 'Main').getByRole('link', 'Home').tap();

    await expect(browser).toHaveURL('/');
  });
});
