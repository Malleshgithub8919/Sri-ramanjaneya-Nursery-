import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'
import { DEFAULT_SITE_URL } from '../src/seo/siteConfig.js'

const configuredUrl = new URL(process.env.VITE_SITE_URL || DEFAULT_SITE_URL)
if (configuredUrl.protocol !== 'https:') {
  throw new Error('VITE_SITE_URL must use HTTPS.')
}
const siteUrl = configuredUrl.origin
globalThis.__SITE_URL__ = siteUrl

const vite = await createServer({
  configFile: path.resolve('vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const [{ render }, { getSeoConfig }, { createLocalBusinessSchema }, { plants, articles }] = await Promise.all([
    vite.ssrLoadModule('/src/entry-server.jsx'),
    vite.ssrLoadModule('/src/seo/seoConfig.js'),
    vite.ssrLoadModule('/src/seo/schema.js'),
    vite.ssrLoadModule('/src/data/content.js'),
  ])
  const routes = [
    '/',
    '/about',
    '/plants',
    ...plants.map((plant) => `/plants/${plant.id}`),
    '/gardening',
    '/gallery',
    '/blog',
    ...articles.map((article) => `/blog/${article.slug}`),
    '/contact',
  ]
  const template = await readFile(path.resolve('dist/index.html'), 'utf8')

  function htmlEscape(value) {
    return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  }

  function makeHead(page, pathname) {
    const canonical = new URL(page.path, siteUrl).href
    const image = new URL(page.image, siteUrl).href
    const robots = page.noindex ? 'noindex, nofollow' : 'index, follow'
    const tags = [
      `<meta name="description" content="${htmlEscape(page.description)}">`,
      `<meta name="robots" content="${robots}">`,
      `<link rel="canonical" href="${htmlEscape(canonical)}">`,
      `<meta property="og:title" content="${htmlEscape(page.title)}">`,
      `<meta property="og:description" content="${htmlEscape(page.description)}">`,
      `<meta property="og:type" content="${page.type}">`,
      `<meta property="og:url" content="${htmlEscape(canonical)}">`,
      `<meta property="og:image" content="${htmlEscape(image)}">`,
      '<meta property="og:locale" content="en_IN">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:title" content="${htmlEscape(page.title)}">`,
      `<meta name="twitter:description" content="${htmlEscape(page.description)}">`,
      `<meta name="twitter:image" content="${htmlEscape(image)}">`,
    ]
    if (pathname === '/') {
      const schema = JSON.stringify(createLocalBusinessSchema()).replaceAll('<', '\\u003c')
      tags.push(`<script type="application/ld+json">${schema}</script>`)
    }
    return tags.join('\n    ')
  }

  async function writeRoute(pathname, outputPaths) {
    const page = getSeoConfig(pathname)
    const markup = render(pathname)
    const html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${htmlEscape(page.title)}</title>`)
      .replace(/<meta name="seo-placeholder"\s*\/?>/, makeHead(page, pathname))
      .replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${markup}</div>`)
    for (const outputPath of outputPaths) {
      const destination = path.resolve(outputPath)
      await mkdir(path.dirname(destination), { recursive: true })
      await writeFile(destination, html, 'utf8')
    }
  }

  await writeRoute('/', [path.resolve('dist/index.html')])
  for (const route of routes.slice(1)) {
    await writeRoute(route, [
      path.resolve('dist', `${route.slice(1)}.html`),
      path.resolve('dist', route.slice(1), 'index.html'),
    ])
  }
  await writeRoute('/404.html', [path.resolve('dist/404.html')])

  async function removeSourcePngs(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const filePath = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        await removeSourcePngs(filePath)
      } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === '.png') {
        await rm(filePath)
      }
    }
  }
  await removeSourcePngs(path.resolve('dist/images'))
  console.log(`Prerendered ${routes.length} public routes and a 404 page for ${siteUrl}.`)
} finally {
  await vite.close()
}
