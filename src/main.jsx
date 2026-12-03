import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/anton/latin-400.css'
import '@fontsource/bangers/latin-400.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/dm-serif-display/latin-400-italic.css'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/space-mono/latin-700.css'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Tells the safety timer in index.html that the app arrived, so scroll reveals stay on.
window.__appStarted = true

// Production HTML is prerendered (scripts/prerender.mjs) — hydrate it. In dev the root is empty.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
