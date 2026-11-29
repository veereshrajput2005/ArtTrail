import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep React's automatic JSX runtime and Fast Refresh enabled in development.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
  },
});
