import { massicHeroField, massicSectionMembers, massicSourceField } from '@massic/sections/sanity';
import { DocumentTextIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { isSitePagePathReserved } from '../../../src/lib/content/sitePageRoutes';
import { normalizeSitePagePath, safeContentLink, sitePageType } from '../../../src/lib/content/sitePageContract';
import { faqItems, richBody } from '../objects/sectionContent';

const heading = (required = true) =>
  defineField({
    name: 'heading',
    title: 'Heading',
    type: 'string',
    validation: (r) => (required ? r.required() : r),
  });

const description = defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 });

const link = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: 'object',
    validation: (r) => (required ? r.required() : r),
    fields: [
      defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
      defineField({
        name: 'href',
        title: 'URL',
        type: 'string',
        validation: (r) => r.required().custom((value) => !!safeContentLink(value) || 'Enter a valid link.'),
      }),
    ],
  });

const itemList = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({ type: 'string' })],
    validation: (r) => r.required().min(1),
  });

const preview = (subtitle: string) => ({
  select: { title: 'heading' },
  prepare: ({ title }: { title?: string }) => ({ title: title || subtitle, subtitle: title ? subtitle : undefined }),
});

export const sitePage = defineType({
  name: sitePageType,
  title: 'Page',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO & URL' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'path',
      title: 'Page address',
      description:
        'Use the full path, for example /services/example/. Changing a published address also changes its URL.',
      type: 'string',
      group: 'seo',
      validation: (r) =>
        r.required().custom(async (value, ctx) => {
          if (!value) return true;
          if (normalizeSitePagePath(value) !== value)
            return 'Enter an available address with lowercase path segments and a slash at each end.';
          if (isSitePagePathReserved(value)) return 'This address is already used by the website.';
          const id = ctx.document?._id?.replace(/^drafts\./, '') ?? '';
          const duplicate = await ctx
            .getClient({ apiVersion: '2025-02-19' })
            .withConfig({ perspective: 'raw', useCdn: false })
            .fetch<boolean>('count(*[_type == $type && path == $path && !(_id in $ids)]) > 0', {
              type: sitePageType,
              path: value,
              ids: [id, `drafts.${id}`],
            });
          return !duplicate || 'A page already uses this address.';
        }),
    }),
    defineField({ name: 'seoTitle', title: 'Title tag', type: 'string', group: 'seo' }),
    defineField({ name: 'seoDescription', title: 'Meta description', type: 'text', rows: 3, group: 'seo' }),
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'content',
      fields: [
        heading(),
        description,
        defineField({
          name: 'variant',
          title: 'Hero layout',
          type: 'string',
          initialValue: 'centered',
          options: {
            list: [
              { title: 'Centered', value: 'centered' },
              { title: 'Compact', value: 'minimal' },
            ],
          },
        }),
        link('primaryLink', 'Primary button'),
        link('secondaryLink', 'Secondary button'),
        defineField({
          name: 'image',
          title: 'Photo',
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string', validation: (r) => r.required() })],
        }),
      ],
    }),
    { ...massicHeroField, group: 'content' },
    { ...massicSourceField, group: 'seo' },
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'array',
      group: 'content',
      validation: (r) => r.required().min(1),
      of: [
        ...massicSectionMembers,
        defineArrayMember({
          name: 'pageChecklist',
          title: 'Split checklist',
          type: 'object',
          fields: [
            heading(),
            description,
            itemList('items', 'Checklist items'),
            link('link', 'Button'),
            defineField({
              name: 'listSide',
              title: 'Checklist position',
              type: 'string',
              options: { list: ['left', 'right'], layout: 'radio' },
              initialValue: 'right',
            }),
          ],
          preview: preview('Split checklist'),
        }),
        defineArrayMember({
          name: 'pageCardGrid',
          title: 'Card grid',
          type: 'object',
          fields: [
            heading(),
            description,
            defineField({
              name: 'columns',
              title: 'Columns on large screens',
              type: 'number',
              options: { list: [2, 3], layout: 'radio' },
              initialValue: 3,
            }),
            defineField({
              name: 'items',
              title: 'Cards',
              type: 'array',
              validation: (r) => r.required().min(1),
              of: [
                defineArrayMember({
                  name: 'pageCard',
                  title: 'Card',
                  type: 'object',
                  fields: [
                    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
                    description,
                    link('link', 'Card link'),
                  ],
                  preview: { select: { title: 'title', subtitle: 'description' } },
                }),
              ],
            }),
          ],
          preview: preview('Card grid'),
        }),
        defineArrayMember({
          name: 'pageRichText',
          title: 'Rich text',
          type: 'object',
          fields: [heading(false), richBody('body', 'Body')],
          preview: preview('Rich text'),
        }),
        defineArrayMember({
          name: 'pageScope',
          title: 'Included and excluded',
          type: 'object',
          fields: [
            heading(),
            defineField({ name: 'includedLabel', title: 'Included heading', type: 'string', initialValue: 'Included' }),
            itemList('included', 'Included items'),
            defineField({ name: 'excludedLabel', title: 'Excluded heading', type: 'string', initialValue: 'Excluded' }),
            itemList('excluded', 'Excluded items'),
          ],
          preview: preview('Included and excluded'),
        }),
        defineArrayMember({
          name: 'pageCta',
          title: 'Call to action',
          type: 'object',
          fields: [heading(), description, link('link', 'Button', true)],
          preview: preview('Call to action'),
        }),
        defineArrayMember({
          name: 'pageContact',
          title: 'Contact details',
          type: 'object',
          fields: [
            heading(),
            defineField({ name: 'address', title: 'Address', type: 'text', rows: 2 }),
            defineField({ name: 'phone', title: 'Phone and contact information', type: 'string' }),
            defineField({ name: 'hours', title: 'Hours', type: 'string' }),
            richBody('directions', 'Directions or visiting notes', false),
            link('map', 'Map link'),
          ],
          preview: preview('Contact details'),
        }),
        defineArrayMember({
          name: 'pageDetails',
          title: 'Detailed list',
          type: 'object',
          fields: [
            heading(),
            defineField({
              name: 'items',
              title: 'Items',
              type: 'array',
              validation: (rule) => rule.required().min(1),
              of: [
                defineArrayMember({
                  name: 'pageDetail',
                  title: 'Item',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'title',
                      title: 'Title',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    richBody('body', 'Description', false),
                  ],
                  preview: { select: { title: 'title' } },
                }),
              ],
            }),
          ],
          preview: preview('Detailed list'),
        }),
        defineArrayMember({
          name: 'pageColumns',
          title: 'Two columns',
          type: 'object',
          fields: [heading(), richBody('left', 'Left column'), richBody('right', 'Right column')],
          preview: preview('Two columns'),
        }),
        defineArrayMember({
          name: 'pageHighlight',
          title: 'Highlight',
          type: 'object',
          fields: [heading(), richBody('body', 'Statement')],
          preview: preview('Highlight'),
        }),
        defineArrayMember({
          name: 'pageFaq',
          title: 'FAQ',
          type: 'object',
          fields: [heading(), faqItems],
          preview: preview('FAQ'),
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'path', media: 'hero.image' } },
});
