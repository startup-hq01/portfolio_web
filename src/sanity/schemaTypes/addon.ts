import { defineField, defineType } from 'sanity';

export const addon = defineType({
  name: 'addon',
  title: 'Add-on',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'price', title: 'Price (Rs.)', type: 'number', validation: (r) => r.required().min(0) }),
    defineField({ name: 'description', type: 'string' }),
    defineField({ name: 'order', title: 'Sort order', type: 'number' }),
  ],
  preview: {
    select: { title: 'name', price: 'price' },
    prepare: ({ title, price }) => ({ title, subtitle: price != null ? `Rs. ${price.toLocaleString('en-LK')}` : '' }),
  },
});
