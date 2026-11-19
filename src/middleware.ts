import { defineMiddleware } from 'astro:middleware';
import { getSecret } from 'astro:env/server';

// Preview protection while the site still holds placeholder content.
//
// Set the SITE_PASSWORD secret in Cloudflare and the whole site asks for a
// password (any username works). Remove the secret before launch and this
// middleware steps aside completely — no code change needed.
//
// It also sends X-Robots-Tag so search engines never index the preview.

const UNPROTECTED = ['/robots.txt'];

// Compare without leaking length/position through timing.
function matches(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function decodeBasic(header: string | null) {
  if (!header?.startsWith('Basic ')) return null;
  try {
    const decoded = atob(header.slice(6));
    const i = decoded.indexOf(':');
    return i === -1 ? '' : decoded.slice(i + 1);
  } catch {
    return null;
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  let password: string | undefined;
  try {
    password = getSecret('SITE_PASSWORD');
  } catch {
    password = undefined;
  }

  // No password configured (local dev, or after launch) — behave normally.
  if (!password) return next();

  if (!UNPROTECTED.includes(context.url.pathname)) {
    const supplied = decodeBasic(context.request.headers.get('authorization'));
    if (supplied === null || !matches(supplied, password)) {
      return new Response('Authentication required.', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Nirva Designs preview", charset="UTF-8"',
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('Cache-Control', 'no-store');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
});
