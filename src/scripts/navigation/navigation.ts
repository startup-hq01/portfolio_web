import { gsap } from 'gsap';

const header = document.querySelector<HTMLElement>('[data-site-header]');

if (header) {
  const brand = header.querySelector<HTMLElement>('.brand');
  const brandMark = brand?.querySelector<HTMLImageElement>('img');
  const nav = header.querySelector<HTMLElement>('nav');
  const navLinks = Array.from(header.querySelectorAll<HTMLAnchorElement>('nav a'));
  const menuButton = header.querySelector<HTMLButtonElement>('.menu-button');
  const cta = header.querySelector<HTMLElement>('.header-cta');
  const progress = header.querySelector<HTMLElement>('[data-nav-progress]');
  const spotlight = header.querySelector<HTMLElement>('[data-nav-spotlight]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let entrancePlayed = false;
  let menuOpen = false;
  let lastScrollY = window.scrollY;
  let scrollFrame = 0;

  const playEntrance = () => {
    if (entrancePlayed) return;
    entrancePlayed = true;

    if (reducedMotion) {
      gsap.from(header, { opacity: 0, duration: 0.18, ease: 'none' });
      return;
    }

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(brand, { y: -24, opacity: 0, rotationY: -18, duration: 0.62 }, 0)
      .from(brandMark, { scale: 0.55, rotationZ: -45, duration: 0.7, ease: 'back.out(2)' }, 0.05)
      .from(navLinks, { y: -18, opacity: 0, duration: 0.48, stagger: 0.055 }, 0.12)
      .from(cta, { x: 24, opacity: 0, scale: 0.92, duration: 0.55, ease: 'back.out(1.8)' }, 0.3)
      .from(menuButton, { scale: 0.7, opacity: 0, duration: 0.42, ease: 'back.out(2)' }, 0.2);
  };

  const waitForHomeLoader = () => {
    if (!document.querySelector('[data-home-loader]')) {
      playEntrance();
      return;
    }
    window.requestAnimationFrame(waitForHomeLoader);
  };

  const hasHomeLoader = Boolean(document.querySelector('[data-home-loader]'));
  if (hasHomeLoader) {
    window.addEventListener('home-loader:complete', playEntrance, { once: true });
    window.setTimeout(playEntrance, 2150);
    waitForHomeLoader();
  } else {
    window.setTimeout(playEntrance, 520);
  }

  if (!reducedMotion && brand && brandMark && desktopPointer.matches) {
    brand.addEventListener('pointermove', (event) => {
      const rect = brand.getBoundingClientRect();
      gsap.to(brand, {
        rotateX: (event.clientY - rect.top - rect.height / 2) * -0.18,
        rotateY: (event.clientX - rect.left - rect.width / 2) * 0.12,
        y: -2,
        duration: 0.28,
        ease: 'power2.out',
      });
      gsap.to(brandMark, { rotationZ: 12, scale: 1.08, duration: 0.32, ease: 'power2.out' });
    });

    brand.addEventListener('pointerleave', () => {
      gsap.to(brand, { rotateX: 0, rotateY: 0, y: 0, duration: 0.5, ease: 'power3.out' });
      gsap.to(brandMark, { rotationZ: 0, scale: 1, duration: 0.48, ease: 'back.out(2)' });
    });
  }

  if (!reducedMotion && spotlight && desktopPointer.matches) {
    const moveSpotlightX = gsap.quickTo(spotlight, 'x', { duration: 0.42, ease: 'power3.out' });
    const moveSpotlightY = gsap.quickTo(spotlight, 'y', { duration: 0.42, ease: 'power3.out' });

    header.addEventListener('pointerenter', () => gsap.to(spotlight, { opacity: 1, duration: 0.3 }));
    header.addEventListener('pointermove', (event) => {
      const rect = header.getBoundingClientRect();
      moveSpotlightX(event.clientX - rect.left);
      moveSpotlightY(event.clientY - rect.top);
    });
    header.addEventListener('pointerleave', () => gsap.to(spotlight, { opacity: 0, duration: 0.4 }));
  }

  if (!reducedMotion && desktopPointer.matches) {
    navLinks.forEach((link) => {
      link.addEventListener('pointerenter', () => gsap.to(link, { y: -2, duration: 0.24, ease: 'power2.out' }));
      link.addEventListener('pointerleave', () => gsap.to(link, { y: 0, duration: 0.36, ease: 'back.out(2)' }));
    });
  }

  const setMenuState = (open: boolean, immediate = false) => {
    if (!nav || !menuButton) return;
    menuOpen = open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-menu-open', open);

    if (open) {
      nav.classList.add('open');
      gsap.to(header, { yPercent: 0, duration: immediate ? 0 : 0.24, ease: 'power2.out' });
      if (!reducedMotion && !immediate) {
        gsap.fromTo(nav, { y: -18, opacity: 0, scale: 0.985 }, { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out' });
        gsap.fromTo(navLinks, { x: -28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, stagger: 0.055, ease: 'power3.out' });
      }
      return;
    }

    if (immediate || reducedMotion) {
      nav.classList.remove('open');
      gsap.set(navLinks, { clearProps: 'transform,opacity' });
      return;
    }

    gsap.to(navLinks, { x: 18, opacity: 0, duration: 0.2, stagger: 0.025, ease: 'power2.in' });
    gsap.to(nav, {
      y: -14,
      opacity: 0,
      scale: 0.985,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => {
        nav.classList.remove('open');
        gsap.set(nav, { clearProps: 'transform,opacity' });
        gsap.set(navLinks, { clearProps: 'transform,opacity' });
      },
    });
  };

  menuButton?.addEventListener('click', () => setMenuState(!menuOpen));
  navLinks.forEach((link) => link.addEventListener('click', () => {
    if (menuOpen) setMenuState(false, true);
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenuState(false);
      menuButton?.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && menuOpen) setMenuState(false, true);
  });

  const updateScrollState = () => {
    scrollFrame = 0;
    const currentY = Math.max(window.scrollY, 0);
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const direction = currentY > lastScrollY ? 1 : -1;

    header.classList.toggle('site-header--scrolled', currentY > 24);
    if (progress) gsap.set(progress, { scaleX: Math.min(currentY / maxScroll, 1) });

    if (!reducedMotion && !menuOpen) {
      if (currentY > 150 && direction > 0 && currentY - lastScrollY > 2) {
        gsap.to(header, { yPercent: -108, duration: 0.34, ease: 'power3.inOut', overwrite: 'auto' });
      } else if (direction < 0 || currentY < 150) {
        gsap.to(header, { yPercent: 0, duration: 0.32, ease: 'power3.out', overwrite: 'auto' });
      }
    }

    lastScrollY = currentY;
  };

  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollState);
  }, { passive: true });

  updateScrollState();
}
