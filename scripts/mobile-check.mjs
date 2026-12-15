// Mobile screenshots + overflow check against the preview server (http://localhost:4173).
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const out = process.argv[2] || 'mobile-shots'
mkdirSync(out, { recursive: true })
const pages = {
  'he-home': '/', 'he-about': '/about', 'he-services': '/services', 'he-service': '/services/bookkeeping',
  'he-area': '/accountant-hadera', 'he-contact': '/contact', 'he-book': '/book-meeting',
  'he-guide': '/guides/exempt-vs-licensed-dealer', 'ru-home': '/ru',
}
const sizes = { iphone: [375, 812], android: [360, 780] }
const b = await chromium.launch()
for (const [dev, [w, h]] of Object.entries(sizes)) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true })
  const page = await ctx.newPage()
  for (const [name, path] of Object.entries(pages)) {
    await page.goto('http://localhost:4173' + path, { waitUntil: 'networkidle' })
    await page.screenshot({ path: `${out}/${dev}-${name}.png`, fullPage: true })
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth
      const wide = [...document.querySelectorAll('body *')].filter((e) => {
        const b = e.getBoundingClientRect()
        return b.width > 0 && (b.right > vw + 1 || b.left < -1)
      }).slice(0, 8).map((e) => `${e.tagName}.${String(e.className).slice(0, 50)} ${Math.round(e.getBoundingClientRect().left)}..${Math.round(e.getBoundingClientRect().right)}`)
      const small = [...document.querySelectorAll('a,button,input,select,textarea,summary')].filter((e) => {
        const b = e.getBoundingClientRect(); const cs = getComputedStyle(e)
        return b.width > 0 && cs.visibility !== 'hidden' && (b.height < 43.5 || b.width < 43.5) && !(e.tagName === 'A' && e.closest('p,li') && cs.display === 'inline')
      }).map((e) => `${e.tagName} "${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 20)}" ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`)
      const fs = [...document.querySelectorAll('input,select,textarea')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 16).length
      return { sw: document.documentElement.scrollWidth, vw, wide, small: small.slice(0, 40), smallCount: small.length, smallFont: fs, h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize) }
    })
    console.log(dev, name, JSON.stringify(r))
  }
  await ctx.close()
}
await b.close()
