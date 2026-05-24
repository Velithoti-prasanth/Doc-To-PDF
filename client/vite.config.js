import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Frontend-only build. No backend proxy is required — all conversion
 * happens client-side in the browser.
 *
 * `base` is important for GitHub Pages: the site is served from
 *   https://velithoti-prasanth.github.io/Doc-To-PDF/
 * not from the domain root, so every asset URL must be prefixed with
 * `/Doc-To-PDF/`. Vite handles this automatically when `base` is set.
 *
 * The CI workflow passes `--base=/Doc-To-PDF/` so the same config also
 * works for any other deploy target (local dev, Netlify, etc.) where the
 * site is served from the root.
 */
export default defineConfig(({ command }) => ({
  // In dev, serve from "/"; in production builds default to the Pages path.
  // The GitHub Action overrides this with --base=/Doc-To-PDF/ explicitly.
  base: command === 'build' ? '/Doc-To-PDF/' : '/',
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
}));
