import { defineField, defineType } from 'sanity';

/** One option in a form's topic dropdown (formConfig.helpOptions). */
export const formHelpOption = defineType({
  name: 'formHelpOption',
  title: 'Form help option',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'value', title: 'Value', type: 'string', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'label', subtitle: 'value' } },
});
