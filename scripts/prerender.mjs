import { createServer, loadEnv } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { projects, projectPath } from '../src/data/data.js'
import { normalizeSiteUrl, replaceHead } from '../src/utils/seo.js'

const env = loadEnv('production', process.cwd(), '')
const siteUrl = normalizeSiteUrl(process.env.SITE_URL || env.SITE_URL)
const dist = resolve('dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  for (const route of ['/', ...projects.map(projectPath), '/404/']) {
    const markup = renderToString(React.createElement(App, { route }))
    const html = replaceHead(template, route, siteUrl).replace('<div id="root"></div>', '<div id="root">' + markup + '</div>')
    const directory = route === '/' || route === '/404/' ? dist : join(dist, route.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, route === '/404/' ? '404.html' : 'index.html'), html)
  }
  console.log('Pre-rendered portfolio and ' + projects.length + ' project case studies.')
} finally {
  await server.close()
}
