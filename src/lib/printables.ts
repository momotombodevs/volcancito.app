import content from '../generated/content.json';
import { ART } from './art';
import { availableStores, installUrl } from './stores';

export const PAGE = { width: 612, height: 792, margin: 40 } as const;
export const INK = '#182D45';
export const MUTED = '#455A70';
export const RULE = '#A9C6DD';
export const START_DOT = '#E05F51';

export type Font = 'school' | 'body' | 'bold';

export type Op =
  | {
      kind: 'text';
      x: number;
      y: number;
      size: number;
      text: string;
      font: Font;
      align?: 'left' | 'center';
      color?: string;
    }
  | { kind: 'art'; id: string; x: number; y: number; size: number }
  | { kind: 'trace'; glyph: string; x: number; y: number; size: number; dashed: boolean }
  | { kind: 'rule'; x: number; y: number; width: number; dashed?: boolean }
  | { kind: 'card'; x: number; y: number; width: number; height: number }
  | { kind: 'qr'; x: number; y: number; size: number; url: string };

export type Sheet = Op[];

type Traces = Record<string, number[][][]>;
const traces = content.traces as unknown as Traces;

export const FOOTER_TEXT = 'Sigue practicando en Volcancito, gratis en Google Play y el App Store.';

export const artFor = (word: string) => {
  const id = word
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
  return id in ART ? id : null;
};

export function wrap(text: string, maxChars: number) {
  const lines: string[] = [];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= maxChars)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

const playListing = availableStores.find((store) => store.id === 'googlePlay');

function footer(slug: string): Op[] {
  const { width, height, margin } = PAGE;
  const top = height - margin - 64;
  const ops: Op[] = [
    { kind: 'rule', x: margin, y: top - 12, width: width - margin * 2 },
    { kind: 'text', x: margin, y: top + 26, size: 13, text: FOOTER_TEXT, font: 'bold' },
    {
      kind: 'text',
      x: margin,
      y: top + 46,
      size: 10,
      text: 'Escanea el código o busca «Volcancito» en Google Play o el App Store · volcancito.app',
      font: 'body',
      color: MUTED,
    },
  ];
  if (playListing) {
    ops.push({
      kind: 'qr',
      x: width - margin - 64,
      y: top,
      size: 64,
      url: installUrl(playListing, `imprimible-${slug}`),
    });
  }
  return ops;
}

function header(title: string, hint: string, withName = true): Op[] {
  const { margin } = PAGE;
  const ops: Op[] = [
    { kind: 'text', x: margin, y: margin + 34, size: 34, text: title, font: 'school' },
    { kind: 'text', x: margin, y: margin + 58, size: 12, text: hint, font: 'body', color: MUTED },
  ];
  if (withName) {
    ops.push({
      kind: 'text',
      x: PAGE.width - margin - 170,
      y: margin + 14,
      size: 10,
      text: 'Nombre: ____________________',
      font: 'body',
      color: MUTED,
    });
  }
  return ops;
}

function traceRow(glyph: string, y: number, size: number, copies: number): Op[] {
  const { margin, width } = PAGE;
  const ops: Op[] = [
    { kind: 'rule', x: margin, y: y + size * 0.2, width: width - margin * 2, dashed: true },
    { kind: 'rule', x: margin, y: y + size * 0.4, width: width - margin * 2, dashed: true },
    { kind: 'rule', x: margin, y: y + size * 0.8, width: width - margin * 2 },
  ];
  const step = (width - margin * 2) / copies;
  for (let index = 0; index < copies; index++) {
    ops.push({ kind: 'trace', glyph, x: margin + index * step, y, size, dashed: index > 0 });
  }
  return ops;
}

function vowelSheet(vowel: string): Sheet {
  const words = (content.vowels as Record<string, { word: string; art: string }[]>)[vowel] ?? [];
  const ops: Op[] = [
    ...header(
      `La vocal ${vowel}`,
      'Repasa la letra con el dedo. Después, con un lápiz, sigue los puntos.',
    ),
    { kind: 'trace', glyph: vowel, x: PAGE.margin - 10, y: 104, size: 190, dashed: false },
  ];
  words.forEach((item, index) => {
    const x = 230 + index * 118;
    ops.push(
      { kind: 'card', x, y: 130, width: 106, height: 132 },
      { kind: 'art', id: item.art, x: x + 13, y: 138, size: 80 },
      {
        kind: 'text',
        x: x + 53,
        y: 246,
        size: 18,
        text: item.word,
        font: 'school',
        align: 'center',
      },
    );
  });
  for (let row = 0; row < 4; row++) ops.push(...traceRow(vowel, 300 + row * 92, 90, 6));
  return [...ops, ...footer('vocales')];
}

function syllableSheet(consonant: string): Sheet {
  const examples = content.syllables.examples as Record<string, string>;
  const ops: Op[] = [
    ...header(
      `Sílabas con ${consonant}`,
      'Lee cada sílaba en voz alta y di la palabra. Después, escríbela en la línea.',
    ),
  ];
  ['a', 'e', 'i', 'o', 'u'].forEach((vowel, index) => {
    const syllable = `${consonant}${vowel}`;
    const word = examples[syllable] ?? '';
    const y = 116 + index * 112;
    const art = artFor(word);
    ops.push(
      { kind: 'card', x: PAGE.margin, y, width: PAGE.width - PAGE.margin * 2, height: 100 },
      { kind: 'text', x: PAGE.margin + 20, y: y + 64, size: 46, text: syllable, font: 'school' },
      { kind: 'text', x: PAGE.margin + 150, y: y + 44, size: 22, text: word, font: 'school' },
      {
        kind: 'text',
        x: PAGE.margin + 150,
        y: y + 66,
        size: 11,
        text: `${syllable} de ${word}`,
        font: 'body',
        color: MUTED,
      },
      { kind: 'rule', x: PAGE.margin + 290, y: y + 70, width: 120 },
    );
    if (art)
      ops.push({ kind: 'art', id: art, x: PAGE.width - PAGE.margin - 96, y: y + 6, size: 88 });
  });
  return [...ops, ...footer('silabas')];
}

function tracingSheet(title: string, glyphs: string[]): Sheet {
  const ops: Op[] = [...header(title, 'Empieza en el punto rojo y sigue la línea de puntos.')];
  glyphs.forEach((glyph, index) => ops.push(...traceRow(glyph, 104 + index * 112, 100, 5)));
  return [...ops, ...footer('trazos')];
}

type Card = { name: string; art: string; tag?: string; facts: string[] };

function nicaraguaSheet(cards: Card[], page: number, total: number): Sheet {
  const ops: Op[] = [
    ...header(
      'Fichas de Nicaragua',
      `Recorta las fichas y léanlas juntos. Hoja ${page} de ${total}.`,
      false,
    ),
  ];
  cards.forEach((card, index) => {
    const x = PAGE.margin + (index % 2) * 270;
    const y = 112 + Math.floor(index / 2) * 280;
    ops.push(
      { kind: 'card', x, y, width: 262, height: 268 },
      { kind: 'art', id: card.art, x: x + 71, y: y + 10, size: 120 },
      {
        kind: 'text',
        x: x + 131,
        y: y + 158,
        size: 24,
        text: card.name,
        font: 'school',
        align: 'center',
      },
    );
    let line = y + 178;
    if (card.tag) {
      ops.push({
        kind: 'text',
        x: x + 131,
        y: line,
        size: 11,
        text: card.tag,
        font: 'bold',
        align: 'center',
        color: MUTED,
      });
      line += 18;
    }
    for (const fact of card.facts) {
      for (const text of wrap(fact, 40)) {
        ops.push({
          kind: 'text',
          x: x + 131,
          y: line,
          size: 11,
          text,
          font: 'body',
          align: 'center',
        });
        line += 14;
      }
      line += 4;
    }
  });
  return [...ops, ...footer('palabras-de-nicaragua')];
}

const nicaraguaCards = content.nicaragua as Card[];
const chunks = <T>(items: T[], size: number) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );

export type PrintableSlug = 'vocales' | 'silabas' | 'trazos' | 'palabras-de-nicaragua';

export const printableSheets: Record<PrintableSlug, Sheet[]> = {
  vocales: ['a', 'e', 'i', 'o', 'u'].map(vowelSheet),
  silabas: ['m', 'p', 's', 'l', 't'].map(syllableSheet),
  trazos: [
    tracingSheet('Traza los números', ['1', '2', '3', '4', '5']),
    tracingSheet('Traza los números', ['6', '7', '8', '9']),
    tracingSheet('Traza las letras', ['m', 'p', 's', 'l', 't']),
    tracingSheet('Traza las letras', ['n', 'd', 'b', 'c', 'f']),
  ],
  'palabras-de-nicaragua': chunks(nicaraguaCards, 4).map((cards, index, all) =>
    nicaraguaSheet(cards, index + 1, all.length),
  ),
};

export const strokesOf = (glyph: string) => traces[glyph] ?? [];
