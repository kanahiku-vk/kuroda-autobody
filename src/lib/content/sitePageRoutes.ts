import { legacyRedirects } from '../../config/redirects.ts';
import { isSitemapPath } from '../sitemap.ts';

export function isSitePagePathReserved(path: string): boolean {
  return Object.hasOwn(legacyRedirects, path) || isSitemapPath(path);
}
