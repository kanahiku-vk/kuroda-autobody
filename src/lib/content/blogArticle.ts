import { collectHeadings, sectionWordCount } from '@massic/sections/core';
import type { BlogContentBlock, BlogPost } from './types';

export interface TocItem {
  id: string;
  title: string;
}

const hostHeadings = (block: Record<string, unknown>) => {
  const { _type, _key, level, text } = block as BlogContentBlock & { level?: number; text?: string };
  return _type === 'heading' && level === 2 && text ? [{ key: _key, text }] : [];
};

export function getArticleHeadings(post: BlogPost) {
  return collectHeadings(
    post.contentBlocks.map((block) => (block._type === 'massicSection' ? block.section : block)),
    hostHeadings
  );
}

export function getArticleToc(post: BlogPost): TocItem[] {
  return getArticleHeadings(post).map(({ id, text }) => ({ id, title: text }));
}

/** Reading time in whole minutes (≈ 200 wpm), minimum 1. */
export function getReadingMinutes(post: BlogPost): number {
  const words = post.contentBlocks.reduce((count, block) => {
    if (block._type === 'paragraph' || block._type === 'heading') return count + block.text.split(/\s+/).length;
    if (block._type === 'massicSection') return count + sectionWordCount(block.section);
    if (block._type === 'list') return count + block.items.reduce((n, item) => n + item.html.split(/\s+/).length, 0);
    return count;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}
