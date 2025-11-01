import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/build-vs-buy/',
  build: {
    outDir: '../dist/build-vs-buy',
    emptyOutDir: true,
  },
})

