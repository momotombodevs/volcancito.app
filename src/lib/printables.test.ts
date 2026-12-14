import { ART } from './art';
import { printables } from './learn';
import { renderPdf } from './pdf';
import { FOOTER_TEXT, PAGE, printableSheets, strokesOf, type Op } from './printables';

const entries = Object.entries(printableSheets);
const ops = <K extends Op['kind']>(sheet: Op[], kind: K) =>
  sheet.filter((op): op is Extract<Op, { kind: K }> => op.kind === kind);

describe('printable sheets', () => {
  it('has a page and a PDF for every printable, and nothing else', () => {
    expect(printables.map((item) => item.slug).sort()).toEqual(Object.keys(printableSheets).sort());
  });

  it.each(entries)(
    'every %s sheet has a QR to /app, which picks the store for each phone',
    (slug, sheets) => {
      expect(sheets.length).toBeGreaterThan(0);
      for (const sheet of sheets) {
        expect(ops(sheet, 'text').map((op) => op.text)).toContain(FOOTER_TEXT);
        const [qr] = ops(sheet, 'qr');
        expect(qr!.url).toBe(`https://volcancito.app/app?c=imprimible-${slug}`);
      }
    },
  );

  it.each(entries)(
    'the %s sheets only draw letters, numbers and art the app ships',
    (_, sheets) => {
      for (const sheet of sheets) {
        for (const op of ops(sheet, 'trace')) expect(strokesOf(op.glyph), op.glyph).not.toEqual([]);
        for (const op of ops(sheet, 'art')) expect(ART[op.id], op.id).toBeDefined();
      }
    },
  );

  it.each(entries)('the %s sheets stay inside the letter-size page', (_, sheets) => {
    for (const sheet of sheets) {
      for (const op of sheet) {
        expect(op.x, JSON.stringify(op)).toBeGreaterThanOrEqual(0);
        expect(op.y, JSON.stringify(op)).toBeGreaterThanOrEqual(0);
        expect(op.y, JSON.stringify(op)).toBeLessThanOrEqual(PAGE.height);
      }
    }
  });
});

const texts = (sheets: Op[][]) =>
  sheets.flatMap((sheet) => ops(sheet, 'text').map((op) => op.text));
const titles = (sheets: Op[][]) => sheets.map((sheet) => ops(sheet, 'text')[0]!.text);

describe('what each printable covers', () => {
  it('has one sheet per letter of the alphabet, ñ included, each with two drawings', () => {
    expect(titles(printableSheets.abecedario)).toHaveLength(27);
    expect(titles(printableSheets.abecedario)).toContain('La letra ñ');
    for (const sheet of printableSheets.abecedario) expect(ops(sheet, 'art')).toHaveLength(2);
  });

  it('has one syllable sheet per consonant the app teaches', () => {
    expect(titles(printableSheets.silabas)).toEqual(
      ['m', 'p', 's', 'l', 't', 'n', 'd', 'r', 'c', 'g', 'j', 'v', 'b', 'f', 'ch', 'll', 'ñ'].map(
        (consonant) => `Sílabas con ${consonant}`,
      ),
    );
    expect(texts(printableSheets.silabas)).toContain('cha de chancho');
  });

  it('prints the sentences of the app', () => {
    const lines = texts(printableSheets.oraciones).join(' ');
    for (const sentence of ['El sol brilla.', 'El reloj hace tic tac.'])
      expect(lines).toContain(sentence);
  });

  it('draws as many things as each exercise counts, with results from 0 to 10', () => {
    const sheets = printableSheets['sumas-y-restas'];
    const exercises = texts(sheets).flatMap((text) => {
      const match = /^(\d+) ([+-]) (\d+) = ___$/.exec(text);
      return match ? [{ a: Number(match[1]), sign: match[2], b: Number(match[3]) }] : [];
    });
    expect(exercises.filter((item) => item.sign === '+').length).toBeGreaterThanOrEqual(10);
    expect(exercises.filter((item) => item.sign === '-').length).toBeGreaterThanOrEqual(10);
    for (const { a, sign, b } of exercises) {
      const result = sign === '+' ? a + b : a - b;
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(10);
    }
    const drawn = sheets.reduce((total, sheet) => total + ops(sheet, 'art').length, 0);
    const counted = exercises.reduce(
      (total, { a, sign, b }) => total + (sign === '+' ? a + b : a),
      0,
    );
    expect(drawn).toBe(counted);
  });
});

describe('renderPdf', () => {
  it('writes one PDF page per sheet', async () => {
    const sheets = printableSheets.vocales;
    const pdf = Buffer.from(await renderPdf(sheets, 'Vocales para imprimir · Volcancito'));
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.toString('latin1').match(/\/Type \/Page\b/g)).toHaveLength(sheets.length);
  });
});
