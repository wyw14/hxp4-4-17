import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 5117,
    strictPort: true,
    open: true
  }
});