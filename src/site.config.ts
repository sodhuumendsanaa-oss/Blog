export const SITE = {
  title: 'TechMN — Технологи ба Инженерчлэлийн Мэдээ',
  shortTitle: 'TechMN',
  publicationLabel: 'TechMN Редакц',
  description:
    'Big Tech компаниуд, хиймэл оюун ухаан, системийн архитектур болон технологийн шинэ мэдээний задлан шинжилгээ — Монгол хэлээр.',
  /** Update this to your real .mn domain when ready */
  url: 'https://example.mn',
  locale: 'mn_MN',
  lang: 'mn',
  author: 'Мэндсанаа',
  authorHandle: '@mendsanaa',
  /** Optional: Cloudflare Web Analytics beacon token (PUBLIC_CF_ANALYTICS_TOKEN) */
  cloudflareAnalyticsToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '',
  social: {
    facebook: 'https://facebook.com/',
    github: 'https://github.com/sodhuumendsanaa-oss/Blog',
  },
} as const;
