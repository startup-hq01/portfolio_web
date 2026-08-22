export const contact = {
  email: 'graphicoasisnm@gmail.com',
  phone: '+94 70 5222 539',
  whatsapp: '94705222539',
  location: 'Pitigala, Galle, Sri Lanka',
};

export const projects = [
  {
    slug: 'ceylion-corp',
    title: 'Ceylion Corp',
    type: 'Corporate Brand Identity',
    year: '2025',
    client: 'Ceylion Corp',
    summary: 'A premium identity system built to give a modern Sri Lankan corporation clarity, confidence, and room to grow.',
    services: ['Brand strategy', 'Logo design', 'Visual identity', 'Brand applications'],
    colors: ['#09264a', '#08c4ad', '#eff7f7'],
    monogram: 'CC',
  },
  {
    slug: 'graphic-oasis',
    title: 'Graphic Oasis',
    type: 'Brand Identity',
    year: '2025',
    client: 'Graphic Oasis',
    summary: 'A refreshed visual world that turns motion, direction, and creative renewal into a distinctive design brand.',
    services: ['Logo system', 'Color direction', 'Typography', 'Digital identity'],
    colors: ['#0b1f3b', '#00c2a8', '#aab4c3'],
    monogram: 'GO',
  },
];

export const logoPackages = [
  { name: 'Bronze', price: 5000, note: 'For social pages and essential logo needs.', featured: false, features: ['Premium custom logo', 'Primary logo version', 'High-resolution PNG & JPG'], addons: ['Social Media Cover'] },
  { name: 'Gold', price: 8000, note: 'A confident foundation for small businesses.', featured: true, features: ['Premium custom logo', 'PNG, JPG, AI & PDF files', 'Transparent & color versions', 'Color palette', 'Free 3D mockup'], addons: ['Business Card', 'Letterhead', 'Social Media Cover'] },
  { name: 'Platinum', price: 20000, note: 'A complete, responsive brand identity system.', featured: false, features: ['Full logo file suite', 'Responsive logo family', 'Favicon & social assets', 'Business card & letterhead', 'Complete brand guidelines', 'Free social media post on request'], addons: ['Business Card', 'Letterhead', 'Social Media Cover'] },
  { name: 'Diamond', price: 35000, note: 'Our highest-touch identity experience.', featured: false, features: ['Two initial logo concepts', 'Complete Platinum-level system', 'Company profile design', 'Free social media post on request'], addons: ['Business Card', 'Letterhead', 'Social Media Cover'] },
];

export const socialPackages = [
  { name: 'Single Post', price: 1400, note: 'One focused social media design.', features: ['1 social media post design'] },
  { name: 'Bronze Monthly', price: 4500, previousPrice: 4800, note: 'A simple, steady monthly presence.', features: ['3 social media designs per month'] },
  { name: 'Gold Monthly', price: 6000, previousPrice: 7000, note: 'More room to tell your story.', features: ['5 social media designs per month'] },
  { name: 'Platinum Monthly', price: 10000, previousPrice: 14000, note: 'For brands that need consistent momentum.', features: ['10 social media designs per month'] },
];

export const addons = [
  { name: 'Social Media Cover', price: 500, description: 'A polished cover design for your chosen platform.' },
  { name: 'Business Card', price: 1000, description: 'A professional, brand-aligned business card.' },
  { name: 'Letterhead', price: 1000, description: 'A clean letterhead for official communication.' },
];

export const formatLkr = (value) => `Rs. ${new Intl.NumberFormat('en-LK').format(value)}`;
