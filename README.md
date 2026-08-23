# Graphic Oasis Portfolio

A motion-rich, multi-page portfolio website for Graphic Oasis, built with Astro.

## Features

- Responsive portfolio pages for Home, Projects, Packages, About, and Contact
- Animated page transitions, navigation, loaders, and interactive sections
- Project detail routes generated from shared site data
- Package pricing and inquiry flows for WhatsApp and email
- Branded SVG assets and reduced-motion accessibility support

## Tech stack

- [Astro](https://astro.build/)
- [GSAP](https://gsap.com/)
- [Motion](https://motion.dev/)
- TypeScript, JavaScript, and CSS

## Local development

Node.js 22.12 or newer is required.

```sh
npm install
npx astro dev --background
```

Astro serves the site at `http://localhost:4321` by default. Manage the background server with:

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

## Production build

```sh
npm run build
npm run preview
```

The production output is generated in `dist/`.
