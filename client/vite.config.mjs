import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Single source of truth for the version shown in the UI: the root package.json.
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(version),
  },
  server: {
    port: 3000,
    // Same as CRA's "proxy": API calls go to the Express server in dev.
    proxy: { '/api': 'http://localhost:3001' },
  },
  build: {
    // The Express server, Dockerfile and auto-deploy serve client/build.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
