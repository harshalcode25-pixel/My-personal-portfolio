import { chromium } from '@playwright/test'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const executablePath = [
  process.env.BROWSER_PATH,
  join(process.env['ProgramFiles(x86)'] || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  join(process.env['ProgramFiles(x86)'] || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
].filter(Boolean).find(existsSync)
const browser = await chromium.launch({ executablePath, headless: true })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto(pathToFileURL(resolve(process.argv[2] || 'portfolio-preview.html')).href)
  await page.getByRole('heading', { level: 1, name: /Harshal Harad/ }).waitFor()
  await page.locator('.hero-image img').evaluate((image) => image.decode())
  await page.getByRole('link', { name: 'View My Work' }).click()
  await page.getByRole('link', { name: 'Read case study' }).first().click()
  await page.getByRole('heading', { level: 1, name: 'E-Commerce Website' }).waitFor()
  await page.getByRole('link', { name: 'Back to selected work' }).click()
  await page.getByRole('heading', { name: 'Selected work.' }).waitFor()
  if (errors.length) throw new Error(errors.join('\n'))
  console.log('Portable preview, image decoding and case navigation passed.')
} finally { await browser.close() }
