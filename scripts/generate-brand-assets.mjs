// One-off generator for the logo files, favicons and og-image, from brand/logo-original.jpeg.
// Run: node scripts/generate-brand-assets.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
const out = (name) => root(`public/${name}`)
mkdirSync(out('brand'), { recursive: true })

// --- Remove the white background ---
const { data, info } = await sharp(root('brand/logo-original.jpeg')).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const BG = 253
const dist = new Float32Array(W * H) // distance from the background colour
for (let i = 0; i < W * H; i++) dist[i] = Math.hypot(...[0, 1, 2].map((c) => Math.max(0, BG - data[i * 3 + c])))
const isBg = (x, y) => x < 0 || y < 0 || x >= W || y >= H || dist[y * W + x] < 14

const rgba = Buffer.alloc(W * H * 4)
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (isBg(x, y)) continue
    const i = y * W + x
    let edge = false
    for (let dy = -2; dy <= 2 && !edge; dy++) for (let dx = -2; dx <= 2; dx++) if (isBg(x + dx, y + dy)) { edge = true; break }
    let src = i
    let alpha = 1
    if (edge) {
      // Edge pixels are a blend with white: take the colour of the strongest neighbour and
      // express the blend as transparency, so no white halo remains.
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
        const j = i + dy * W + dx
        if (j >= 0 && j < W * H && dist[j] > dist[src]) src = j
      }
      alpha = Math.min(1, dist[i] / dist[src])
    }
    for (let c = 0; c < 3; c++) rgba[i * 4 + c] = data[src * 3 + c]
    rgba[i * 4 + 3] = Math.round(alpha * 255)
  }
}
const keyed = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer()
const trim = (buf) => sharp(buf).trim({ threshold: 1 }).png().toBuffer()
const crop = async (left, top, width, height) => trim(await sharp(keyed).extract({ left, top, width, height }).png().toBuffer())

const full = await trim(keyed)
const mark = await crop(0, 0, W, 535) // monogram, swoosh and bars; the name starts below

for (const [name, buf, resize] of [
  ['logo-full', full, { width: 800, withoutEnlargement: true }],
  ['logo-mark', mark, { height: 256 }],
]) {
  const png = await sharp(buf).resize(resize).png().toBuffer()
  writeFileSync(out(`brand/${name}.png`), png)
  const meta = await sharp(png).webp({ quality: 90, alphaQuality: 100 }).toFile(out(`brand/${name}.webp`))
  console.log(name, meta.width, meta.height)
}

// --- Favicons: the mark on white, so the navy letters stay visible on any tab or home screen ---
const onWhite = async (art, size, { radius, pad }) => {
  const logo = await sharp(art).resize({ width: size - 2 * pad, height: size - 2 * pad, fit: 'inside' }).png().toBuffer()
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`
  return sharp(Buffer.from(bg)).composite([{ input: logo, gravity: 'centre' }]).png().toBuffer()
}
// At 32px the whole mark is too small to read, so the favicon keeps just the "BA" and the swoosh.
const monogram = await crop(325, 0, 900, 535)
const fav = await onWhite(monogram, 128, { radius: 22, pad: 3 })
writeFileSync(out('favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 128 128"><image width="128" height="128" href="data:image/png;base64,${fav.toString('base64')}"/></svg>\n`)
writeFileSync(out('apple-touch-icon.png'), await onWhite(mark, 180, { radius: 0, pad: 12 }))

// --- Open Graph image 1200x630 ---
const woff = readFileSync(root('node_modules/@fontsource/rubik/files/rubik-hebrew-500-normal.woff'))
const font = opentype.parse(woff.buffer.slice(woff.byteOffset, woff.byteOffset + woff.byteLength))
// Hebrew is laid out reversed so that it reads right-to-left; the dot is drawn as a circle.
const words = ['אור עקיבא', 'רואת חשבון'].map((s) => [...s].reverse().join(''))
const size = 44
const gap = 48
const widths = words.map((s) => font.getAdvanceWidth(s, size))
let x = 600 - (widths[0] + gap + widths[1]) / 2
const paths = words.map((s, i) => {
  const p = font.getPath(s, x, 575, size)
  p.fill = '#002152'
  x += widths[i] + gap
  return p.toSVG(2)
})
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect x="450" y="503" width="300" height="2" fill="#C7962C"/>
  <circle cx="${600 - (widths[0] + gap + widths[1]) / 2 + widths[0] + gap / 2}" cy="561" r="4" fill="#C7962C"/>
  ${paths.join('')}
</svg>`
const ogLogo = await sharp(full).resize({ height: 420 }).png().toBuffer({ resolveWithObject: true })
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fff' } })
  .composite([{ input: ogLogo.data, left: Math.round((1200 - ogLogo.info.width) / 2), top: 50 }, { input: Buffer.from(overlay) }])
  .png()
  .toFile(out('og-image.png'))
console.log('Generated logo files, favicon.svg, apple-touch-icon.png, og-image.png')
