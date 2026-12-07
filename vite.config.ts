import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works under https://kizito32.github.io/matchday/
export default defineConfig({
  base: './',
  plugins: [react()],
});
