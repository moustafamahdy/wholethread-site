/**
 * e2e config for the static site: serves the repo root locally and never
 * targets a production host. Model use is limited to the optional agent steps.
 */
import type { E2EConfig } from 'e2e';
import { chatgpt } from 'e2e/oauth/chatgpt';
import { web } from '@e2e-dev/web';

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
      url: process.env.E2E_APP_URL ?? 'http://127.0.0.1:8792',
      command: {
        executable: 'python3',
        args: ['-m', 'http.server', '8792', '--bind', '127.0.0.1'],
        reuseExisting: true,
        log: '.e2e/logs/app.log',
      },
    },
  }],
} satisfies E2EConfig;
