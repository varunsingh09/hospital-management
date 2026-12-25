import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, '..', ''), ...process.env };
  return { plugins: [react()], envDir: '..', envPrefix: 'PUBLIC_', server: { port: Number(env.ADMIN_PORT || 5180), strictPort: true, proxy: { '/api': `http://localhost:${env.PORT || 4000}`, '/socket.io': { target: `http://localhost:${env.PORT || 4000}`, ws: true } } }, build: { chunkSizeWarningLimit: 1500 } };
});
