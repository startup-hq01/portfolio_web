import { gsap } from 'gsap';

const loader = document.querySelector<HTMLElement>('[data-home-loader]');

if (loader) {
  const content = loader.querySelector<HTMLElement>('.home-loader__content');
  const logo = loader.querySelector<HTMLElement>('.home-loader__logo-stack');
  const logoLayers = loader.querySelectorAll<HTMLElement>('.home-loader__logo-layer');
  const orbits = loader.querySelectorAll<HTMLElement>('.home-loader__orbit');
  const sparks = loader.querySelectorAll<HTMLElement>('.home-loader__spark');
  const brandParts = loader.querySelectorAll<HTMLElement>('.home-loader__brand span');
  const label = loader.querySelector<HTMLElement>('.home-loader__label');
  const progress = loader.querySelector<HTMLElement>('.home-loader__progress-bar');
  const topPanel = loader.querySelector<HTMLElement>('.home-loader__panel--top');
  const bottomPanel = loader.querySelector<HTMLElement>('.home-loader__panel--bottom');

  const finish = () => {
    loader.remove();
    document.documentElement.classList.remove('home-loader-active');
    window.dispatchEvent(new CustomEvent('home-loader:complete'));
  };

  gsap.set(logo, {
    opacity: 0,
    scale: 0.24,
    rotationX: -74,
    rotationY: -540,
    rotationZ: -18,
    z: -680,
    transformOrigin: '50% 50%',
  });
  gsap.set(logoLayers, { opacity: 0 });
  gsap.set(orbits, { opacity: 0, scale: 0.42, rotation: -150 });
  gsap.set(sparks, { opacity: 0, scale: 0 });
  gsap.set(brandParts, { opacity: 0, y: 24, rotationX: -70 });
  gsap.set(label, { opacity: 0, y: 10 });
  gsap.set(progress, { scaleX: 0, transformOrigin: '0% 50%' });

  const timeline = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: finish,
  });

  timeline
    .to(logo, {
      opacity: 1,
      scale: 1,
      rotationX: 0,
      rotationY: 0,
      rotationZ: 0,
      z: 0,
      duration: 0.9,
      ease: 'expo.out',
    }, 0.04)
    .to(logoLayers, {
      opacity: (index) => index === logoLayers.length - 1 ? 1 : 0.2 + index * 0.08,
      duration: 0.56,
      stagger: 0.035,
    }, 0.13)
    .to(orbits, {
      opacity: (index) => 0.5 - index * 0.1,
      scale: 1,
      rotation: 0,
      duration: 0.72,
      stagger: 0.07,
      ease: 'back.out(1.5)',
    }, 0.2)
    .to(sparks, {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      stagger: 0.08,
      ease: 'back.out(2.5)',
    }, 0.62)
    .to(brandParts, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.42,
      stagger: 0.08,
    }, 0.7)
    .to(label, { opacity: 1, y: 0, duration: 0.28 }, 0.94)
    .to(progress, { scaleX: 1, duration: 1.42, ease: 'power2.inOut' }, 0.08)
    .to(orbits, {
      rotation: (index) => index % 2 ? -28 : 32,
      duration: 0.68,
      ease: 'sine.inOut',
    }, 0.84)
    .to(content, { opacity: 0, scale: 1.08, duration: 0.3, ease: 'power2.in' }, 1.58)
    .to(topPanel, { yPercent: -100, duration: 0.42, ease: 'power4.inOut' }, 1.58)
    .to(bottomPanel, { yPercent: 100, duration: 0.42, ease: 'power4.inOut' }, 1.58);
}
