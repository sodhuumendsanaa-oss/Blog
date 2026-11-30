import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string().default('Big Tech'),
      tags: z.array(z.string()).default([]),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      readingTime: z.string().optional(),
      draft: z.boolean().default(false),
      /** Structured 1-2 sentence takeaway used as summary & input for Remotion/Manim Reels */
      keyTakeaway: z.string().optional(),
      /** Curiosity-driven Mongolian title/hook for your Facebook Reel promotion */
      facebookHook: z.string().optional(),
      /** Primary sources & citations automatically rendered at the end of the article */
      sources: z
        .array(
          z.object({
            title: z.string(),
            url: z.string().url(),
            publisher: z.string().optional(),
            date: z.string().optional(),
          })
        )
        .default([]),
    }),
});

export const collections = { blog };
