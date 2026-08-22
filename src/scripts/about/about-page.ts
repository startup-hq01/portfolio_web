import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const page = document.querySelector<HTMLElement>('[data-about-page]');

if (page) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reducedMotion) {
    const titleLines = page.querySelectorAll<HTMLElement>('[data-about-title]');
    const introItems = page.querySelectorAll<HTMLElement>('[data-about-intro]');
    const heroVisual = page.querySelector<HTMLElement>('[data-about-visual]');
    const heroNotes = page.querySelectorAll<HTMLElement>('.about-hero__note');

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(titleLines, { yPercent: 118, opacity: 0, rotationZ: 3, duration: 0.86, stagger: 0.11 }, 0.28)
      .from(introItems, { y: 34, opacity: 0, duration: 0.66, stagger: 0.12 }, 0.42)
      .from(heroVisual, { scale: 0.75, opacity: 0, rotationY: -15, rotationX: 7, duration: 1.08, ease: 'expo.out' }, 0.3)
      .from(heroNotes, { y: 20, opacity: 0, scale: 0.9, duration: 0.52, stagger: 0.12, ease: 'back.out(1.7)' }, 0.84);

    gsap.to('.about-hero__orbit--one', { rotation: '+=360', duration: 23, repeat: -1, ease: 'none' });
    gsap.to('.about-hero__orbit--two', { rotation: '-=360', duration: 18, repeat: -1, ease: 'none' });
    gsap.to('.about-hero__disc', { y: -12, rotationZ: 3, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -92,
        scale: 0.93,
        ease: 'none',
        scrollTrigger: { trigger: '[data-about-hero]', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });
    }

    page.querySelectorAll<HTMLElement>('[data-about-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 76,
        opacity: 0,
        scale: 0.98,
        duration: 0.92,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 85%', once: true },
      });
    });

    page.querySelectorAll<HTMLElement>('[data-about-stagger]').forEach((group) => {
      gsap.from(group.children, {
        y: 56,
        opacity: 0,
        scale: 0.965,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%', once: true },
      });
    });

    gsap.to('.about-story__ring', {
      rotation: 150,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: { trigger: '.about-story__visual', start: 'top bottom', end: 'bottom top', scrub: 1 },
    });

    gsap.to('.about-closing__orb--one', { x: -58, y: 48, scale: 1.15, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.about-closing__orb--two', { rotation: 130, duration: 17, repeat: -1, ease: 'none' });
  }

  if (canHover) {
    page.querySelectorAll<HTMLElement>('[data-about-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--about-pointer-x', `${x}px`);
        card.style.setProperty('--about-pointer-y', `${y}px`);
        gsap.to(card, {
          rotateX: (y / rect.height - 0.5) * -5,
          rotateY: (x / rect.width - 0.5) * 6,
          y: -8,
          duration: 0.34,
          ease: 'power2.out',
        });
      });
      card.addEventListener('pointerleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.56, ease: 'power3.out' });
      });
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
