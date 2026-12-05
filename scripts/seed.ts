// Copies the built-in content into Sanity so the client starts with a filled-in Studio.
// Run once after connecting the project:  npm run seed
// Safe to re-run: documents are replaced by id, nothing is duplicated.

import { createReadStream } from 'node:fs';
import { basename, join } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { fallback } from '../src/content/fallback';
import type { Img } from '../src/content/types';

const client = getCliClient({ apiVersion: '2025-10-01' });
const uploaded = new Map<string, string>();

async function image(img?: Img) {
  if (!img?.url) return undefined;
  let assetId = uploaded.get(img.url);
  if (!assetId) {
    const file = join(process.cwd(), 'public', img.url);
    const asset = await client.assets.upload('image', createReadStream(file), { filename: basename(file) });
    assetId = asset._id;
    uploaded.set(img.url, assetId);
  }
  return { _type: 'image', asset: { _type: 'reference', _ref: assetId }, alt: img.alt };
}

const key = (i: number) => `k${i}`;
const ref = (id: string, i: number) => ({ _type: 'reference', _ref: id, _key: key(i) });
const blocks = (items: { title: string; text: string }[]) => items.map((b, i) => ({ _type: 'textBlock', _key: key(i), ...b }));

async function run() {
  const { settings, about, services, projects, packages, addons } = fallback;
  const tx = client.transaction();

  tx.createOrReplace({ _id: 'siteSettings', _type: 'siteSettings', ...settings, process: blocks(settings.process) });

  tx.createOrReplace({
    _id: 'about',
    _type: 'about',
    ...about,
    photo: await image(about.photo),
    principles: blocks(about.principles),
  });

  services.forEach((s, i) => tx.createOrReplace({ _type: 'service', ...s, order: i + 1 }));

  for (const [i, p] of projects.entries()) {
    const gallery = [];
    for (const [gi, g] of p.gallery.entries()) gallery.push({ ...(await image(g)), _key: key(gi) });
    tx.createOrReplace({
      _type: 'project',
      ...p,
      slug: { _type: 'slug', current: p.slug },
      logo: await image(p.logo),
      cover: await image(p.cover),
      gallery,
      order: i + 1,
    });
  }

  addons.forEach((a, i) => tx.createOrReplace({ _type: 'addon', ...a, order: i + 1 }));

  packages.forEach((p, i) =>
    tx.createOrReplace({
      _type: 'package',
      ...p,
      slug: { _type: 'slug', current: p.slug },
      featureGroups: p.featureGroups.map((g, gi) => ({ _type: 'featureGroup', _key: key(gi), ...g })),
      availableAddons: p.availableAddons.map(ref),
      includedAddons: p.includedAddons.map(ref),
      order: i + 1,
    })
  );

  await tx.commit();
  console.log('Seeded Sanity with the built-in content.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
