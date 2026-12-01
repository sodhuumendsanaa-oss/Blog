export const SITE = {
  title: 'TechMN — Технологи ба Инженерчлэлийн Мэдээ',
  shortTitle: 'TechMN',
  publicationLabel: 'TechMN Редакц',
  description:
    'Big Tech компаниуд, хиймэл оюун ухаан, системийн архитектур болон технологийн шинэ мэдээний задлан шинжилгээ — Монгол хэлээр.',
  /** Update this to your real .mn domain when ready */
  url: 'https://huvaaltsii.com',
  locale: 'mn_MN',
  lang: 'mn',
  author: 'TechMN Редакц',
  authorHandle: '@techmn',
  /** Optional: Cloudflare Web Analytics beacon token (PUBLIC_CF_ANALYTICS_TOKEN) */
  cloudflareAnalyticsToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61597216705078',
  },
} as const;
