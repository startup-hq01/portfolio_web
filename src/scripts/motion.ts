import { animate, inView, scroll, spring, stagger } from 'motion';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const easeOut = [0.16, 1, 0.3, 1] as const;
const openingDelay = prefersReducedMotion ? 0.08 : 0.5;

document.documentElement.classList.add('motion-active');

const curtain = document.querySelector<HTMLElement>('.page-curtain');
if (curtain) {
  animate(
    curtain,
    { scaleY: [1, 1, 0] },
    {
      duration: prefersReducedMotion ? 0.2 : 1.18,
      times: prefersReducedMotion ? [0, 0.2, 1] : [0, 0.42, 1],
      ease: easeOut,
      delay: openingDelay,
    },
  ).then(() => {
    curtain.style.display = 'none';
  });
}

const header = document.querySelector<HTMLElement>('.site-header');
if (header) {
  animate(
    header,
    {
      opacity: [0, 1],
      y: prefersReducedMotion ? [0, 0] : [-24, 0],
    },
    { duration: prefersReducedMotion ? 0.2 : 0.68, delay: openingDelay + 0.34, ease: easeOut },
  );
}

const heroItems = document.querySelectorAll<HTMLElement>(
  '.hero-copy > .eyebrow, .hero-copy .hero-line, .hero-copy > p, .hero-actions, ' +
  '.page-hero .eyebrow, .page-hero .display, .page-hero .wrap > p:last-child, ' +
  '.project-detail-hero .eyebrow, .project-detail-hero .display, .project-meta',
);

if (heroItems.length) {
  animate(
    heroItems,
    {
      opacity: [0, 1],
      y: prefersReducedMotion ? [0, 0] : [52, 0],
      filter: prefersReducedMotion ? ['blur(0px)', 'blur(0px)'] : ['blur(8px)', 'blur(0px)'],
    },
    {
      duration: prefersReducedMotion ? 0.28 : 0.86,
      delay: stagger(prefersReducedMotion ? 0.025 : 0.1, { startDelay: openingDelay + 0.42 }),
      ease: easeOut,
    },
  );
}

const heroArt = document.querySelector<HTMLElement>('.hero-art');
if (heroArt) {
  animate(
    heroArt,
    {
      opacity: [0, 1],
      scale: prefersReducedMotion ? [1, 1] : [0.72, 1],
      rotate: prefersReducedMotion ? [0, 0] : [-12, 0],
    },
    { duration: prefersReducedMotion ? 0.25 : 1.2, delay: openingDelay + 0.68, ease: easeOut },
  );
}

document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element, index) => {
  if (element.closest('.hero, .page-hero, .project-detail-hero')) return;

  animate(
    element,
    {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 46,
      scale: prefersReducedMotion ? 1 : 0.985,
      filter: prefersReducedMotion ? 'blur(0px)' : 'blur(6px)',
    },
    { duration: 0 },
  );

  inView(
    element,
    () => {
      animate(
        element,
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
        {
          duration: prefersReducedMotion ? 0.26 : 0.82,
          delay: prefersReducedMotion ? 0 : (index % 3) * 0.07,
          ease: easeOut,
        },
      );
    },
    { margin: '0px 0px -8% 0px', amount: 0.14 },
  );
});

const staggerGroups = document.querySelectorAll<HTMLElement>(
  '.stats, .skill-list, .contact-list, .addon-list, .package-options, .case-visuals',
);

staggerGroups.forEach((group) => {
  const children = Array.from(group.children) as HTMLElement[];
  if (!children.length) return;

  animate(
    children,
    { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    { duration: 0 },
  );

  inView(
    group,
    () => {
      animate(
        children,
        { opacity: 1, y: 0 },
        {
          duration: prefersReducedMotion ? 0.22 : 0.58,
          delay: stagger(prefersReducedMotion ? 0.02 : 0.08),
          ease: easeOut,
        },
      );
    },
    { amount: 0.12, margin: '0px 0px -7% 0px' },
  );
});

const progress = document.querySelector<HTMLElement>('.scroll-progress');
if (progress) {
  scroll((value) => {
    progress.style.transform = `scaleX(${value})`;
  });
}

if (!prefersReducedMotion) {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero && heroArt) {
    scroll(animate(heroArt, { y: [0, -86], scale: [1, 0.94] }, { ease: 'linear' }), {
      target: hero,
      offset: ['start start', 'end start'],
    });
  }

  const blob = document.querySelector<SVGPathElement>('.liquid-blob path');
  if (blob) {
    animate(
      blob,
      {
        d: [
          'M50 5 C75 5 95 25 95 50 C95 75 75 95 50 95 C25 95 5 75 5 50 C5 25 25 5 50 5 Z',
          'M50 8 C84 2 94 31 88 55 C82 82 65 94 40 90 C14 86 2 67 10 43 C18 18 27 14 50 8 Z',
          'M50 5 C75 5 95 25 95 50 C95 75 75 95 50 95 C25 95 5 75 5 50 C5 25 25 5 50 5 Z',
        ],
      },
      { duration: 8, repeat: Infinity, ease: 'easeInOut' },
    );
  }

  document.querySelectorAll<HTMLElement>('.ambient-orb').forEach((orb, index) => {
    animate(
      orb,
      {
        x: index ? [0, -55, 22, 0] : [0, 42, -18, 0],
        y: index ? [0, 30, -20, 0] : [0, -28, 16, 0],
        scale: [1, 1.12, 0.94, 1],
      },
      { duration: index ? 17 : 13, repeat: Infinity, ease: 'easeInOut' },
    );
  });
}

if (canHover && !prefersReducedMotion) {
  const cursor = document.querySelector<HTMLElement>('.motion-cursor');
  if (cursor) {
    window.addEventListener(
      'pointermove',
      (event) => {
        animate(cursor, { x: event.clientX - 9, y: event.clientY - 9 }, { duration: 0.16, ease: 'easeOut' });
      },
      { passive: true },
    );

    document.querySelectorAll<HTMLElement>('a, button, label, input, textarea, select').forEach((target) => {
      target.addEventListener('pointerenter', () => {
        animate(cursor, { scale: 2.15, backgroundColor: 'rgba(0, 194, 168, .18)' }, { duration: 0.2 });
      });
      target.addEventListener('pointerleave', () => {
        animate(cursor, { scale: 1, backgroundColor: 'rgba(0, 194, 168, 0)' }, { duration: 0.2 });
      });
    });
  }

  document.querySelectorAll<HTMLElement>('.project-card, .package-card, .case-block').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
      const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      animate(card, { rotateX, rotateY, y: -7 }, { type: spring, stiffness: 360, damping: 28 });
    });
    card.addEventListener('pointerleave', () => {
      animate(card, { rotateX: 0, rotateY: 0, y: 0 }, { type: spring, stiffness: 300, damping: 24 });
    });
  });

  document.querySelectorAll<HTMLElement>('.button, .header-cta').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      animate(
        button,
        {
          x: (event.clientX - rect.left - rect.width / 2) * 0.14,
          y: (event.clientY - rect.top - rect.height / 2) * 0.2,
        },
        { type: spring, stiffness: 420, damping: 24 },
      );
    });
    button.addEventListener('pointerleave', () => {
      animate(button, { x: 0, y: 0 }, { type: spring, stiffness: 360, damping: 22 });
    });
  });
}

document.querySelectorAll<HTMLElement>('.stat strong').forEach((stat) => {
  const target = Number(stat.textContent?.replace(/\D/g, '') || 0);
  const suffix = stat.textContent?.includes('%') ? '%' : stat.textContent?.includes('+') ? '+' : '';
  inView(stat, () => {
    animate(0, target, {
      duration: prefersReducedMotion ? 0.25 : 1.45,
      ease: 'easeOut',
      onUpdate: (value) => {
        stat.textContent = `${String(Math.round(value)).padStart(target < 10 ? 2 : 1, '0')}${suffix}`;
      },
    });
  });
});

document.querySelectorAll<HTMLInputElement>('.radio-card input, .addon-card input').forEach((input) => {
  input.addEventListener('change', () => {
    const card = input.nextElementSibling as HTMLElement | null;
    if (card) {
      animate(
        card,
        { scale: [1, prefersReducedMotion ? 1.015 : 1.035, 1] },
        { duration: 0.38, ease: easeOut },
      );
    }
  });
});

window.addEventListener('package-price-change', () => {
  const total = document.querySelector<HTMLElement>('#total-price');
  if (total) {
    animate(
      total,
      {
        scale: [1, prefersReducedMotion ? 1.03 : 1.14, 1],
        color: ['#00c2a8', '#55f2dd', '#00c2a8'],
      },
      { duration: 0.5, ease: easeOut },
    );
  }
});

const menuButton = document.querySelector<HTMLElement>('.menu-button');
const mobileNav = document.querySelector<HTMLElement>('.site-header nav');
menuButton?.addEventListener('click', () => {
  if (!mobileNav?.classList.contains('open')) return;
  animate(
    mobileNav.querySelectorAll('a'),
    { opacity: [0, 1], x: prefersReducedMotion ? [0, 0] : [-18, 0] },
    { duration: 0.35, delay: stagger(0.05), ease: easeOut },
  );
});
