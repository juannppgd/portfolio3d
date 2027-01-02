import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const ROOT = path.resolve(process.cwd())
const portraitPath = path.join(ROOT, 'src', 'assets', 'juanpgd-440w.webp')
const outPng = path.join(ROOT, 'public', 'og-image.png')
const outSvg = path.join(ROOT, 'public', 'og-image.svg')

const W = 1200
const H = 630

// Rounded portrait frame
const pSize = 356
const pRadius = 24
const roundedMask = Buffer.from(
  `<svg width="${pSize}" height="${pSize}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${pSize}" height="${pSize}" rx="${pRadius}" ry="${pRadius}" fill="#ffffff"/>
  </svg>`
)

const portraitBuffer = await sharp(portraitPath)
  .resize(pSize, pSize, { fit: 'cover', position: 'top' })
  .modulate({ saturation: 0.88 })
  .composite([{ input: roundedMask, blend: 'dest-in' }])
  .png()
  .toBuffer()

const portraitBorder = Buffer.from(
  `<svg width="${pSize + 24}" height="${pSize + 24}" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="12" width="${pSize}" height="${pSize}" rx="${pRadius}" ry="${pRadius}" fill="none" stroke="#88C1ED" stroke-opacity="0.32" stroke-width="1"/>
    <g stroke="#88C1ED" stroke-opacity="0.55" stroke-width="1.2">
      <line x1="12" y1="0" x2="12" y2="12"/><line x1="0" y1="12" x2="12" y2="12"/>
      <line x1="${pSize + 12}" y1="0" x2="${pSize + 12}" y2="12"/><line x1="${pSize + 12}" y1="12" x2="${pSize + 24}" y2="12"/>
      <line x1="12" y1="${pSize + 12}" x2="12" y2="${pSize + 24}"/><line x1="0" y1="${pSize + 12}" x2="12" y2="${pSize + 12}"/>
      <line x1="${pSize + 12}" y1="${pSize + 12}" x2="${pSize + 12}" y2="${pSize + 24}"/><line x1="${pSize + 12}" y1="${pSize + 12}" x2="${pSize + 24}" y2="${pSize + 12}"/>
    </g>
  </svg>`
)

// Lunetra monochrome sapphire-ice background
const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="sapphireWash" cx="76%" cy="42%" r="52%">
      <stop offset="0%" stop-color="#4686B7" stop-opacity="0.28"/>
      <stop offset="55%" stop-color="#070E18" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="subtleIce" cx="18%" cy="22%" r="48%">
      <stop offset="0%" stop-color="#88C1ED" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hairline" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="30%" stop-color="#4686B7" stop-opacity="0.7"/>
      <stop offset="55%" stop-color="#88C1ED" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="nameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="65%" stop-color="#88C1ED"/>
      <stop offset="100%" stop-color="#4686B7"/>
    </linearGradient>
    <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M 56 0 L 0 0 0 56" fill="none" stroke="#112238" stroke-width="1" opacity="0.45"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="#000000"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#sapphireWash)"/>
  <rect width="${W}" height="${H}" fill="url(#subtleIce)"/>

  <rect x="0" y="0" width="${W}" height="1" fill="url(#hairline)"/>
  <rect x="0" y="${H - 1}" width="${W}" height="1" fill="url(#hairline)"/>

  <!-- Subtle status capsule -->
  <rect x="78" y="138" width="320" height="36" rx="18" fill="#070E18" stroke="#4686B7" stroke-opacity="0.42" stroke-width="1"/>
  <circle cx="98" cy="156" r="4" fill="#88C1ED"/>
  <text x="114" y="160.5" font-family="Inter, Helvetica, Arial, sans-serif" font-size="12" font-weight="500" letter-spacing="1.4" fill="#E8EDF5">DISPONIBLE · CLIENTES GLOBALES</text>

  <!-- Brand headline -->
  <text x="76" y="258" font-family="Inter, Helvetica, Arial, sans-serif" font-size="68" font-weight="300" letter-spacing="-2.4" fill="#FFFFFF">Juan Pablo</text>
  <text x="76" y="334" font-family="Inter, Helvetica, Arial, sans-serif" font-size="64" font-weight="400" letter-spacing="-2.2" fill="url(#nameGrad)">Gutiérrez Díaz</text>

  <!-- Subtitle -->
  <text x="78" y="396" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="300" letter-spacing="-0.2" fill="#A6B7CC">Software · Apps · Agentes de IA · Marketing 360°</text>

  <!-- Domain pill -->
  <rect x="78" y="448" width="212" height="46" rx="23" fill="#070E18" stroke="#88C1ED" stroke-opacity="0.34" stroke-width="1"/>
  <circle cx="104" cy="471" r="3.5" fill="#88C1ED"/>
  <text x="120" y="476.5" font-family="JetBrains Mono, Consolas, monospace" font-size="17" font-weight="400" fill="#FFFFFF">juanpablogd.com</text>
</svg>`

fs.writeFileSync(outSvg, bgSvg, 'utf8')

await sharp(Buffer.from(bgSvg))
  .composite([
    { input: portraitBuffer, left: 766, top: 137 },
    { input: portraitBorder, left: 754, top: 125 },
  ])
  .png({ quality: 92, compressionLevel: 9 })
  .toFile(outPng)

console.log(`Generated ${outPng} and ${outSvg}`)
