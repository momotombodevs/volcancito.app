import { games, guides, printables } from './learn';
import { itemList, learningResource, webPage } from './schema';
import { pageAt } from './site';

const SITE = 'https://volcancito.app';

describe('structured data for the learning pages', () => {
  it('describes a printable as a free PDF worksheet for ages 3 to 8', () => {
    const resource = learningResource({
      path: '/imprimibles/vocales/',
      teaches: ['Vocales'],
      ageRange: '3-8',
      resourceType: 'Hoja de trabajo',
      pdf: '/imprimibles/vocales.pdf',
    });
    expect(resource).toMatchObject({
      '@type': 'LearningResource',
      url: `${SITE}/imprimibles/vocales/`,
      name: pageAt('/imprimibles/vocales/')!.title,
      isAccessibleForFree: true,
      typicalAgeRange: '3-8',
      inLanguage: 'es',
      encoding: {
        '@type': 'MediaObject',
        contentUrl: `${SITE}/imprimibles/vocales.pdf`,
        encodingFormat: 'application/pdf',
      },
    });
  });

  it('ties a game page to the app instead of a file', () => {
    const resource = learningResource({
      path: '/juegos/silabas/',
      teaches: ['Sílabas'],
      ageRange: '3-8',
      resourceType: 'Juego educativo',
    });
    expect(resource).toMatchObject({ isPartOf: { '@id': `${SITE}/#app` } });
    expect(resource).not.toHaveProperty('encoding');
  });

  it('numbers hub items in page order', () => {
    expect(itemList(['/juegos/vocales/', '/juegos/silabas/']).itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        url: `${SITE}/juegos/vocales/`,
        name: 'Juego de las vocales',
      },
      {
        '@type': 'ListItem',
        position: 2,
        url: `${SITE}/juegos/silabas/`,
        name: 'Juego de sílabas',
      },
    ]);
  });

  it('refuses to describe a page that has no title or description', () => {
    expect(() => webPage('/ayuda/')).toThrow('/ayuda/ needs a title and description');
  });

  it('every game, printable and guide is a registered page with its own title', () => {
    const paths = [
      ...games.map((game) => game.path),
      ...printables.map((item) => item.path),
      ...printables.map((item) => item.game),
      ...guides,
    ];
    for (const path of paths) expect(pageAt(path)?.title, path).toBeTruthy();
  });
});
