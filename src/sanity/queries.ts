import { groq } from 'next-sanity';

const img = `{ "url": asset->url, alt }`;

export const contentQuery = groq`{
  "settings": *[_type == "siteSettings"][0]{
    ...,
    process[]{ title, text }
  },
  "services": *[_type == "service"] | order(order asc, _createdAt asc){
    _id, title, summary, description, "deliverables": coalesce(deliverables, []), startingFrom
  },
  "projects": *[_type == "project"] | order(order asc, _createdAt asc){
    _id, title, "slug": slug.current, type, client, summary, description,
    "services": coalesce(services, []),
    logo${img},
    cover${img},
    "gallery": coalesce(gallery[]${img}, []),
    behanceUrl, featured
  },
  "packages": *[_type == "package"] | order(order asc, price asc){
    _id, "slug": slug.current, name, category, price, previousPrice, recommendedFor,
    billing, postsPerMonth, badge,
    "featureGroups": coalesce(featureGroups[]{ title, "items": coalesce(items, []) }, []),
    "freeItems": coalesce(freeItems, []),
    "availableAddons": coalesce(availableAddons[]._ref, []),
    "includedAddons": coalesce(includedAddons[]._ref, [])
  },
  "addons": *[_type == "addon"] | order(order asc, price asc){ _id, name, price, description },
  "about": *[_type == "about"][0]{
    ..., photo${img}, principles[]{ title, text }
  }
}`;
