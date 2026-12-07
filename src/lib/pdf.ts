import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import PDFDocument from 'pdfkit';
import { encode } from 'uqr';
import { ART, paint } from './art';
import {
  INK,
  PAGE,
  RULE,
  START_DOT,
  strokesOf,
  type Font,
  type Op,
  type Sheet,
} from './printables';

const FONT_FILES: Record<Font, string> = {
  school: 'Andika_700Bold',
  body: 'Lexend_400Regular',
  bold: 'Lexend_700Bold',
};

function drawArt(doc: PDFKit.PDFDocument, id: string, x: number, y: number, size: number) {
  doc
    .save()
    .translate(x, y)
    .scale(size / 100)
    .lineJoin('round')
    .lineCap('round');
  for (const shape of ART[id] ?? []) {
    if (shape.kind === 'circle') doc.circle(shape.cx, shape.cy, shape.r);
    else if (shape.kind === 'oval') doc.ellipse(shape.cx, shape.cy, shape.rx, shape.ry);
    else if (shape.kind === 'rect') doc.roundedRect(shape.x, shape.y, shape.w, shape.h, shape.r);
    else doc.path(shape.d);
    const fill = paint(shape.fill);
    if (shape.stroke > 0) doc.lineWidth(shape.stroke);
    if (fill === 'none' && shape.stroke > 0) doc.stroke(INK);
    else if (shape.stroke > 0) doc.fillAndStroke(fill, INK);
    else doc.fill(fill);
  }
  doc.restore();
}

function drawTrace(doc: PDFKit.PDFDocument, op: Extract<Op, { kind: 'trace' }>) {
  const scale = op.size / 100;
  doc.save().translate(op.x, op.y).scale(scale).lineJoin('round').lineCap('round');
  for (const stroke of strokesOf(op.glyph)) {
    const [first, ...rest] = stroke;
    if (!first) continue;
    doc.moveTo(first[0]!, first[1]!);
    for (const [px, py] of rest) doc.lineTo(px!, py!);
    if (op.dashed)
      doc
        .lineWidth(2.4 / scale)
        .dash(3 / scale, { space: 4 / scale })
        .stroke(INK)
        .undash();
    else doc.lineWidth(9).stroke(INK);
    if (op.dashed) doc.circle(first[0]!, first[1]!, 3.2 / scale).fill(START_DOT);
  }
  doc.restore();
}

function drawQr(doc: PDFKit.PDFDocument, op: Extract<Op, { kind: 'qr' }>) {
  const { data, size } = encode(op.url, { border: 1 });
  const cell = op.size / size;
  data.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) doc.rect(op.x + x * cell, op.y + y * cell, cell, cell);
    }),
  );
  doc.fill(INK);
}

function draw(doc: PDFKit.PDFDocument, op: Op) {
  switch (op.kind) {
    case 'text':
      doc
        .font(op.font)
        .fontSize(op.size)
        .fillColor(op.color ?? INK)
        .text(op.text, op.align === 'center' ? op.x - 150 : op.x, op.y, {
          baseline: 'alphabetic',
          lineBreak: false,
          ...(op.align === 'center' && { width: 300, align: 'center' }),
        });
      return;
    case 'art':
      return drawArt(doc, op.id, op.x, op.y, op.size);
    case 'trace':
      return drawTrace(doc, op);
    case 'rule':
      doc
        .save()
        .moveTo(op.x, op.y)
        .lineTo(op.x + op.width, op.y)
        .lineWidth(0.8);
      if (op.dashed) doc.dash(3, { space: 3 });
      doc.stroke(RULE).restore();
      return;
    case 'card':
      doc.roundedRect(op.x, op.y, op.width, op.height, 14).lineWidth(1.2).stroke(RULE);
      return;
    case 'qr':
      return drawQr(doc, op);
  }
}

export function renderPdf(sheets: Sheet[], title: string): Promise<Uint8Array<ArrayBuffer>> {
  const doc = new PDFDocument({
    size: [PAGE.width, PAGE.height],
    margin: 0,
    autoFirstPage: false,
    info: { Title: title, Author: 'Momotombo Devs', Subject: 'Volcancito' },
    lang: 'es',
  });
  for (const [font, file] of Object.entries(FONT_FILES)) {
    doc.registerFont(
      font,
      readFileSync(join(process.cwd(), 'src/assets/fonts/pdf', `${file}.ttf`)),
    );
  }
  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Uint8Array<ArrayBuffer>>((resolve) =>
    doc.on('end', () => resolve(new Uint8Array(Buffer.concat(chunks)))),
  );
  for (const sheet of sheets) {
    doc.addPage();
    for (const op of sheet) draw(doc, op);
  }
  doc.end();
  return done;
}
