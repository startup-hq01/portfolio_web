import { defineArrayMember, defineField, defineType } from 'sanity';

const altField = defineField({ name: 'alt', title: 'Description (for accessibility)', type: 'string' });

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'type', title: 'Project type', description: 'Example: Brand Identity', type: 'string' }),
    defineField({ name: 'client', type: 'string' }),
    defineField({ name: 'summary', title: 'Short summary', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 5 }),
    defineField({
      name: 'services',
      title: 'Services provided',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'logo',
      title: 'Project logo',
      description: 'Shown on the project card when there is no cover image. SVG or transparent PNG works best.',
      type: 'image',
      fields: [altField],
    }),
    defineField({ name: 'cover', title: 'Cover image', type: 'image', options: { hotspot: true }, fields: [altField] }),
    defineField({
      name: 'gallery',
      title: 'Gallery images',
      type: 'array',
      of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField] })],
    }),
    defineField({ name: 'behanceUrl', title: 'Behance link', type: 'url' }),
    defineField({ name: 'featured', title: 'Show on home page', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', title: 'Sort order', type: 'number' }),
  ],
  orderings: [{ title: 'Sort order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'type', media: 'cover' } },
});
