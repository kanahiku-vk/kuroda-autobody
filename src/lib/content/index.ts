import { getMassicMovedPaths, getMassicPagePaths } from '@massic/sections/astro';
import type { BlogPost, JobOpening, Testimonial } from './types';
import { isSanityConfigured } from '../sanity/client';
import { isSitePagePathReserved } from './sitePageRoutes';
import {
  getSanityBlogPost,
  getSanityBlogPosts,
  getSanityBlogPostSlugs,
  getSanityFeaturedTestimonials,
  getSanityJobOpenings,
  getSanityTestimonials,
} from './sanity';
import { getSitemapRoutes, normalizePath } from '../sitemap';

export async function getBlogPostSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return [];
  return getSanityBlogPostSlugs().catch(() => [] as string[]);
}

/**
 * Public static paths = sitemap routes (src/data/sitemap.ts) that have a dedicated page file.
 * Sitemap routes without a page file resolve to the 404 page, so they stay out of sitemap.xml.
 */
const PAGE_FILES = import.meta.glob('/src/pages/**/index.astro');
const BUILT_PATHS = new Set(
  Object.keys(PAGE_FILES).map((file) => normalizePath(file.replace('/src/pages', '').replace(/index\.astro$/, '')))
);
const STATIC_PATHS = getSitemapRoutes()
  .map((route) => route.path)
  .filter((path) => BUILT_PATHS.has(path));

export async function getPublicContentPaths(): Promise<string[]> {
  const [postSlugs, sitePagePaths, movedPaths] = await Promise.all([
    getBlogPostSlugs(),
    getMassicPagePaths().catch((error) => {
      console.warn('Could not load Sanity page routes:', error.message);
      return [];
    }),
    getMassicMovedPaths().catch(() => []),
  ]);
  const moved = new Set(movedPaths.map(normalizePath));
  const pages = sitePagePaths.map(({ path }) => `${path}/`).filter((path) => !isSitePagePathReserved(path));
  return [...new Set([...STATIC_PATHS, ...postSlugs.map(getBlogPermalink), ...pages])]
    .filter((path) => !moved.has(normalizePath(path)));
}

/** Article URL — trailing slash included (the site uses `trailingSlash: 'always'`). */
export function getBlogPermalink(slug: string): string {
  return `/blog/${slug.replace(/^\/+|\/+$/g, '')}/`;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isSanityConfigured) return [];
  try {
    return await getSanityBlogPosts();
  } catch (error) {
    console.warn('Sanity blog posts unavailable.', error);
  }
  return [];
}

export async function getBlogPost(slug: string, documentId?: string): Promise<BlogPost | undefined> {
  if (!isSanityConfigured) return undefined;
  try {
    return (await getSanityBlogPost(slug, documentId)) ?? undefined;
  } catch (error) {
    console.warn(`Sanity blog post "${slug}" unavailable.`, error);
  }
  return undefined;
}

/**
 * Testimonials for /reviews/. Returns [] when Sanity is unconfigured or unreachable so the caller
 * can fall back to the copy in `src/data/reviews.ts`.
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured) return [];
  try {
    return await getSanityTestimonials();
  } catch (error) {
    console.warn('Sanity testimonials unavailable.', error);
  }
  return [];
}

/** Three testimonials for the homepage ("Show on homepage" first). [] → caller keeps its built-in copy. */
export async function getFeaturedTestimonials(limit = 3): Promise<Testimonial[]> {
  if (!isSanityConfigured) return [];
  try {
    return await getSanityFeaturedTestimonials(limit);
  } catch (error) {
    console.warn('Sanity featured testimonials unavailable.', error);
  }
  return [];
}

/** Open positions for /careers/. [] when none are posted (or Sanity is unreachable) — the page then shows its general-application copy. */
export async function getJobOpenings(): Promise<JobOpening[]> {
  if (!isSanityConfigured) return [];
  try {
    return await getSanityJobOpenings();
  } catch (error) {
    console.warn('Sanity job openings unavailable.', error);
  }
  return [];
}

export { getHomeContent } from './home';
export { getPagePhotos } from './photos';
export { getContentPageContent } from './contentPage';
export { getContactContent } from './contact';
export { getOnlineEstimateContent } from './onlineEstimate';
export { getLocationContent } from './location';
export { getRatingsContent } from './ratings';

export type { BlogPost, JobOpening, Testimonial };
