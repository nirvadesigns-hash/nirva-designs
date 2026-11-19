import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { getProjects, getPosts } from '../lib/content';
import { sectorLabel } from '../data/site';

// /llms.txt — a plain-text summary of the business for AI assistants
// (ChatGPT, Claude, Perplexity, Gemini). Regenerated on every build.
export const GET: APIRoute = async () => {
  const u = (p: string) => new URL(p, site.url).toString();
  const projects = await getProjects();
  const posts = await getPosts();
  const a = site.address;

  const body = `# ${site.name}

> ${site.description}

- Location: ${a.street}, ${a.suburb} ${a.state} ${a.postcode}, Australia
- Phone: ${site.phone}
- Email: ${site.email}
- Areas served: ${site.areasServed.join(', ')}
${site.credentials.map((c) => `- ${c}`).join('\n')}

## Services

${services.map((s) => `- [${s.name}](${u(`/${s.slug}`)}): ${s.intro}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.data.title}](${u(`/projects/${p.id}`)}): ${sectorLabel(p.data.sector)}, ${p.data.suburb}, ${p.data.year}. ${p.data.summary}`).join('\n')}

## Journal

${posts.map((p) => `- [${p.data.title}](${u(`/journal/${p.id}`)}): ${p.data.excerpt}`).join('\n')}

## Frequently asked questions

${services
  .flatMap((s) => s.faqs)
  .map((f) => `### ${f.question}\n${f.answer}`)
  .join('\n\n')}

## Contact

- [Start a project / free consultation](${u('/contact')})
- [About the studio](${u('/studio')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
