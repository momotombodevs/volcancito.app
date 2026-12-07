export const site = {
  name: 'Volcancito',
  url: 'https://volcancito.app',
  title: 'Volcancito · App para aprender a leer y contar, jugando',
  homeSocialTitle: 'Volcancito · Aprender a leer con palabras de Nicaragua',
  description:
    'App gratis para niñas y niños de 3 a 8 años. Juegos de letras y números con dibujos, voz y palabras de Nicaragua. Sin anuncios ni compras dentro de la app.',
  keywords: [
    'app para aprender a leer',
    'aprender a leer y contar',
    'juegos educativos para niños',
    'app educativa gratis',
    'aprender las vocales',
    'sílabas para niños',
    'trazar letras y números',
    'lectoescritura preescolar',
    'app infantil sin anuncios',
    'app educativa Nicaragua',
  ],
  supportEmail: 'soporte@momotombo.dev',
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
  { href: '/#palabras', label: 'Palabras de Nicaragua' },
  { href: '/#papas', label: 'Para familias' },
  { href: '/ayuda/', label: 'Ayuda' },
] as const;

export const footerColumns = [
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

export const pages = [
  { path: '/', label: 'Los juegos de Volcancito y las preguntas de las familias' },
  { path: '/ayuda/', label: 'Perfiles, tiempo de juego, cuenta y contacto' },
  { path: '/privacidad/', label: 'Política de privacidad' },
  { path: '/terminos/', label: 'Términos de uso' },
  { path: '/borrar-cuenta/', label: 'Cómo borrar la cuenta y los datos' },
] as const;

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
