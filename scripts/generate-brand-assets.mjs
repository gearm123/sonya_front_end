// One-off generator for public/og-image.png, public/favicon.svg and public/apple-touch-icon.png.
// Text is converted to SVG paths with the self-hosted Rubik font, so it renders the same everywhere.
// Run: node scripts/generate-brand-assets.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'

const NAVY = '#0F2A44'
const GOLD = '#B8924A'

const load = (name) => {
  const buf = readFileSync(new URL(`../node_modules/@fontsource/rubik/files/${name}.woff`, import.meta.url))
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
}
const hebrew = load('rubik-hebrew-700-normal')
const latin = load('rubik-latin-700-normal')

/** Path for centered text. rtl: glyphs are laid out in reverse so Hebrew reads right-to-left. */
function textPath(font, text, size, cx, baseline, { rtl = false, fill }) {
  const str = rtl ? [...text].reverse().join('') : text
  const width = font.getAdvanceWidth(str, size)
  const p = font.getPath(str, cx - width / 2, baseline, size)
  p.fill = fill
  return p.toSVG(2)
}

// --- Open Graph image 1200x630 ---
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  <rect x="60" y="60" width="1080" height="510" fill="none" stroke="${GOLD}" stroke-opacity="0.45" stroke-width="2"/>
  ${textPath(hebrew, 'סוניה בלקינד אטיאס', 96, 600, 270, { rtl: true, fill: '#F7F5F0' })}
  ${textPath(hebrew, 'רואת חשבון', 96, 600, 385, { rtl: true, fill: '#F7F5F0' })}
  <rect x="540" y="425" width="120" height="3" fill="${GOLD}"/>
  ${textPath(latin, 'CPA · Or Akiva', 52, 600, 510, { fill: GOLD })}
</svg>`
const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url))
await sharp(Buffer.from(og)).png().toFile(out('og-image.png'))

// --- Favicon (gold "SB" on navy) ---
const icon = (size) => {
  const fontSize = size * 0.56
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="${NAVY}"/>
  ${textPath(latin, 'SB', fontSize, size / 2, size / 2 + fontSize * 0.36, { fill: GOLD })}
</svg>`
}
writeFileSync(out('favicon.svg'), icon(64))
await sharp(Buffer.from(icon(180))).png().toFile(out('apple-touch-icon.png'))
console.log('Generated og-image.png, favicon.svg, apple-touch-icon.png')
