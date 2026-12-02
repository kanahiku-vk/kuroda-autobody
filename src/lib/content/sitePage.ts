import type { Section as MassicSection } from '@massic/sections/core';
import { isSanityConfigured, sanityClient } from '../sanity/client';
import type { SanityImageFields } from '../sanity/image';
import type { SanityPortableBlock } from './sanity';
import { normalizeSitePagePath, safeContentLink, sitePageType } from './sitePageContract';
import { isSitePagePathReserved } from './sitePageRoutes';

export interface PageLink {
  label: string;
  href: string;
}

interface Section {
  _key: string;
  heading: string;
  description?: string;
}

export type SitePageSection =
  | (Section & { _type: 'pageChecklist'; items: string[]; listSide?: 'left' | 'right'; link?: PageLink })
  | (Section & {
      _type: 'pageCardGrid';
      columns?: 2 | 3;
      items: { title: string; description?: string; link?: PageLink }[];
    })
  | (Omit<Section, 'heading'> & { _type: 'pageRichText'; heading?: string; body: SanityPortableBlock[] })
  | (Section & {
      _type: 'pageScope';
      included: string[];
      excluded: string[];
      includedLabel?: string;
      excludedLabel?: string;
    })
  | (Section & { _type: 'pageCta'; link: PageLink })
  | (Section & {
      _type: 'pageContact';
      address?: string;
      phone?: string;
      hours?: string;
      directions?: SanityPortableBlock[];
      map?: PageLink;
    })
  | (Section & { _type: 'pageDetails'; items: { title: string; body?: SanityPortableBlock[] }[] })
  | (Section & { _type: 'pageColumns'; left: SanityPortableBlock[]; right: SanityPortableBlock[] })
  | (Section & { _type: 'pageHighlight'; body: SanityPortableBlock[] })
  | (Section & { _type: 'pageFaq'; items: { question: string; answer: SanityPortableBlock[] }[] });

export interface SitePage {
  title: string;
  path: string;
  seoTitle?: string;
  seoDescription?: string;
  hero?: {
    heading: string;
    variant?: 'centered' | 'minimal';
    description?: string;
    primaryLink?: PageLink;
    secondaryLink?: PageLink;
    image?: SanityImageFields;
  };
  massicHero?: MassicSection[];
  sections: (SitePageSection | MassicSection)[];
}

export function validPageLink(link: PageLink | undefined): PageLink | undefined {
  return link?.label?.trim() && safeContentLink(link.href) ? link : undefined;
}

const byPath = '*[_type == $type && path == $path && !defined(massicSource.publicationId)]';

export async function getSitePage(path: string): Promise<SitePage | undefined> {
  if (!isSanityConfigured || normalizeSitePagePath(path) !== path || isSitePagePathReserved(path)) return;
  const pages = await sanityClient.fetch<SitePage[]>(
    `${byPath}[0...2]{
    title, path, seoTitle, seoDescription,
    hero{heading, variant, description, primaryLink, secondaryLink, image{asset, crop, hotspot, alt, "src": asset->url}},
    massicHero, sections
  }`,
    { type: sitePageType, path }
  );
  if (pages.length > 1) throw new Error(`Duplicate Sanity site page path: ${path}`);
  return pages[0];
}

