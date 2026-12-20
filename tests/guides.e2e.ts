/**
 * Guides index page: heading, Store link campaign, canonical link, all thirteen guide links and the way home.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

const storeUrl = 'https://chromewebstore.google.com/detail/njbmphidffjmmobbdnebbeneedmhhljn';
const guides = [
  { text: 'How do I export a Teams chat to PDF?', path: '/export-teams-chat-to-pdf/' },
  { text: 'How do I export a personal Teams chat?', path: '/export-personal-teams-chat/' },
  { text: "What is in Microsoft's Teams export file, and how do I read it?", path: '/microsoft-teams-chat-export-file/' },
  { text: 'How do I save a Teams chat as a text file?', path: '/export-teams-chat-to-text-file/' },
  { text: 'How do I export a Teams group chat?', path: '/export-teams-group-chat/' },
  { text: 'How do I download all the files and images from a Teams chat?', path: '/download-teams-chat-attachments-and-images/' },
  { text: 'How do I get the text of a Teams voice message?', path: '/save-teams-voice-message-as-text/' },
  { text: 'How do I export only part of a Teams chat, for a date range?', path: '/export-teams-chat-by-date-range/' },
  { text: 'How do I export only the new messages in a Teams chat?', path: '/export-only-new-teams-messages/' },
  { text: 'How can I tell whether my Teams chat export is complete?', path: '/check-teams-chat-export-is-complete/' },
  { text: 'Why does my Teams chat export stop halfway?', path: '/teams-chat-export-stops-halfway/' },
  { text: 'How do I export a Teams chat to JSON?', path: '/export-teams-chat-to-json/' },
  { text: 'Can I export a Teams chat from the desktop app?', path: '/export-teams-chat-desktop-app/' },
];

describe('guides index', { tags: ['guides'] }, () => {
  test.beforeEach(async ({ app, screen }) => {
    await app.open('/guides/');
    await screen.getByRole('heading', 'Guides', { level: 1 }).waitFor();
  });

  test('shows Guides as its main heading', async ({ screen }) => {
    await expect(screen.getByRole('heading', 'Guides', { level: 1 })).toBeVisible();
  });

  test('links the Store button with this page\'s campaign tags', async ({ screen }) => {
    const button = screen.getByRole('link', 'Add Wholethread to Chrome');

    await expect(button).toHaveAttribute('href', new RegExp(`^${storeUrl}`));
    await expect(button).toHaveAttribute('href', /\?utm_source=teamsexport\.com&utm_medium=site&utm_campaign=guides-index$/);
  });

  test('has its own title, not a guide page title', async ({ browser }) => {
    const title = await browser.evaluate(() => document.title);

    expect(title).toBe('Guides: Export and Save Microsoft Teams Chats | Wholethread');
  });

  test('declares its own canonical URL', async ({ browser }) => {
    const canonical = await browser.evaluate(() => document.querySelector('link[rel="canonical"]')?.getAttribute('href'));

    expect(canonical).toBe('https://teamsexport.com/guides/');
  });

  for (const guide of guides) {
    test(`links to the guide "${guide.text}"`, async ({ browser, screen }) => {
      await screen.getByRole('link', guide.text).tap();

      await expect(browser).toHaveURL(guide.path);
    });
  }

  test('links back to the home page', async ({ browser, screen }) => {
    await screen.getByRole('navigation', 'Main').getByRole('link', 'Home').tap();

    await expect(browser).toHaveURL('/');
  });
});
