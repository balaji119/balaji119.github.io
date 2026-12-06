import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const define = {};
  // Keep existing deployment EmailJS variables working during migration.
  for (const name of ['YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', 'YOUR_PUBLIC_KEY']) {
    define[`import.meta.env.VITE_${name}`] = JSON.stringify(env[`VITE_${name}`] || env[`REACT_APP_${name}`] || '');
  }
  return {
    plugins: [react()],
    define,
    build: { outDir: 'build' },
    server: { host: '127.0.0.1' },
    test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
  };
});
