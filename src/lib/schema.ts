import { modules } from './content';
import { absoluteUrl, ogSlug, pageAt, site } from './site';
import { availableStores, operatingSystem } from './stores';

const context = 'https://schema.org';
const organization = { '@id': `${site.studio.url}/#organization` };
const app = { '@id': `${site.url}/#app` };
const website = { '@id': `${site.url}/#website` };

export function appSchema(screenshots: string[] = []) {
  const listings = availableStores.map((store) => store.url);
  return {
    '@context': context,
    '@type': 'MobileApplication',
    '@id': app['@id'],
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
    contentRating: 'Apto para todo público',
    author: organization,
    publisher: organization,
    image: absoluteUrl('/og.png'),
    ...(screenshots.length > 0 && { screenshot: screenshots.map((path) => absoluteUrl(path)) }),
    ...(listings.length > 0 && {
      installUrl: listings[0],
      downloadUrl: listings,
      sameAs: listings,
    }),
  };
}

function registered(path: string) {
  const page = pageAt(path);
  if (!page?.title || !page.description) throw new Error(`${path} needs a title and description`);
  return { url: absoluteUrl(path), name: page.title, description: page.description };
}

export function webPage(path: string, type = 'WebPage') {
  return {
    '@context': context,
    '@type': type,
    '@id': `${absoluteUrl(path)}#pagina`,
    ...registered(path),
    inLanguage: 'es',
    isPartOf: website,
    about: app,
    publisher: organization,
  };
}

export function itemList(paths: string[]) {
  return {
    '@context': context,
    '@type': 'ItemList',
    itemListElement: paths.map((path, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(path),
      name: pageAt(path)?.label,
    })),
  };
}

type Resource = {
  path: string;
  teaches: string[];
  ageRange: string;
  resourceType: string;
  pdf?: string;
};

export function learningResource({ path, teaches, ageRange, resourceType, pdf }: Resource) {
  return {
    '@context': context,
    '@type': 'LearningResource',
    '@id': `${absoluteUrl(path)}#recurso`,
    ...registered(path),
    inLanguage: 'es',
    isAccessibleForFree: true,
    learningResourceType: resourceType,
    teaches,
    educationalLevel: ['Educación Inicial', 'Primer grado'],
    typicalAgeRange: ageRange,
    publisher: organization,
    ...(pdf
      ? {
          encoding: {
            '@type': 'MediaObject',
            contentUrl: absoluteUrl(pdf),
            encodingFormat: 'application/pdf',
          },
        }
      : { isPartOf: app }),
  };
}

export function definedTermSet(path: string, terms: { name: string; description: string }[]) {
  const id = `${absoluteUrl(path)}#palabras`;
  return {
    '@context': context,
    '@type': 'DefinedTermSet',
    '@id': id,
    ...registered(path),
    inLanguage: 'es',
    hasDefinedTerm: terms.map((term) => ({
      '@type': 'DefinedTerm',
      name: term.name,
      description: term.description,
      inDefinedTermSet: id,
    })),
  };
}

export function article(path: string, published: string) {
  const { url, name, description } = registered(path);
  return {
    '@context': context,
    '@type': 'Article',
    '@id': `${url}#guia`,
    headline: name,
    description,
    url,
    inLanguage: 'es',
    datePublished: published,
    dateModified: published,
    author: organization,
    publisher: organization,
    image: absoluteUrl(`/og/${ogSlug(path)}.png`),
    isPartOf: website,
  };
}
