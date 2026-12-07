import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import fc from 'fast-check';
import { sitemap } from '../pages/sitemap.xml';
import { CLIPS, CLIP_FORMATS, clipFile } from './clips';
import { faq, legal, parentPoints } from './content';
import { llmsFullTxt, llmsTxt } from './llms';
import { ART } from './art';
import { absoluteUrl, footerColumns, nav, pageAt, pages, site, trailFor } from './site';

const ROOT = process.cwd();
const PAGE_DIR = join(ROOT, 'src/pages');
const CANONICAL_PAGE = /^\/(?:[a-z0-9-]+\/)*(?:#[a-z0-9-]+)?$/;
const STATIC_FILE = /^\/[a-z0-9-]+\.[a-z0-9.]+$/;

const internalHrefs = [
  ...nav.map((item) => item.href),
  ...footerColumns.flatMap((column) => column.links.map((link) => link.href)),
  ...pages.map((page) => page.path),
];

const pageFileFor = (path: string) => {
  const slug = path.replace(/^\/|\/$/g, '');
  return slug === '' ? join(PAGE_DIR, 'index.astro') : join(PAGE_DIR, `${slug}.astro`);
};

const astroPages = (readdirSync(PAGE_DIR, { recursive: true }) as string[])
  .filter((file) => file.endsWith('.astro'))
  .map((file) => file.replaceAll('\\', '/'));

const anchorsOnHome = new Set(
  [...readFileSync(join(PAGE_DIR, 'index.astro'), 'utf8').matchAll(/\bid="([a-z0-9-]+)"/g)].map(
    (match) => match[1],
  ),
);

describe('bug a3d6d02: internal links use trailing-slash URLs', () => {
  it('every internal href is a canonical page path or a static file', () => {
    for (const href of internalHrefs) {
      expect(CANONICAL_PAGE.test(href) || STATIC_FILE.test(href), href).toBe(true);
    }
  });

  it('every internal page href points to an existing page and anchor', () => {
    for (const href of internalHrefs.filter((h) => CANONICAL_PAGE.test(h))) {
      const [path = '/', hash] = href.split('#');
      expect(existsSync(pageFileFor(path)), href).toBe(true);
      if (hash) expect(anchorsOnHome.has(hash), href).toBe(true);
    }
  });

  it('every static-file href is served by an endpoint or public/', () => {
    for (const href of internalHrefs.filter((h) => STATIC_FILE.test(h))) {
      const name = href.slice(1);
      expect(
        existsSync(join(PAGE_DIR, `${name}.ts`)) || existsSync(join(ROOT, 'public', name)),
      ).toBe(true);
    }
  });

  it('lists each canonical page in the sitemap without assigning a build date', () => {
    const xml = sitemap();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    expect(locs).toEqual(pages.map((page) => absoluteUrl(page.path)));
    expect(new Set(locs).size).toBe(locs.length);
    for (const loc of locs) {
      expect(loc.startsWith(`${site.url}/`)).toBe(true);
      expect(loc.endsWith('/')).toBe(true);
    }
    expect(xml).not.toContain('<lastmod>');
  });

  it('absoluteUrl keeps the trailing slash of any canonical path', () => {
    const segment = fc.stringMatching(/^[a-z0-9-]{1,12}$/);
    fc.assert(
      fc.property(fc.array(segment, { maxLength: 4 }), (segments) => {
        const path = `/${segments.map((s) => `${s}/`).join('')}`;
        const url = absoluteUrl(path);
        expect(url).toBe(`${site.url}${path}`);
        expect(url.endsWith('/')).toBe(true);
      }),
    );
  });
});

describe('invariant: one list of public pages', () => {
  it('the page list matches the routable .astro pages, minus 404', () => {
    const routable = astroPages
      .filter((file) => file !== '404.astro')
      .map((file) => (file === 'index.astro' ? '/' : `/${file.replace('.astro', '')}/`))
      .sort();
    expect([...pages.map((page) => page.path)].sort()).toEqual(routable);
  });

  it('every page with its own title fits the search snippet limits', () => {
    for (const page of pages.filter((item) => item.title)) {
      expect(`${page.title} · ${site.name}`.length, page.path).toBeLessThanOrEqual(60);
      expect(page.description?.length ?? 0, page.path).toBeGreaterThan(70);
      expect(page.description?.length ?? 0, page.path).toBeLessThanOrEqual(155);
    }
  });

  it('every nested page sits under a parent page with a breadcrumb name', () => {
    for (const page of pages.filter((item) => item.path.split('/').length > 3)) {
      const parent = page.path.replace(/[^/]+\/$/, '');
      expect(pageAt(parent)?.crumb, page.path).toBeTruthy();
      expect(trailFor(page.path).map((crumb) => crumb.path)).toEqual([parent, page.path]);
    }
  });

  it('every social image draws art the app ships', () => {
    for (const page of pages) {
      for (const id of page.og?.art ?? []) expect(ART[id], `${page.path} ${id}`).toBeDefined();
    }
  });

  it('llms.txt links every public page', () => {
    for (const page of pages) expect(llmsTxt()).toContain(`(${absoluteUrl(page.path)})`);
  });
});

describe('bug 6dae313: the parents area is called «Zona de padres»', () => {
  const corpus = [
    site.title,
    site.description,
    ...faq.flatMap((item) => [item.q, item.a]),
    ...parentPoints.flatMap((point) => [point.title, point.body]),
    legal.terms.html,
    legal.privacy.html,
    ...legal.privacy.summary,
    llmsFullTxt(),
    ...astroPages.map((file) => readFileSync(join(PAGE_DIR, file), 'utf8')),
  ];

  it('no visible text says «papás»', () => {
    for (const text of corpus) expect(text).not.toMatch(/papás/i);
  });
});

describe('invariant: every clip ships in every format', () => {
  it('each clip id has a webm, an mp4 and a webp poster in public/', () => {
    for (const clip of CLIPS) {
      for (const format of CLIP_FORMATS) {
        expect(existsSync(join(ROOT, 'public', clipFile(clip, format))), `${clip}.${format}`).toBe(
          true,
        );
      }
    }
  });
});

it('describes the adult sign-in in the FAQ, privacy policy and terms', () => {
  const account = faq.find(({ q }) => q === '¿Mi hijo necesita su propio correo?');
  for (const text of [account?.a, legal.terms.html, legal.privacy.html]) {
    expect(text).toContain('Apple o Google');
  }
  expect(legal.privacy.html).not.toContain('contraseña (guardada cifrada)');
});

describe('bug: llms.txt showed «TÃº» because it was served without a charset', () => {
  it('every .txt endpoint has a UTF-8 Content-Type rule in public/_headers', () => {
    const headers = readFileSync(join(ROOT, 'public/_headers'), 'utf8');
    const endpoints = readdirSync(PAGE_DIR)
      .filter((file) => file.endsWith('.txt.ts'))
      .map((file) => `/${file.replace(/\.ts$/, '')}`);
    expect(endpoints.length).toBeGreaterThan(0);
    for (const path of endpoints) {
      expect(headers, path).toMatch(
        new RegExp(
          `^${path.replace('.', '\\.')}\\n {2}Content-Type: text/plain; charset=utf-8$`,
          'm',
        ),
      );
    }
  });
});
