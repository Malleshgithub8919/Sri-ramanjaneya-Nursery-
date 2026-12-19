import assert from 'node:assert/strict'
import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { DEFAULT_SITE_URL } from '../src/seo/siteConfig.js'
import { articles, plants } from '../src/data/content.js'

const siteUrl = new URL(process.env.VITE_SITE_URL || DEFAULT_SITE_URL).origin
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
const titles = new Set()
const descriptions = new Set()
const webpReferences = new Set()

function assertMatch(html, expression, message) {
  const match = html.match(expression)
  assert.ok(match, message)
  return match[1]
}

for (const route of routes) {
  const file = route === '/' ? 'dist/index.html' : path.join('dist', `${route.slice(1)}.html`)
  const html = await readFile(path.resolve(file), 'utf8')
  const title = assertMatch(html, /<title>([^<]+)<\/title>/, `${route} has a title`)
  const description = assertMatch(html, /<meta name="description" content="([^"]+)"/, `${route} has a meta description`)
  const canonical = assertMatch(html, /<link rel="canonical" href="([^"]+)"/, `${route} has a canonical`)
  assert.equal(canonical, new URL(route, siteUrl).href, `${route} canonical matches its URL`)
  assert.ok(html.includes(`property="og:title" content="${title}"`), `${route} has matching Open Graph title`)
  assert.ok(html.includes(`name="twitter:title" content="${title}"`), `${route} has a Twitter title`)
  assert.ok(html.includes('<h1'), `${route} has an H1 in prerendered HTML`)
  assert.ok(!html.includes('data-prerender-placeholder'), `${route} root was prerendered`)
  assert.ok(!html.includes('seo-placeholder'), `${route} head metadata was generated`)
  assert.ok(!titles.has(title), `Page title is unique: ${title}`)
  assert.ok(!descriptions.has(description), `Meta description is unique: ${route}`)
  titles.add(title)
  descriptions.add(description)
  for (const match of html.matchAll(/src="(\/images\/[^"]+\.webp)"/g)) {
    webpReferences.add(match[1])
  }
}

const notFound = await readFile(path.resolve('dist/404.html'), 'utf8')
assert.match(notFound, /<meta name="robots" content="noindex, nofollow">/)
assert.match(notFound, /Page not found|not available/i)

const schemaMatch = (await readFile(path.resolve('dist/index.html'), 'utf8')).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
assert.ok(schemaMatch, 'Home page contains LocalBusiness JSON-LD')
const schema = JSON.parse(schemaMatch[1])
assert.equal(schema['@type'], 'GardenStore')
assert.equal(schema.name, 'Sri Ramanjaneya Nursery')
assert.equal(schema.url, `${siteUrl}/`)
assert.equal(schema.address.addressLocality, 'Kadiyam')
assert.equal(schema.telephone, '+919885223243')
assert.deepEqual(schema.contactPoint.map((item) => item.telephone), ['+919885223243', '+919966488419', '+919985756367'])
for (const unverifiedProperty of ['openingHours', 'geo', 'sameAs', 'aggregateRating', 'review']) {
  assert.ok(!(unverifiedProperty in schema), `Schema omits unverified ${unverifiedProperty}`)
}

const sitemap = await readFile(path.resolve('dist/sitemap.xml'), 'utf8')
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
assert.equal((sitemap.match(/<url>/g) || []).length, routes.length)
for (const route of routes) assert.ok(sitemap.includes(`<loc>${new URL(route, siteUrl).href}</loc>`))

const robots = await readFile(path.resolve('dist/robots.txt'), 'utf8')
assert.match(robots, /User-agent: \*/i)
assert.match(robots, /Allow: \//)
assert.ok(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))

for (const imagePath of webpReferences) {
  await access(path.resolve('dist', imagePath.slice(1)))
}
const contact = await readFile(path.resolve('dist/contact/index.html'), 'utf8')
assert.match(contact, /href="tel:\+919885223243"/)
assert.match(contact, /href="tel:\+919966488419"/)
assert.match(contact, /href="tel:\+919985756367"/)
assert.match(contact, /https:\/\/wa\.me\/919885223243/)
assert.match(contact, /https:\/\/www\.google\.com\/maps\?q=.*Kadiyam.*output=embed/)

const icon = await readFile(path.resolve('dist/favicon.ico'))
assert.equal(icon.readUInt16LE(2), 1, 'Favicon is an ICO file')
assert.equal(icon.readUInt16LE(10), 1, 'Favicon contains an image')

async function assertNoPng(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name)
    if (entry.isDirectory()) await assertNoPng(filePath)
    else assert.notEqual(path.extname(entry.name).toLowerCase(), '.png', `${filePath} has been optimized`)
  }
}
await assertNoPng(path.resolve('dist/images'))

console.log(`Validated ${routes.length} prerendered routes, metadata, sitemap, robots, schema, links, favicon and ${webpReferences.size} WebP references.`)
