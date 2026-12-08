/**
 * Privacy policy: summary visible on load, sections collapsed until clicked,
 * and a fragment link opens its section.
 */
import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

describe('privacy policy', { tags: ['privacy'] }, () => {
  const sendsToUs = 'Nothing. There is no "us" in a technical sense';

  test('shows the summary on load', async ({ app, screen }) => {
    await app.open('/privacy/');

    await expect(screen.getByRole('heading', 'Summary')).toBeVisible();
    await expect(screen.getByText('does not collect, transmit, or store your data', { exact: false })).toBeVisible();
  });

  test('names the Microsoft media host in the Fast export section', async ({ app, screen }) => {
    await app.open('/privacy/#fast-export-and-the-network');

    await expect(screen.getByText('(*.asm.skype.com) for those images and voice transcripts', { exact: false })).toBeVisible();
  });

  test('keeps "What it sends to us" collapsed until its heading is clicked', async ({ app, screen }) => {
    const heading = screen.getByRole('heading', 'What it sends to us');
    const body = screen.getByText(sendsToUs, { exact: false });
    await app.open('/privacy/');
    await heading.waitFor();
    await expect(body).toBeHidden();

    await heading.tap();

    await expect(body).toBeVisible();
  });

  test('opens Permissions, explained from its fragment link', async ({ app, screen }) => {
    await app.open('/privacy/#permissions-explained');

    await expect(screen.getByRole('table')).toBeVisible();
    await expect(screen.getByRole('columnheader', 'Permission')).toBeVisible();
  });

  test('opens every section for printing and closes them again afterwards', async ({ app, browser, screen }) => {
    const closed = () => document.querySelectorAll('details:not([open])').length;
    await app.open('/privacy/');
    await screen.getByRole('heading', 'Summary').waitFor();
    expect(await browser.evaluate(closed)).toBe(10);

    await browser.evaluate(() => { window.dispatchEvent(new Event('beforeprint')); return null; });
    expect(await browser.evaluate(closed)).toBe(0);

    await browser.evaluate(() => { window.dispatchEvent(new Event('afterprint')); return null; });
    expect(await browser.evaluate(closed)).toBe(10);
  });
});
