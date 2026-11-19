import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mirrors keystatic.config.ts. Keystatic may write empty optional values as
// '' or null, so optional fields accept both.
const optionalText = z.string().nullish().transform((v) => v || undefined);

// Treat a missing/null object as empty so pages can read its fields directly.
const objectOrEmpty = <T extends z.ZodObject>(schema: T) => z.preprocess((v) => v ?? {}, schema);

const seo = objectOrEmpty(z.object({ title: optionalText, description: optionalText }));

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      sector: z.enum(['residential', 'duplex-townhouses', 'childcare', 'interiors']),
      suburb: z.string(),
      year: z.number().int(),
      status: z.enum(['completed', 'under-construction', 'approved', 'in-design']).default('completed'),
      summary: z.string(),
      heroImage: image(),
      heroAlt: z.string(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: optionalText,
            wide: z.boolean().default(false),
          })
        )
        .default([]),
      services: z.array(z.string()).default([]),
      facts: objectOrEmpty(
        z.object({
          siteArea: optionalText,
          floorArea: optionalText,
          approval: optionalText,
          places: optionalText,
          builder: optionalText,
          photographer: optionalText,
        })
      ),
      testimonial: z
        .object({ quote: optionalText, name: optionalText })
        .nullish()
        .transform((v) => (v?.quote ? v : undefined)),
      featured: z.boolean().default(false),
      order: z.number().nullish().transform((v) => v ?? 100),
      draft: z.boolean().default(false),
      seo,
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      publishedDate: z.coerce.date(),
      updatedDate: z.coerce.date().nullish().transform((v) => v ?? undefined),
      category: z.enum(['residential', 'duplex-townhouses', 'childcare', 'interiors', 'planning', 'design', 'news']),
      excerpt: z.string(),
      coverImage: image(),
      coverAlt: z.string(),
      author: z.string().nullish().transform((v) => v || 'Nirva Designs'),
      faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
      draft: z.boolean().default(false),
      seo,
    }),
});

export const collections = { projects, posts };
