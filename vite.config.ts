import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL || 'https://localhost:7051',
        changeOrigin: true,
        secure: false,
      },
      // Python Backend Proxy (for development)
      '/python-api': {
        target: process.env.VITE_PYTHON_API_URL || 'http://127.0.0.1:8081',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/python-api/, '/api/v1')
      },
      // SignalR Hub for real-time chat notifications
      '/hub': {
        target: process.env.VITE_API_BASE_URL || 'https://localhost:7051',
        changeOrigin: true,
        ws: true,
        secure: false,
      }
    }
  }
})
