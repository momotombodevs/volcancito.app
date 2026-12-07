import legalJson from '../content/legal.json';
import { devicesAnswer } from './stores';

export type LegalDoc = { title: string; updated: string; summary: string[]; html: string };

export const legal = legalJson as { terms: LegalDoc; privacy: LegalDoc };

export const modules = [
  {
    name: 'Vocales',
    color: 'bg-module-vocales',
    href: '/juegos/vocales/',
    summary: 'Escucha una palabra y toca la vocal con la que empieza.',
  },
  {
    name: 'Abecedario',
    color: 'bg-module-abecedario',
    href: '/juegos/abecedario/',
    summary: 'Las 27 letras, con la ñ: elige la letra inicial o toca el dibujo que escucha.',
  },
  {
    name: 'Sílabas',
    color: 'bg-module-silabas',
    href: '/juegos/silabas/',
    summary: 'Completa la palabra con la sílaba que falta: va de vaca, ma de mano.',
  },
  {
    name: 'Números',
    color: 'bg-module-numeros',
    href: '/juegos/numeros/',
    summary: 'Cuenta los dibujos y toca el número, del 1 al 20.',
  },
  {
    name: 'Sumas',
    color: 'bg-module-sumas',
    href: '/juegos/numeros/',
    summary: 'Suma y resta con dibujos, hasta 10.',
  },
  {
    name: 'Memoria',
    color: 'bg-module-memoria',
    summary: 'Voltea tarjetas y encuentra las parejas de vocales, letras o números.',
  },
  {
    name: 'Trazar',
    color: 'bg-module-trazar',
    href: '/juegos/trazar/',
    summary: 'Sigue con el dedo la línea de puntos de cada letra y número.',
  },
  {
    name: 'Oraciones',
    color: 'bg-module-oraciones',
    summary: 'Ordena las palabras para armar una oración corta, como «el sol brilla».',
  },
  {
    name: 'Nicaragua',
    color: 'bg-module-nicaragua',
    href: '/palabras-de-nicaragua/',
    summary:
      'Abre las fichas del guardabarranco, el sacuanjoche o el gallo pinto y escucha dos datos.',
  },
] as const;

export const parentPoints = [
  {
    title: 'Límite diario',
    body: 'Puedes elegir 15, 30 o 45 minutos al día, o dejarlo sin límite.',
  },
  {
    title: 'Un perfil por niño',
    body: 'Cada niño conserva sus estrellas y su álbum.',
  },
  {
    title: 'Tiempo de uso',
    body: 'En la Zona de padres puedes ver cuánto jugó cada niño esta semana.',
  },
] as const;

export const faq = [
  {
    q: '¿Puede jugar si todavía no sabe leer?',
    a: 'Sí. Los juegos son para niñas y niños de 3 a 8 años. En Vocales, tu hijo escucha la pregunta, mira el dibujo y elige la letra que falta.',
  },
  {
    q: '¿Cuánto cuesta Volcancito?',
    a: 'Todos los juegos son gratis, sin anuncios ni compras dentro de la app.',
  },
  {
    q: '¿Se puede jugar sin internet?',
    a: 'Sí. Para entrar la primera vez necesitas internet. Después, tu hijo puede jugar sin conexión.',
  },
  {
    q: '¿Mi hijo necesita su propio correo?',
    a: 'No. Una persona adulta inicia sesión con Apple o Google y crea un perfil para cada niño.',
  },
  {
    q: '¿Qué tiene de Nicaragua?',
    a: 'Tu hijo puede tocar el dibujo del sacuanjoche, el gallo pinto o el guardabarranco y escuchar lo que cuenta la app sobre cada uno.',
  },
  {
    q: '¿En qué teléfonos y tabletas funciona?',
    a: devicesAnswer,
  },
] as const;

export const helpIntro =
  'Para administrar los perfiles y el tiempo de juego, entra a la Zona de padres y responde la multiplicación.';

export const helpTopics = [
  {
    q: '¿Cómo agrego a otro niño?',
    a: 'Abre «Perfiles» y toca «+ Agregar niño». Cada niño tendrá su propio progreso.',
  },
  {
    q: '¿Cómo cambio el tiempo de juego?',
    a: 'Abre «Ajustes». En «Límite diario», elige 15, 30 o 45 minutos, o la opción «Sin límite».',
  },
  {
    q: '¿Cómo borro un perfil o la cuenta?',
    a: 'Para borrar un perfil, entra a «Perfiles» y toca «Editar» junto al nombre del niño. Si quieres borrar toda la cuenta familiar, abre «Cuenta» y toca «Borrar cuenta».',
    link: { href: '/borrar-cuenta/', label: 'Pasos para borrar la cuenta y sus datos' },
  },
];
