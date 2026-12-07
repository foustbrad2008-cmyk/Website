import sharp from 'sharp'
import { readFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '../public')

mkdirSync(publicDir, { recursive: true })

// Camera SVG — crisp at all sizes
const svgIcon = (size) => {
  const s = size
  const pad = Math.round(s * 0.1)
  const bodyX = pad
  const bodyY = Math.round(s * 0.3)
  const bodyW = s - pad * 2
  const bodyH = Math.round(s * 0.58)
  const bodyR = Math.round(s * 0.07)
  const bumpX = Math.round(s * 0.3)
  const bumpY = Math.round(s * 0.13)
  const bumpW = Math.round(s * 0.28)
  const bumpH = Math.round(s * 0.2)
  const bumpR = Math.round(s * 0.05)
  const shutX = Math.round(s * 0.62)
  const shutY = Math.round(s * 0.14)
  const shutW = Math.round(s * 0.16)
  const shutH = Math.round(s * 0.08)
  const shutR = Math.round(s * 0.04)
  const cx = Math.round(s * 0.5)
  const cy = Math.round(s * 0.59)
  const r1 = Math.round(s * 0.22)
  const r2 = Math.round(s * 0.155)
  const r3 = Math.round(s * 0.09)
  const glareX = Math.round(s * 0.42)
  const glareY = Math.round(s * 0.51)
  const glareR = Math.round(s * 0.04)
  const flashX = Math.round(s * 0.165)
  const flashY = Math.round(s * 0.395)
  const flashR = Math.round(s * 0.055)
  const stroke = Math.max(2, Math.round(s * 0.03))

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" rx="${Math.round(s * 0.18)}" fill="#0a0a0a"/>
  <!-- body -->
  <rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="${bodyR}"
    fill="rgba(201,169,110,0.12)" stroke="#c9a96e" stroke-width="${stroke}"/>
  <!-- bump -->
  <rect x="${bumpX}" y="${bumpY}" width="${bumpW}" height="${bumpH}" rx="${bumpR}"
    fill="rgba(201,169,110,0.12)" stroke="#c9a96e" stroke-width="${stroke}"/>
  <!-- shutter -->
  <rect x="${shutX}" y="${shutY}" width="${shutW}" height="${shutH}" rx="${shutR}" fill="#c9a96e"/>
  <!-- flash dot -->
  <circle cx="${flashX}" cy="${flashY}" r="${flashR}" fill="#c9a96e" opacity="0.6"/>
  <!-- lens outer -->
  <circle cx="${cx}" cy="${cy}" r="${r1}" fill="rgba(10,10,10,0.7)" stroke="#c9a96e" stroke-width="${stroke}"/>
  <!-- lens mid -->
  <circle cx="${cx}" cy="${cy}" r="${r2}" fill="rgba(201,169,110,0.12)" stroke="#c9a96e" stroke-width="${Math.max(1, stroke - 1)}"/>
  <!-- lens inner -->
  <circle cx="${cx}" cy="${cy}" r="${r3}" fill="rgba(201,169,110,0.3)"/>
  <!-- glare -->
  <circle cx="${glareX}" cy="${glareY}" r="${glareR}" fill="rgba(255,255,255,0.55)"/>
</svg>`)
}

const sizes = [
  { file: 'favicon-16x16.png',       size: 16  },
  { file: 'favicon-32x32.png',       size: 32  },
  { file: 'apple-touch-icon.png',    size: 180 },
  { file: 'android-chrome-192.png',  size: 192 },
  { file: 'android-chrome-512.png',  size: 512 },
]

for (const { file, size } of sizes) {
  await sharp(svgIcon(size))
    .png()
    .toFile(join(publicDir, file))
  console.log(`✓ ${file}`)
}

console.log('\nAll icons generated.')
