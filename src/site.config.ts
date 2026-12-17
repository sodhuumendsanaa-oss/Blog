export const SITE = {
  title: 'Хуваалцъя — Технологи ба Инженерчлэлийн Мэдээ',
  shortTitle: 'Хуваалцъя',
  publicationLabel: 'Хуваалцъя Редакц',
  description:
    'Big Tech компаниуд, хиймэл оюун ухаан, системийн архитектур болон технологийн шинэ мэдээний задлан шинжилгээ — Монгол хэлээр.',
  /** Update this to your real .mn domain when ready */
  url: 'https://huvaaltsii.com',
  locale: 'mn_MN',
  lang: 'mn',
  author: 'Хуваалцъя Редакц',
  authorHandle: '@huvaaltsii',
  /** Optional: Cloudflare Web Analytics beacon token (PUBLIC_CF_ANALYTICS_TOKEN) */
  cloudflareAnalyticsToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61597216705078',
  },
} as const;
