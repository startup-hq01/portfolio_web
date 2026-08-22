import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const page = document.querySelector<HTMLElement>('[data-projects-page]');

if (page) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const titleLines = page.querySelectorAll<HTMLElement>('[data-projects-title]');
  const introItems = page.querySelectorAll<HTMLElement>('[data-projects-intro]');
  const heroVisual = page.querySelector<HTMLElement>('[data-projects-hero-visual]');
  const heroDiscs = page.querySelectorAll<HTMLElement>('[data-projects-disc]');
  const heroBadges = page.querySelectorAll<HTMLElement>('.projects-hero__badge');
  const heroOrbits = page.querySelectorAll<HTMLElement>('.projects-hero__orbit');

  if (!reducedMotion) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(titleLines, { yPercent: 118, opacity: 0, rotationZ: 3, duration: 0.88, stagger: 0.11 }, 0)
      .from(introItems, { y: 34, opacity: 0, duration: 0.68, stagger: 0.13 }, 0.2)
      .from(heroVisual, { scale: 0.76, opacity: 0, rotationY: -16, rotationX: 7, duration: 1.12, ease: 'expo.out' }, 0.06)
      .from(heroBadges, { y: 22, opacity: 0, scale: 0.88, duration: 0.54, stagger: 0.12, ease: 'back.out(1.7)' }, 0.62);

    gsap.to(heroOrbits[0], { rotation: '+=360', duration: 24, repeat: -1, ease: 'none' });
    gsap.to(heroOrbits[1], { rotation: '-=360', duration: 18, repeat: -1, ease: 'none' });
    gsap.to(heroDiscs[0], { y: -12, rotationZ: 16, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(heroDiscs[1], { y: 10, rotationZ: -13, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('[data-projects-scroll-cue]', { scaleX: 0.32, transformOrigin: '100% 50%', duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -100,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-projects-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
    }

    page.querySelectorAll<HTMLElement>('[data-projects-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 72,
        opacity: 0,
        duration: 0.92,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
    });

    page.querySelectorAll<HTMLElement>('[data-projects-case]').forEach((card, index) => {
      const visual = card.querySelector<HTMLElement>('[data-projects-case-visual]');
      const monogram = card.querySelector<HTMLElement>('.projects-case__monogram');
      const rings = card.querySelector<HTMLElement>('[data-projects-rings]');
      const serviceTags = card.querySelectorAll<HTMLElement>('[data-projects-services] span');

      gsap.from(card, {
        y: 95,
        opacity: 0,
        rotationX: 5,
        scale: 0.965,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 87%', once: true },
      });

      if (visual) {
        gsap.fromTo(
          visual,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          },
        );
      }

      if (monogram) {
        gsap.to(monogram, {
          y: index % 2 === 0 ? -40 : 40,
          rotationZ: index % 2 === 0 ? -4 : 4,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      }

      if (rings) {
        gsap.to(rings, {
          rotation: index % 2 === 0 ? 110 : -110,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.25 },
        });
      }

      gsap.from(serviceTags, {
        y: 18,
        opacity: 0,
        scale: 0.92,
        duration: 0.5,
        stagger: 0.07,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: card, start: 'top 70%', once: true },
      });
    });

    gsap.to('.projects-closing__orb--one', { x: -60, y: 48, scale: 1.14, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.projects-closing__orb--two', { x: 45, y: -30, scale: 1.2, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.projects-closing__ring', { rotation: 135, duration: 18, repeat: -1, ease: 'none' });
  }

  const canHover = !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover) {
    page.querySelectorAll<HTMLElement>('[data-projects-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--pointer-x', `${x}px`);
        card.style.setProperty('--pointer-y', `${y}px`);
        gsap.to(card, {
          rotateX: (y / rect.height - 0.5) * -3.5,
          rotateY: (x / rect.width - 0.5) * 4.5,
          y: -8,
          duration: 0.34,
          ease: 'power2.out',
        });
      });

      card.addEventListener('pointerleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.58, ease: 'power3.out' });
      });
    });

  }

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
