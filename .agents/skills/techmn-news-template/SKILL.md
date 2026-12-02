---
name: techmn-news-template
description: >-
  Standard TechMN editorial news format, MDX schema, visual components, and
  publishing workflow for src/content/blog/*.mdx. Use whenever creating,
  formatting, validating, or publishing an article on the TechMN blog.
---

# TechMN News Template & Publishing Standard

Use this skill whenever writing or formatting a `.mdx` post for the TechMN site (`src/content/blog/`).

## Editorial Identity & Anonymity Rules

- Always publish anonymously under **`TechMN Редакц`** (`@techmn`).
- **NEVER** include personal names, personal emails, or personal GitHub usernames anywhere inside article prose, frontmatter, or public components.

## Required Frontmatter Schema

Every post lives at `src/content/blog/<ascii-kebab-slug>.mdx`. Follow [src/content.config.ts](../../../src/content.config.ts):

```yaml
---
title: "Clear, curiosity-driven Mongolian headline"
description: "140-160 character SEO summary in Mongolian."
pubDate: YYYY-MM-DDTHH:MM:SS+09:00
category: "Шинэ загвар & Мэдээ" # e.g. "Big Tech & AI", "Шинэ загвар & Мэдээ", "Сургалт" (/learn only), "Баримт" (/facts only), "Карьер" (/career only)
heroImage: ../../assets/posts/<topic-photo>.jpg
heroImageAlt: "Clear Mongolian photo caption"
heroImageCredit: "Wikimedia Commons / Unsplash / Official Press"
tags:
  - AI
  - BigTech
draft: false
keyTakeaway: "1-2 sentence core takeaway used for TL;DR and Facebook Reel scripts."
facebookHook: "Short curiosity-driven Mongolian hook for Facebook Reel caption."
sources:
  - title: "Primary Source Title"
    url: "https://..."
    publisher: "Publisher Name"
    date: "YYYY-MM-DD"
---
```

**Important Rules:**
- Always include a full timestamp in `pubDate` (`YYYY-MM-DDTHH:MM:SS+09:00`) so multiple posts on the same day stack in exact chronological order.
- Never delete or hide older posts (`draft: false` on published articles) — new posts stack on top.
- Quote `sources[].date` if writing manually, though `content.config.ts` handles unquoted YAML dates from Pages CMS.

## Global MDX Components (No Imports Needed)

`StatGrid`, `BarChart`, `LineChart`, `Callout`, `BeforeAfter`, `FlowSteps`, `Timeline`, `QuoteCard`, and `ChatPreview` are globally injected in [src/pages/blog/[...slug].astro](../../../src/pages/blog/[...slug].astro).
**Do NOT write `import ...` statements inside `.mdx` files** — keeping `.mdx` files import-free keeps Pages CMS and `/admin` clean.

1. **Green Checkmark Callout (`<Callout type="note">`)**:
   Use right after `## Оршил` to cite the primary source or link related TechMN coverage.
2. **3-Card Metric/Comparison Frame (`<StatGrid />`)**:
   Props: `kicker`, `title`, `items` (`[{ value, label, sublabel, note }]`), `footerNote`.
3. **Before & After Comparison (`<BeforeAfter />`)**:
   Props: `kicker`, `title`, `before={{ title, points }}`, `after={{ title, points }}`.
4. **Step-by-Step Visual Flow (`<FlowSteps />`)**:
   Props: `kicker`, `title`, `steps` (`[{ title, detail }]`).
5. **Milestone Timeline (`<Timeline />`)**:
   Props: `kicker`, `title`, `items` (`[{ date, title, note, highlight? }]`).
6. **Quote Highlight (`<QuoteCard />`)** & **AI Chat Demo (`<ChatPreview />`)**:
   Use `<QuoteCard quote="..." author="..." role="..." />` or `<ChatPreview title="..." messages={[{ sender: 'user'|'ai', label, text, sourceTag? }]} />`.
7. **Comparison Bar Chart (`<BarChart />`)** or **Trend Line Chart (`<LineChart />`)**:
   Props: `kicker`, `title`, `subtitle`, `unit`, `source`, `data` (`[{ label, value, highlight? }]`).
   Only use verified numbers from primary sources (never invent metrics).
8. **Dark-Header Comparison Table**:
   Standard Markdown pipe tables automatically render with dark slate headers.

## Article Structure & Anti-Repetition Rules

Do **NOT** force every article into the exact same outline or length! Vary the structure, headings, visual mix, and word count so consecutive posts feel fresh rather than formulaic:

- **Vary Openings:** Start directly with a punchy lead paragraph, a surprising stat, a `<QuoteCard />`, or a question — do not repeat `## Оршил` on every single article.
- **Vary Headings:** Write natural, story-specific Mongolian headings (`## Юу өөрчлөгдөв?`, `## Хэн хожиж, хэн хохирох вэ?`, `## Хөшигний ард`, `## Товчхондоо`) instead of reusing identical section titles.
- **Prefer Deeper, Longer Concept News:** For most concept/explainer news and `Сургалт` articles, aim for **Long / Deep Explainers (~850–1,400+ words, 5–8 min read)** with rich analogies, background context, concrete real-world examples, and clear implications—reserving shorter **Flash Briefings** (~400–550 words) only occasionally for quick breaking alerts so length still varies naturally.
- **Vary Visual Blocks:** Pick 1–3 complementary blocks (`StatGrid`, `BeforeAfter`, `FlowSteps`, `Timeline`, `QuoteCard`, `ChatPreview`, `BarChart`, `LineChart`, Markdown table) that best fit the story instead of dropping the same trio into every post.
- Optional starter blueprint (only as a baseline when needed): [resources/post-template.mdx](./resources/post-template.mdx).
- `sources` frontmatter always renders automatically as **Эх сурвалжууд** at the bottom.

## Verification & Publishing Checklist

1. If remote edits may exist from Pages CMS, fetch/merge `origin/main` first before committing.
2. Verify build passes cleanly:
   ```powershell
   $env:ASTRO_TELEMETRY_DISABLED='1'; npm run build
   ```
3. Verify zero personal names appear in `dist/`.
4. Commit and push to `origin/main` (`git push origin HEAD:main`) so Cloudflare auto-deploys in ~45 seconds.
