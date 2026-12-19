import { absoluteUrl } from './site'

export function createLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    '@id': `${absoluteUrl('/')}#nursery`,
    name: 'Sri Ramanjaneya Nursery',
    url: absoluteUrl('/'),
    image: absoluteUrl('/images/nursery-welcome.webp'),
    description: 'Plant nursery in Kadiyam, Andhra Pradesh, offering fruit, ornamental, avenue, flowering, indoor and outdoor plants.',
    telephone: '+919885223243',
    contactPoint: [
      { '@type': 'ContactPoint', telephone: '+919885223243', contactType: 'customer service' },
      { '@type': 'ContactPoint', telephone: '+919966488419', contactType: 'customer service' },
      { '@type': 'ContactPoint', telephone: '+919985756367', contactType: 'customer service' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kadiyapulanka to Pottilanka Road',
      addressLocality: 'Kadiyam',
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
    areaServed: [
      'Kadiyam',
      'Veeravaram',
      'Dulla',
      'Muramunda',
      'Editha',
      'Rajamahendravaram',
      'Andhra Pradesh',
    ],
  }
}
