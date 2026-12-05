import { defineArrayMember, defineField, defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({ name: 'founderName', title: 'Founder name', type: 'string' }),
    defineField({ name: 'headline', type: 'string' }),
    defineField({ name: 'intro', type: 'text', rows: 3 }),
    defineField({
      name: 'photo',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Description (for accessibility)', type: 'string' })],
    }),
    defineField({ name: 'role', title: 'Role / title', type: 'string' }),
    defineField({ name: 'body', title: 'Story paragraphs', type: 'array', of: [defineArrayMember({ type: 'text', rows: 4 })] }),
    defineField({ name: 'skills', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'tools', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({
      name: 'background',
      title: 'Academic background',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({ name: 'principles', type: 'array', of: [defineArrayMember({ type: 'textBlock' })] }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});
