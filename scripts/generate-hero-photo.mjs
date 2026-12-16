// One-off generator for the Home office photo (paperless section), from brand/hero-photo-original.jpg
// (source, author and license are recorded in src/pages/Home.tsx).
// Run: node scripts/generate-hero-photo.mjs
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
mkdirSync(root('public/photos'), { recursive: true })

for (const width of [600, 1200]) {
  // 4:3 crop that leaves out the printed paper on the right, warmed very slightly.
  const photo = sharp(root('brand/hero-photo-original.jpg'))
    .extract({ left: 0, top: 120, width: 1590, height: 1192 })
    .resize(width)
    .linear([1.01, 0.995, 0.97], [0, 0, 0])
  await photo.clone().avif({ quality: 55 }).toFile(root(`public/photos/hero-${width}.avif`))
  await photo.clone().webp({ quality: 78 }).toFile(root(`public/photos/hero-${width}.webp`))
}
console.log('Generated hero photo files')
