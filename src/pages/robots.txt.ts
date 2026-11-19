import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';

// Rendered per request so the preview password (SITE_PASSWORD) can switch the
// site to "do not index" without a rebuild.
export const prerender = false;

// Search engines and AI assistants are explicitly welcome: being cited by
// ChatGPT, Perplexity, Gemini and Claude is part of the growth strategy.
export const GET: APIRoute = ({ site }) => {
  let previewMode = false;
  try {
    previewMode = Boolean(getSecret('SITE_PASSWORD'));
  } catch {
    previewMode = false;
  }

  // Private preview: keep the whole site out of search results.
  if (previewMode) {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const sitemap = new URL('/sitemap-index.xml', site).toString();
  const body = `User-agent: *
Allow: /
Disallow: /keystatic
Disallow: /api/
Disallow: /thank-you

# AI search & assistants
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${sitemap}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
