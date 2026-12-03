import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL } from './site.config.js'

// Fills %SITE_URL% in index.html (canonical link, og:/twitter: tags, JSON-LD).
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', SITE_URL) },
}

export default defineConfig({
  plugins: [siteUrl, react(), tailwindcss()],
  define: {
    // Same value in the client and prerender (SSR) builds, so hydrated markup matches.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
