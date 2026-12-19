import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { DEFAULT_SITE_URL } from '../src/seo/siteConfig.js'
import { articles, plants } from '../src/data/content.js'

const configuredUrl = new URL(process.env.VITE_SITE_URL || DEFAULT_SITE_URL)
if (configuredUrl.protocol !== 'https:') {
  throw new Error('VITE_SITE_URL must use HTTPS.')
}
const siteUrl = configuredUrl.origin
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
const xmlEscape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => `  <url><loc>${xmlEscape(new URL(route, siteUrl).href)}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`

await mkdir(path.resolve('public'), { recursive: true })
await Promise.all([
  writeFile(path.resolve('public/sitemap.xml'), sitemap, 'utf8'),
  writeFile(path.resolve('public/robots.txt'), robots, 'utf8'),
])
console.log(`Generated robots.txt and sitemap.xml for ${siteUrl} (${routes.length} URLs).`)
