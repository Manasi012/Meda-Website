import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 5173 and 5000 are used by other local projects, so this one defaults to 5650 / 5651.
const webPort = Number(process.env.WEB_PORT) || 5650;
const apiPort = Number(process.env.API_PORT || process.env.PORT) || 5651;

export default defineConfig({
  plugins: [react()],
  server: {
    port: webPort,
    strictPort: true,
    proxy: { '/api': `http://localhost:${apiPort}` },
  },
});
