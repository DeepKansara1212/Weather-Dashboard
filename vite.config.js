import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Fix for OneDrive permission issues - use custom cache dir
  cacheDir: 'node_modules/.vite',
  server: {
    // Prevent file watcher issues on OneDrive
    watch: {
      usePolling: false,
    },
  },
})
