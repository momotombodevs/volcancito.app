import { cacheControlFor } from './cache';
import { canonicalRedirect } from './redirect';
import { storeFor } from '../lib/stores';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const notFoundPaths = new Set(['/404', '/404/', '/404.html']);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const location = canonicalRedirect(url);
    if (location) return Response.redirect(location, 301);

    if (url.pathname === '/app' || url.pathname === '/app/') {
      const store = storeFor(request.headers.get('User-Agent'), url.searchParams.get('c') ?? 'qr');
      return new Response(null, {
        status: 302,
        headers: { Location: store, 'Cache-Control': 'no-store' },
      });
    }

    if (
      notFoundPaths.has(url.pathname) &&
      (request.method === 'GET' || request.method === 'HEAD')
    ) {
      // The assets binding serves 404.html at /404 as a successful static file.
      const assetRequest = new Request(new URL('/404', url), { method: request.method });
      const page = await env.ASSETS.fetch(assetRequest);
      if (page.status !== 200) return page;
      return new Response(page.body, {
        status: 404,
        statusText: 'Not Found',
        headers: page.headers,
      });
    }

    const response = await env.ASSETS.fetch(request);
    const cacheControl = cacheControlFor(url.pathname);
    if (!cacheControl || !response.ok) return response;

    const headers = new Headers(response.headers);
    headers.set('Cache-Control', cacheControl);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
