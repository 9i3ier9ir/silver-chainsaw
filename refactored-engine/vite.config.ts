import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'public',
  server: {
    port: 8000,
    host: true,
    strictPort: true,
    fs: {
      // allow serving files from project root (outside "public")
      allow: [resolve(__dirname)]
    }
  },
  build: {
    target: 'ES2020',
    outDir: '../dist',
    rollupOptions: {
      input: {
        game: 'public/game.html'
      }
    }
  }
})
