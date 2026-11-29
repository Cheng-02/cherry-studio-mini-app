// Generates every packaged icon from build/branding/icon.svg.
// Run: node scripts/branding/generate-icons.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '../..')
const svg = await readFile(path.join(root, 'build/branding/icon.svg'))
const build = path.join(root, 'build')

const png = (size) => sharp(svg, { density: 384 }).resize(size, size, { fit: 'contain' }).png().toBuffer()

async function writeIco(file, sizes) {
  const images = await Promise.all(sizes.map(async (size) => ({ size, data: await png(size) })))
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = 6 + 16 * images.length
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(data.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += data.length
    return entry
  })
  await writeFile(file, Buffer.concat([header, ...entries, ...images.map((i) => i.data)]))
}

async function writeIcns(file) {
  const blocks = [
    ['icp4', 16],
    ['icp5', 32],
    ['icp6', 64],
    ['ic07', 128],
    ['ic08', 256],
    ['ic09', 512],
    ['ic10', 1024]
  ]
  const encoded = []
  for (const [type, size] of blocks) {
    const data = await png(size)
    const head = Buffer.alloc(8)
    head.write(type, 0, 'ascii')
    head.writeUInt32BE(head.length + data.length, 4)
    encoded.push(head, data)
  }
  const body = Buffer.concat(encoded)
  const head = Buffer.alloc(8)
  head.write('icns', 0, 'ascii')
  head.writeUInt32BE(head.length + body.length, 4)
  await writeFile(file, Buffer.concat([head, body]))
}

// Main app icon + Linux icon set.
const square = await png(1024)
await writeFile(path.join(build, 'icon.png'), square)
await writeFile(path.join(build, 'logo.png'), square)
const iconsDir = path.join(build, 'icons')
await mkdir(iconsDir, { recursive: true })
for (const size of [16, 24, 32, 48, 64, 128, 256, 512, 1024]) {
  await writeFile(path.join(iconsDir, `${size}x${size}.png`), await png(size))
}
await writeIco(path.join(build, 'icon.ico'), [16, 24, 32, 48, 64, 128, 256])
await writeIcns(path.join(build, 'icon.icns'))

// Renderer logo used by About.
await writeFile(path.join(root, 'src/renderer/assets/images/logo.png'), square)

// DMG background (light, brand-tinted, no platform-specific artwork).
const dmgSvg = await readFile(path.join(build, 'dmg-background.svg'))
for (const [name, width, height] of [
  ['dmg-background.png', 1200, 760],
  ['dmg-background@2x.png', 2400, 1520]
]) {
  await writeFile(
    path.join(build, name),
    await sharp(dmgSvg, { density: 384 }).resize(width, height, { fit: 'fill' }).png().toBuffer()
  )
}

// Tray: full-colour app icon on Windows/Linux, monochrome template glyphs on macOS.
const glyph = `<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <rect x="64" y="169" width="140" height="26" rx="13" fill="COLOR"/>
  <rect x="79" y="118" width="40" height="40" rx="12" fill="COLOR"/>
  <rect x="114" y="103" width="40" height="55" rx="12" fill="COLOR"/>
  <rect x="149" y="118" width="40" height="40" rx="12" fill="COLOR"/>
</svg>`
const trayPng = (color) =>
  sharp(Buffer.from(glyph.replaceAll('COLOR', color)), { density: 384 })
    .resize(64, 64)
    .png()
    .toBuffer()
await writeFile(path.join(build, 'tray_icon.png'), await png(64))
await writeFile(path.join(build, 'tray_icon_dark.png'), await trayPng('black'))
await writeFile(path.join(build, 'tray_icon_light.png'), await trayPng('white'))

console.log('icons generated from build/branding/icon.svg')
