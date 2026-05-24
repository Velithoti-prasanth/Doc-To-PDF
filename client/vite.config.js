import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Frontend-only build. No backend proxy is required — all conversion
 * happens client-side in the browser.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  optimizeDeps: {
    // pdfjs-dist ships an ESM build that benefits from pre-bundling.
    include: ['pdfjs-dist/build/pdf.mjs'],
  },
});
