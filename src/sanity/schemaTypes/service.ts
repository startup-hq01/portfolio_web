import { defineArrayMember, defineField, defineType } from 'sanity';

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'One-line summary', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 4 }),
    defineField({ name: 'deliverables', title: 'What you get', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'startingFrom', title: 'Starting price (optional)', description: 'Example: Rs. 5,000', type: 'string' }),
    defineField({ name: 'order', title: 'Sort order', description: 'Lower numbers show first.', type: 'number' }),
  ],
  orderings: [{ title: 'Sort order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'summary' } },
});
