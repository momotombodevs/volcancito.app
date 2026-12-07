import artJson from '../generated/art.json';
import paletteJson from '../generated/palette.json';

type ArtShape =
  | { kind: 'circle'; cx: number; cy: number; r: number; fill: string; stroke: number }
  | { kind: 'oval'; cx: number; cy: number; rx: number; ry: number; fill: string; stroke: number }
  | {
      kind: 'rect';
      x: number;
      y: number;
      w: number;
      h: number;
      r: number;
      fill: string;
      stroke: number;
    }
  | { kind: 'path'; d: string; fill: string; stroke: number };

export const ART = artJson as Record<string, ArtShape[]>;
const PALETTE = paletteJson as Record<string, string>;

export function paint(fill: string) {
  return fill === 'none' ? 'none' : (PALETTE[fill] ?? fill);
}

function element(shape: ArtShape) {
  switch (shape.kind) {
    case 'circle':
      return `<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}"`;
    case 'oval':
      return `<ellipse cx="${shape.cx}" cy="${shape.cy}" rx="${shape.rx}" ry="${shape.ry}"`;
    case 'rect':
      return `<rect x="${shape.x}" y="${shape.y}" width="${shape.w}" height="${shape.h}" rx="${shape.r}"`;
    case 'path':
      return `<path d="${shape.d}"`;
  }
}

export function artMarkup(id: string, ink = 'var(--color-ink)') {
  return (ART[id] ?? [])
    .map((shape) => {
      const line =
        shape.stroke > 0 ? `stroke="${ink}" stroke-width="${shape.stroke}"` : 'stroke="none"';
      return `${element(shape)} fill="${paint(shape.fill)}" ${line}/>`;
    })
    .join('');
}
