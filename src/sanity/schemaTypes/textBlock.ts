import { defineField, defineType } from 'sanity';

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Title & text',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', type: 'text', rows: 2 }),
  ],
});
