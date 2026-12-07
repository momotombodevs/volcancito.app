import type { APIRoute, GetStaticPaths } from 'astro';
import { printables } from '../../lib/learn';
import { renderPdf } from '../../lib/pdf';
import { printableSheets, type PrintableSlug } from '../../lib/printables';

export const getStaticPaths = (() =>
  printables.map((printable) => ({
    params: { slug: printable.slug },
    props: { slug: printable.slug, title: `${printable.name} · Volcancito` },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ slug: PrintableSlug; title: string }> = async ({ props }) =>
  new Response(await renderPdf(printableSheets[props.slug], props.title), {
    headers: { 'Content-Type': 'application/pdf' },
  });
