---
name: techmn-facebook-poster
description: >-
  Interactive Facebook viral tech poster generator for TechMN. Pitches 5
  scroll-stopping tech news or fact titles for the user to choose from, then
  generates a 4:5 (1080x1350) smartphone-optimized Facebook poster with a
  full-bleed photo, top-left circular inset zoom, heavy bottom dark gradient,
  and massive white + electric-blue highlighted Mongolian headline, plus a
  ready-to-post Facebook caption.
---

# TechMN Facebook Viral Poster Generator (`4:5` Mobile Poster)

Activate this skill whenever the user asks to **create a Facebook poster**, **"make a poster"**, **"постер хий"**, or turn a tech news/fact story into a viral visual card.

## Exact Visual Design Specification (Smartphone-First `4:5`)

Every poster follows this proven high-CTR Facebook feed layout:

1. **Canvas Size:** `1080 × 1350 px` (**4:5 vertical portrait** — fills mobile Facebook feeds without cropping).
2. **Main Background Photo:**
   - Full-bleed, high-contrast real photograph (from Wikimedia Commons or `image-generator` with zero text baked in) showing human emotion, dramatic tech hardware, or real-world context.
   - **Bottom Gradient Scrim:** Transparent across top 50%, transitioning smoothly into solid black (`rgba(0, 0, 0, 0.96)`) across the bottom 38–42% so the headline has maximum contrast.
3. **Top-Left Circular Inset Bubble (Signature Detail):**
   - Positioned in the top-left (`top: 36px; left: 36px; width: 340px; height: 340px; border-radius: 50%`).
   - Crisp **solid white border (`6px solid #FFFFFF`)** + soft dark shadow (`0 12px 32px rgba(0,0,0,0.55)`).
   - Displays a zoomed-in close-up of the core technology (e.g., chip, lens, rocket, satellite, cable, sensor) while the background shows the human/real-world scene.
4. **Subtle Brand Kicker (Centered Above Headline):**
   - Small italic uppercase brand tag centered directly above the headline: **`TECHMN.`** (or **`БАРИМТ.`** for `/facts`), color `#B8C0CC`, ~`24px`, `font-weight: 700; font-style: italic; letter-spacing: 0.08em;`.
5. **Massive Centered All-Caps Headline (Bottom Third):**
   - **Length:** Ultra-short and punchy (**10–18 Mongolian words max**, fitting cleanly in **4–5 lines**). Zero jargon, zero long explanations — just the shock/curiosity hook.
   - **Typography:** Heavy sans-serif with full Cyrillic support (`Montserrat` 900 / `Inter` 900 / `Noto Sans` 900 / `Arial Black`), `ALL CAPS`, centered, tight line-height (`1.12`), ~`62–72px` font size with `48px` horizontal safe padding.
   - **Two-Tone Highlighting:**
     - Primary text: Pure White (`#FFFFFF`)
     - 1–2 power/shock phrases: **Electric Cyan Blue (`#00B4FF`)** — highlights the most surprising part of the claim so mobile scrollers grasp it in 0.5 seconds.
   - **Strict Cyrillic Accuracy:** Never rely on an AI image generator to spell Mongolian Cyrillic text. Always render the final `1080 × 1350` poster text layer programmatically (e.g., via HTML/CSS + headless browser screenshot, or SVG/Canvas) over the clean background & inset photos so Mongolian spelling is 100% flawless.

## Interactive Workflow (2 Phases)

### Phase 1: Pitch 5 Titles & Wait for User Choice
Unless the user already gave a specific story or blog post:
1. Find **5 fresh, scroll-stopping tech news or everyday-tech facts** (via `search_web` or recent `src/content/blog/` posts).
2. Present a numbered list of **5 candidates** in simple Mongolian, showing for each:
   - The **short poster headline** (with **bold** marking the `#00B4FF` blue highlight words)
   - 1-line plain summary + source
3. **Wait for the user to pick** which number(s) to turn into a poster.

### Phase 2: Generate Poster & Facebook Caption
Once the user selects a title:
1. **Prepare Visuals:**
   - Source 1 clean main background photo + 1 close-up inset photo (real Wikimedia Commons photos or clean text-free `image-generator` visuals).
2. **Compose `1080 × 1350` Poster:**
   - Render the layout following the exact design spec above and save to `reels/posters/<slug>.png`.
   - Inspect the generated PNG with `read_file` to verify:
     - Zero text clipping or overlap with the circular inset
     - 100% accurate Mongolian Cyrillic spelling
     - Strong white + `#00B4FF` contrast on the dark bottom gradient
3. **Deliver Output:**
   - Provide the clickable file link to the finished poster (`reels/posters/<slug>.png`).
   - Provide a **ready-to-copy Mongolian Facebook caption** (2–4 punchy lines explaining the story simply + `"Дэлгэрэнгүйг коммент дээрх линкээс уншаарай 👇"` + 3–5 hashtags).
   - Strict anonymity: `TechMN` only, zero personal names.
