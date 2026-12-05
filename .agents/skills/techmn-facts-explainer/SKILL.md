---
name: techmn-facts-explainer
description: >-
  Writes ultra-simple, jargon-free Mongolian everyday-tech Facts articles
  (category: "Баримт" — /facts only) with zero hard academic or foreign words,
  relatable Mongolian everyday analogies, short readable paragraphs, and high-CTR
  Facebook Reel hooks. Use whenever creating or editing a /facts ("Баримт") post
  on TechMN.
---

# TechMN Simple Mongolian Facts Explainer (`/facts` — `Баримт`)

Use this skill whenever writing an article for **`category: "Баримт"`** (`/facts`).

## Core Rule: Write So Anyone in Mongolia Understands Instantly

Your reader is a regular Mongolian person scrolling on their phone — **not** a physics professor or telecom engineer. If they finish reading and think *"Өө, ийм энгийн байсан юм уу!"*, you succeeded.

### 1. Zero Hard Words & Zero Jargon Overload
- **DO NOT** dump heavy English or academic physics/engineering terms into headings or main explanations (e.g., avoid *"Frequency Hopping Spread Spectrum"*, *"Destructive Interference"*, *"Electromagnetic Induction"*, *"Load Modulation"*, *"Galois Field"*, *"Total Internal Reflection"*).
- **Replace with plain Mongolian:**
  - Instead of *"Destructive Interference"* → **"Хоёр долгион мөргөлдөж бие биеэ устгах"**
  - Instead of *"Electromagnetic Induction"* → **"Утасгүйгээр соронзон орноос цэнэг авах"**
  - Instead of *"Adaptive Frequency Hopping"* → **"Чимээтэй сувгийг тойрч хоосон суваг руу үсрэх"**
  - Instead of *"Tokenization / Cryptogram"* → **"Нэг удаагийн нууц код"**
- If an English product name is genuinely everyday (like *Wi-Fi, Bluetooth, GPS, QR, iPhone*), keep it — otherwise translate the idea into simple spoken Mongolian.

### 2. Relatable Everyday Mongolian Analogies
Every core mechanism must be explained with an image people already know from daily life:
- Radio channels → **замын эгнээ** эсвэл **олон хүн ярьж буй өрөө**
- Error correction → **зураасны нөөц цэг** эсвэл **хэдэн үсэг нь арилсан ч уншигддаг үг**
- Wireless power → **утасгүй цэнэглэгч шиг ойртохоор цэнэг дамжих**
- Crowd-sourced network → **хажуугаар өнгөрсөн хүн тусалж мэдээлэл дамжуулах**

### 3. Short, Friendly, Phone-Readable Pacing
- Keep paragraphs short (**2–3 sentences max**) so phone readers never hit a wall of text.
- Use natural spoken Mongolian transitions (*"Тэгвэл яагаад ингэдэг юм бэ?"*, *"Энгийнээр бодъё:"*, *"Яг үнэндээ..."*).
- Never use robotic AI clichés (*"Өнөөгийн дижитал эрин зуунд..."*, *"Эцэст нь дүгнэхэд..."*).
- Still aim for a satisfying, complete read (~750–1,100 words) using **simple language + concrete real-life examples**, not bloated academic filler.

### 4. Visuals & Template Rules
Follow [`techmn-news-template`](../techmn-news-template/SKILL.md):
- `category: "Баримт"` (stays ONLY in `/facts`, excluded from `/blog`).
- Download 1 clean, real photograph into `src/assets/posts/<slug>.jpg` and inspect it with `read_file`.
- No `import` statements in `.mdx`.
- Pick 1–2 easy visual blocks (`<FlowSteps />`, `<BeforeAfter />`, `<StatGrid />`, `<ChatPreview />`) with plain Mongolian labels — no heavy acronyms inside cards.
- Write a super catchy, curiosity-driven **`facebookHook`** and plain-language **`keyTakeaway`** ready for a 30–45s vertical Facebook Reel.
- Strict anonymity: `TechMN Редакц` (`@techmn`), zero personal names.
