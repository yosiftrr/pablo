import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base matches the GitHub Pages path: yosiftrr.github.io/pablo/
export default defineConfig({
  plugins: [react()],
  base: '/pablo/',
});
