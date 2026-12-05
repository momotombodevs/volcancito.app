import legalJson from '../content/legal.json';

export type LegalDoc = { title: string; updated: string; summary: string[]; html: string };

export const legal = legalJson as { terms: LegalDoc; privacy: LegalDoc };

export const modules = [
  { name: 'Vocales', color: 'bg-module-vocales' },
  { name: 'Abecedario', color: 'bg-module-abecedario' },
  { name: 'Sílabas', color: 'bg-module-silabas' },
  { name: 'Números', color: 'bg-module-numeros' },
  { name: 'Sumas', color: 'bg-module-sumas' },
  { name: 'Memoria', color: 'bg-module-memoria' },
  { name: 'Trazar', color: 'bg-module-trazar' },
  { name: 'Oraciones', color: 'bg-module-oraciones' },
  { name: 'Nicaragua', color: 'bg-module-nicaragua' },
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
    a: 'Sí. Los juegos que ya están en el teléfono funcionan sin conexión.',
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
    a: 'Volcancito está diseñada para iPhone, iPad y teléfonos Android.',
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
