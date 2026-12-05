// Shapes the pages work with. Sanity queries project into these, and the
// fallback content in ./fallback.ts uses the same shapes.

export type Img = { url: string; alt?: string };

export type TextBlock = { title: string; text: string };

export type SiteSettings = {
  name: string;
  heroTitle: string;
  heroSubline: string; // "|"-separated list shown under the slogan
  packagesTitle: string;
  packagesIntro: string;
  portfolioTitle: string;
  portfolioIntro: string;
  contactTitle: string;
  contactName: string;
  contactBio: string;
  ctaTitle: string;
  ctaText: string;
  footerText: string;
  whatsapp: string; // digits only, with country code, e.g. 94705222539
  phone: string;
  email: string;
  location: string;
  behance?: string;
  tiktok?: string;
  facebook?: string;
  process: TextBlock[];
};

export type Service = {
  _id: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  startingFrom?: string;
};

export type Project = {
  _id: string;
  title: string;
  slug: string;
  type: string;
  client?: string;
  summary: string;
  description?: string;
  services: string[];
  logo?: Img; // project logo, shown on the card when there is no cover image
  cover?: Img;
  gallery: Img[];
  behanceUrl?: string;
  featured?: boolean;
};

export type FeatureGroup = { title?: string; items: string[] };

export type Billing = 'once' | 'perPost' | 'monthly';

export type Package = {
  _id: string;
  slug: string;
  name: string;
  category: 'logo' | 'social' | 'stationery';
  price: number;
  previousPrice?: number;
  recommendedFor?: string;
  billing: Billing;
  postsPerMonth?: number;
  badge?: string;
  featureGroups: FeatureGroup[];
  freeItems: string[];
  availableAddons: string[]; // add-on _ids that can be bought with this package
  includedAddons: string[]; // add-on _ids already part of this package
};

export type Addon = { _id: string; name: string; price: number; description?: string };

export type About = {
  founderName: string;
  headline: string;
  intro: string;
  photo?: Img;
  role: string;
  body: string[];
  skills: string[];
  tools: string[];
  background: string[];
  principles: TextBlock[];
};

export type SiteContent = {
  settings: SiteSettings;
  services: Service[];
  projects: Project[];
  packages: Package[];
  addons: Addon[];
  about: About;
};
