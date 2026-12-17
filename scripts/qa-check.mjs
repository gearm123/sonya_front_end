// QA checks over the built HTML in dist/. Exit code 1 if any page fails.
// Run after `npm run build`:  node scripts/qa-check.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const failures = []
const fail = (page, msg) => failures.push(`${page}: ${msg}`)

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) yield* htmlFiles(full)
    else if (name === 'index.html') yield full
  }
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`))
  return m ? decode(m[2] ?? m[3]) : undefined
}

/** A URL path maps to a page if dist has <path>/index.html, or the exact file. */
function targetExists(path) {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0])
  if (!clean || clean === '/') return existsSync(join(dist, 'index.html'))
  const rel = clean.replace(/^\//, '')
  if (existsSync(join(dist, rel, 'index.html'))) return true
  const full = join(dist, rel)
  return existsSync(full) && statSync(full).isFile()
}

let pageCount = 0
for (const file of htmlFiles(dist)) {
  pageCount++
  const html = readFileSync(file, 'utf8')
  const page = '/' + posix.relative(dist.replace(/\\/g, '/'), file.replace(/\\/g, '/')).replace(/index\.html$/, '')
  const head = html.slice(0, html.indexOf('</head>'))
  const isNotFound = /\/404\/$/.test(page)

  // AI chat widget script on every page
  if (!html.includes('src="https://bot-system-n13c.onrender.com/widget.js"')) fail(page, 'missing chat widget script')

  // exactly one H1
  const h1s = (html.match(/<h1[\s>]/g) || []).length
  if (h1s !== 1) fail(page, `${h1s} <h1> elements (expected 1)`)

  // title
  const title = head.match(/<title[^>]*>([^<]*)<\/title>/)?.[1]
  if (!title) fail(page, 'missing <title>')
  else if (decode(title).length > 65) fail(page, `title is ${decode(title).length} chars (max 65): "${decode(title)}"`)

  // meta description
  const descTag = [...head.matchAll(/<meta[^>]*name="description"[^>]*>/g)][0]?.[0]
  const desc = descTag && attr(descTag, 'content')
  if (!desc) fail(page, 'missing meta description')
  else if (desc.length < 70 || desc.length > 160) fail(page, `meta description is ${desc.length} chars (70-160): "${desc}"`)

  // canonical + hreflang
  if (!isNotFound) {
    const canonical = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], 'href'))
    if (canonical.length !== 1) fail(page, `${canonical.length} canonical links`)
    const langs = [...head.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g)].map((m) => attr(m[0], 'hreflang'))
    for (const l of ['he', 'en', 'ru', 'x-default']) if (!langs.includes(l)) fail(page, `missing hreflang ${l}`)
  }

  // internal links
  for (const m of html.matchAll(/<a\s[^>]*>/g)) {
    const href = attr(m[0], 'href')
    if (!href) continue
    if (/^(https?:|mailto:|tel:|sms:|javascript:)/i.test(href)) continue
    if (href.startsWith('#')) continue
    const abs = href.startsWith('/') ? href : posix.join(page, href)
    if (!targetExists(abs)) fail(page, `broken internal link: ${href}`)
  }

  // images
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const alt = attr(m[0], 'alt')
    if (!alt || !alt.trim()) fail(page, `<img> without alt: ${m[0].slice(0, 80)}`)
  }

  // JSON-LD
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1])
    } catch (e) {
      fail(page, `invalid JSON-LD: ${e.message}`)
    }
  }
}

if (failures.length) {
  console.log(`QA: ${failures.length} problem(s) across ${pageCount} pages\n`)
  for (const f of failures) console.log(' - ' + f)
  process.exit(1)
}
console.log(`QA: all ${pageCount} pages passed`)
