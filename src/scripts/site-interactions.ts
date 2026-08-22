import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const footer = document.querySelector<HTMLElement>('[data-site-footer]');
const main = document.querySelector<HTMLElement>('main');
const isHome = Boolean(document.querySelector('[data-home-page]'));
const isProjects = Boolean(document.querySelector('[data-projects-page]'));
const isAbout = Boolean(document.querySelector('[data-about-page]'));
const isContact = Boolean(document.querySelector('[data-contact-page]'));

document.documentElement.classList.add('site-motion-ready');

const uniqueElements = (selector: string) =>
  Array.from(new Set(document.querySelectorAll<HTMLElement>(selector)));

const controls = uniqueElements([
  '.brand',
  '.menu-button',
  '.site-header nav a',
  '.header-cta',
  '.button',
  '.home-button',
  '.projects-button',
  '.home-text-link',
  '.home-package__link',
  '.projects-hero__jump',
  '.about-text-link',
  '.contact-text-link',
  '.contact-channel[href]',
  '.contact-list a',
  '.site-footer a',
].join(','));

controls.forEach((control) => {
  control.classList.add('site-motion-control');

  control.addEventListener('pointermove', (event) => {
    const rect = control.getBoundingClientRect();
    control.style.setProperty('--site-control-x', `${event.clientX - rect.left}px`);
    control.style.setProperty('--site-control-y', `${event.clientY - rect.top}px`);
  });

  if (!reducedMotion) {
    control.addEventListener('pointerdown', () => {
      gsap.to(control, { scale: 0.95, duration: 0.12, ease: 'power2.out' });
    });
    control.addEventListener('pointerup', () => {
      gsap.to(control, { scale: 1, duration: 0.38, ease: 'back.out(2.6)' });
    });
    control.addEventListener('pointercancel', () => {
      gsap.to(control, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  }
});

const magneticControls = uniqueElements('.header-cta, .button, .home-button, .projects-button');

if (canHover) {
  magneticControls.forEach((control) => {
    control.addEventListener('pointermove', (event) => {
      const rect = control.getBoundingClientRect();
      gsap.to(control, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.13,
        y: (event.clientY - rect.top - rect.height / 2) * 0.18,
        duration: 0.28,
        ease: 'power2.out',
      });
    });

    control.addEventListener('pointerleave', () => {
      gsap.to(control, { x: 0, y: 0, scale: 1, duration: 0.46, ease: 'back.out(2)' });
    });
  });
}

const cardSelector = [
  '.home-stat',
  '.home-stats__statement',
  '.home-package',
  '.home-founder__frame',
  '.package-card',
  '.calculator-panel',
  '.summary-panel',
  '.radio-inner',
  '.addon-inner',
  '.founder-visual',
  '.contact-form',
  '.case-block',
  '.cta-panel',
].join(',');

const cards = uniqueElements(cardSelector);

cards.forEach((card) => {
  card.classList.add('site-motion-card');

  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--site-card-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--site-card-y', `${event.clientY - rect.top}px`);
  });

  if (canHover && !card.matches('.radio-inner, .addon-inner')) {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      gsap.to(card, {
        rotateX: (event.clientY - rect.top) / rect.height * -3 + 1.5,
        rotateY: (event.clientX - rect.left) / rect.width * 4 - 2,
        y: -7,
        duration: 0.34,
        ease: 'power2.out',
      });
    });

    card.addEventListener('pointerleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.56, ease: 'power3.out' });
    });
  }
});

if (!reducedMotion) {
  const transition = document.querySelector<HTMLElement>('[data-site-transition]');
  const transitionTop = transition?.querySelector<HTMLElement>('[data-site-transition-top]');
  const transitionBottom = transition?.querySelector<HTMLElement>('[data-site-transition-bottom]');
  const transitionBrand = transition?.querySelector<HTMLElement>('[data-site-transition-brand]');
  const transitionLine = transition?.querySelector<HTMLElement>('[data-site-transition-line]');
  const transitionLabel = transition?.querySelector<HTMLElement>('[data-site-transition-label]');

  if (transition && transitionTop && transitionBottom && transitionBrand && transitionLine) {
    gsap.timeline({
      delay: 0.08,
      onComplete: () => {
        document.documentElement.classList.remove('site-transition-active');
        gsap.set(transition, { autoAlpha: 0 });
      },
    })
      .to(transitionBrand, { y: -10, scale: 0.94, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0)
      .to(transitionLine, { scaleX: 1, duration: 0.22, ease: 'power2.inOut' }, 0)
      .to(transitionTop, { yPercent: -101, duration: 0.42, ease: 'power3.inOut' }, 0.13)
      .to(transitionBottom, { yPercent: 101, duration: 0.42, ease: 'power3.inOut' }, 0.13);

    document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target === '_blank' ||
          link.hasAttribute('download')
        ) return;

        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.href === window.location.href) return;

        event.preventDefault();
        const destinationName = destination.pathname === '/'
          ? 'Home'
          : destination.pathname.split('/').filter(Boolean).pop()?.replaceAll('-', ' ') ?? 'Graphic Oasis';

        if (transitionLabel) transitionLabel.textContent = destinationName;
        document.documentElement.classList.add('site-transition-active');
        gsap.set(transition, { autoAlpha: 1 });
        gsap.set(transitionBrand, { y: 12, scale: 0.88, opacity: 0 });
        gsap.set(transitionLine, { scaleX: 0 });
        gsap.set(transitionTop, { yPercent: -101 });
        gsap.set(transitionBottom, { yPercent: 101 });

        gsap.timeline({ onComplete: () => window.location.assign(destination.href) })
          .to([transitionTop, transitionBottom], { yPercent: 0, duration: 0.34, ease: 'power3.inOut' }, 0)
          .to(transitionBrand, { y: 0, scale: 1, opacity: 1, duration: 0.24, ease: 'back.out(1.8)' }, 0.14)
          .to(transitionLine, { scaleX: 1, duration: 0.28, ease: 'power2.inOut' }, 0.12);
      });
    });

    window.addEventListener('pageshow', (event) => {
      if (!event.persisted) return;
      document.documentElement.classList.remove('site-transition-active');
      gsap.set(transition, { autoAlpha: 0 });
      gsap.set(transitionTop, { yPercent: -101 });
      gsap.set(transitionBottom, { yPercent: 101 });
    });
  }

  if (!isHome && !isProjects && !isAbout && !isContact) {
    const hero = document.querySelector<HTMLElement>('.page-hero, .project-detail-hero');

    if (hero) {
      const heroChildren = hero.querySelectorAll<HTMLElement>('.eyebrow, .display, .project-meta, .wrap > p:last-child');
      gsap.from(heroChildren, {
        y: 45,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        delay: 0.25,
        ease: 'power3.out',
      });

      const heroWrap = hero.querySelector<HTMLElement>('.wrap');
      if (heroWrap) {
        gsap.to(heroWrap, {
          y: -58,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 },
        });
      }
    }

    const revealElements = uniqueElements([
      '[data-reveal]',
      '.section-head',
      '.case-intro',
      '.skill-list',
      '.contact-list',
      '.features',
      '.cta-panel',
    ].join(',')).filter((element) =>
      !element.closest('.page-hero, .project-detail-hero') && !element.matches('.case-block')
    );

    revealElements.forEach((element) => {
      gsap.from(element, {
        y: 68,
        opacity: 0,
        scale: 0.985,
        duration: 0.88,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 86%', once: true },
      });
    });

    const staggerGroups = uniqueElements('.package-grid, .package-options, .addon-list, .case-visuals, .features, .skill-list, .contact-list, .contact-form');
    staggerGroups.forEach((group) => {
      const children = Array.from(group.children) as HTMLElement[];
      gsap.from(children, {
        y: 34,
        opacity: 0,
        scale: 0.97,
        duration: 0.64,
        stagger: 0.075,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%', once: true },
      });
    });
  }

  if (footer) {
    gsap.from(footer.children, {
      y: 42,
      opacity: 0,
      duration: 0.72,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: { trigger: footer, start: 'top 91%', once: true },
    });
  }

  document.querySelectorAll<HTMLInputElement>('.radio-card input, .addon-card input').forEach((input) => {
    input.addEventListener('change', () => {
      const surface = input.nextElementSibling as HTMLElement | null;
      if (surface) {
        gsap.fromTo(surface, { scale: 0.965 }, { scale: 1, duration: 0.42, ease: 'back.out(2.2)' });
      }
    });
  });

  window.addEventListener('package-price-change', () => {
    const priceItems = document.querySelectorAll<HTMLElement>('#summary-name, #base-price, #total-price, #addon-summary');
    gsap.fromTo(priceItems, { y: 8, opacity: 0.45 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.035, ease: 'power2.out' });
  });

  document.querySelectorAll<HTMLElement>('.skill-list span, .home-founder__principles span, .projects-case__services span').forEach((tag) => {
    tag.addEventListener('pointerenter', () => gsap.to(tag, { y: -4, scale: 1.035, duration: 0.25, ease: 'power2.out' }));
    tag.addEventListener('pointerleave', () => gsap.to(tag, { y: 0, scale: 1, duration: 0.36, ease: 'back.out(2)' }));
  });
}

if (main) {
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
