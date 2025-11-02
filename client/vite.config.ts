import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'; // <--- (1) Wajib diimpor untuk path.resolve

// https://vite.dev/config/
export default defineConfig({
  // Hapus 'tailwindcss' dari impor dan plugins
  plugins: [react(), tailwindcss(),],

  // (2) Konfigurasi alias untuk '@/'
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  // Proxy configuration to forward API requests to the Express server
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
