import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import htmlContent from './htmlContent.ts';

export default defineConfig({
  base: './',
  plugins: [react(), htmlContent()],
  build: {
    // three alone is larger than the default limit and cannot be split further.
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }],
        },
      },
    },
  },
});
