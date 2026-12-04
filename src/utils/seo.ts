import { companyInfo } from '../data/company';
import { services } from '../data/services';
import { projects } from '../data/projects';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyInfo.name,
    url: `https://${companyInfo.website}`,
    logo: `https://${companyInfo.website}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: companyInfo.phone,
      contactType: 'customer service',
      email: companyInfo.email,
      availableLanguage: ['English', 'Swahili'],
      areaServed: 'KE',
    },
    sameAs: [
      `https://wa.me/${companyInfo.whatsapp}`,
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'KE',
      addressLocality: 'Nairobi',
      addressRegion: 'Nairobi County',
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: companyInfo.name,
    description: companyInfo.description,
    url: `https://${companyInfo.website}`,
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.address,
      addressLocality: 'Nairobi',
      addressRegion: 'Nairobi County',
      addressCountry: 'KE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -1.2921,
      longitude: 36.8219,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    priceRange: 'KES 50,000 - KES 5,000,000',
    currenciesAccepted: 'KES',
    paymentAccepted: 'Cash, M-Pesa, Bank Transfer',
    areaServed: 'Kenya',
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.address)}`,
  };
}

export function generateServiceSchema(serviceId: string) {
  const service = services.find(s => s.id === serviceId);
  if (!service) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.fullDescription,
    provider: {
      '@type': 'Organization',
      name: companyInfo.name,
      url: `https://${companyInfo.website}`,
    },
    areaServed: 'Kenya',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Services`,
      itemListElement: service.features.map((feature, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: feature,
        },
      })),
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateProjectSchema(projectId: string) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Project',
    name: project.name,
    description: project.description,
    location: {
      '@type': 'Place',
      name: project.location,
      address: {
        '@type': 'PostalAddress',
        addressLocality: project.location.split(',')[0]?.trim() || 'Kenya',
        addressCountry: 'KE',
      },
    },
    image: project.images.map(img => `https://${companyInfo.website}${img}`),
    provider: {
      '@type': 'Organization',
      name: companyInfo.name,
      url: `https://${companyInfo.website}`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${project.name} Services`,
      itemListElement: project.services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service,
        },
      })),
    },
  };
}

export function generateAllServicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineering Services',
    description: companyInfo.description,
    provider: {
      '@type': 'Organization',
      name: companyInfo.name,
      url: `https://${companyInfo.website}`,
    },
    areaServed: 'Kenya',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'All Engineering Services',
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: `https://${companyInfo.website}/services#${service.id}`,
        },
      })),
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: companyInfo.name,
    url: `https://${companyInfo.website}`,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `https://${companyInfo.website}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}