// Build step: render the React app to static HTML so the page paints (and is
// indexable) before any JavaScript runs. The client then hydrates it.
//   1. inject the rendered markup into dist/index.html
//   2. inline the (small) stylesheet to remove the render-blocking request
//   3. preload the fonts used above the fold
import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { SITE_URL } from '../site.config.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = render()

let html = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found')
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

// Inline CSS
const cssLink = html.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/)
if (cssLink) {
  const css = await readFile(path.join(dist, cssLink[1]), 'utf8')
  html = html.replace(cssLink[0], `<style>${css}</style>`)
}

// Preload above-the-fold fonts (display face for the name, body face for the intro)
const assets = await readdir(path.join(dist, 'assets'))
const fonts = ['anton-latin-400-normal', 'space-grotesk-latin-wght-normal']
  .map((prefix) => assets.find((f) => f.startsWith(prefix) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin>`)
  .join('\n    ')
html = html.replace('</title>', `</title>\n    ${fonts}`)

if (html.includes('%SITE_URL%')) throw new Error('%SITE_URL% was not filled in')
await writeFile(path.join(dist, 'index.html'), html)

// Sitemap (one page; lastmod = build date) and robots.txt pointing at it, from site.config.js
const today = new Date().toISOString().slice(0, 10)
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`)

// Photos waiting on consent (needsConsent: true in src/data/images.json) are never
// rendered, so don't deploy their files either. Vite copies all of public/ into dist/.
const manifest = JSON.parse(await readFile(path.join(root, 'src/data/images.json'), 'utf8'))
const withheld = Object.entries(manifest).filter(([, e]) => e.needsConsent)
for (const [name, e] of withheld) {
  for (const w of e.widths) {
    for (const ext of ['avif', 'webp']) await rm(path.join(dist, 'images', e.folder, `${name}-${w}.${ext}`), { force: true })
  }
}
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${(appHtml.length / 1024).toFixed(1)} KB of markup, inlined CSS, preloaded ${fonts ? fonts.split('\n').length : 0} fonts, withheld ${withheld.length} photos awaiting consent`)
