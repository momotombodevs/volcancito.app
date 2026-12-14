import worker from './index';

const errorPage = '<h1>Esta página se quedó dormida</h1>';

it.each([
  ['GET', '/404'],
  ['GET', '/404/'],
  ['GET', '/404.html?origen=ayuda'],
  ['HEAD', '/404'],
])('%s %s serves the error document with HTTP 404', async (method, path) => {
  const request = new Request(new URL(path, 'https://volcancito.app'), { method });
  const response = await worker.fetch(request, {
    ASSETS: {
      async fetch(assetRequest) {
        const url = new URL(assetRequest.url);
        if (url.pathname !== '/404') return Response.redirect(new URL('/404', url), 307);
        return new Response(assetRequest.method === 'HEAD' ? null : errorPage, {
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      },
    },
  });

  expect(response.status).toBe(404);
  expect(response.headers.get('Content-Type')).toBe('text/html; charset=utf-8');
  expect(await response.text()).toBe(method === 'HEAD' ? '' : errorPage);
});

describe('/app, the link printed on QR codes', () => {
  const assets = { fetch: () => Promise.reject(new Error('/app never reaches the assets')) };
  const open = (path: string, userAgent: string) =>
    worker.fetch(
      new Request(new URL(path, 'https://volcancito.app'), {
        headers: { 'User-Agent': userAgent },
      }),
      { ASSETS: assets },
    );

  it('sends an iPhone to the App Store without caching the answer', async () => {
    const response = await open(
      '/app?c=imprimible-vocales',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1)',
    );
    expect(response.status).toBe(302);
    expect(response.headers.get('Location')).toBe(
      'https://apps.apple.com/app/volcancito/id6839492952',
    );
    expect(response.headers.get('Cache-Control')).toBe('no-store');
  });

  it('sends an Android phone to Play with the sheet as campaign', async () => {
    const response = await open('/app/?c=imprimible-silabas', 'Mozilla/5.0 (Linux; Android 14)');
    const referrer = new URL(response.headers.get('Location')!).searchParams.get('referrer');
    expect(new URLSearchParams(referrer!).get('utm_campaign')).toBe('imprimible-silabas');
  });
});
