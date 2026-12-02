import { defineArrayMember, defineField, defineType } from 'sanity';
import { massicHeroField, massicSectionMembers, massicSourceField } from '@massic/sections/sanity';
import { ComposeIcon } from '@sanity/icons';
import { richTextBlock } from '../objects/richText';
import { faqItems } from '../objects/sectionContent';

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog',
  type: 'document',
  icon: ComposeIcon,
  groups: [{ name: 'content', title: 'Content' }],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'Used in the URL: /blog/your-slug. Publish to make the article live — no code deploy needed.',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Short summary shown on listing cards.',
      validation: (r) => r.required().max(280),
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title tag',
      type: 'string',
      group: 'content',
      description: 'Optional. The browser-tab / search-result title. Leave empty to use "Title | Kuroda Autobody".',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO meta description',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional. Search-result description (120–160 characters). Leave empty to use the excerpt.',
    }),
    defineField({
      name: 'publishDate',
      title: 'Publish date',
      type: 'datetime',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      group: 'content',
      initialValue: 'Kuroda Autobody',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'content',
      description: 'Primary category shown on the article page and listing cards.',
      options: {
        list: [
          { title: 'Collision Repair', value: 'Collision Repair' },
          { title: 'Insurance & Claims', value: 'Insurance & Claims' },
          { title: 'Paint & Finish', value: 'Paint & Finish' },
          { title: 'ADAS & Safety', value: 'ADAS & Safety' },
          { title: 'Maintenance', value: 'Maintenance' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'content',
      description: 'Keyword tags shown in the article sidebar. Type a tag and press Enter.',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'image',
      title: 'Cover image (upload)',
      type: 'image',
      group: 'content',
      description: 'Listing card and the photo at the top of the article. Extra photos go in the article body below.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'imageUrl',
      title: 'Cover image URL',
      type: 'url',
      group: 'content',
      description: 'Used if no image is uploaded. Leave empty to show the placeholder.',
    }),
    defineField({
      name: 'imageAlt',
      title: 'Image alt text (when using a URL)',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'heroStyle',
      title: 'Article header',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Photo and text', value: 'split' },
          { title: 'Centered text', value: 'centered' },
        ],
        layout: 'radio',
      },
      initialValue: 'split',
    }),
    defineField({
      name: 'heroSummary',
      title: 'Article introduction',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Shown in the centered header. The excerpt is used for listings and as the fallback.',
      hidden: ({ document }) => document?.heroStyle !== 'centered',
    }),
    defineField({
      name: 'showSiteCta',
      title: 'Show the site’s article calls to action',
      type: 'boolean',
      group: 'content',
      initialValue: true,
    }),
    defineField({
      name: 'ctaImage',
      title: 'Closing CTA photo (upload)',
      type: 'image',
      group: 'content',
      description:
        'Photo beside "Schedule Your Estimate Today" at the end of the article. Empty → the shared blog photo.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    { ...massicHeroField, group: 'content' },
    { ...massicSourceField, group: 'content' },
    defineField({
      name: 'body',
      title: 'Article body',
      type: 'array',
      group: 'content',
      description:
        'Write the article in order. Use the image button in the toolbar to insert photos anywhere — as many as the story needs. Each image can have alt text and an optional caption.',
      of: [
        richTextBlock,
        ...massicSectionMembers,
        defineArrayMember({
          name: 'faq',
          title: 'FAQ accordion',
          type: 'object',
          fields: [faqItems],
          preview: {
            select: { items: 'items' },
            prepare: ({ items }) => ({ title: 'FAQ accordion', subtitle: `${items?.length ?? 0} questions` }),
          },
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (r) => r.required().warning('Describe the photo for accessibility and SEO.'),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
        defineArrayMember({
          type: 'object',
          name: 'table',
          title: 'Table',
          fields: [
            defineField({
              name: 'caption',
              title: 'Caption (optional)',
              type: 'string',
            }),
            defineField({
              name: 'headerRow',
              title: 'Column headers',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'Add 2–6 column headers. The first column is typically the row label.',
              validation: (r) => r.min(2).max(6),
            }),
            defineField({
              name: 'rows',
              title: 'Rows',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'tableRow',
                  title: 'Row',
                  fields: [
                    defineField({
                      name: 'cells',
                      title: 'Cells (one per column)',
                      type: 'array',
                      of: [{ type: 'string' }],
                    }),
                  ],
                  preview: {
                    select: { cells: 'cells' },
                    prepare({ cells }: { cells?: string[] }) {
                      return { title: (cells ?? []).join(' · ') || 'Empty row' };
                    },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: { caption: 'caption', headerRow: 'headerRow' },
            prepare({ caption, headerRow }: { caption?: string; headerRow?: string[] }) {
              const cols = Array.isArray(headerRow) ? headerRow.join(', ') : '';
              return { title: caption || 'Table', subtitle: cols || 'Add column headers above' };
            },
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'callout',
          title: 'Callout box',
          fields: [
            defineField({
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: '💡 Tip', value: 'tip' },
                  { title: 'ℹ️ Info', value: 'info' },
                  { title: '⚠️ Warning', value: 'warning' },
                  { title: '📝 Note', value: 'note' },
                ],
                layout: 'radio',
              },
              initialValue: 'tip',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'text',
              title: 'Content',
              type: 'text',
              rows: 3,
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { type: 'type', text: 'text' },
            prepare({ type, text }: { type?: string; text?: string }) {
              const emoji: Record<string, string> = { tip: '💡', info: 'ℹ️', warning: '⚠️', note: '📝' };
              return { title: `${emoji[type ?? ''] ?? '📝'} ${text?.substring(0, 60) ?? 'Empty callout'}` };
            },
          },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Publish date, newest',
      name: 'publishDateDesc',
      by: [{ field: 'publishDate', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'slug.current', media: 'image', date: 'publishDate' },
    prepare({ title, subtitle, media, date }) {
      const when = date ? new Date(date).toLocaleDateString('en-US', { dateStyle: 'medium' }) : 'No date';
      return {
        title: title || 'Untitled post',
        subtitle: [subtitle ? `/blog/${subtitle}` : 'No slug', when].join(' · '),
        media,
      };
    },
  },
});
