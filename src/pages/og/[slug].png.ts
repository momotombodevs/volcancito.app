import type { APIRoute, GetStaticPaths } from 'astro';
import { ogPng } from '../../lib/og';
import { ogSlug, pages, type OgCard } from '../../lib/site';

export const getStaticPaths = (() =>
  pages.flatMap((page) =>
    page.og ? [{ params: { slug: ogSlug(page.path) }, props: { card: page.og } }] : [],
  )) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: OgCard }> = async ({ props }) =>
  new Response(await ogPng(props.card), { headers: { 'Content-Type': 'image/png' } });
