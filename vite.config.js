import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/gulayan': {
        target: 'http://gulayan_ni_leah.test',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/gulayan/, '/api')
      },
      '/api/spa': {
        target: 'http://spa-bi-dantayana.test',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/spa/, '/api')
      }
    }
  }
})
