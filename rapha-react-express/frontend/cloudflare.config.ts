import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'rapha-healthcare',
    entrypoint: '../backend/src/worker.js',
    compatibilityDate: '2026-12-02',
    compatibilityFlags: ['nodejs_compat', 'enable_nodejs_http_server_modules'],
    assets: {
      htmlHandling: 'none',
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api', '/api/*'],
    },
    env: {
      DB: bindings.d1({ id: process.env.D1_DATABASE_ID || '958da38a-d9f4-4a6c-844d-4b3f09c5075d' }),
      SECURE_COOKIES: bindings.text('true'),
    },
    observability: {
      enabled: true,
      redactQueryString: true,
      logs: { enabled: true },
      traces: { enabled: true },
    },
  },
});
