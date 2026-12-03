import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import tailwindcss from 'tailwindcss';
import { defineConfig, loadEnv } from 'vite';

const frontend = fileURLToPath(new URL('./frontend/', import.meta.url));
const backend = fileURLToPath(new URL('./backend/', import.meta.url));

export default defineConfig(async ({ mode }) => {
  const worker = mode === 'worker';
  const plugins = [];
  if (worker) {
    const { cloudflare } = await import('@cloudflare/vite-plugin');
    plugins.push(cloudflare());
  }
  return {
    root: frontend,
    plugins,
    esbuild: { jsx: 'automatic' },
    css: { postcss: { plugins: [tailwindcss({ content: [join(frontend, 'src/**/*.{js,jsx}').replace(/\\/g, '/')] })] } },
    ...(worker ? {} : { optimizeDeps: { include: ['react', 'react-dom/client', 'react/jsx-dev-runtime'] } }),
    server: {
      host: '127.0.0.1',
      port: worker ? 8787 : 5173,
      strictPort: true,
      watch: { ignored: ['**/.cloudflare/**'] },
      ...(worker ? {} : { proxy: { '/api': `http://127.0.0.1:${loadEnv(mode, backend, 'PORT').PORT || 3001}` } }),
    },
  };
});
