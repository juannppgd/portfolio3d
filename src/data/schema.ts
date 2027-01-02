import { SITE_URL, CONTACT_EMAIL } from '../lib/constants'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const BUSINESS_ID = `${SITE_URL}/#business`

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Juan Pablo Gutiérrez Díaz',
  alternateName: [
    'Juan Pablo Gutiérrez',
    'Juan Pablo Gutierrez',
    'Juan Pablo Tunja',
    'Juan Pablo desarrollador',
    'juannppgd',
  ],
  givenName: 'Juan Pablo',
  familyName: 'Gutiérrez Díaz',
  jobTitle: 'Desarrollador de Software, Apps, Agentes de IA & Especialista en Marketing Digital 360°',
  description: 'Juan Pablo Gutiérrez Díaz: desarrollo de software a la medida, aplicaciones, páginas web, agentes de inteligencia artificial y marketing digital 360° en Tunja, Boyacá, Colombia.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  email: `mailto:${CONTACT_EMAIL}`,
  knowsLanguage: ['es', 'en'],
  sameAs: [
    'https://github.com/juannppgd',
    'https://www.linkedin.com/in/juannppgd',
    'https://www.instagram.com/juannppgd',
    'https://www.facebook.com/juannppgd',
    'https://x.com/juannppgd',
    'https://www.youtube.com/@juannppgd',
    'https://www.tiktok.com/@juannppgd',
    'https://www.threads.com/@juannppgd',
    'https://www.pinterest.com/juannppgd',
  ],
  knowsAbout: [
    'Desarrollo Web',
    'Software a la medida',
    'Apps Móviles Kotlin',
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'Python',
    'Inteligencia Artificial',
    'Automatización con Agentes de IA',
    'SEO Técnico',
    'Marketing Digital',
    'Growth Hacking',
  ],
  homeLocation: {
    '@type': 'Place',
    name: 'Tunja, Boyacá, Colombia',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tunja',
      addressRegion: 'Boyacá',
      addressCountry: 'CO',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tunja',
    addressRegion: 'Boyacá',
    addressCountry: 'CO',
  },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'Tecnólogo en Desarrollo Publicitario (2025)' },
    { '@type': 'EducationalOccupationalCredential', name: 'Técnico en Programación Web y Desarrollo de Apps Móviles (2024)' },
    { '@type': 'EducationalOccupationalCredential', name: 'Bootcamp en Inteligencia Artificial' },
    { '@type': 'EducationalOccupationalCredential', name: 'Bootcamp en Programación' },
  ],
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': BUSINESS_ID,
  name: 'Juan Pablo Gutiérrez | Software, Apps, Agentes de IA & Marketing Digital 360°',
  description: 'Servicios profesionales de desarrollo de software a la medida, aplicaciones, páginas web, automatización con agentes de IA, clases de programación y marketing digital 360° desde Tunja, Boyacá, Colombia.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  email: `mailto:${CONTACT_EMAIL}`,
  priceRange: '$$',
  founder: { '@id': PERSON_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tunja',
    addressRegion: 'Boyacá',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 5.5353,
    longitude: -73.3678,
  },
  areaServed: [
    { '@type': 'City', name: 'Tunja' },
    { '@type': 'AdministrativeArea', name: 'Boyacá' },
    { '@type': 'City', name: 'Bogotá' },
    { '@type': 'Country', name: 'Colombia' },
    { '@type': 'Place', name: 'Latinoamérica' },
  ],
  sameAs: personSchema.sameAs,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios Digitales y Productos',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Software, Web y Apps (25% OFF · TyC)' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Marketing Digital 360° (35% OFF · TyC)' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Automatización con Agentes de IA (Ventas, Soporte 24/7, E-commerce, CRM y Multi-Agente)' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Aplicaciones y herramientas con Inteligencia Artificial (10 apps Android)' },
      },
      {
        '@type': 'Offer',
        price: '19',
        priceCurrency: 'USD',
        itemOffered: { '@type': 'Service', name: 'Asesoría y Optimización de CV (ATS)' },
      },
      {
        '@type': 'Offer',
        price: '7',
        priceCurrency: 'USD',
        itemOffered: { '@type': 'Product', name: 'Plantilla Excel Control de Gastos (50/30/20)' },
      },
      {
        '@type': 'Offer',
        price: '7',
        priceCurrency: 'USD',
        itemOffered: { '@type': 'Product', name: 'Plantilla Excel Rastreo de Hábitos 2027' },
      },
    ],
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Juan Pablo Gutiérrez Díaz | Dev & Marketing Digital',
  alternateName: 'juannppgd',
  url: `${SITE_URL}/`,
  description: 'Portafolio oficial de Juan Pablo Gutiérrez Díaz: desarrollo web, apps móviles con Kotlin, automatización con IA y marketing digital en Tunja, Boyacá, Colombia.',
  inLanguage: ['es-CO', 'en-US'],
  dateModified: '2027-01-01',
  publisher: { '@id': PERSON_ID },
}

export const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE_URL}/`,
  name: 'Juan Pablo Gutiérrez Díaz | Portafolio Oficial',
  dateModified: '2027-01-01',
  mainEntity: { '@id': PERSON_ID },
  isPartOf: { '@id': WEBSITE_ID },
}

export function professionalServiceSchema(title: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    provider: { '@id': PERSON_ID },
    areaServed: ['Tunja', 'Boyacá', 'Colombia', 'LATAM', 'Worldwide'],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE_URL}${path}`,
    },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  }
}

export function productSchema(
  name: string,
  description: string,
  price: string,
  priceCurrency: string = 'USD',
  path: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: `${SITE_URL}/og-image.png`,
    brand: { '@type': 'Brand', name: 'Juan Pablo Gutiérrez Díaz' },
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency,
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}${path}`,
    },
  }
}

export function faqPageSchema(questions: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function itemListSchema(items: { name: string; url: string }[], itemType: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': itemType,
        name: item.name,
        url: item.url,
      },
    })),
  }
}
