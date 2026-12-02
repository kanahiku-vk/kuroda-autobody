import { defineArrayMember, defineField } from 'sanity';
import { richTextBlock } from './richText';

export const richBody = (name: string, title: string, required = true) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [richTextBlock],
    validation: (rule) => (required ? rule.required().min(1) : rule),
  });

export const faqItems = defineField({
  name: 'items',
  title: 'Questions',
  type: 'array',
  validation: (rule) => rule.required().min(1),
  of: [
    defineArrayMember({
      name: 'faqItem',
      title: 'Question',
      type: 'object',
      fields: [
        defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
        richBody('answer', 'Answer'),
      ],
      preview: { select: { title: 'question' } },
    }),
  ],
});
