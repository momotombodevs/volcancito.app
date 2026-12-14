import content from '../generated/content.json';
import type { PrintableSlug } from './printables';

export type Word = { word: string; art: string };

export type Game = {
  path: string;
  name: string;
  color: string;
  lead: string;
  round: string[];
  practice: string[];
  camino: string;
  tips: string[];
  words: Word[];
  teaches: string[];
  printable: PrintableSlug;
  guide?: string;
};

const syllableWords = (consonants: string[]) =>
  consonants.flatMap((consonant) =>
    ['a', 'e', 'i', 'o', 'u'].map((vowel) => ({
      syllable: `${consonant}${vowel}`,
      word: (content.syllables.examples as Record<string, string>)[`${consonant}${vowel}`],
    })),
  );

export const syllableTable = syllableWords(['m', 'p', 's', 'l', 't']);

export const numberWords = content.numberWords;

export const sentenceCount = content.sentences.length;

export const nicaraguaCards = content.nicaragua;

export const nicaraguaCategories = [
  { id: 'animal', label: 'Animales' },
  { id: 'planta', label: 'Plantas' },
  { id: 'comida', label: 'Comidas' },
  { id: 'lugar', label: 'Lugares' },
  { id: 'tradicion', label: 'Tradiciones' },
] as const;

const vowelWords = Object.values(content.vowels).map((words) => words[0]);
const alphabetWords = ['m', 'l', 'ñ', 'g', 'r', 'z'].map(
  (letter) => (content.alphabet as Record<string, Word[]>)[letter][0],
);

export const games: Game[] = [
  {
    path: '/juegos/vocales/',
    name: 'Vocales',
    color: 'bg-module-vocales',
    lead: 'En el juego de las vocales, tu hijo escucha una palabra, mira su dibujo y toca la vocal con la que empieza: a de abeja, e de elefante, i de iguana. Es el primer tramo del camino de Volcancito y no hace falta saber leer para jugarlo.',
    round: [
      'Volcancito muestra un dibujo y dice la palabra en voz alta: «abeja. ¿Con qué vocal empieza?».',
      'Debajo aparecen tres vocales. Tu hijo toca una.',
      'Si se equivoca, esa vocal se pone gris y escucha «Intenta otra vez». No hay vidas que perder.',
      'Cuando acierta, escucha «¡Muy bien!». Si acertó al primer intento, gana una estrella.',
    ],
    practice: [
      'Reconocer las cinco vocales escritas.',
      'Escuchar el primer sonido de una palabra.',
      'Unir ese sonido con su letra.',
    ],
    camino:
      'En Mi camino, la a, la e, la i, la o y la u tienen un nivel cada una. Después viene un repaso con las cinco juntas.',
    tips: [
      'Elijan una vocal por día y busquen cosas de la casa que empiecen con ella: una olla con o, una escoba con e.',
      'Di el sonido de la vocal, no solo su nombre: «aaa», como en abeja.',
      'Juega un rato corto cada día. Rinde más que una sesión larga el fin de semana.',
    ],
    words: vowelWords,
    teaches: ['Vocales', 'Conciencia fonológica'],
    printable: 'vocales',
    guide: '/guias/como-ensenar-las-vocales/',
  },
  {
    path: '/juegos/abecedario/',
    name: 'Abecedario',
    color: 'bg-module-abecedario',
    lead: 'El juego del abecedario tiene las 27 letras del español, con la ñ. Tu hijo escucha una palabra, mira el dibujo y toca la letra con la que empieza. En el modo «Escucha y toca» es al revés: oye una palabra y toca su dibujo.',
    round: [
      'Volcancito dice la palabra y pregunta: «mango. ¿Con qué letra empieza?».',
      'Tu hijo elige entre tres letras. Si se equivoca, la letra se pone gris y puede probar otra.',
      'En «Escucha y toca», la voz dice «Toca el dibujo. luna» y aparecen tres dibujos.',
      'Cada acierto al primer intento suma una estrella para su álbum de stickers.',
    ],
    practice: [
      'Reconocer las letras del abecedario, también la ñ.',
      'Unir el sonido inicial de una palabra con su letra.',
      'Escuchar con atención y relacionar palabra y dibujo.',
    ],
    camino:
      'Las letras llegan por grupos. Primero m, p y s; luego l, t y n; b, c y d; f, g y r. Más adelante, h, j y v; ñ, y y z; q, k, w y x. Al final hay un repaso de todo el abecedario.',
    tips: [
      'Empieza por las letras de su nombre. Son las que más le importan.',
      'Jueguen a «Veo, veo una cosa que empieza con m» en el bus o en la cocina.',
      'Cuéntale que la h no suena: es la letra callada de hoja y helado.',
    ],
    words: alphabetWords,
    teaches: ['Abecedario', 'Conciencia fonológica'],
    printable: 'abecedario',
  },
  {
    path: '/juegos/silabas/',
    name: 'Sílabas',
    color: 'bg-module-silabas',
    lead: 'En el juego de sílabas, tu hijo ve un dibujo con su palabra a medias y toca la sílaba que falta: va y ca forman vaca, ma y no forman mano. Hay sílabas con 17 consonantes, de la m a la ñ, y la voz lee cada palabra.',
    round: [
      'Volcancito muestra el dibujo y dice: «vaca. Completa la palabra».',
      'Una sílaba ya está puesta. La otra es un espacio con un signo de pregunta.',
      'Tu hijo elige entre tres sílabas. Si no es esa, escucha «Intenta otra vez».',
      'Al completarla, escucha la palabra entera.',
    ],
    practice: [
      'Unir una consonante con cada vocal: ma, me, mi, mo, mu.',
      'Leer palabras de dos sílabas.',
      'Separar una palabra en sílabas al escucharla.',
    ],
    camino:
      'Empieza con m, p, s, l, t y n, y sigue un gran repaso. Después llegan la d, la r y la c, la g y la j, la v y la b, y al final la f, la ch, la ll y la ñ.',
    tips: [
      'Lean las palabras en voz alta aplaudiendo una vez por sílaba: va-ca, ma-no.',
      'Escribe sílabas en papelitos y armen palabras juntos sobre la mesa.',
      'Si una sílaba le cuesta, vuelvan a las vocales con esa consonante antes de seguir.',
    ],
    words: [],
    teaches: ['Sílabas', 'Método silábico', 'Lectura inicial'],
    printable: 'silabas',
    guide: '/guias/metodo-silabico/',
  },
  {
    path: '/juegos/numeros/',
    name: 'Números',
    color: 'bg-module-numeros',
    lead: 'Los juegos de números de Volcancito sirven para contar del 1 al 20 y para sumar y restar hasta 10. Tu hijo cuenta los dibujos que ve en la pantalla y toca el número que corresponde, con la voz que lee cada pregunta.',
    round: [
      'En Números, la voz dice «Cuenta los dibujos y toca el número» y aparecen tres números para elegir.',
      'En Sumas, aparecen dos grupos de dibujos: «3 más 2. ¿Cuántos hay en total?». Los totales van de 2 a 10.',
      'En Restas, los dibujos que se quitan aparecen tachados: «7 menos 3. ¿Cuántos racimos de uvas quedan?».',
      'Las restas llegan por Mi camino o cuando eliges «Practicar» en la zona de padres.',
    ],
    practice: [
      'Contar objetos uno por uno, del 1 al 20.',
      'Reconocer los números escritos.',
      'Sumar y restar hasta 10 viendo las cantidades.',
    ],
    camino:
      'En «A contar» van del 1 al 3, del 4 al 6 y del 7 al 10. En «Trazo y sumo» llegan las sumas hasta 5 y hasta 10. Más adelante vienen las restas hasta 5 y hasta 10, y los números del 11 al 20.',
    tips: [
      'Cuenten en voz alta todo lo que puedan: gradas, platos, mangos en la bolsa.',
      'Para restar, pon cinco frijoles en la mesa, quita dos y pregunta cuántos quedan.',
      'Pídele que te muestre «tres dedos» o «seis dedos». Es contar sin pantalla.',
    ],
    words: [],
    teaches: ['Números del 1 al 20', 'Conteo', 'Sumas hasta 10', 'Restas hasta 10'],
    printable: 'sumas-y-restas',
    guide: '/guias/numeros-sin-pantalla/',
  },
  {
    path: '/juegos/trazar/',
    name: 'Trazar',
    color: 'bg-module-trazar',
    lead: 'En el juego de trazar, tu hijo pasa el dedo por la línea de puntos de una letra o de un número, empezando en el punto rojo. Hay 36 trazos: las 27 letras en minúscula y los números del 1 al 9.',
    round: [
      'La voz dice «Traza la letra a con tu dedo». Debajo se lee «Empieza en el punto rojo y sigue la línea».',
      'Cuando cubre casi todo el trazo, pasa al siguiente.',
      'Si se sale mucho, el botón «Borrar» limpia la letra para empezar de nuevo.',
    ],
    practice: [
      'La forma de cada letra minúscula y de los números.',
      'Dónde empieza cada trazo y hacia dónde va.',
      'El control del dedo antes de tomar el lápiz.',
    ],
    camino:
      'Primero se trazan las vocales y los números del 1 al 9. Luego m, p, s, l, t, n y d, y después el resto de las letras por grupos: c, g y q; b, h y k; f, j y y; r y ñ; v, w, x y z.',
    tips: [
      'Antes del lápiz, tracen letras en el aire, en arena o en un plato con harina.',
      'Fíjate en que empiece en el punto rojo, igual que en la app.',
      'Usa las hojas de trazo para pasar del dedo al lápiz.',
    ],
    words: [],
    teaches: ['Trazo de letras', 'Trazo de números', 'Preescritura'],
    printable: 'trazos',
  },
];

export const gameAt = (path: string) => {
  const game = games.find((item) => item.path === path);
  if (!game) throw new Error(`No game at ${path}`);
  return game;
};

export type Printable = {
  slug: PrintableSlug;
  path: string;
  pdf: string;
  name: string;
  lead: string;
  inside: string[];
  howTo: string[];
  teaches: string[];
  game: string;
};

export const printables: Printable[] = [
  {
    slug: 'vocales',
    path: '/imprimibles/vocales/',
    pdf: '/imprimibles/vocales.pdf',
    name: 'Vocales para imprimir',
    lead: 'Cinco hojas gratis en PDF, una por vocal. Cada hoja tiene la vocal grande, tres dibujos con su palabra y cuatro filas de puntos para trazarla con lápiz. Se descargan sin registrarse y se imprimen en tamaño carta.',
    inside: [
      'La vocal en grande para repasarla con el dedo.',
      'Tres dibujos con su palabra: abeja, araña y avión para la a.',
      'Cuatro filas con la vocal en puntos, con un punto rojo donde empieza el trazo.',
    ],
    howTo: [
      'Imprime una hoja por día, no las cinco juntas.',
      'Primero que diga el nombre de cada dibujo y escuche el sonido del inicio.',
      'Después que repase la letra grande con el dedo y siga con el lápiz.',
    ],
    teaches: ['Vocales', 'Trazo de letras'],
    game: '/juegos/vocales/',
  },
  {
    slug: 'abecedario',
    path: '/imprimibles/abecedario/',
    pdf: '/imprimibles/abecedario.pdf',
    name: 'Abecedario para imprimir',
    lead: 'Veintisiete hojas gratis en PDF, una por letra del abecedario, con la ñ. Cada hoja tiene la letra grande, dos dibujos con su palabra y cuatro filas de puntos para trazarla con lápiz.',
    inside: [
      'Una hoja por letra, de la a a la z, con la ñ.',
      'Dos dibujos por letra: barco y ballena para la b, zapato y zanahoria para la z.',
      'Cuatro filas con la letra en puntos, con un punto rojo donde empieza el trazo.',
    ],
    howTo: [
      'No las imprimas todas: empieza por las letras del nombre de tu hijo.',
      'Que diga el nombre de cada dibujo y escuche con qué sonido empieza.',
      'Pega las hojas que ya trabajó en la pared, como un abecedario propio.',
    ],
    teaches: ['Abecedario', 'Trazo de letras'],
    game: '/juegos/abecedario/',
  },
  {
    slug: 'silabas',
    path: '/imprimibles/silabas/',
    pdf: '/imprimibles/silabas.pdf',
    name: 'Fichas de sílabas',
    lead: 'Diecisiete hojas gratis en PDF con las sílabas de todas las consonantes que enseña Volcancito: ma me mi mo mu, pa pe pi po pu, hasta cha, lla y ña. Cada sílaba tiene una palabra de ejemplo y una línea para escribirla.',
    inside: [
      'Una hoja por consonante: m, p, s, l, t, n, d, r, c, g, j, v, b, f, ch, ll y ñ.',
      'Cada sílaba con su palabra, y la mayoría con dibujo: ma de mano, pe de pera, si de silla.',
      'Una línea para escribir la sílaba debajo de la palabra.',
    ],
    howTo: [
      'Lean juntos la sílaba y la palabra, aplaudiendo una vez por sílaba.',
      'Tapa el dibujo y pregunta qué palabra es.',
      'Recorta las fichas y armen palabras nuevas con dos sílabas.',
    ],
    teaches: ['Sílabas', 'Método silábico'],
    game: '/juegos/silabas/',
  },
  {
    slug: 'trazos',
    path: '/imprimibles/trazos/',
    pdf: '/imprimibles/trazos.pdf',
    name: 'Hojas de trazo de letras y números',
    lead: 'Cuatro hojas gratis en PDF para trazar los números del 1 al 9 y las letras m, p, s, l, t, n, d, b, c y f. Cada trazo empieza en un punto rojo, igual que en el juego de trazar de Volcancito.',
    inside: [
      'Los números del 1 al 5 en una hoja y del 6 al 9 en otra.',
      'Las letras m, p, s, l y t en una hoja, y n, d, b, c y f en otra.',
      'El modelo en grande y cuatro copias en puntos por fila.',
    ],
    howTo: [
      'Usa un lápiz grueso o un crayón para las primeras veces.',
      'Que trace primero el modelo con el dedo, desde el punto rojo.',
      'Plastifica la hoja o métela en una bolsa transparente para usarla con marcador borrable.',
    ],
    teaches: ['Trazo de letras', 'Trazo de números', 'Preescritura'],
    game: '/juegos/trazar/',
  },
  {
    slug: 'oraciones',
    path: '/imprimibles/oraciones/',
    pdf: '/imprimibles/oraciones.pdf',
    name: 'Oraciones para leer y copiar',
    lead: 'Ocho hojas gratis en PDF con 32 oraciones cortas para leer y copiar: «El sol brilla», «Mamá hace gallo pinto rico», «El garrobo toma sol». Cada oración trae un dibujo y una línea para escribirla.',
    inside: [
      'Cuatro oraciones por hoja, las mismas que se leen en Volcancito.',
      'Un dibujo junto a cada oración para entenderla antes de leerla.',
      'Una línea debajo para copiarla con letra propia.',
    ],
    howTo: [
      'Primero que mire el dibujo y diga de qué cree que trata la oración.',
      'Lean la oración juntos, señalando cada palabra con el dedo.',
      'Después que la copie despacio, dejando espacio entre palabras.',
    ],
    teaches: ['Lectura de oraciones', 'Escritura', 'Comprensión lectora'],
    game: '/juegos/',
  },
  {
    slug: 'sumas-y-restas',
    path: '/imprimibles/sumas-y-restas/',
    pdf: '/imprimibles/sumas-y-restas.pdf',
    name: 'Sumas y restas para imprimir',
    lead: 'Cinco hojas gratis en PDF con 15 sumas y 10 restas hasta 10, con dibujos para contar: mangos, limones, estrellas. En las restas, tu hijo tacha los que se van y cuenta los que quedan.',
    inside: [
      'Tres hojas de sumas que empiezan en 1 + 1 y llegan a 5 + 5.',
      'Dos hojas de restas, de 3 − 1 a 10 − 4.',
      'Dibujos para contar en cada ejercicio, así no hace falta saber la cuenta de memoria.',
    ],
    howTo: [
      'Que cuente los dibujos con el dedo antes de escribir el número.',
      'En las restas, que tache con una raya los que se van, no que los borre.',
      'Usa frijoles o tapitas para repetir la misma cuenta sobre la mesa.',
    ],
    teaches: ['Sumas', 'Restas', 'Conteo'],
    game: '/juegos/numeros/',
  },
  {
    slug: 'palabras-de-nicaragua',
    path: '/imprimibles/palabras-de-nicaragua/',
    pdf: '/imprimibles/palabras-de-nicaragua.pdf',
    name: 'Fichas de Nicaragua',
    lead: 'Veinte fichas gratis en PDF para recortar: el guardabarranco, el sacuanjoche, el madroño, el gallo pinto, Ometepe, el Güegüense y más. Cada ficha trae su dibujo y los dos datos que cuenta la app.',
    inside: [
      'Cinco hojas con cuatro fichas cada una.',
      'Animales, plantas, comidas, lugares y tradiciones de Nicaragua.',
      'El nombre en grande y dos datos cortos para leer en voz alta.',
    ],
    howTo: [
      'Recorten las fichas y úsenlas como juego de memoria con dos copias.',
      'Lee un dato y que adivine de qué ficha se trata.',
      'En clase, cada niño puede presentar una ficha a sus compañeros.',
    ],
    teaches: ['Vocabulario', 'Lectura en voz alta', 'Nicaragua'],
    game: '/palabras-de-nicaragua/',
  },
];

export const printableAt = (slug: PrintableSlug) => {
  const printable = printables.find((item) => item.slug === slug);
  if (!printable) throw new Error(`No printable ${slug}`);
  return printable;
};

export const guides = [
  '/guias/como-ensenar-las-vocales/',
  '/guias/metodo-silabico/',
  '/guias/numeros-sin-pantalla/',
] as const;

export const caminoSections = content.path.reduce<{ section: string; names: string[] }[]>(
  (sections, step) => {
    const last = sections.at(-1);
    if (last?.section === step.section) last.names.push(step.name);
    else sections.push({ section: step.section, names: [step.name] });
    return sections;
  },
  [],
);
