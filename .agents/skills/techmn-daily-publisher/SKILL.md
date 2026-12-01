---
name: techmn-daily-publisher
description: >-
  End-to-end daily publishing autopilot for TechMN. When the user says "add
  today news" (or asks for today's daily bundle), it researches and publishes 2
  top hot Tech News posts, 1 Learn (/learn) tutorial, and 1 everyday-tech Facts
  (/facts) article—each long, natural-sounding (non-AI tone), distinct in
  format, verified with npm run build, and pushed to GitHub.
---

# TechMN Daily Publisher (2 News + 1 Learn + 1 Facts)

Activate this skill whenever the user says **"add today news"**, **"publish today's news"**, **"өнөөдрийн мэдээ нэм"**, or asks for the daily content bundle.

## Daily Batch Quota (4 Distinct Articles Per Run)

Every daily run produces **4 separate `.mdx` files** in `src/content/blog/`, ensuring zero topic overlap with existing files in `src/content/blog/`:

1. **Tech News #1 (`category: "Big Tech & AI"` or `"Шинэ загвар & Мэдээ"`):**
   - Ranked **#1 hottest breaking story** of today via [`techmn-hot-news-scout`](../techmn-hot-news-scout/SKILL.md).
2. **Tech News #2 (`category: "Big Tech & AI"` or `"Шинэ загвар & Мэдээ"`):**
   - Ranked **#2 hottest breaking story** of today (different company/angle from #1).
3. **Learn Guide (`category: "Сургалт"` — appears ONLY in `/learn`):**
   - Pick an essential foundational topic not yet covered in `src/content/blog/` (e.g., *JavaScript, Git & GitHub, API, SQL/Databases, Linux, Docker, HTTP/HTTPS, Cloud, TypeScript, Cybersecurity Basics*).
   - Research official docs (`search_web`) and write a practical, beginner-friendly deep guide with real code/examples.
4. **Everyday Tech Facts (`category: "Баримт"` — appears ONLY in `/facts`):**
   - Pick an everyday-life technology people use daily without knowing how it works (not yet in `src/content/blog/` — e.g., *Airplane Mode, Bluetooth, GPS without internet, QR Codes, Wi-Fi vs 5G, Dark Mode battery truth, Noise-Cancelling Headphones, NFC Tap-to-Pay*).
   - Research real engineering/physics facts (`search_web`) and explain with relatable examples.

## Mandatory Quality & Anti-Repetition Rules

Follow [`techmn-easy-explainer`](../techmn-easy-explainer/SKILL.md) and [`techmn-news-template`](../techmn-news-template/SKILL.md) strictly:
- **Longer Depth:** Write thorough, engaging articles (**~1,000–1,400 words** each on average) with real background context, trade-offs, and everyday examples—no thin 300-word summaries.
- **No Two Posts Look Alike:** Assign **4 different formats** across the 4 posts in the batch (e.g., Post 1: `Deep Dive` + `<Timeline />`; Post 2: `Debate Breakdown` + `<QuoteCard />` + `<BeforeAfter />`; Post 3: `Visual Anatomy` + `<FlowSteps />` + code; Post 4: `Data/Physics Story` + `<StatGrid />` + `<ChatPreview />` or `<BarChart />`).
- **Human Editorial Tone (Zero AI Clichés):** No *"Өнөөгийн дижитал эрин зуунд..."* or *"Эцэст нь дүгнэхэд..."*. Vary openings, headings, and sentence lengths so it reads like a human Mongolian tech writer.
- **No Imports in `.mdx`:** All 9 MDX components are global; keep `.mdx` clean for Pages CMS.
- **Strict Anonymity:** Only `TechMN Редакц` (`@techmn`), zero personal names.

## Execution Workflow

1. **Audit Existing Posts & Sync GitHub:**
   - List `src/content/blog/` so zero topics are repeated.
   - Run `git fetch origin` (and merge `origin/main` if ahead) to preserve any Pages CMS edits.
2. **Research All 4 Topics (`search_web`):**
   - Gather verified dates, numbers, quotes, and canonical primary URLs for News #1, News #2, Learn, and Facts.
3. **Write All 4 `.mdx` Files:**
   - Assign sequential `pubDate` timestamps (`YYYY-MM-DDTHH:MM:SS+09:00`) so they stack cleanly.
   - Set `draft: false` and write strong `facebookHook` + `keyTakeaway` fields for each post.
4. **Verify & Publish:**
   - Run `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` and verify zero errors.
   - Verify `dist/` contains 0 personal names and that `/blog` excludes `Сургалт` and `Баримт` posts.
   - Stage, commit, and push to `origin/main`.
5. **Deliver Daily Summary:**
   - List all 4 live URLs (`/blog/<slug>`), which category each went into (`/blog`, `/learn`, `/facts`), a 1-sentence plain summary of each, and ready-to-copy Facebook Reel hooks.
