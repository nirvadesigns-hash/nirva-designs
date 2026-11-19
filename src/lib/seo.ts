import { site } from '../data/site';
import { services } from '../data/services';

// Structured data (schema.org JSON-LD). This is what lets Google and AI
// assistants understand *who* Nirva Designs is, *where* it works and *what* it does.

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': orgId,
    name: site.name,
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: absoluteUrl('/logo.png'),
    image: absoluteUrl('/og-default.jpg'),
    telephone: site.phoneHref,
    email: site.email,
    foundingDate: String(site.founded),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.suburb,
      addressRegion: site.address.state,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: site.areasServed.map((name) => ({ '@type': 'Place', name: `${name}, NSW` })),
    knowsAbout: [
      'Building design',
      'Custom home design',
      'Duplex and dual occupancy design',
      'Townhouse design',
      'Childcare centre design',
      'Interior design',
      'Development Applications (DA) in NSW',
      'Complying Development Certificates (CDC)',
      'Low Rise Housing Diversity Code',
      'NSW Child Care Planning Guideline',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Building design services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(`/${s.slug}`) },
      })),
    },
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.role },
    sameAs: site.sameAs.length ? site.sameAs : undefined,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { '@id': orgId },
    inLanguage: 'en-AU',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function serviceSchema(s: (typeof services)[number]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.seoDescription,
    url: absoluteUrl(`/${s.slug}`),
    provider: { '@id': orgId },
    areaServed: { '@type': 'City', name: 'Sydney' },
  };
}

export { orgId };
