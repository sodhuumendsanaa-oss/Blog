---
name: techmn-daily-publisher
description: >-
  Interactive daily publishing workflow for TechMN. When the user says "add
  today news" (or asks for today's daily bundle), it audits existing posts,
  pitches Top 5 hot Tech News titles, Top 5 Learn (/learn) guides, and Top 5
  everyday-tech Facts (/facts) topics for the user to pick from—then writes,
  verifies with npm run build, and pushes the selected articles to GitHub.
---

# TechMN Daily Publisher (Interactive Top-5 Picker → Publish)

Activate this skill whenever the user says **"add today news"**, **"publish today's news"**, **"өнөөдрийн мэдээ нэм"**, or asks for the daily content bundle.

## Phase 1: Pitch Top 5 Options & Let the User Pick

Unless the user explicitly asks you to auto-pick everything without asking, **ALWAYS start by pitching 5 choices per category** (zero topic overlap with `src/content/blog/`) and wait for the user's selection:

1. **Audit Existing Posts & Sync GitHub:**
   - List `src/content/blog/` so zero topics are repeated.
   - Run `git fetch origin` (and merge `origin/main` if ahead) to preserve any Pages CMS edits.
2. **Present 3 Numbered Menus (5 Candidates Each):**
   - **Top 5 Tech News (`/blog` — `Big Tech & AI` or `Шинэ загвар & Мэдээ`):**
     Find today's top 5 breaking Big Tech, AI, chip/cloud, and engineering stories via [`techmn-hot-news-scout`](../techmn-hot-news-scout/SKILL.md) (with primary source + date + 1-line summary).
   - **Top 5 Everyday Tech Facts (`/facts` — `Баримт`):**
     Propose 5 relatable everyday-life tech mysteries not yet in `src/content/blog/` (e.g., *Dark Mode OLED vs LCD, Bluetooth Frequency Hopping, Face ID 3D dots, Fiber Optic Total Internal Reflection, Find My offline BLE*).
   - **Top 5 Learn Guides (`/learn` — `Сургалт`):**
     Propose 5 essential foundational tutorials not yet in `src/content/blog/` (e.g., *JavaScript & TypeScript, Linux & Terminal, Cloud Computing, Cybersecurity Basics, Prompt Engineering & RAG*).
3. **Wait for User Selection:**
   - Ask the user to reply with their picks (e.g. `News 1, 3 | Facts 2 | Learn 1`).

## Phase 2: Write, Verify & Publish Selected Articles

Once the user selects their topics, produce one `.mdx` file in `src/content/blog/` for each selected item.

## Mandatory Quality & Anti-Repetition Rules

Follow [`techmn-easy-explainer`](../techmn-easy-explainer/SKILL.md), [`techmn-facts-explainer`](../techmn-facts-explainer/SKILL.md) (mandatory for all `Баримт` / `/facts` posts — ultra-simple spoken Mongolian, zero hard academic/foreign jargon), and [`techmn-news-template`](../techmn-news-template/SKILL.md) strictly:
- **Hard Minimum Word-Count Gate (NO Short 500–600 Word Posts!):**
  - Every **News** (`Big Tech & AI` / `Шинэ загвар & Мэдээ`), **Learn** (`Сургалт`), and **Career** (`Карьер`) article MUST be **>= 1,100 words** (target **1,100–1,500 words** excluding YAML frontmatter) with rich historical context, real-world examples, numbers, trade-offs, and practical takeaways.
  - Every **Facts** (`Баримт`) article MUST be **>= 950 words** (still in ultra-simple spoken Mongolian with zero hard jargon — expand via relatable Mongolian daily-life scenarios, myths vs reality, and actionable tips).
  - **NEVER write all 4 `.mdx` files in a single parallel tool turn** (doing 4 at once compresses articles to ~550 words). Draft **1–2 `.mdx` files per turn** so every post receives full depth.
- **No Two Posts Look Alike:** Assign **4 different formats** across the 4 posts in the batch (e.g., Post 1: `Deep Dive` + `<Timeline />`; Post 2: `Debate Breakdown` + `<QuoteCard />` + `<BeforeAfter />`; Post 3: `Visual Anatomy` + `<FlowSteps />` + code; Post 4: `Data/Physics Story` + `<StatGrid />` + `<ChatPreview />` or `<BarChart />`).
- **Human Editorial Tone (Zero AI Clichés):** No *"Өнөөгийн дижитал эрин зуунд..."* or *"Эцэст нь дүгнэхэд..."*. Vary openings, headings, and sentence lengths so it reads like a human Mongolian tech writer.
- **No Imports in `.mdx`:** All 9 MDX components are global; keep `.mdx` clean for Pages CMS.
- **Strict Anonymity:** Only `TechMN Редакц` (`@techmn`), zero personal names.

## Execution Workflow (Phase 2)

1. **Research Selected Topics (`search_web`):**
   - Gather verified dates, numbers, quotes, and canonical primary URLs for each user-selected News, Learn, and Facts topic, plus download verified real photos into `src/assets/posts/`.
2. **Write Selected `.mdx` Files (Max 2 Per Turn):**
   - Draft at most 2 `.mdx` files per turn so each hits the full 1,100–1,500 word depth.
   - Assign sequential `pubDate` timestamps (`YYYY-MM-DDTHH:MM:SS+09:00`) so they stack cleanly.
   - Set `draft: false` and write strong `facebookHook` + `keyTakeaway` fields for each post.
3. **Mandatory Word-Count Check + Build & Publish:**
   - **Before building or pushing**, run a PowerShell word-count check on the newly written `.mdx` bodies (stripping `---...---` frontmatter):
     ```powershell
     $text = (Get-Content src/content/blog/<slug>.mdx -Raw) -replace '(?s)^---.*?---', ''
     ($text -split '\s+' | Where-Object { $_ -ne '' }).Count
     ```
   - **If any News/Learn/Career post is `< 1,100` words (or Facts `< 950` words), DO NOT PUSH** — expand it with deeper real-world examples, mechanics, and analysis first until every post passes the threshold!
   - Run `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` and verify zero errors.
   - Verify `dist/` contains 0 personal names and that `/blog` excludes `Сургалт` and `Баримт` posts.
   - Stage, commit, and push to `origin/main`.
4. **Deliver Daily Summary:**
   - List all published live URLs (`/blog/<slug>`), word counts, which category each went into (`/blog`, `/learn`, `/facts`), a 1-sentence plain summary of each, and ready-to-copy Facebook Reel hooks.
