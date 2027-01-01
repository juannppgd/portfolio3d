import fs from 'fs'
import path from 'path'

const ROOT = path.resolve(process.cwd())
const seoFile = path.join(ROOT, 'src', 'data', 'seoRoutes.json')
const outputFile = path.join(ROOT, 'public', 'sitemap.xml')
const SITE_URL = (process.env.VITE_SITE_URL || 'https://juanpablogd.com').replace(/\/$/, '')

const routes = JSON.parse(fs.readFileSync(seoFile, 'utf8'))
const now = new Date().toISOString().split('T')[0]

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
]

for (const entry of Object.values(routes)) {
  const routePath = entry.path === '/' ? '/' : entry.path
  const loc = `${SITE_URL}${routePath}`
  const changefreq = entry.changefreq || (routePath === '/' ? 'weekly' : 'monthly')
  const priority = entry.priority || (routePath === '/' ? '1.0' : '0.8')

  lines.push('  <url>')
  lines.push(`    <loc>${loc}</loc>`)
  lines.push(`    <xhtml:link rel="alternate" hreflang="es" href="${loc}?lang=es" />`)
  lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${loc}?lang=en" />`)
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`)
  lines.push(`    <lastmod>${now}</lastmod>`)
  lines.push(`    <changefreq>${changefreq}</changefreq>`)
  lines.push(`    <priority>${priority}</priority>`)
  lines.push('  </url>')
}

lines.push('</urlset>')
fs.writeFileSync(outputFile, lines.join('\n') + '\n', 'utf8')
console.log(`Generated sitemap with ${Object.keys(routes).length} entries (with hreflang): ${outputFile}`)
