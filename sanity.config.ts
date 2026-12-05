'use client';

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schemaTypes, singletonTypes } from './src/sanity/schemaTypes';

export default defineConfig({
  name: 'graphic-oasis',
  title: 'Graphic Oasis',
  basePath: '/studio',
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons can't be created again from the "new document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem().title('About page').id('about').child(S.document().schemaType('about').documentId('about')),
            S.divider(),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('project').title('Projects'),
            S.divider(),
            S.listItem()
              .title('Logo packages')
              .child(S.documentList().title('Logo packages').filter('_type == "package" && category == "logo"').defaultOrdering([{ field: 'price', direction: 'asc' }])),
            S.listItem()
              .title('Social media packages')
              .child(S.documentList().title('Social media packages').filter('_type == "package" && category == "social"').defaultOrdering([{ field: 'price', direction: 'asc' }])),
            S.listItem()
              .title('Stationery packages')
              .child(S.documentList().title('Stationery packages').filter('_type == "package" && category == "stationery"').defaultOrdering([{ field: 'price', direction: 'asc' }])),
            S.documentTypeListItem('package').title('All packages'),
            S.documentTypeListItem('addon').title('Add-ons'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
