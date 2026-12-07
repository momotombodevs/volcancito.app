import { modules } from './content';
import { absoluteUrl, site } from './site';
import { availableStores, operatingSystem } from './stores';

export function appSchema() {
  const listings = availableStores.map((store) => store.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    '@id': `${site.url}/#app`,
    name: site.name,
    url: site.url,
    description: site.description,
    applicationCategory: 'EducationalApplication',
    ...(operatingSystem && { operatingSystem }),
    inLanguage: 'es',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 8 },
    educationalUse: 'Aprender a leer, escribir y contar',
    teaches: modules.map((item) => item.name),
    countryOfOrigin: { '@type': 'Country', name: 'Nicaragua' },
    author: { '@id': `${site.studio.url}/#organization` },
    publisher: { '@id': `${site.studio.url}/#organization` },
    image: absoluteUrl('/og.png'),
    ...(listings.length > 0 && {
      installUrl: listings[0],
      downloadUrl: listings,
      sameAs: listings,
    }),
  };
}
