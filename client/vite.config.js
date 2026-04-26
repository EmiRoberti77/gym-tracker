import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  // Same as dev: `vite preview` does not use `server` — proxy API to Express on 3001
  preview: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})
