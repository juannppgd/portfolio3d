import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n/i18n'
import App from './App.tsx'

// Load Google Fonts non-blocking after CSSOM/HTML parse (CSP-compliant, zero inline script)
const FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400&display=swap'
if (!document.querySelector(`link[rel="stylesheet"][href="${FONTS_HREF}"]`)) {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = FONTS_HREF
  document.head.appendChild(link)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
