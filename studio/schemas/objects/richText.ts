import { defineArrayMember, defineField } from 'sanity';
import { safeContentLink } from '../../../src/lib/content/sitePageContract';

export const richTextBlock = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Paragraph', value: 'normal' },
    { title: 'Heading 2', value: 'h2' },
    { title: 'Heading 3', value: 'h3' },
    { title: 'Heading 4', value: 'h4' },
    { title: 'Quote', value: 'blockquote' },
  ],
  lists: [
    { title: 'Bullet list', value: 'bullet' },
    { title: 'Numbered list', value: 'number' },
  ],
  marks: {
    decorators: [
      { title: 'Bold', value: 'strong' },
      { title: 'Italic', value: 'em' },
      { title: 'Underline', value: 'underline' },
      { title: 'Code', value: 'code' },
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          defineField({
            name: 'href',
            title: 'URL',
            type: 'string',
            validation: (r) => r.required().custom((value) => !!safeContentLink(value) || 'Enter a valid link.'),
          }),
          defineField({ name: 'blank', title: 'Open in new tab', type: 'boolean', initialValue: true }),
        ],
      },
    ],
  },
});
