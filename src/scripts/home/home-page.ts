import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const homePage = document.querySelector<HTMLElement>('[data-home-page]');

if (homePage) {
  const titleLines = homePage.querySelectorAll<HTMLElement>('[data-home-title-line]');
  const introItems = homePage.querySelectorAll<HTMLElement>('[data-home-intro]');
  const heroVisual = homePage.querySelector<HTMLElement>('[data-home-visual]');
  const heroDisc = homePage.querySelector<HTMLElement>('.home-hero__logo-disc');
  const heroOrbits = homePage.querySelectorAll<HTMLElement>('.home-hero__orbit');
  const floatingNotes = homePage.querySelectorAll<HTMLElement>('.home-hero__floating-note');
  let introStarted = false;

  const playIntro = () => {
    if (introStarted) return;
    introStarted = true;

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(titleLines, { yPercent: 115, opacity: 0, rotationZ: 3, duration: 0.82, stagger: 0.1 }, 0)
      .from(introItems, { y: 34, opacity: 0, duration: 0.65, stagger: 0.12 }, 0.18)
      .from(heroVisual, { scale: 0.78, opacity: 0, rotationY: -14, rotationX: 8, duration: 1.05, ease: 'expo.out' }, 0.05)
      .from(floatingNotes, { y: 20, opacity: 0, scale: 0.9, duration: 0.5, stagger: 0.12, ease: 'back.out(1.7)' }, 0.58);
  };

  const waitForLoader = () => {
    if (!document.querySelector('[data-home-loader]')) {
      playIntro();
      return;
    }
    window.requestAnimationFrame(waitForLoader);
  };

  window.addEventListener('home-loader:complete', playIntro, { once: true });
  waitForLoader();
  window.setTimeout(playIntro, 2050);

  gsap.to(heroOrbits[0], { rotation: '+=360', duration: 22, repeat: -1, ease: 'none' });
  gsap.to(heroOrbits[1], { rotation: '-=360', duration: 17, repeat: -1, ease: 'none' });
  gsap.to(heroOrbits[2], { rotation: '+=360', duration: 30, repeat: -1, ease: 'none' });
  gsap.to(heroDisc, { y: -12, rotationZ: 3, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('[data-scroll-cue]', { scaleX: 0.35, transformOrigin: '100% 50%', duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  if (heroVisual) {
    gsap.to(heroVisual, {
      y: -95,
      scale: 0.92,
      ease: 'none',
      scrollTrigger: {
        trigger: '[data-home-hero]',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.1,
      },
    });
  }

  const marqueeRoot = homePage.querySelector<HTMLElement>('[data-home-marquee-root]');
  const marquee = homePage.querySelector<HTMLElement>('[data-home-marquee]');
  const marqueeGroup = homePage.querySelector<HTMLElement>('[data-home-marquee-group]');
  const reduceMarqueeMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (marqueeRoot && marquee && marqueeGroup && !reduceMarqueeMotion) {
    let marqueeTween: gsap.core.Tween | null = null;
    let marqueeFrame = 0;

    const buildMarqueeLoop = () => {
      marqueeFrame = 0;
      marqueeTween?.kill();
      gsap.set(marquee, { x: 0 });

      const loopDistance = marqueeGroup.getBoundingClientRect().width;
      if (loopDistance <= 0) return;

      marqueeTween = gsap.to(marquee, {
        x: -loopDistance,
        duration: loopDistance / 72,
        repeat: -1,
        ease: 'none',
      });
    };

    const scheduleMarqueeLoop = () => {
      if (marqueeFrame) window.cancelAnimationFrame(marqueeFrame);
      marqueeFrame = window.requestAnimationFrame(buildMarqueeLoop);
    };

    marqueeRoot.addEventListener('pointerenter', () => {
      if (marqueeTween) gsap.to(marqueeTween, { timeScale: 0.16, duration: 0.45, ease: 'power2.out' });
    });
    marqueeRoot.addEventListener('pointerleave', () => {
      if (marqueeTween) gsap.to(marqueeTween, { timeScale: 1, duration: 0.65, ease: 'power2.out' });
    });

    const marqueeObserver = new ResizeObserver(scheduleMarqueeLoop);
    marqueeObserver.observe(marqueeGroup);
    window.addEventListener('resize', scheduleMarqueeLoop, { passive: true });
    document.fonts?.ready.then(scheduleMarqueeLoop);
    buildMarqueeLoop();
  }

  homePage.querySelectorAll<HTMLElement>('[data-home-reveal]').forEach((element) => {
    gsap.fromTo(
      element,
      { y: 74, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', toggleActions: 'play none none none' },
      },
    );
  });

  homePage.querySelectorAll<HTMLElement>('[data-home-stagger]').forEach((group) => {
    const children = Array.from(group.children) as HTMLElement[];
    gsap.fromTo(
      children,
      { y: 62, opacity: 0, scale: 0.975 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.78,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%', toggleActions: 'play none none none' },
      },
    );
  });

  const stats = homePage.querySelector<HTMLElement>('[data-home-stats]');
  if (stats) {
    ScrollTrigger.create({
      trigger: stats,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        stats.querySelectorAll<HTMLElement>('[data-home-count]').forEach((counter) => {
          const target = Number(counter.dataset.homeCount ?? 0);
          const pad = Number(counter.dataset.homePad ?? 1);
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.35,
            ease: 'power3.out',
            onUpdate: () => {
              counter.textContent = String(Math.round(state.value)).padStart(pad, '0');
            },
          });
        });
      },
    });
  }

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    homePage.querySelectorAll<HTMLElement>('[data-home-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = (x / rect.width - 0.5) * 7;
        const rotateX = (y / rect.height - 0.5) * -6;
        card.style.setProperty('--pointer-x', `${x}px`);
        card.style.setProperty('--pointer-y', `${y}px`);
        gsap.to(card, { rotateX, rotateY, y: -8, duration: 0.35, ease: 'power2.out' });
      });

      card.addEventListener('pointerleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.55, ease: 'power3.out' });
      });
    });

  }

  const founderOrbit = homePage.querySelector<HTMLElement>('.home-founder__orbit');
  if (founderOrbit) {
    gsap.to(founderOrbit, {
      rotation: 160,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: { trigger: '[data-home-founder-visual]', start: 'top bottom', end: 'bottom top', scrub: 1 },
    });
  }

  gsap.to('.home-closing__orb--one', { x: -55, y: 45, scale: 1.14, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.home-closing__orb--two', { rotation: 120, duration: 16, repeat: -1, ease: 'none' });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
