import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base allows seamless hosting on both GitHub Pages (/phraser-bond/) and custom domains (https://phraser.bond)
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    // Clean dist/ before each build
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: false,
  },
});
