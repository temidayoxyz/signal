import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/signal/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shows: resolve(__dirname, 'shows.html'),
        studio: resolve(__dirname, 'studio.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
