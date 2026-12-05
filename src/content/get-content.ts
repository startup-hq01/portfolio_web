import { cache } from 'react';
import { client } from '@/sanity/client';
import { isSanityConfigured } from '@/sanity/env';
import { contentQuery } from '@/sanity/queries';
import { fallback } from './fallback';
import type { SiteContent } from './types';

// Pages re-fetch from Sanity at most once a minute, so edits go live quickly.
export const REVALIDATE_SECONDS = 60;

type Loose<T> = { [K in keyof T]?: T[K] | null };

// Copy over only the fields an editor actually filled in.
function merge<T extends object>(base: T, override?: Loose<T> | null): T {
  if (!override) return base;
  const out = { ...base };
  for (const key of Object.keys(base) as (keyof T)[]) {
    const value = override[key];
    const empty = value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
    if (!empty) out[key] = value as T[keyof T];
  }
  return out;
}

const list = <T,>(items: T[] | null | undefined, base: T[]) => (items && items.length ? items : base);

export const getContent = cache(async (): Promise<SiteContent> => {
  if (!isSanityConfigured) return fallback;

  try {
    const data = await client.fetch<Loose<SiteContent>>(contentQuery, {}, { next: { revalidate: REVALIDATE_SECONDS } });
    return {
      settings: merge(fallback.settings, data.settings),
      about: merge(fallback.about, data.about),
      services: list(data.services, fallback.services),
      projects: list(data.projects, fallback.projects),
      packages: list(data.packages, fallback.packages),
      addons: list(data.addons, fallback.addons),
    };
  } catch (err) {
    console.error('Sanity fetch failed, using built-in content.', err);
    return fallback;
  }
});
