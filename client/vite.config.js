import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// 5173 and 5000 are used by other local projects, so this one defaults to 5650 / 5651.
const webPort = Number(process.env.WEB_PORT) || 5650;
const apiPort = Number(process.env.API_PORT || process.env.PORT) || 5651;

export default defineConfig({
  plugins: [react()],
  // Point straight at the shared content file, so the build works even when only
  // the client folder is installed (e.g. Vercel building the client service on its own).
  resolve: {
    alias: { '@meda/shared': fileURLToPath(new URL('../shared/content.js', import.meta.url)) },
  },
  server: {
    port: webPort,
    strictPort: true,
    proxy: { '/api': `http://localhost:${apiPort}` },
  },
});
