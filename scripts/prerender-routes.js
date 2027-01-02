import fs from 'fs'
import path from 'path'

const ROOT = path.resolve(process.cwd())
const DIST_DIR = path.join(ROOT, 'dist')
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html')
const SEO_FILE = path.join(ROOT, 'src', 'data', 'seoRoutes.json')
const SITE_URL = (process.env.VITE_SITE_URL || 'https://juanpablogd.com').replace(/\/$/, '')
const TODAY = new Date().toISOString().split('T')[0]

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function replaceMeta(html, attr, key, content) {
  const escaped = escapeHtml(content)
  const regex = new RegExp(`(<meta\\s+(?:data-rh="true"\\s+)?${attr}="${key}"\\s+content=")[^"]*(")`, 'i')
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$2`)
  }
  return html
}

function replaceLink(html, rel, hreflang, href) {
  const escaped = escapeHtml(href)
  const regex = hreflang
    ? new RegExp(`(<link\\s+(?:data-rh="true"\\s+)?rel="${rel}"\\s+hreflang="${hreflang}"\\s+href=")[^"]*(")`, 'i')
    : new RegExp(`(<link\\s+(?:data-rh="true"\\s+)?rel="${rel}"\\s+href=")[^"]*(")`, 'i')
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$2`)
  }
  return html
}

function buildRouteJsonLd(entry, fullUrl) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: entry.title,
        description: entry.description,
        inLanguage: 'es-CO',
        dateModified: TODAY,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: entry.title,
            item: fullUrl,
          },
        ],
      },
    ],
  }).replace(/</g, '\\u003c')
}

const template = fs.readFileSync(TEMPLATE_PATH, 'utf8')
const routes = JSON.parse(fs.readFileSync(SEO_FILE, 'utf8'))

let count = 0
for (const entry of Object.values(routes)) {
  if (!entry.path || entry.path === '/') continue

  const fullUrl = `${SITE_URL}${entry.path}`
  let html = template

  html = html.replace(/<title[^>]*>[^<]*<\/title>/i, `<title data-rh="true">${escapeHtml(entry.title)}</title>`)
  html = replaceMeta(html, 'name', 'description', entry.description)
  html = replaceMeta(html, 'name', 'keywords', entry.keywords)
  html = replaceMeta(html, 'property', 'og:title', entry.title)
  html = replaceMeta(html, 'property', 'og:description', entry.description)
  html = replaceMeta(html, 'property', 'og:url', fullUrl)
  html = replaceMeta(html, 'name', 'twitter:title', entry.title)
  html = replaceMeta(html, 'name', 'twitter:description', entry.description)
  html = replaceLink(html, 'canonical', null, fullUrl)
  html = replaceLink(html, 'alternate', 'es', `${fullUrl}?lang=es`)
  html = replaceLink(html, 'alternate', 'en', `${fullUrl}?lang=en`)
  html = replaceLink(html, 'alternate', 'x-default', fullUrl)

  const jsonLdTag = `<script data-prerender-jsonld="true" type="application/ld+json">${buildRouteJsonLd(entry, fullUrl)}</script>`
  html = html.replace(/<\/head>/i, `    ${jsonLdTag}\n  </head>`)

  const noscriptBlock = `<noscript><main><h1>${escapeHtml(entry.title)}</h1><p>${escapeHtml(entry.description)}</p><p><a href="${SITE_URL}/">Volver al portafolio de Juan Pablo Gutiérrez Díaz</a></p></main></noscript>`
  html = html.replace(/<div id="root"><\/div>/i, `<div id="root"></div>${noscriptBlock}`)

  const slug = entry.path.replace(/^\/+/, '').replace(/\/+$/, '')
  const outDir = path.join(DIST_DIR, slug)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
  count++
}

console.log(`Prerendered ${count} static route HTML files with JSON-LD & noscript fallbacks for SEO/AI indexing.`)
