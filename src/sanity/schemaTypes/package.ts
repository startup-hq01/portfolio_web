import { defineArrayMember, defineField, defineType } from 'sanity';

export const pkg = defineType({
  name: 'package',
  title: 'Package',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      description: 'Used in links that pre-select this package, e.g. /packages?logo=gold',
      type: 'slug',
      options: { source: 'name' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Logo design', value: 'logo' },
          { title: 'Social media posts', value: 'social' },
          { title: 'Stationery (stand-alone)', value: 'stationery' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'billing',
      title: 'How it is charged',
      type: 'string',
      options: {
        list: [
          { title: 'One-time', value: 'once' },
          { title: 'Per post (customer picks quantity)', value: 'perPost' },
          { title: 'Monthly (customer picks months)', value: 'monthly' },
        ],
        layout: 'radio',
      },
      initialValue: 'once',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'price', title: 'Price (Rs.)', type: 'number', validation: (r) => r.required().min(0) }),
    defineField({ name: 'previousPrice', title: 'Previous price (shown crossed out)', type: 'number' }),
    defineField({
      name: 'postsPerMonth',
      title: 'Posts per month',
      type: 'number',
      hidden: ({ parent }) => parent?.billing !== 'monthly',
    }),
    defineField({ name: 'recommendedFor', title: 'Recommended for', type: 'string' }),
    defineField({ name: 'badge', title: 'Badge (optional)', description: 'Example: Popular', type: 'string' }),
    defineField({
      name: 'featureGroups',
      title: 'What is included',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureGroup',
          fields: [
            defineField({ name: 'title', title: 'Group title (optional)', type: 'string' }),
            defineField({ name: 'items', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
          ],
          preview: {
            select: { title: 'title', items: 'items' },
            prepare: ({ title, items }) => ({ title: title || 'Features', subtitle: (items || []).join(', ') }),
          },
        }),
      ],
    }),
    defineField({ name: 'freeItems', title: 'Free extras', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({
      name: 'availableAddons',
      title: 'Add-ons customers can buy with this package',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'addon' }] })],
    }),
    defineField({
      name: 'includedAddons',
      title: 'Add-ons already included (shown as "Included")',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'addon' }] })],
    }),
    defineField({ name: 'order', title: 'Sort order', type: 'number' }),
  ],
  orderings: [{ title: 'Price', name: 'price', by: [{ field: 'price', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', price: 'price', category: 'category' },
    prepare: ({ title, price, category }) => ({
      title,
      subtitle: `${{ social: 'Social media', stationery: 'Stationery' }[category as string] ?? 'Logo design'} · Rs. ${(price ?? 0).toLocaleString('en-LK')}`,
    }),
  },
});
