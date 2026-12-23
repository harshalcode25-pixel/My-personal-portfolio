import sharp from 'sharp'
import { mkdir, copyFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'

if (!process.argv[2]) throw new Error('Pass the directory containing the original named image files.')
const source = resolve(process.argv[2])
const output = resolve('public/images')
await mkdir(output, { recursive: true })
for (const [input, stem, widths] of [
  ['portrait-outdoors.jpg', 'hero', [640, 960, 1200]],
  ['portrait-front.jpg', 'portrait', [480, 800]],
  ['portrait-occasion.jpg', 'archive', [360, 700]],
]) {
  for (const width of widths) {
    await sharp(join(source, input)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(output, stem + '-' + width + '.webp'))
  }
}
for (const [input, outputName] of [
  ['ecommerce-repository-crop.png', 'e-commerce.webp'],
  ['calculator-project.png', 'calculator.webp'],
  ['tic-tac-toe-project.png', 'tic-tac-toe.webp'],
]) {
  await sharp(join(source, input)).webp({ quality: 87 }).toFile(join(output, outputName))
}
await mkdir('public/licenses', { recursive: true })
for (const font of ['space-grotesk', 'instrument-serif', 'ibm-plex-mono']) {
  const folder = resolve('node_modules/@fontsource', font)
  for (const file of await readdir(folder)) {
    if (/^license/i.test(file)) await copyFile(join(folder, file), join('public/licenses', font + '-' + file))
  }
}
