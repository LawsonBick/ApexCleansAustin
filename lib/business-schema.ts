import { origin, business, businessHours, services } from './site';
import { googleReviews } from './reviews';

export const businessSchema = {
  '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness',
  '@id': origin + '/#business', name: business.name, alternateName: 'Apex Window Cleaning ATX',
  url: origin, telephone: '+15128251484', email: business.email,
  logo: origin + '/images/apex-window-cleaning-logo.png', sameAs: [googleReviews.url],
  openingHoursSpecification: businessHours.specification,
  areaServed: ['Spicewood', 'Lake Travis', 'Austin', 'Lakeway', 'Bee Cave'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Residential cleaning services',
    itemListElement: services.map(service => ({ '@type': 'Offer', itemOffered: {
      '@type': 'Service', name: service.name, url: origin + '/services/' + service.slug,
    } })),
  },
};
