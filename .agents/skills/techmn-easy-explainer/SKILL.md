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
2. **Default to Longer, Thorough Explainers + Rotate Styles (Anti-Boredom Rule):**
   Most concept news, AI/Big Tech breakdowns, and `Сургалт` articles should be **comprehensive and longer (~900–1,400+ words, 5–8 min read)** so readers truly understand *how* it works, *why* it matters, and real-world examples—not just a brief summary.
   Before drafting, inspect the **last 2 posts** in `src/content/blog/` and deliberately pick a **different format, opening, visual block combo, and pacing** from this rotation:
   - **Style 1 — Урт гүн задлан / Deep Dive (Default Long: 1,000–1,500 words):** Full narrative with historical context (`<Timeline />`), mechanics (`<FlowSteps />`), verified data (`<BarChart />` / `<LineChart />`), trade-offs/risks, and `<QuoteCard />`.
   - **Style 2 — Хэрхэн ажилладаг вэ? / Visual Anatomy (Long: 850–1,200 words):** Built around `<FlowSteps />` + `<ChatPreview />` (or runnable code snippet) + a detailed plain-language translation table + real-world scenarios.
   - **Style 3 — Маргаан & Хоёр тал / Debate Breakdown (Medium-Long: 800–1,100 words):** Open with a provocative industry debate, weigh both sides deeply using `<BeforeAfter />` and `<QuoteCard />`, analyze winners/losers, and give an editorial verdict.
   - **Style 4 — Тоон баримтын түүх / Data Story (Medium-Long: 750–1,050 words):** Lead immediately with a surprising statistic or `<LineChart />`/`<BarChart />` right at the top, then unpack the economics, history, and future impact in depth.
   - **Style 5 — Хурдан мэдээ / Flash Briefing (Occasional Short: 400–550 words):** Use *only* occasionally for breaking policy alerts or single announcements that need a tight 2–3 minute read without fluff.
3. **Fresh Openings, Human Voice & Anti-AI-Slop Rules:**
   Write like a sharp Mongolian tech journalist/engineer explaining something fascinating to a smart friend—**never** like a generic AI summary:
   - **Author Lens (`Theory → Implementation → Business`):** Don't just define *what* a technology is. Channel builder curiosity by walking from **how it works under the hood** (clear mental models, mechanics, real code/data) → **how engineers actually implement it** → **what business model, cost leverage, or real-world opportunity it creates** (especially connecting global tech trends to practical takeaways for Mongolian builders).
   - **Interrogation-Style Curiosity:** Let sections flow from genuine follow-up questions (*"Яагаад ийм болсон бэ?"*, *"Тэгвэл дараа нь яах вэ?"*, *"Бодит амьдрал, бизнес дээр хэрхэн ашиглагддаг вэ?"*) rather than textbook definitions or generic bullet dumps.
   - **Banned AI Clichés:** Never open or close with robotic filler such as *"Өнөөгийн дижитал эрин зуунд..."*, *"Технологи хурдацтай хөгжиж буй энэ үед..."*, *"Эцэст нь дүгнэхэд..."*, *"Энэ нь маш чухал ач холбогдолтой юм"*, or *"Та бүхэндээ ... хүргэж байна"*.
   - **Vary Sentence Rhythm & Structure:** Mix short 1-sentence reactions with deeper multi-paragraph explanations, real numbers, caveats/trade-offs, and natural transitions. Do **not** wrap every section in identical 3-bullet lists or force every post through `## Оршил` → `## Энэ мэдээ хэнд хамаатай вэ?`.
   - **Specifics Over Fluff:** Prefer concrete dates, dollar figures, real user friction, and everyday examples over vague hype.
   - **Hard Minimum Length Gate:** Every News, `Сургалт`, and `Карьер` article MUST be **>= 1,100 words** (excluding frontmatter; aim for **1,100–1,500+ words**), and `Баримт` articles **>= 950 words**. Always verify body word count via PowerShell before `git push` — never publish 500–650 word summaries unless the user explicitly requests a short Flash Briefing. Draft at most 2 `.mdx` files per turn so depth never drops.
4. **Strict Factual Accuracy:**
   Read the primary source via `search_web` before writing. Only state dates, prices, specs, and benchmark numbers directly observed in the retrieved source; never fabricate metrics.
5. **Special Rule for `Баримт` (`/facts`) Category:**
   Always follow [`techmn-facts-explainer`](../techmn-facts-explainer/SKILL.md) for `category: "Баримт"`: focus on **everyday-life hidden tech mysteries**, write in **ultra-simple spoken Mongolian with zero hard academic or foreign jargon**, use relatable everyday analogies, short phone-friendly paragraphs, and craft a sharp `facebookHook` + `keyTakeaway` ready for a short vertical Reel video.
6. **Special Rule for `Карьер` (`/career`) Category:**
   When writing Career Up articles, set `category: "Карьер"` (stays **ONLY** in `/career`, excluded from `/blog` news). Focus on practical engineering/AI career growth: CV & GitHub portfolio impact, technical interviews, system design, cloud/AI skill roadmaps, networking, and career strategy for developers and students—grounded in concrete action steps rather than generic motivational quotes.

## Step-by-Step Execution

1. **Gather Verified Facts:**
   Use `search_web` on the target URL / topic to extract:
   - Exact announcement date, company, and primary source URL
   - Key features, pricing, speed/cost comparisons, and real-world availability
2. **Sync With GitHub Before Writing:**
   Run `git fetch origin` (and merge `origin/main` if ahead) so any recent edits made via Pages CMS are never overwritten.
3. **Draft the `.mdx` Article:**
   - **Real Photography (No AI-Slop Art):** Download 1 genuine, copyright-safe real photograph from Wikimedia Commons, NASA/U.S. Gov public domain, Official Company Press Rooms, or non-AI Unsplash into `src/assets/posts/<slug>.jpg` (~900–1200px wide), inspect it with `read_file` to verify quality, and wire `heroImage`, `heroImageAlt`, and `heroImageCredit` in frontmatter.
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
