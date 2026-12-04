import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/**
 * Returns all published blog posts sorted newest first.
 * In `astro dev`, drafts are visible so you can preview them locally.
 * In `astro build` (Cloudflare Pages production), drafts are excluded.
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const isProd = import.meta.env.PROD;
  const posts = await getCollection('blog', ({ data }) => (isProd ? !data.draft : true));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function isLearnPost(post: BlogPost): boolean {
  const cat = post.data.category.trim().toLowerCase();
  return cat === 'сургалт' || cat === 'learn' || cat.startsWith('сургалт');
}

export function isFactsPost(post: BlogPost): boolean {
  const cat = post.data.category.trim().toLowerCase();
  return cat === 'баримт' || cat === 'facts' || cat.startsWith('баримт');
}

export function isCareerPost(post: BlogPost): boolean {
  const cat = post.data.category.trim().toLowerCase();
  return (
    cat === 'карьер' ||
    cat === 'career' ||
    cat === 'career up' ||
    cat.startsWith('карьер') ||
    cat.startsWith('career')
  );
}

export async function getLearnPosts(): Promise<BlogPost[]> {
  const posts = await getPublishedPosts();
  return posts.filter(isLearnPost);
}

export async function getFactsPosts(): Promise<BlogPost[]> {
  const posts = await getPublishedPosts();
  return posts.filter(isFactsPost);
}

export async function getCareerPosts(): Promise<BlogPost[]> {
  const posts = await getPublishedPosts();
  return posts.filter(isCareerPost);
}

export async function getNewsPosts(): Promise<BlogPost[]> {
  const posts = await getPublishedPosts();
  return posts.filter(
    (post) => !isLearnPost(post) && !isFactsPost(post) && !isCareerPost(post)
  );
}

/** Format a Date as Mongolian-friendly ISO date: 2026.11.30 */
export function formatDateMN(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

/** Estimate reading time in Mongolian (e.g. "5 мин унших") from raw markdown body */
export function estimateReadingTime(body: string | undefined, explicit?: string): string {
  if (explicit) return explicit;
  if (!body) return '3 мин унших';
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`[\]()>-]/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 180));
  return `${minutes} мин унших`;
}

export const POSTS_PER_PAGE = 7;

export function paginatePosts(posts: BlogPost[], page: number, pageSize = POSTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: posts.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalCount: posts.length,
  };
}

export function getExtraPagePaths(posts: BlogPost[], pageSize = POSTS_PER_PAGE) {
  const totalPages = Math.ceil(posts.length / pageSize);
  const paths: { params: { page: string } }[] = [];
  for (let page = 2; page <= totalPages; page++) {
    paths.push({ params: { page: String(page) } });
  }
  return paths;
}

/** Normalize a tag for clean ASCII/UTF-8 URLs */
export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
}
