// One-off generator for the Home office photo (paperless section), from brand/hero-photo-original.jpg
// (source, author and license are recorded in src/pages/Home.tsx).
// Run: node scripts/generate-hero-photo.mjs
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
mkdirSync(root('public/photos'), { recursive: true })

for (const width of [800, 1600]) {
  // 4:3 crop of the 6000x4000 source that leaves out the printed paper on the right, warmed very slightly.
  const photo = sharp(root('brand/hero-photo-original.jpg'))
    .extract({ left: 0, top: 360, width: 4770, height: 3576 })
    .resize(width)
    .linear([1.01, 0.995, 0.97], [0, 0, 0])
    .sharpen({ sigma: 0.6 })
  await photo.clone().avif({ quality: 68 }).toFile(root(`public/photos/office-${width}.avif`))
  await photo.clone().webp({ quality: 86 }).toFile(root(`public/photos/office-${width}.webp`))
}
console.log('Generated office photo files')
