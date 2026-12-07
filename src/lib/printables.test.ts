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
    'every %s sheet points families to the Play listing with its own campaign',
    (slug, sheets) => {
      expect(sheets.length).toBeGreaterThan(0);
      for (const sheet of sheets) {
        expect(ops(sheet, 'text').map((op) => op.text)).toContain(FOOTER_TEXT);
        const [qr] = ops(sheet, 'qr');
        const listing = new URL(qr!.url);
        expect(listing.searchParams.get('id')).toBe('dev.momotombo.app.volcancito');
        const referrer = new URLSearchParams(listing.searchParams.get('referrer')!);
        expect(referrer.get('utm_campaign')).toBe(`imprimible-${slug}`);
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

describe('renderPdf', () => {
  it('writes one PDF page per sheet', async () => {
    const sheets = printableSheets.vocales;
    const pdf = Buffer.from(await renderPdf(sheets, 'Vocales para imprimir · Volcancito'));
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.toString('latin1').match(/\/Type \/Page\b/g)).toHaveLength(sheets.length);
  });
});
