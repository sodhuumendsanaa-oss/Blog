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
category: "Шинэ загвар & Мэдээ" # e.g. "Big Tech & AI", "Шинэ загвар & Мэдээ", "Сургалт" (shows in /learn)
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

## Article Structure Blueprint

Use the starter file at [resources/post-template.mdx](./resources/post-template.mdx):

1. `## Оршил` — Hook + relatable framing question in bold quotes (`**«...»**`) + `<Callout type="note">`.
2. `## Энэ мэдээ хэнд хамаатай вэ?` — 2-3 clear bullet points for target readers.
3. `## Гол 3 өөрчлөлт ба тоо баримт` (or `## Энгийнээр ойлгох 3 гол онцлог`) — numbered `### 1.`, `### 2.`, `### 3.` sections combining `<StatGrid />`, a Markdown comparison table, and `<BarChart />` / `<LineChart />`.
4. Closing `## Яагаад ... вэ?` / `## Хаанаас ашиглах вэ?` section with a crisp takeaway and primary link.
5. `sources` frontmatter renders automatically as **Эх сурвалжууд** at the bottom.

## Verification & Publishing Checklist

1. If remote edits may exist from Pages CMS, fetch/merge `origin/main` first before committing.
2. Verify build passes cleanly:
   ```powershell
   $env:ASTRO_TELEMETRY_DISABLED='1'; npm run build
   ```
3. Verify zero personal names appear in `dist/`.
4. Commit and push to `origin/main` (`git push origin HEAD:main`) so Cloudflare auto-deploys in ~45 seconds.
