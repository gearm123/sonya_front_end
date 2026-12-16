import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Makes `npm run preview` answer page URLs like Netlify does. Vite's default sends the Hebrew home
 * page for "/about" or an unknown URL, and React then fails to hydrate it (error #418).
 */
const staticPreview = (): Plugin => ({
  name: 'static-preview',
  configurePreviewServer(server) {
    const { root, build } = server.config
    const dist = join(root, build.outDir)
    server.middlewares.use((req, res, next) => {
      const [path, query] = (req.url ?? '/').split(/\?(.*)/s)
      // Files (anything with an extension) are served as usual.
      if (/\.[^/]+$/.test(path)) return next()
      if (existsSync(join(dist, path, 'index.html'))) {
        if (path.endsWith('/')) return next()
        res.writeHead(301, { Location: `${path}/${query ? `?${query}` : ''}` })
        return res.end()
      }
      const lang = path.match(/^\/(en|ru)\//)?.[1] ?? ''
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(readFileSync(join(dist, lang, '404', 'index.html')))
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPreview()],
  // The year the pages were prerendered in; see Footer.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  ssgOptions: {
    dirStyle: 'nested',
  },
})
