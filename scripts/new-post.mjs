import fs from 'node:fs';
import path from 'node:path';

const rawSlug = process.argv[2];

if (!rawSlug) {
  console.error('Usage: npm run new-post -- <slug>');
  console.error('Example: npm run new-post -- nvidia-blackwell-architecture');
  process.exit(1);
}

const slug = rawSlug
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('Invalid slug. Use ASCII letters, numbers, and hyphens.');
  process.exit(1);
}

const targetDir = path.resolve(process.cwd(), 'src/content/blog');
const targetFile = path.join(targetDir, `${slug}.mdx`);

if (fs.existsSync(targetFile)) {
  console.error(`File already exists: ${targetFile}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

const template = `---
title: "Нийтлэлийн гарчиг"
description: "Google хайлтад харагдах 140–160 тэмдэгттэй товч тайлбар."
pubDate: ${today}
category: "Big Tech"
tags:
  - BigTech
  - Engineering
draft: true
keyTakeaway: "Remotion/Manim богино видео болон TL;DR хэсэгт ашиглах 1–2 өгүүлбэр гол дүгнэлт."
facebookHook: "Facebook Reel-д тавих анхаарал татсан богино Монгол гарчиг"
sources:
  - title: "Эх сурвалжийн нэр"
    url: "https://example.com"
    publisher: "Publisher"
    date: "${today.slice(0, 4)}"
---

import StatGrid from '@/components/mdx/StatGrid.astro';
import BarChart from '@/components/mdx/BarChart.astro';
import LineChart from '@/components/mdx/LineChart.astro';
import Callout from '@/components/mdx/Callout.astro';

Эхлэлийн параграфаа энд бичнэ үү.

## Гол задлан шинжилгээ

<Callout type="takeaway">
  Гол дүгнэлтээ энд онцолж бичээрэй.
</Callout>
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, template, 'utf8');
console.log(`Created draft post: src/content/blog/${slug}.mdx`);
