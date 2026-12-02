import { defineMiddleware } from 'astro:middleware';
import { legacyRedirects } from '~/config/redirects';
import { isIndexableHost } from '~/lib/indexing';
import { normalizePath } from '~/lib/sitemap';

export const onRequest = defineMiddleware(async (context, next) => {
  const legacy = legacyRedirects[normalizePath(context.url.pathname)];
  if (legacy) return context.redirect(legacy, 301);

  const response = await next();

  if (isIndexableHost(context.url.host)) {
    response.headers.delete('X-Robots-Tag');
  } else {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
});
