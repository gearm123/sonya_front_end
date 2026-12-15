// Generates dist/sitemap.xml after the prerender build.
// It reads the canonical + hreflang links that the Seo component wrote into every prerendered
// page, so the sitemap always matches the route list exactly. Pages without a canonical
// (the noindex 404 pages) are skipped.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const lastmod = new Date().toISOString().slice(0, 10)

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) yield* htmlFiles(full)
    else if (name === 'index.html') yield full
  }
}

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1]
const pages = new Map()

for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8')
  const head = html.slice(0, html.indexOf('</head>'))
  const canonical = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], 'href'))[0]
  if (!canonical || /<meta[^>]*name="robots"[^>]*noindex/.test(head)) continue
  const alternates = [...head.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g)].map((m) => ({
    lang: attr(m[0], 'hreflang'),
    href: attr(m[0], 'href'),
  }))
  pages.set(canonical, alternates)
}

const urls = [...pages.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(
    ([loc, alts]) =>
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n` +
      alts.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>\n`).join('') +
      `  </url>`,
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), xml)
console.log(`sitemap.xml: ${pages.size} URLs`)
