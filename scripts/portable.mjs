import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'

const dist = resolve('portable-bundle')
const rendered = resolve('dist')
const mime = { '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2' }
const dataUrl = (file) => 'data:' + (mime[extname(file)] || 'application/octet-stream') + ';base64,' + readFileSync(file).toString('base64')
const assetFile = (url) => join(dist, url.replace(/^\//, ''))
const media = readdirSync(join(dist, 'images')).map((name) => ['/images/' + name, dataUrl(join(dist, 'images', name))])
const embedMedia = (value) => media.reduce((result, [path, data]) => result.split(path).join(data), value)
let html = readFileSync(join(dist, 'index.html'), 'utf8')
const prerendered = readFileSync(join(rendered, 'index.html'), 'utf8')
const root = prerendered.match(/<div id="root">[\s\S]*<\/div>\s*<\/body>/)?.[0]
if (!root) throw new Error('Pre-rendered root was not found. Run the production build first.')
html = html.replace(/<div id="root"><\/div>\s*<\/body>/, root)
html = html.replace(/<link\b[^>]*rel="preload"[^>]*>/g, '')
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => {
  const css = readFileSync(assetFile(href), 'utf8').replace(/url\(([^)]+)\)/g, (match, raw) => {
    const url = raw.replace(/^['"]|['"]$/g, '')
    return url.startsWith('data:') ? match : 'url(' + dataUrl(assetFile(url)) + ')'
  })
  return '<style>' + css + '</style>'
})
html = html.replace(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const js = embedMedia(readFileSync(assetFile(src), 'utf8')).replace(/<\/script/gi, '<\\/script')
  return '<script type="module">' + js + '</script>'
})
html = embedMedia(html)
const notices = readdirSync(join(dist, 'licenses')).map((name) => name + '\n' + readFileSync(join(dist, 'licenses', name), 'utf8')).join('\n\n')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
html = html.replace('</body>', '<pre hidden>' + escape(notices) + '</pre></body>')
const output = resolve(process.argv[2] || 'portfolio-preview.html')
writeFileSync(output, html)
console.log('Portable portfolio written to ' + output)
