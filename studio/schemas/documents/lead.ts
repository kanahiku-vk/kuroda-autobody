import { defineField, defineType } from 'sanity';
import { EnvelopeIcon } from '@sanity/icons';

/**
 * Lead — one form submission (collection). Standard `_type` across all projects; new collection, no existing data.
 */
export const lead = defineType({
  name: 'lead',
  title: 'Lead',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'formSlug',
      title: 'Form',
      type: 'string',
      description: 'Identifier of the form that submitted this lead (e.g. contact, quote, consultation).',
    }),
    defineField({
      name: 'topic',
      title: 'Topic / Service',
      type: 'string',
    }),
    defineField({
      name: 'message',
      title: 'Message',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'pageUrl',
      title: 'Source Page URL',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'new',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'Contacted', value: 'contacted' },
          { title: 'Qualified', value: 'qualified' },
          { title: 'Closed', value: 'closed' },
          { title: 'Spam', value: 'spam' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted at',
      type: 'datetime',
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'notes',
      title: 'Internal Notes',
      type: 'text',
      rows: 3,
    }),
  ],
  orderings: [
    {
      title: 'Submitted, newest',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      email: 'email',
      formSlug: 'formSlug',
      status: 'status',
      submittedAt: 'submittedAt',
    },
    prepare({ title, email, formSlug, status, submittedAt }) {
      const date = submittedAt ? new Date(submittedAt).toLocaleDateString('en-US', { dateStyle: 'medium' }) : '';
      return {
        title: title || email || 'Unnamed lead',
        subtitle: [status?.toUpperCase(), formSlug, email, date].filter(Boolean).join(' · '),
      };
    },
  },
});
