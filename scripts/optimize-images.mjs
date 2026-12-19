import { readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const imageRoot = path.resolve('public/images')
const pngFiles = []

async function collectPngFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await collectPngFiles(filePath)
    } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === '.png') {
      pngFiles.push(filePath)
    }
  }
}

await collectPngFiles(imageRoot)

let originalBytes = 0
let optimizedBytes = 0

for (const filePath of pngFiles) {
  const outputPath = filePath.replace(/\.png$/i, '.webp')
  const relativePath = path.relative(imageRoot, filePath).replace(/\\/g, '/')
  const isBanner = /(^|\/)(.*-banner\.png$)/i.test(relativePath)
  const maxWidth = isBanner ? 1600 : 1200
  const pipeline = sharp(filePath).resize({ width: maxWidth, withoutEnlargement: true })
  const webp = await pipeline.clone().webp({ quality: 76, effort: 5 }).toBuffer()
  const avif = await pipeline.clone().avif({ quality: 55, effort: 5 }).toBuffer()
  await writeFile(outputPath, webp)
  await writeFile(outputPath.replace(/\.webp$/i, '.avif'), avif)
  originalBytes += (await stat(filePath)).size
  optimizedBytes += webp.byteLength + avif.byteLength
}

const logo = await sharp(path.join(imageRoot, 'nursery-logo.png'))
  .resize(256, 256, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .png()
  .toBuffer()
const iconHeader = Buffer.alloc(22)
iconHeader.writeUInt16LE(0, 0)
iconHeader.writeUInt16LE(1, 2)
iconHeader.writeUInt16LE(1, 4)
iconHeader.writeUInt8(0, 6)
iconHeader.writeUInt8(0, 7)
iconHeader.writeUInt8(0, 8)
iconHeader.writeUInt8(0, 9)
iconHeader.writeUInt16LE(1, 10)
iconHeader.writeUInt16LE(32, 12)
iconHeader.writeUInt32LE(logo.byteLength, 14)
iconHeader.writeUInt32LE(iconHeader.byteLength, 18)
await writeFile(path.resolve('public/favicon.ico'), Buffer.concat([iconHeader, logo]))

console.log(`Created ${pngFiles.length} WebP/AVIF image pairs and favicon.ico.`)
console.log(`Source images: ${(originalBytes / 1024 / 1024).toFixed(1)} MiB; optimized: ${(optimizedBytes / 1024 / 1024).toFixed(1)} MiB.`)
