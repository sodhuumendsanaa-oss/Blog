---
name: techmn-easy-explainer
description: >-
  Transforms any tech news story, URL, or briefing from techmn-hot-news-scout
  into an easy-to-understand, jargon-free Mongolian news article following the
  techmn-news-template format, with everyday analogies, translation tables,
  verified charts, and ready-to-use Facebook Reel copy. Use when the user asks
  to explain a tech link/story simply, turn news into their blog style, or
  publish an article.
---

# TechMN Easy-to-Understand Mongolian Explainer

Use this skill to convert a raw English/technical announcement (either provided by the user or handed off from `techmn-hot-news-scout`) into an engaging, beginner-friendly Mongolian `.mdx` post on TechMN.

**Prerequisite:** Follow all schema, formatting, anonymity, and build rules from the [`techmn-news-template`](../techmn-news-template/SKILL.md) skill.

## Style & Tone Rules ("Хүмүүст ойлгомжтой, уйдаамгүй олон төрлийн хэв маяг")

1. **Zero Unexplained Jargon:**
   Whenever a technical term appears (*tokens, latency, parameters, inference, benchmark, API, context window, orchestrator*), either replace it with everyday Mongolian or immediately translate it using a relatable comparison.
2. **Rotate Format & Length Every Post (Anti-Boredom Rule):**
   Before drafting, inspect the **last 2 posts** in `src/content/blog/` and deliberately pick a **different format, opening, visual block combo, and length** from this rotation:
   - **Style 1 — Хурдан мэдээ / Flash Briefing (Short: 300–450 words):** No `## Оршил` header; jump straight into the punchline in 2 sentences, show 1 sharp `<BeforeAfter />` or `<StatGrid />`, and finish with a crisp *"Танд ямар хамаатай вэ?"* takeaway.
   - **Style 2 — Урт гүн задлан / Deep Dive (Long: 950–1,400 words):** Full narrative with historical context (`<Timeline />`), mechanics (`<FlowSteps />`), verified data (`<BarChart />` / `<LineChart />`), trade-offs/risks, and `<QuoteCard />`.
   - **Style 3 — Маргаан & Хоёр тал / Debate Breakdown (Medium: 550–750 words):** Open with a provocative industry debate, weigh both sides using `<BeforeAfter />` or `<QuoteCard />`, and deliver an editorial verdict.
   - **Style 4 — Хэрхэн ажилладаг вэ? / Visual Anatomy (Medium-Long: 650–850 words):** Built around `<FlowSteps />` + `<ChatPreview />` (or runnable code snippet) + a plain-language translation table.
   - **Style 5 — Тоон баримтын түүх / Data Story (Short-Medium: 450–650 words):** Lead immediately with a surprising statistic or `<LineChart />`/`<BarChart />` right at the top, then unpack *why* in 3 tight paragraphs.
3. **Fresh Openings & Headings:**
   Never recycle `## Оршил` → `## Энэ мэдээ хэнд хамаатай вэ?` → `## Гол 3 өөрчлөлт` back-to-back. Use natural, story-specific headings (`## Юу болсон бэ?`, `## Үнэхээр хэрэгтэй юу, эсвэл маркетинг уу?`, `## Хөшигний ард`, `## Бодит жишээн дээр`) or lead without an intro heading at all.
4. **Strict Factual Accuracy:**
   Read the primary source via `search_web` before writing. Only state dates, prices, specs, and benchmark numbers directly observed in the retrieved source; never fabricate metrics.

## Step-by-Step Execution

1. **Gather Verified Facts:**
   Use `search_web` on the target URL / topic to extract:
   - Exact announcement date, company, and primary source URL
   - Key features, pricing, speed/cost comparisons, and real-world availability
2. **Sync With GitHub Before Writing:**
   Run `git fetch origin` (and merge `origin/main` if ahead) so any recent edits made via Pages CMS are never overwritten.
3. **Draft the `.mdx` Article:**
   - Choose a clean ASCII slug (`src/content/blog/<company-or-topic-slug>.mdx`).
   - Set `pubDate` to the current timestamp (`YYYY-MM-DDTHH:MM:SS+09:00`) and `draft: false`.
   - Do **not** include `import` lines in the `.mdx` body (components are global).
   - Write sharp `facebookHook` and `keyTakeaway` frontmatter fields so the story is immediately ready for a 3D Mongolian Facebook Reel (`reels/`).
4. **Verify & Publish:**
   - Run `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` and confirm all routes compile with zero errors.
   - Confirm no personal names exist in `dist/`.
   - Commit and push to `origin/main` (if publishing immediately, or when confirmed by user).
5. **Deliver Final Output:**
   Give the user:
   - Clickable file link & live route (`/blog/<slug>`)
   - Short 3-bullet Mongolian summary in plain language
   - Ready-to-copy `facebookHook` caption + `keyTakeaway` for Facebook / Reel production.
