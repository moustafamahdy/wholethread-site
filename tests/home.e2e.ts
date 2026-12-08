/**
 * Home page: hero, Chrome Web Store link, images, FAQ disclosure, the
 * scroll-driven how-to video, comparison tables and the no-third-party promise.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

const storeUrl = 'https://chromewebstore.google.com/detail/njbmphidffjmmobbdnebbeneedmhhljn';

describe('home page', { tags: ['home'] }, () => {
  test.beforeEach(async ({ app, screen }) => {
    await app.open('/');
    await screen.getByRole('heading', 'Export a Microsoft Teams chat to JSON, HTML or text', { level: 1 }).waitFor();
  });

  test('shows the main heading', async ({ screen }) => {
    await expect(
      screen.getByRole('heading', 'Export a Microsoft Teams chat to JSON, HTML or text', { level: 1 }),
    ).toBeVisible();
  });

  test('links the hero button to the Chrome Web Store with the site campaign tags', async ({ screen }) => {
    const hero = screen.getByRole('link', 'Add Wholethread to Chrome').nth(0); // hero button comes first in the DOM; the bottom one repeats the label

    await expect(hero).toHaveAttribute('href', new RegExp(`^${storeUrl}`));
    await expect(hero).toHaveAttribute('href', /\?utm_source=teamsexport\.com&utm_medium=site&utm_campaign=home-hero$/);
  });

  test('loads every image once the page is scrolled through', async ({ browser }) => {
    const count = await browser.evaluate(() => document.images.length);
    expect(count).toBeGreaterThan(0);

    // Lazy images only start loading near the viewport, so bring each one into view in turn.
    // 'instant' because the page sets smooth scrolling, which the next step would cut short.
    for (let i = 0; i < count; i++) {
      await browser.evaluate((n: number) => { document.images[n].scrollIntoView({ block: 'center', behavior: 'instant' }); return null; }, i);
      await expect
        .poll(() => browser.evaluate((n: number) => document.images[n].naturalWidth, i))
        .toBeGreaterThan(0);
    }
  });

  test('keeps a FAQ answer hidden until its question is clicked', async ({ screen }) => {
    const question = screen.getByText('Can I export group chats as well as one-to-one chats?');
    const answer = screen.getByText('one-to-one chat or a group chat', { exact: false });
    await question.waitFor();
    await expect(answer).toBeHidden();

    await question.tap();

    await expect(answer).toBeVisible();
    await expect(answer).toContainText('one-to-one chat or a group chat');
  });

  describe('how-to video', () => {
    const state = () =>
      document.querySelector('video')
        ? { paused: document.querySelector('video')!.paused, time: document.querySelector('video')!.currentTime }
        : null;

    test('plays while on screen and pauses after scrolling away', async ({ browser, screen }) => {
      await expect.poll(() => browser.evaluate(state)).toMatchObject({ paused: true });

      await browser.evaluate(() => { document.querySelector('video')!.scrollIntoView({ block: 'center', behavior: 'instant' }); return null; });
      await expect.poll(() => browser.evaluate(state)).toMatchObject({ paused: false });
      await expect.poll(async () => (await browser.evaluate(state))?.time ?? 0).toBeGreaterThan(0.3);

      await screen.scrollTo('top');

      await expect.poll(() => browser.evaluate(state)).toMatchObject({ paused: true });
    });

    test('pauses when less than half of it is still on screen', async ({ browser }) => {
      await browser.evaluate(() => { document.querySelector('video')!.scrollIntoView({ block: 'center', behavior: 'instant' }); return null; });
      await expect.poll(() => browser.evaluate(state)).toMatchObject({ paused: false });

      await browser.evaluate(() => {
        const box = document.querySelector('video')!.getBoundingClientRect();
        window.scrollBy({ top: box.top - window.innerHeight + box.height * 0.25, behavior: 'instant' });
        return null;
      });

      await expect.poll(() => browser.evaluate(state)).toMatchObject({ paused: true });
    });
  });

  test('lists the three guides in the footer', async ({ screen }) => {
    const footer = screen.getByRole('contentinfo');

    await expect(footer.getByRole('link', 'Teams chat to PDF')).toHaveAttribute('href', 'export-teams-chat-to-pdf/');
    await expect(footer.getByRole('link', 'Personal Teams chat')).toHaveAttribute('href', 'export-personal-teams-chat/');
    await expect(footer.getByRole('link', "Microsoft's Teams export file")).toHaveAttribute('href', 'microsoft-teams-chat-export-file/');
  });

  test('has both comparison tables', async ({ screen }) => {
    await expect(screen.getByRole('heading', "Wholethread or Microsoft's own export?")).toBeVisible();
    await expect(screen.getByRole('heading', 'How does it compare with other export extensions?')).toBeVisible();
    await expect(screen.getByRole('table')).toHaveCount(2);
  });

  test('requests nothing from a host other than the test origin', async ({ app, browser, screen }) => {
    const hosts = new Set<string>();
    await browser.route('**', async (route) => {
      hosts.add(new URL(route.request.url).host);
      await route.continue();
    });
    await app.open('/');
    await screen.getByRole('heading', 'Export a Microsoft Teams chat to JSON, HTML or text', { level: 1 }).waitFor();
    await screen.scrollTo('bottom');
    await screen.getByRole('heading', 'Frequently asked questions').waitFor();

    expect([...hosts]).toEqual([new URL(app.baseUrl).host]);
  });
});
