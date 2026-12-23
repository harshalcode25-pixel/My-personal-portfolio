import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { normalizeSiteUrl, replaceHead, siteFiles } from './src/utils/seo.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = normalizeSiteUrl(process.env.SITE_URL || env.SITE_URL)
  const files = siteFiles(siteUrl)
  return {
    build: mode === 'portable' ? { rollupOptions: { output: { inlineDynamicImports: true } } } : {},
    plugins: [
      tailwindcss(),
      {
        name: 'portfolio-discovery',
        transformIndexHtml: { order: 'pre', handler: (html) => replaceHead(html, '/', siteUrl) },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const name = (req.url || '').split('?')[0].replace(/^\//, '')
            if (!(name in files)) return next()
            res.setHeader('Content-Type', name.endsWith('.xml') ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8')
            res.end(files[name])
          })
        },
        generateBundle() {
          for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source })
        },
      },
    ],
  }
})
