// Crops and optimizes the Home page photos: AVIF + WebP at 800px and 1600px wide.
// Originals live in photos-src/ (not committed; see public/photos/CREDITS.md for sources).
//   node scripts/optimize-photos.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const src = new URL('../photos-src/', import.meta.url)
const out = new URL('../public/photos/', import.meta.url)
mkdirSync(out, { recursive: true })

// name -> source file, aspect ratio (w/h) of the crop, focal point (0-1) the crop is centred on.
const PHOTOS = {
  'freelancer-cafe': { file: 'RPCgAsRHh34.jpg', ratio: 4 / 3, x: 0.78, y: 0.45 },
  'business-owner': { file: 'o0WJ8AlIPJE.jpg', ratio: 4 / 3, x: 0.5, y: 0.5 },
  'couple-home': { file: 'px6963047.jpg', ratio: 4 / 3, x: 0.5, y: 0.45 },
  'consultation': { file: 'W3Jl3jREpDY.jpg', ratio: 4 / 5, x: 0.72, y: 0.4, scale: 0.78 },
  'cta-owner': { file: 'zhz_mFM2ecc.jpg', ratio: 3 / 2, x: 0.5, y: 0.5 },
}


// Inner-page banners: each gets a 16:9 file (mobile, card thumbnails) and a 21:9 "-wide" file (desktop).
const BANNERS = {
  'svc-bookkeeping': { file: 'MGaFENpDCsw.jpg', y: 0.5 },
  'svc-payroll': { file: 'Of_m3hMsoAA.jpg', y: 0.3 },
  'svc-tax-refunds': { file: 'DQdilc0v6u8.jpg', y: 0.45 },
  'svc-annual-reports': { file: '98nWslqK3Cg.jpg', x: 0.68, y: 0.4 },
  'svc-financial-audit': { file: 'Qobkkql5olU.jpg', y: 0.5 },
  'svc-internal-audit': { file: 'YyJNda7nsPo.jpg', y: 0.5 },
  'svc-business-consulting': { file: '4Wvd0U9DYP4.jpg', y: 0.4 },
  'area-sea': { file: 'cGp4gJAG2Fw.jpg', y: 0.5 },
  'area-street': { file: 'UaGnwqb-Kqg.jpg', y: 0.55 },
}
for (const [name, b] of Object.entries(BANNERS)) {
  PHOTOS[name] = { file: b.file, ratio: 16 / 9, x: b.x ?? 0.5, y: b.y }
  PHOTOS[`${name}-wide`] = { file: b.file, ratio: 21 / 9, x: b.x ?? 0.5, y: b.y }
}
PHOTOS['hero-owner'] = { file: 'px4473399.jpg', ratio: 4 / 5, x: 0.74, y: 0.5 }
PHOTOS['hero-owner-43'] = { file: 'px4473399.jpg', ratio: 4 / 3, x: 0.7, y: 0.5 }
PHOTOS['about-table'] = { file: 'Lo6OIm82gTs.jpg', ratio: 4 / 5, x: 0.5, y: 0.5 }
PHOTOS['contact-office'] = { file: '5h0ZlhGzBB0.jpg', ratio: 4 / 3, x: 0.5, y: 0.5 }
PHOTOS['book-table'] = { file: 'm0B-uK0GNAM.jpg', ratio: 4 / 3, x: 0.5, y: 0.5 }

for (const [name, p] of Object.entries(PHOTOS)) {
  const img = sharp(new URL(p.file, src).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
  const { width, height } = await img.metadata()
  let cw = Math.round(Math.min(width, height * p.ratio) * (p.scale ?? 1))
  let ch = Math.round(cw / p.ratio)
  const left = Math.max(0, Math.min(width - cw, Math.round(p.x * width - cw / 2)))
  const top = Math.max(0, Math.min(height - ch, Math.round(p.y * height - ch / 2)))
  const cropped = await img.extract({ left, top, width: cw, height: ch }).toBuffer()
  for (const w of [800, 1600]) {
    const base = sharp(cropped).resize({ width: w, withoutEnlargement: true })
    const h = Math.round(Math.min(w, cw) / p.ratio)
    await base.clone().avif({ quality: 55 }).toFile(new URL(`${name}-${w}.avif`, out).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
    await base.clone().webp({ quality: 78 }).toFile(new URL(`${name}-${w}.webp`, out).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
    console.log(name, w, `${Math.min(w, cw)}x${h}`)
  }
}
