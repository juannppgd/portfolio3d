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
const pSize = 360
const pRadius = 36
const roundedMask = Buffer.from(
  `<svg width="${pSize}" height="${pSize}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${pSize}" height="${pSize}" rx="${pRadius}" ry="${pRadius}" fill="#ffffff"/>
  </svg>`
)

const portraitBuffer = await sharp(portraitPath)
  .resize(pSize, pSize, { fit: 'cover', position: 'top' })
  .composite([{ input: roundedMask, blend: 'dest-in' }])
  .png()
  .toBuffer()

const portraitBorder = Buffer.from(
  `<svg width="${pSize + 4}" height="${pSize + 4}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4F7FFF"/>
        <stop offset="100%" stop-color="#00E5C3"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="${pSize}" height="${pSize}" rx="${pRadius}" ry="${pRadius}" fill="none" stroke="url(#ring)" stroke-width="3" opacity="0.85"/>
  </svg>`
)

// Background + subtle grid + glow + text
const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="g1" cx="22%" cy="32%" r="55%">
      <stop offset="0%" stop-color="#4F7FFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#080A0F" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="85%" cy="68%" r="50%">
      <stop offset="0%" stop-color="#00E5C3" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#080A0F" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F7FFF"/>
      <stop offset="55%" stop-color="#00E5C3"/>
      <stop offset="100%" stop-color="#4F7FFF"/>
    </linearGradient>
    <linearGradient id="nameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F7FFF"/>
      <stop offset="100%" stop-color="#00E5C3"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#1C2130" stroke-width="1" opacity="0.45"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="#080A0F"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>

  <rect x="0" y="0" width="${W}" height="6" fill="url(#bar)"/>
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="url(#bar)"/>

  <line x1="76" y1="158" x2="122" y2="158" stroke="#00E5C3" stroke-width="3"/>
  <text x="138" y="164" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="3" fill="#00E5C3">DISPONIBLE PARA PROYECTOS · TUNJA, CO</text>

  <text x="76" y="254" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="900" letter-spacing="-1.5" fill="#F0F4FF">Juan Pablo</text>
  <text x="76" y="330" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="900" letter-spacing="-1.5" fill="url(#nameGrad)">Gutiérrez Díaz</text>

  <text x="76" y="398" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="400" fill="#B6C0D4">Desarrollo Web · Apps Kotlin · IA · Marketing Digital</text>

  <rect x="76" y="452" width="242" height="50" rx="25" fill="#0E1117" stroke="#1C2130" stroke-width="2"/>
  <circle cx="106" cy="477" r="6" fill="#00E5C3"/>
  <text x="124" y="484" font-family="Consolas, Arial, sans-serif" font-size="20" font-weight="700" fill="#E8EDF5">juanpablogd.com</text>
</svg>`

fs.writeFileSync(outSvg, bgSvg, 'utf8')

await sharp(Buffer.from(bgSvg))
  .composite([
    { input: portraitBuffer, left: 764, top: 135 },
    { input: portraitBorder, left: 762, top: 133 },
  ])
  .png({ quality: 92, compressionLevel: 9 })
  .toFile(outPng)

console.log(`Generated ${outPng} and ${outSvg}`)
