import { faq, helpIntro, helpTopics, legal, modules, parentPoints } from './content';
import { absoluteUrl as link, pages, site } from './site';
import { availableStores, comingSoonNotice } from './stores';

const today = () => new Date().toISOString().slice(0, 10);

const summary = (updated: string) => [
  `# ${site.name}`,
  '',
  `> ${site.description}`,
  '',
  `Actualizado: ${updated}`,
  '',
  `${site.studio.name} hace Volcancito en Nicaragua. Los niños practican con vocales, trazos y oraciones. Los juegos que ya están en el teléfono funcionan sin conexión. La app es gratis y no tiene anuncios ni compras.`,
  [...availableStores.map((store) => `[${store.name}](${store.url})`), comingSoonNotice]
    .filter(Boolean)
    .join(' · '),
  '',
  '## Juegos',
  '',
  ...modules.map((item) => `- ${item.name}`),
  '',
  '## Tiempo de juego y perfiles',
  '',
  ...parentPoints.map((point) => `- ${point.title}: ${point.body}`),
  '',
  '## Páginas',
  '',
  ...pages.map(({ path, label }) => `- [${label}](${link(path)})`),
  '',
  '## Contacto',
  '',
  `- Soporte: ${site.supportEmail}`,
  `- Estudio: [${site.studio.name}](${site.studio.url})`,
];

export const llmsTxt = (updated = today()) =>
  [...summary(updated), '', `Versión completa: ${link('/llms-full.txt')}`, ''].join('\n');

export const llmsFullTxt = (updated = today()) =>
  [
    ...summary(updated),
    '',
    '## Preguntas frecuentes',
    '',
    ...faq.flatMap((item) => [`### ${item.q}`, '', item.a, '']),
    '## Ayuda',
    '',
    helpIntro,
    '',
    ...helpTopics.flatMap((item) => [`### ${item.q}`, '', item.a, '']),
    '## Privacidad (resumen)',
    '',
    ...legal.privacy.summary.map((line) => `- ${line}`),
    '',
  ].join('\n');
