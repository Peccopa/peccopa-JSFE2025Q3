import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  server: {
    open: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '/peccopa-JSFE2025Q3/async-race/',
});
