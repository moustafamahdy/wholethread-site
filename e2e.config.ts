/**
 * e2e config for the static site: serves the repo root locally and never
 * targets a production host. Model use is limited to the optional agent steps.
 */
import type { E2EConfig } from 'e2e';
import { chatgpt } from 'e2e/oauth/chatgpt';
import { web } from '@e2e-dev/web';

const appUrl = process.env.E2E_APP_URL ?? 'http://127.0.0.1:8792';
if (!['127.0.0.1', 'localhost'].includes(new URL(appUrl).hostname)) {
  throw new Error(`E2E_APP_URL must be a local address, got ${appUrl}`);
}

export default {
  tests: 'tests/**/*.e2e.ts',
  // python's http.server resets connections when several browsers load the page at once.
  workers: 1,
  agents: {
    default: {
      model: chatgpt('gpt-6-luna'),
      system: 'You are a thorough QA agent. Verify every outcome.',
    },
  },
  targets: [{
    engine: web(),
    app: {
      url: appUrl,
      command: {
        executable: 'python3',
        args: ['-m', 'http.server', new URL(appUrl).port || '80', '--bind', '127.0.0.1'],
        reuseExisting: true,
        log: '.e2e/logs/app.log',
      },
    },
  }],
} satisfies E2EConfig;
