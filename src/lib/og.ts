import sharp from 'sharp';
import { artMarkup } from './art';
import { HORIZONTAL_WIDTH, LOGO_COLORS, LOGO_HEIGHT, logoSvg } from './logo';
import { strokesOf } from './printables';
import type { OgCard } from './site';

const WIDTH = 1200;
const HEIGHT = 630;
const LOGO_W = 330;
const LOGO_H = Math.round((LOGO_W * LOGO_HEIGHT) / HORIZONTAL_WIDTH);
const ITEM = 250;

const glyphMarkup = (glyph: string) =>
  `<path d="${strokesOf(glyph)
    .map((stroke) => stroke.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' '))
    .join(
      ' ',
    )}" fill="none" stroke="${LOGO_COLORS.ink}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;

export function ogSvg({ art = [], glyphs = '' }: OgCard) {
  const items = [
    ...[...glyphs].map((glyph) => glyphMarkup(glyph)),
    ...art.map((id) => artMarkup(id, LOGO_COLORS.ink)),
  ].slice(0, 4);
  const gap = (WIDTH - items.length * ITEM) / (items.length + 1);
  const row = items
    .map(
      (markup, index) =>
        `<svg x="${gap + index * (ITEM + gap)}" y="250" width="${ITEM}" height="${ITEM}" viewBox="0 0 100 100" stroke-linejoin="round" stroke-linecap="round">${markup}</svg>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="2" fill="#E9DCC6"/></pattern></defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${LOGO_COLORS.paper}"/><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#d)"/>
  ${logoSvg('horizontal', `x="${(WIDTH - LOGO_W) / 2}" y="70" width="${LOGO_W}" height="${LOGO_H}"`)}
  ${row}
</svg>`;
}

export const ogPng = async (card: OgCard) =>
  new Uint8Array(
    await sharp(Buffer.from(ogSvg(card)))
      .png()
      .toBuffer(),
  );
