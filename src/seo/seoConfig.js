import { articles, plants } from '../data/content'

export const seoPages = {
  '/': {
    title: 'Plant Nursery in Kadiyam | Sri Ramanjaneya Nursery',
    description: 'Find fruit, ornamental, avenue, flowering, indoor and outdoor plants at Sri Ramanjaneya Nursery in Kadiyam, Andhra Pradesh.',
    image: '/images/home-banner.webp',
    type: 'website',
  },
  '/about': {
    title: 'About Our Nursery in Kadiyam | Sri Ramanjaneya Nursery',
    description: 'Meet Sri Ramanjaneya Nursery and contact Karri Venkateswara Rao about our Kadiyam nursery and named branches in Andhra Pradesh.',
    image: '/images/about-banner.webp',
    type: 'website',
  },
  '/plants': {
    title: 'Fruit, Flowering & Garden Plants | Kadiyam Nursery',
    description: 'Browse fruit, ornamental, avenue, flowering, indoor and outdoor plants from Sri Ramanjaneya Nursery in Kadiyam.',
    image: '/images/plants-banner.webp',
    type: 'website',
  },
  '/gardening': {
    title: 'Gardening Tips & Plant Care | Sri Ramanjaneya Nursery',
    description: 'Practical gardening tips for choosing plants, watering, sunlight, potting and caring for a healthy home garden.',
    image: '/images/gardening/gardening-01.webp',
    type: 'website',
  },
  '/gallery': {
    title: 'Nursery & Plant Gallery | Sri Ramanjaneya Nursery',
    description: 'View plant and nursery photographs from Sri Ramanjaneya Nursery, serving Kadiyam and nearby Andhra Pradesh communities.',
    image: '/images/gallery-banner.webp',
    type: 'website',
  },
  '/blog': {
    title: 'Gardening Journal & Plant Guides | Sri Ramanjaneya Nursery',
    description: 'Read practical guides to fruit plants, flowering plants, indoor gardening and plant care from Sri Ramanjaneya Nursery.',
    image: '/images/blog/blog-04.webp',
    type: 'website',
  },
  '/contact': {
    title: 'Contact a Nursery in Kadiyam | Sri Ramanjaneya Nursery',
    description: 'Contact Sri Ramanjaneya Nursery in Kadiyam, Andhra Pradesh. Call or WhatsApp 9885223243, 9966488419 or 9985756367.',
    image: '/images/contact-banner.webp',
    type: 'website',
  },
}

export function getSeoConfig(pathname) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/'
  if (seoPages[cleanPath]) return { ...seoPages[cleanPath], path: cleanPath }

  const plantMatch = cleanPath.match(/^\/plants\/(\d+)$/)
  if (plantMatch) {
    const plant = plants.find((item) => item.id === Number(plantMatch[1]))
    if (plant) {
      return {
        title: `${plant.name} — ${plant.tag} | ${plant.category} in Kadiyam`,
        description: `${plant.desc} Contact Sri Ramanjaneya Nursery in Kadiyam for current availability and pricing.`,
        image: plant.image,
        path: cleanPath,
        type: 'product',
      }
    }
  }

  const articleMatch = cleanPath.match(/^\/blog\/([a-z0-9-]+)$/)
  if (articleMatch) {
    const article = articles.find((item) => item.slug === articleMatch[1])
    if (article) {
      return {
        title: `${article.title} | Sri Ramanjaneya Nursery`,
        description: article.metaDescription,
        image: article.image,
        path: cleanPath,
        type: 'article',
      }
    }
  }

  return {
    title: 'Page not found | Sri Ramanjaneya Nursery',
    description: 'The page you requested could not be found. Visit Sri Ramanjaneya Nursery to explore plants, gardening guides and contact information.',
    image: '/images/home-banner.webp',
    path: cleanPath,
    type: 'website',
    noindex: true,
  }
}
