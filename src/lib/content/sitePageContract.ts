export const sitePageType = 'sitePage';

const reservedRoots = new Set(['api', 'blog', 'studio', '404', 'robots', 'sitemap']);

export function normalizeSitePagePath(value: string): string | undefined {
  const clean = value.replace(/^\/+|\/+$/g, '');
  const segments = clean.split('/');
  if (
    value.length > 242 ||
    reservedRoots.has(segments[0]) ||
    !segments.every((segment) => segment.length <= 63 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segment))
  )
    return;
  return `/${clean}/`;
}

export function safeContentLink(value: string | undefined): string | undefined {
  // URL parsers can strip control characters before interpreting a link.
  // eslint-disable-next-line no-control-regex
  if (!value || value.trim() !== value || /[\\\u0000-\u001f\u007f]/.test(value)) return;
  if (/^\/(?!\/)|^#[^\s]+$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol) && !url.username && !url.password) return value;
  } catch {
    return;
  }
}
