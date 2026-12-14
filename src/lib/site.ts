export const site = {
  name: 'Volcancito',
  url: 'https://volcancito.app',
  title: 'App para aprender a leer y contar, jugando · Volcancito',
  description:
    'App gratis para niñas y niños de 3 a 8 años. Juegos de vocales, sílabas, números y trazos, con dibujos y voz. Sin anuncios ni compras dentro de la app.',
  supportEmail: 'soporte@momotombo.dev',
  productHuntUrl: 'https://www.producthunt.com/products/volcancito',
  instagramUrl: 'https://www.instagram.com/volcancito.app',
  studio: {
    name: 'Momotombo Devs',
    url: 'https://momotombo.dev',
    logo: 'https://momotombo.dev/isotipo.svg',
    sameAs: [
      'https://www.instagram.com/momotombo.dev/',
      'https://www.linkedin.com/company/momotombodevs',
      'https://x.com/momotombodevs',
      'https://github.com/momotombodevs',
    ],
  },
} as const;

export const nav = [
  { href: '/juegos/', label: 'Juegos' },
  { href: '/imprimibles/', label: 'Imprimibles' },
  { href: '/palabras-de-nicaragua/', label: 'Mi Nicaragua' },
  { href: '/ayuda/', label: 'Ayuda' },
] as const;

export const footerColumns = [
  {
    title: 'Aprender',
    links: [
      { href: '/juegos/', label: 'Los juegos' },
      { href: '/imprimibles/', label: 'Imprimibles gratis' },
      { href: '/guias/', label: 'Guías para familias' },
      { href: '/por-edad/', label: 'Qué jugar según la edad' },
    ],
  },
  {
    title: 'Volcancito',
    links: [
      { href: '/palabras-de-nicaragua/', label: 'Mi Nicaragua' },
      { href: '/para-maestros/', label: 'Para maestros' },
      { href: '/prensa/', label: 'Prensa' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { href: '/ayuda/', label: 'Ayuda y contacto' },
      { href: '/borrar-cuenta/', label: 'Borrar cuenta' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacidad/', label: 'Privacidad' },
      { href: '/terminos/', label: 'Términos de uso' },
    ],
  },
] as const;

export type OgCard = { art?: string[]; glyphs?: string };

export type Page = {
  path: string;
  label: string;
  crumb?: string;
  title?: string;
  description?: string;
  og?: OgCard;
};

export const pages: readonly Page[] = [
  { path: '/', label: 'Los juegos de Volcancito y las preguntas de las familias' },
  {
    path: '/juegos/',
    label: 'Los nueve juegos de Volcancito',
    crumb: 'Juegos',
    title: 'Juegos para aprender a leer y contar',
    description:
      'Los nueve juegos de Volcancito: vocales, abecedario, sílabas, números, sumas y restas, memoria, trazos, oraciones y Mi Nicaragua. Gratis.',
    og: { glyphs: 'a1', art: ['abeja', 'guardabarranco'] },
  },
  {
    path: '/juegos/vocales/',
    label: 'Juego de las vocales',
    crumb: 'Vocales',
    title: 'Juegos para aprender las vocales',
    description:
      'Tu hijo escucha una palabra, mira el dibujo y elige con qué vocal empieza: a de abeja, e de elefante. Gratis, sin anuncios y con voz en español.',
    og: { glyphs: 'ae', art: ['abeja', 'elefante'] },
  },
  {
    path: '/juegos/abecedario/',
    label: 'Juego del abecedario',
    crumb: 'Abecedario',
    title: 'Juego para aprender el abecedario',
    description:
      'Las 27 letras del abecedario, con la ñ, en un juego con dibujos y voz: tu hijo elige con qué letra empieza cada palabra o toca el dibujo que escucha.',
    og: { glyphs: 'm', art: ['mango', 'luna', 'nandu'] },
  },
  {
    path: '/juegos/silabas/',
    label: 'Juego de sílabas',
    crumb: 'Sílabas',
    title: 'Sílabas ma me mi mo mu: juego para leer',
    description:
      'Tu hijo completa palabras con la sílaba que falta: ma de mano, pa de pato. Sílabas con m, p, s, l, t y doce consonantes más, con dibujos y voz.',
    og: { art: ['mano', 'pato', 'sapo'] },
  },
  {
    path: '/juegos/numeros/',
    label: 'Juegos de números, sumas y restas',
    crumb: 'Números',
    title: 'Números del 1 al 20, sumas y restas',
    description:
      'Juegos para contar del 1 al 20 con dibujos y para sumar y restar hasta 10 viendo las cantidades. Gratis, sin anuncios y con voz en español.',
    og: { glyphs: '123', art: ['mango'] },
  },
  {
    path: '/juegos/trazar/',
    label: 'Juego para trazar letras y números',
    crumb: 'Trazar',
    title: 'Trazar letras y números con el dedo',
    description:
      'Tu hijo sigue con el dedo la línea de puntos de cada letra y de los números del 1 al 9, desde el punto rojo. Con hojas de trazo gratis para imprimir.',
    og: { glyphs: 'a2m' },
  },
  {
    path: '/imprimibles/',
    label: 'Fichas gratis para imprimir',
    crumb: 'Imprimibles',
    title: 'Fichas para imprimir: vocales, sílabas y sumas',
    description:
      'Hojas gratis en PDF para casa o clase: vocales, abecedario, sílabas, oraciones, sumas y restas, trazo de letras y números, y fichas de Nicaragua.',
    og: { glyphs: 'a1', art: ['sacuanjoche', 'abeja'] },
  },
  {
    path: '/imprimibles/vocales/',
    label: 'Vocales para imprimir (PDF)',
    crumb: 'Vocales',
    title: 'Vocales para imprimir y trazar (PDF gratis)',
    description:
      'Cinco hojas gratis, una por vocal: la letra grande, tres dibujos con su palabra y cuatro filas para trazar con lápiz. Tamaño carta, listas para imprimir.',
    og: { glyphs: 'aeio' },
  },
  {
    path: '/imprimibles/abecedario/',
    label: 'Abecedario para imprimir (PDF)',
    crumb: 'Abecedario',
    title: 'Abecedario para imprimir y trazar (PDF gratis)',
    description:
      'Veintisiete hojas gratis, una por letra con la ñ: la letra grande, dos dibujos con su palabra y cuatro filas para trazar con lápiz. Tamaño carta.',
    og: { glyphs: 'abc', art: ['barco', 'casa'] },
  },
  {
    path: '/imprimibles/silabas/',
    label: 'Fichas de sílabas (PDF)',
    crumb: 'Sílabas',
    title: 'Fichas de sílabas para imprimir (PDF gratis)',
    description:
      'Diecisiete hojas gratis con las sílabas de cada consonante, de ma me mi mo mu a cha, lla y ña, cada una con su palabra para leer en voz alta y escribir.',
    og: { art: ['mano', 'mesa', 'mono', 'mula'] },
  },
  {
    path: '/imprimibles/trazos/',
    label: 'Hojas de trazo de letras y números (PDF)',
    crumb: 'Trazos',
    title: 'Hojas de trazo de letras y números (PDF)',
    description:
      'Cuatro hojas gratis para trazar los números del 1 al 9 y las letras m, p, s, l, t, n, d, b, c y f, empezando en el punto rojo. Tamaño carta.',
    og: { glyphs: '19mp' },
  },
  {
    path: '/imprimibles/oraciones/',
    label: 'Oraciones para leer y copiar (PDF)',
    crumb: 'Oraciones',
    title: 'Oraciones para leer y copiar (PDF gratis)',
    description:
      'Treinta y dos oraciones cortas con dibujo para leer y copiar en casa o en primer grado: «El sol brilla», «Mamá hace gallo pinto rico». Tamaño carta.',
    og: { art: ['sol', 'gallo-pinto', 'garrobo'] },
  },
  {
    path: '/imprimibles/sumas-y-restas/',
    label: 'Sumas y restas para imprimir (PDF)',
    crumb: 'Sumas y restas',
    title: 'Sumas y restas para niños (PDF gratis)',
    description:
      'Quince sumas y diez restas hasta 10 con dibujos para contar. En las restas, tu hijo tacha los que se van y cuenta los que quedan. Gratis y tamaño carta.',
    og: { glyphs: '5', art: ['mango', 'limon', 'estrella'] },
  },
  {
    path: '/imprimibles/palabras-de-nicaragua/',
    label: 'Fichas de Nicaragua para imprimir (PDF)',
    crumb: 'Fichas de Nicaragua',
    title: 'Fichas de Nicaragua para imprimir (PDF gratis)',
    description:
      'Veinte fichas gratis para recortar: guardabarranco, sacuanjoche, gallo pinto, Güegüense y más, cada una con su dibujo y dos datos para leer juntos.',
    og: { art: ['guardabarranco', 'sacuanjoche', 'gallo-pinto', 'gueguense'] },
  },
  {
    path: '/palabras-de-nicaragua/',
    label: 'Mi Nicaragua: las 20 fichas de Volcancito',
    crumb: 'Mi Nicaragua',
    title: 'Mi Nicaragua: fichas del país para niños',
    description:
      'El guardabarranco, el sacuanjoche, el gallo pinto, Ometepe y el Güegüense: las 20 fichas de Nicaragua que tu hijo encuentra en Volcancito.',
    og: { art: ['guardabarranco', 'sacuanjoche', 'volcan', 'gueguense'] },
  },
  {
    path: '/para-maestros/',
    label: 'Volcancito para maestras y maestros',
    crumb: 'Para maestros',
    title: 'Volcancito en preescolar y primer grado',
    description:
      'Cómo usar Volcancito en Educación Inicial y primer grado: qué practica cada juego, fichas gratis para la clase y cómo escribirnos desde una escuela.',
    og: { glyphs: 'ab', art: ['estrella', 'globo'] },
  },
  {
    path: '/por-edad/',
    label: 'Qué jugar en Volcancito según la edad',
    crumb: 'Por edad',
    title: 'Qué jugar de los 3 a los 8 años',
    description:
      'Por dónde empezar en Volcancito según la edad de tu hijo: vocales y conteo primero, luego letras, sílabas y sumas, y después oraciones y restas.',
    og: { art: ['oso', 'jirafa', 'elefante'] },
  },
  {
    path: '/prensa/',
    label: 'Prensa y kit de medios',
    crumb: 'Prensa',
    title: 'Prensa y kit de medios',
    description:
      'Datos de Volcancito, logos, capturas y contacto para periodistas: una app gratis hecha en Nicaragua para que niñas y niños aprendan a leer y contar.',
    og: { art: ['volcan', 'guardabarranco'] },
  },
  {
    path: '/guias/',
    label: 'Guías para enseñar a leer y contar en casa',
    crumb: 'Guías',
    title: 'Guías para enseñar a leer y contar en casa',
    description:
      'Guías cortas para madres, padres y maestros: cómo enseñar las vocales, el método silábico paso a paso y juegos con números sin pantalla.',
    og: { glyphs: 'a', art: ['casa', 'mango'] },
  },
  {
    path: '/guias/como-ensenar-las-vocales/',
    label: 'Cómo enseñar las vocales en casa',
    crumb: 'Cómo enseñar las vocales',
    title: 'Cómo enseñar las vocales en casa',
    description:
      'Seis pasos para enseñar las vocales a tu hijo en casa: el sonido primero, palabras que ya conoce, juegos sin pantalla, trazos y un repaso corto.',
    og: { glyphs: 'aeiu' },
  },
  {
    path: '/guias/metodo-silabico/',
    label: 'Método silábico paso a paso',
    crumb: 'Método silábico',
    title: 'Método silábico paso a paso',
    description:
      'Qué es el método silábico, en qué orden enseñar las sílabas, empezando por ma me mi mo mu, y cómo pasar de sílabas a palabras y oraciones en casa.',
    og: { glyphs: 'm', art: ['mano', 'mesa'] },
  },
  {
    path: '/guias/numeros-sin-pantalla/',
    label: 'Juegos para aprender los números sin pantalla',
    crumb: 'Números sin pantalla',
    title: 'Juegos para aprender los números sin pantalla',
    description:
      'Ocho juegos con frijoles, gradas y tapitas para contar, comparar cantidades y hacer las primeras sumas y restas, sin teléfono ni tableta.',
    og: { glyphs: '5', art: ['mango', 'limon', 'zapato'] },
  },
  { path: '/ayuda/', label: 'Perfiles, tiempo de juego, cuenta y contacto' },
  { path: '/privacidad/', label: 'Política de privacidad' },
  { path: '/terminos/', label: 'Términos de uso' },
  { path: '/borrar-cuenta/', label: 'Cómo borrar la cuenta y los datos' },
];

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export const pageAt = (path: string) => pages.find((page) => page.path === path);

export const ogSlug = (path: string) => path.replace(/^\/|\/$/g, '').replaceAll('/', '-');

export function trailFor(path: string) {
  const segments = path.split('/').filter(Boolean);
  return segments.flatMap((_, index) => {
    const prefix = `/${segments.slice(0, index + 1).join('/')}/`;
    const crumb = pageAt(prefix)?.crumb;
    return crumb ? [{ name: crumb, path: prefix }] : [];
  });
}
