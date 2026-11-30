export const SITE = {
  title: 'TechMN — Инженерчлэл ба Big Tech задлан шинжилгээ',
  shortTitle: 'TechMN',
  description:
    'Дэлхийн технологийн компаниуд, системийн архитектур, AI болон инженерчлэлийн гүнзгий задлан шинжилгээ — Монгол хэлээр.',
  /** Update this to your real .mn domain (also update astro.config.mjs & public/robots.txt) */
  url: 'https://example.mn',
  locale: 'mn_MN',
  lang: 'mn',
  author: 'Solo Tech Writer',
  /** Optional: Cloudflare Web Analytics beacon token (set via PUBLIC_CF_ANALYTICS_TOKEN in Cloudflare Pages) */
  cloudflareAnalyticsToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '',
  social: {
    facebook: 'https://facebook.com/',
    github: 'https://github.com/',
  },
} as const;
