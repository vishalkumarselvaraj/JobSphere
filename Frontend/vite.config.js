import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    // pdf.js (resume reader) is a big but lazily loaded chunk
    chunkSizeWarningLimit: 1500,
  },
})
