import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/employee-portal/',
  plugins: [react(), tailwindcss()],
  resolve: {
      alias: {
          '@': fileURLToPath(new URL('./src', import.meta.url))
      },
  },
  server: {
      host: true,
      watch: {
          usePolling: true,
          interval: 1000
      }
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  }
})
