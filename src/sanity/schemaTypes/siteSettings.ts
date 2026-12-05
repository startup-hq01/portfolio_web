import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'home', title: 'Home page', default: true },
    { name: 'pages', title: 'Page headings' },
    { name: 'contact', title: 'Contact details' },
    { name: 'process', title: 'How we work' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Studio name', type: 'string', group: 'home' }),
    defineField({ name: 'heroTitle', title: 'Slogan', type: 'string', group: 'home' }),
    defineField({
      name: 'heroSubline',
      title: 'Line under the slogan',
      description: 'Separate items with "|". Example: Logo and Visual Identity | Data Visuals',
      type: 'string',
      group: 'home',
    }),
    defineField({ name: 'ctaTitle', title: 'Contact banner: title', type: 'string', group: 'home' }),
    defineField({ name: 'ctaText', title: 'Contact banner: text', type: 'text', rows: 2, group: 'home' }),
    defineField({ name: 'footerText', title: 'Footer text', type: 'string', group: 'home' }),

    defineField({ name: 'packagesTitle', title: 'Packages page: heading', type: 'string', group: 'pages' }),
    defineField({ name: 'packagesIntro', title: 'Packages page: intro', type: 'text', rows: 3, group: 'pages' }),
    defineField({ name: 'portfolioTitle', title: 'Portfolio page: heading', type: 'string', group: 'pages' }),
    defineField({ name: 'portfolioIntro', title: 'Portfolio page: intro', type: 'string', group: 'pages' }),
    defineField({ name: 'contactTitle', title: 'Contact page: heading', type: 'string', group: 'pages' }),

    defineField({ name: 'contactName', title: 'Contact card: name', type: 'string', group: 'contact' }),
    defineField({ name: 'contactBio', title: 'Contact card: short bio', type: 'text', rows: 4, group: 'contact' }),

    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number',
      description: 'Digits only, with country code and no "+" or spaces. Example: 94705222539',
      type: 'string',
      group: 'contact',
      validation: (r) => r.regex(/^\d{8,15}$/, { name: 'digits only' }),
    }),
    defineField({ name: 'phone', title: 'Phone (as shown on the site)', type: 'string', group: 'contact' }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'contact' }),
    defineField({ name: 'location', title: 'Location', type: 'string', group: 'contact' }),
    defineField({ name: 'behance', title: 'Behance link', type: 'url', group: 'contact' }),
    defineField({ name: 'tiktok', title: 'TikTok link', type: 'url', group: 'contact' }),
    defineField({ name: 'facebook', title: 'Facebook link', type: 'url', group: 'contact' }),

    defineField({
      name: 'process',
      title: 'Process steps',
      type: 'array',
      group: 'process',
      of: [defineArrayMember({ type: 'textBlock' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
