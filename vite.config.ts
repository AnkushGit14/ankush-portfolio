import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/ankush-portfolio/',
  build: {
    outDir: 'site',
    emptyOutDir: true
  }
});
