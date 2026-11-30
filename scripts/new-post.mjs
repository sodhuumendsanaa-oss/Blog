import fs from 'node:fs';
import path from 'node:path';

const rawSlug = process.argv[2];

if (!rawSlug) {
  console.error('Usage: npm run new-post -- <slug>');
  console.error('Example: npm run new-post -- anthropic-claude-code-update');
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

const nowISO = new Date().toISOString();
const today = nowISO.slice(0, 10);

const template = `---
title: "Мэдээний тод, ойлгомжтой гарчиг энд орно"
description: "Google хайлт болон мэдээний жагсаалтад харагдах 140–160 тэмдэгттэй товч хураангуй."
pubDate: ${nowISO}
category: "Big Tech"
tags:
  - AI
  - BigTech
  - Инженерчлэл
draft: false
keyTakeaway: "Remotion/Manim видео руу өгөх 1–2 өгүүлбэр гол дүгнэлт."
facebookHook: "Facebook Reel дээр тавих анхаарал татсан богино Монгол гарчиг"
sources:
  - title: "Албан ёсны эх сурвалжийн гарчиг"
    url: "https://example.com"
    publisher: "Эх сурвалж"
    date: "${today}"
---

import StatGrid from '@/components/mdx/StatGrid.astro';
import BarChart from '@/components/mdx/BarChart.astro';
import LineChart from '@/components/mdx/LineChart.astro';
import Callout from '@/components/mdx/Callout.astro';

## Оршил

Ямар үйл явдал болсон, яагаад анхаарал татаж байгааг 2–3 богино догол мөрөөр энд бичнэ.

**«Уншигчийн толгойд орж ирэх гол асуулт эсвэл онцлох эшлэл»**

Энэ нийтлэлээр уг өөрчлөлтийн цаадах гол шалтгаан болон практик нөлөөг тоо баримтаар тайлбарлая.

<Callout type="note">
  Энд нэмэлт санамж, товч тайлбар эсвэл холбоотой нийтлэлийн холбоосоо бичиж болно.
</Callout>

## Энэ мэдээ хэнд хамаатай вэ?

- Энэ технологи эсвэл өөрчлөлтийг ажилдаа шууд ашиглах инженер, хөгжүүлэгчид
- Зах зээлийн чиг хандлагыг ажиглаж буй бүтээгдэхүүн хөгжүүлэгчид

## Гол 3 өөрчлөлт ба тоо баримт

### 1. Эхний гол өөрчлөлт

Энд эхний гол санаагаа товч, ойлгомжтой тайлбарлана.

<StatGrid
  kicker="ГОЛ ТОО БАРИМТ"
  title="Харьцуулсан 3 үндсэн үзүүлэлт"
  items={[
    {
      value: "Үзүүлэлт 1",
      label: "Гарчиг 1",
      sublabel: "Дэд тайлбар",
      note: "Дэлгэрэнгүй тайлбар энд орно.",
    },
    {
      value: "Үзүүлэлт 2",
      label: "Гарчиг 2",
      sublabel: "Дэд тайлбар",
      note: "Дэлгэрэнгүй тайлбар энд орно.",
    },
    {
      value: "Үзүүлэлт 3",
      label: "Гарчиг 3",
      sublabel: "Дэд тайлбар",
      note: "Дэлгэрэнгүй тайлбар энд орно.",
    },
  ]}
  footerNote="Доод хэсгийн дүгнэлт тайлбар (шаардлагагүй бол устгаж болно)."
/>

### 2. Хоёр дахь гол өөрчлөлт (График)

<BarChart
  kicker="ХАРЬЦУУЛАЛТ"
  title="Гол үзүүлэлтийн харьцуулалт"
  subtitle="Хэмжих нэгж болон тайлбар"
  unit="%"
  source="Эх сурвалжийн нэр"
  data={[
    { label: 'Сонголт А', value: 78, highlight: true },
    { label: 'Сонголт Б', value: 52 },
    { label: 'Сонголт В', value: 34 },
  ]}
/>

### 3. Гурав дахь гол өөрчлөлт (Хүснэгт)

| Хэмжигдэхүүн | Өмнөх хувилбар | Шинэ өөрчлөлт | Практик ач холбогдол |
| :--- | :--- | :--- | :--- |
| **Хурд** | Хуучин утга | Шинэ утга | Ямар давуу тал үүсэх вэ |
| **Өртөг** | Хуучин утга | Шинэ утга | Зардалд хэрхэн нөлөөлөх вэ |

## Яагаад ийм шийдвэр гарав?

### Инженерчлэл ба бизнесийн шалтгаан

Үйл явдлын цаадах гүнзгий шалтгаан болон цаашдын төлөвийг энд дүгнэн бичнэ.
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, template, 'utf8');
console.log(`Created draft news post: src/content/blog/${slug}.mdx`);
