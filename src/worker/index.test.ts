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
