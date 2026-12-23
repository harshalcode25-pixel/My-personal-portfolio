import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import { existsSync as fileExists, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { projects, projectPath } from '../src/data/data.js'

const executablePath = [
  process.env.BROWSER_PATH,
  join(process.env['ProgramFiles(x86)'] || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  join(process.env['ProgramFiles(x86)'] || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
].filter(Boolean).find(fileExists)
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4176', '--strictPort'], { windowsHide: true, stdio: 'pipe' })
let browser
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Preview did not start')), 30000)
    server.stdout.on('data', (data) => { if (String(data).includes('4176')) { clearTimeout(timer); resolve() } })
    server.once('exit', (code) => { clearTimeout(timer); reject(new Error('Preview exited: ' + code)) })
  })
  browser = await chromium.launch({ executablePath, headless: true, args: process.argv.includes('--lighthouse') ? ['--remote-debugging-port=9229'] : [] })
  const errors = []
  const checkPage = (page) => {
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) errors.push(message.text()) })
    page.on('requestfailed', (request) => errors.push(request.url() + ': ' + request.failure()?.errorText))
  }
  mkdirSync('verification', { recursive: true })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  checkPage(page)
  await page.goto('http://127.0.0.1:4176/', { waitUntil: 'networkidle' })
  await page.locator('.boot-ready').waitFor({ state: 'attached' })
  await page.screenshot({ path: 'verification/desktop-hero.png' })
  await page.getByRole('link', { name: 'View My Work' }).click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: 'verification/desktop-work.png' })
  await page.getByText('Frame the problem', { exact: true }).click()
  if (!await page.getByText('Describe the need clearly', { exact: false }).isVisible()) throw new Error('Product accordion did not expand')
  for (const project of projects) {
    await page.goto('http://127.0.0.1:4176' + projectPath(project), { waitUntil: 'networkidle' })
    await page.getByRole('heading', { level: 1, name: project.title }).waitFor()
    if (project === projects[0]) await page.screenshot({ path: 'verification/case-study.png' })
    await page.getByRole('link', { name: 'Back to selected work' }).click()
    await page.getByRole('heading', { name: 'Selected work.' }).waitFor()
  }
  for (const width of [320, 390, 768]) {
    const mobile = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
    checkPage(mobile)
    await mobile.goto('http://127.0.0.1:4176/', { waitUntil: 'networkidle' })
    if (await mobile.locator('.boot-screen').isVisible()) throw new Error('Reduced-motion loader should be hidden')
    if (await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Horizontal overflow at ' + width)
    if (width === 390) await mobile.screenshot({ path: 'verification/mobile-hero.png' })
    await mobile.getByRole('button', { name: 'Open menu' }).click()
    await mobile.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Product' }).click()
    if (await mobile.getByRole('button', { name: 'Close menu' }).isVisible()) throw new Error('Menu did not close')
    await mobile.close()
  }
  const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
  await noJs.goto('http://127.0.0.1:4176/')
  await noJs.getByRole('heading', { level: 1, name: /Harshal Harad/ }).waitFor()
  if (!(await noJs.getByRole('navigation', { name: 'Main navigation' }).isVisible())) throw new Error('No-JavaScript navigation is hidden')
  await noJs.close()
  const html = readFileSync('dist/index.html', 'utf8')
  for (const marker of ['application/ld+json', 'og:title', 'twitter:card', 'Harshal']) {
    if (!html.includes(marker)) throw new Error('Missing page metadata: ' + marker)
  }
  for (const name of ['robots.txt', 'sitemap.xml', 'llms.txt', 'profile.md']) {
    if (!fileExists('dist/' + name)) throw new Error('Missing discovery file: ' + name)
  }
  if (errors.length) throw new Error(errors.join('\n'))
  console.log('Desktop, mobile, reduced motion, no-JavaScript, case studies and metadata passed.')
  if (process.argv.includes('--lighthouse')) {
    const { default: lighthouse } = await import('lighthouse')
    const result = await lighthouse('http://127.0.0.1:4176/', {
      port: 9229, logLevel: 'error', output: 'json',
      onlyCategories: ['performance', 'accessibility', 'seo'],
    })
    writeFileSync('verification/lighthouse.json', JSON.stringify(result.lhr, null, 2))
    for (const [name, category] of Object.entries(result.lhr.categories)) console.log('Lighthouse ' + name + ': ' + Math.round(category.score * 100))
    for (const name of ['first-contentful-paint', 'largest-contentful-paint', 'speed-index', 'total-blocking-time', 'cumulative-layout-shift']) {
      const audit = result.lhr.audits[name]
      console.log(name + ': ' + audit.displayValue)
    }
  }
} finally {
  await browser?.close()
  server.kill()
}
