import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // Same value in the client and prerender (SSR) builds, so hydrated markup matches.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
