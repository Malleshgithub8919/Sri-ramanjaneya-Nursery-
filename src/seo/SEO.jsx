import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl } from './site'
import { getSeoConfig } from './seoConfig'
import { createLocalBusinessSchema } from './schema'

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export default function SEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getSeoConfig(pathname)
    const canonical = absoluteUrl(page.path)
    const image = absoluteUrl(page.image)

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:type', page.type)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', image)

    let canonicalLink = document.head.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = canonical

    document.head.querySelector('[data-business-schema]')?.remove()
    if (pathname === '/') {
      const schemaScript = document.createElement('script')
      schemaScript.type = 'application/ld+json'
      schemaScript.dataset.businessSchema = 'true'
      schemaScript.textContent = JSON.stringify(createLocalBusinessSchema())
      document.head.appendChild(schemaScript)
    }
  }, [pathname])

  return null
}
