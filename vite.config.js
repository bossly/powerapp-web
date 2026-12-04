import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // Use relative base path so it works regardless of the GitHub Pages repository name
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        uk: resolve(rootDir, 'uk/index.html'),
      },
    },
  },
});
