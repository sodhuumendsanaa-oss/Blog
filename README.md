# TechMN — Solo Astro + MDX Blog

Mongolian Big Tech & engineering analysis blog built with **Astro**, **MDX Content Collections**, zero-JS SVG chart components, automatic sitemaps & RSS, and **Cloudflare Pages** static deployment.

## Daily Solo Publishing Workflow

### 1. Create a new post in VS Code
```bash
npm run new-post -- my-topic-slug
```
This creates a draft at `src/content/blog/my-topic-slug.mdx` with pre-filled frontmatter (`keyTakeaway`, `facebookHook`, `sources`, `draft: true`).

### 2. Write & preview locally
```bash
npm run dev
```
- Drafts (`draft: true`) appear locally in `dev`, and are automatically excluded from production builds.
- Use built-in MDX components inside any `.mdx` post:
  - `<StatGrid />` — KPI metric cards
  - `<BarChart />` — Horizontal comparison bar chart (pure SVG, zero client JS)
  - `<LineChart />` — Time-series trend chart (pure SVG, zero client JS)
  - `<Callout type="takeaway" | "info" | "warning" />` — Highlighted insight boxes
- Add primary references in frontmatter `sources` — they render automatically at the end of the article.

### 3. Publish (Blog Pipeline)
Set `draft: false` (or remove `draft`), commit, and push to `main`:
```bash
git add .
git commit -m "post: add my-topic-slug"
git push origin main
```
Cloudflare Pages detects the push, runs `npm run build`, and deploys static HTML + sitemap (`/sitemap-index.xml`) + RSS (`/rss.xml`) to your `.mn` domain.

### 4. Promote (Facebook Funnel)
- Feed the post's `keyTakeaway` and chart data into Claude + Remotion/Manim to render your 30–60s 9:16 Reel and static chart image.
- Publish the Reel using your `facebookHook` as the title, and place the direct blog link in the **first comment**.

---
Next 

## Cloudflare Pages Setup

1. Push this repo to GitHub.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repo and configure:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:**
     - `SITE_URL` = `https://yourdomain.mn`
     - `PUBLIC_CF_ANALYTICS_TOKEN` = *(optional, from Cloudflare Web Analytics)*
3. Update your real `.mn` domain in:
   - `src/site.config.ts`
   - `public/robots.txt`
   - `astro.config.mjs` (fallback URL)
4. Attach your custom `.mn` domain in **Cloudflare Pages → Custom domains** and enable **Cloudflare Web Analytics**.
