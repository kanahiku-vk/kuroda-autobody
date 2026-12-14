import { defineField, defineType } from 'sanity';
import { ClipboardIcon } from '@sanity/icons';

/**
 * Form — one form definition (collection). Standard `_type` across all projects; new collection, no existing data.
 */
export const formConfig = defineType({
  name: 'formConfig',
  title: 'Form',
  type: 'document',
  icon: ClipboardIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Form Name',
      type: 'string',
      description: 'Internal name shown in Sanity Studio (e.g. Contact Form, Quote Request).',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Form Slug / ID',
      type: 'slug',
      description: 'Unique identifier used by the frontend and form worker (e.g. contact, quote).',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'intro',
      title: 'Intro Text',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'submitLabel',
      title: 'Submit Button Label',
      type: 'string',
      initialValue: 'Submit',
    }),
    defineField({
      name: 'successMessage',
      title: 'Success Message',
      type: 'text',
      rows: 2,
      initialValue: 'Thank you! We received your message and will get back to you shortly.',
    }),
    defineField({
      name: 'helpOptions',
      title: 'Topic / Dropdown Options',
      type: 'array',
      of: [{ type: 'formHelpOption' }],
    }),
    defineField({
      name: 'recipientEmails',
      title: 'Notification Recipients',
      type: 'array',
      description: 'Optional override emails for lead notifications.',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'enabled',
      title: 'Enabled',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      enabled: 'enabled',
    },
    prepare({ title, slug, enabled }) {
      return {
        title: title || 'Untitled form',
        subtitle: [slug ? `/${slug}` : 'No slug', enabled === false ? 'Disabled' : 'Active'].join(' · '),
      };
    },
  },
});
