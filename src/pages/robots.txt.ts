import type { APIRoute } from 'astro';

// Search engines and AI assistants are explicitly welcome: being cited by
// ChatGPT, Perplexity, Gemini and Claude is part of the growth strategy.
// While the preview password is set, scripts/preview-guard.mjs replaces this
// response with "Disallow: /" so the unfinished site stays out of search.
export const GET: APIRoute = ({ site }) => {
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
