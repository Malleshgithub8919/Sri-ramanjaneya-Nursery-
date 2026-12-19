import { useEffect } from 'react'
export default function SEO({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Sri Ramanjaneya Nursery`
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.appendChild(tag) }
    tag.content = description
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `https://www.sriramanjaneyanursery.com${window.location.pathname}`
  }, [title, description])
  return null
}
