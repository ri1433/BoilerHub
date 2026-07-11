import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Helper to load port from root .env
function getBackendPort() {
  try {
    const envPath = path.resolve(__dirname, '../.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      const match = content.match(/^(?:PORT|BOILERHUB_PORT)\s*=\s*(\d+)/m);
      if (match) return parseInt(match[1], 10);
    }
  } catch (e) { /* ignore */ }
  return 8765; // fallback
}

const backendPort = getBackendPort();

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${backendPort}`,
        changeOrigin: true
      }
    }
  }
})
