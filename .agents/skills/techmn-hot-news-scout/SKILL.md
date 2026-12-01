---
name: techmn-hot-news-scout
description: >-
  Finds today's hottest, most impactful Big Tech, AI, and software engineering
  news from primary sources, avoids duplicating existing blog posts, and hands
  off the selected story to techmn-easy-explainer. Use when the user asks to
  find today's hot tech news, trending AI stories, or what to write about next.
---

# TechMN Hot Tech News Scout

Use this skill to discover today's most relevant Big Tech, AI, chip/cloud, and engineering stories that fit TechMN's Mongolian tech news & Facebook Reel funnel.

## Workflow

### 1. Check Existing Blog Coverage (Avoid Duplicates)
Before searching, list existing files in `src/content/blog/` so you do not pitch topics already published.

### 2. Search Today's Top Stories (Using Current Date)
Run targeted `search_web` queries anchored to the **current month/year** (from session metadata) across high-signal tech & engineering sources:
- Big Tech & AI labs: `blog.google`, `openai.com`, `anthropic.com`, `ai.meta.com`, `blogs.nvidia.com`, `aws.amazon.com/blogs`, `blog.cloudflare.com`, `github.blog`
- Breaking tech/startup coverage: `techcrunch.com`, `theverge.com`, `arstechnica.com`, `venturebeat.com`
- Focus on:
  1. New AI model / agent / tool launches
  2. Major Big Tech product shifts, pricing drops, or hardware breakthroughs
  3. Viral engineering stories or outages with clear lessons for everyday users & developers

### 3. Score & Filter Candidates
Pick the **Top 3 to 5** strongest stories using these criteria:
- **Primary source available** (official announcement, engineering blog, or verifiable report — no unconfirmed rumors).
- **High curiosity for Mongolian Facebook Reels** (clear "why should I care?", everyday impact, or surprising numbers/charts).
- **Freshness** (published today or within the last 24–72 hours).

### 4. Present Briefing & Hand Off to `techmn-easy-explainer`
Present the candidates concisely in Mongolian with:
1. **Гарчиг (Монголоор)** + анхны мэдээллийн эх сурвалж (`URL` + огноо)
2. **Яагаад өнөөдөр халуун сэдэв болж байна вэ?** (1–2 өгүүлбэр)
3. **Facebook Reel санаа** (товч дэгээ өгүүлбэр)

Then:
- If invoked as part of a daily publish request (e.g., *"add today news"* or [`techmn-daily-publisher`](../techmn-daily-publisher/SKILL.md)), rank and return the **Top 2 distinct hottest news stories** (#1 and #2 from today/last 24–48h, never duplicating `src/content/blog/`) and hand both off to **`techmn-easy-explainer`**.
- If the user asked to pick one automatically, hand off #1 to **`techmn-easy-explainer`**.
- Otherwise, ask the user which number(s) to turn into posts via **`techmn-easy-explainer`**.
