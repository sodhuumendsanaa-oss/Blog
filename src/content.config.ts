import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Accepts string, number, Date, null, or undefined (so CMS unquoted YAML dates/numbers never fail) */
const optText = z
  .union([z.string(), z.number(), z.date()])
  .transform((val) =>
    val instanceof Date ? val.toISOString().slice(0, 10) : String(val).trim()
  )
  .nullish()
  .transform((val) => (val ? val : undefined));

const optDate = z
  .union([z.date(), z.string(), z.number()])
  .nullish()
  .transform((val) => {
    if (!val) return undefined;
    const d = val instanceof Date ? val : new Date(val);
    return Number.isNaN(d.getTime()) ? undefined : d;
  });

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.coerce.string(),
      description: z.coerce.string().default(''),
      pubDate: z.coerce.date(),
      updatedDate: optDate,
      category: optText.transform((v) => v ?? 'Big Tech'),
      tags: z
        .array(z.coerce.string())
        .nullish()
        .transform((v) => (v ?? []).map((t) => t.trim()).filter(Boolean)),
      heroImage: image().optional(),
      heroImageAlt: optText,
      heroImageCredit: optText,
      readingTime: optText,
      draft: z
        .boolean()
        .nullish()
        .transform((v) => Boolean(v)),
      /** Structured 1-2 sentence takeaway used as summary & input for Remotion/Manim Reels */
      keyTakeaway: optText,
      /** Curiosity-driven Mongolian title/hook for your Facebook Reel promotion */
      facebookHook: optText,
      /** Optional Microsoft Learn / ambassador tracking ID appended cleanly as ?wt.mc_id=... */
      contributorTrackingId: optText,
      /** Primary sources & citations automatically rendered at the end of the article */
      sources: z
        .array(
          z.object({
            title: optText.transform((v) => v ?? ''),
            url: optText.transform((v) => v ?? ''),
            publisher: optText,
            date: optText,
          })
        )
        .nullish()
        .transform((arr) => (arr ?? []).filter((s) => s.title && s.url)),
    }),
});

export const collections = { blog };
