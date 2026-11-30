import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const sourceDir = path.resolve('public/images')
const manifestPath = path.resolve('src/data/imageVariants.json')
const targetWidths = [480, 960, 1440]

const files = (await fs.readdir(sourceDir)).filter((file) => file.toLowerCase().endsWith('.webp'))
const manifest = {}

for (const file of files) {
  const inputPath = path.join(sourceDir, file)
  const image = sharp(inputPath)
  const { width = 0 } = await image.metadata()
  const base = `/images/${file}`
  const entries = [`${base} ${width}w`]

  for (const target of targetWidths) {
    if (width <= target) continue
    const outputName = file.replace(/\.webp$/i, `-${target}.webp`)
    const outputPath = path.join(sourceDir, outputName)
    await sharp(inputPath).resize({ width: target, withoutEnlargement: true }).webp({ quality: 82, effort: 4 }).toFile(outputPath)
    entries.push(`/images/${outputName} ${target}w`)
  }

  manifest[base] = entries.join(', ')
}

await fs.mkdir(path.dirname(manifestPath), { recursive: true })
await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`Generated responsive variants for ${files.length} images.`)
