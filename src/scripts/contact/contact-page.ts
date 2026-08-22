import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const page = document.querySelector<HTMLElement>('[data-contact-page]');

if (page) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const form = page.querySelector<HTMLFormElement>('#contact-form');

  if (!reducedMotion) {
    const titleLines = page.querySelectorAll<HTMLElement>('[data-contact-title]');
    const introItems = page.querySelectorAll<HTMLElement>('[data-contact-intro]');
    const heroVisual = page.querySelector<HTMLElement>('[data-contact-visual]');

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(titleLines, { yPercent: 118, opacity: 0, rotationZ: 3, duration: 0.86, stagger: 0.11 }, 0.28)
      .from(introItems, { y: 34, opacity: 0, duration: 0.66, stagger: 0.12 }, 0.42)
      .from(heroVisual, { scale: 0.75, opacity: 0, rotationY: -15, rotationX: 7, duration: 1.08, ease: 'expo.out' }, 0.3)
      .from('.contact-hero__stamp', { y: 20, opacity: 0, scale: 0.9, duration: 0.52, ease: 'back.out(1.7)' }, 0.84);

    gsap.to('.contact-hero__orbit--outer', { rotation: '+=360', duration: 24, repeat: -1, ease: 'none' });
    gsap.to('.contact-hero__orbit--inner', { rotation: '-=360', duration: 18, repeat: -1, ease: 'none' });
    gsap.to('.contact-hero__message', { y: -12, rotationZ: -4, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.contact-availability i, .contact-form__status i', { opacity: 0.35, scale: 0.72, duration: 0.85, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -92,
        scale: 0.93,
        ease: 'none',
        scrollTrigger: { trigger: '[data-contact-hero]', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });
    }

    page.querySelectorAll<HTMLElement>('[data-contact-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 74,
        opacity: 0,
        scale: 0.98,
        duration: 0.92,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 85%', once: true },
      });
    });

    page.querySelectorAll<HTMLElement>('[data-contact-stagger]').forEach((group) => {
      gsap.from(group.children, {
        y: 50,
        opacity: 0,
        scale: 0.97,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%', once: true },
      });
    });

    if (form) {
      gsap.from(form, {
        y: 82,
        opacity: 0,
        rotationY: -3,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: form, start: 'top 86%', once: true },
      });

      gsap.from(form.querySelectorAll('[data-contact-field]'), {
        y: 30,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: form, start: 'top 76%', once: true },
      });
    }
  }

  if (canHover) {
    page.querySelectorAll<HTMLElement>('[data-contact-card]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--contact-pointer-x', `${x}px`);
        card.style.setProperty('--contact-pointer-y', `${y}px`);
        gsap.to(card, {
          rotateX: (y / rect.height - 0.5) * -5,
          rotateY: (x / rect.width - 0.5) * 6,
          x: 5,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
      card.addEventListener('pointerleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, x: 0, duration: 0.5, ease: 'power3.out' });
      });
    });
  }

  form?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select').forEach((field) => {
    field.addEventListener('input', () => field.classList.remove('contact-field--invalid'));
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const invalidFields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')).filter((field) => !field.checkValidity());
    if (invalidFields.length) {
      invalidFields.forEach((field) => field.classList.add('contact-field--invalid'));
      invalidFields[0].focus();
      if (!reducedMotion) gsap.fromTo(invalidFields, { x: -7 }, { x: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)' });
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent(`Project inquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`);
    const button = form.querySelector<HTMLButtonElement>('.contact-button');
    const note = form.querySelector<HTMLElement>('#contact-form-note');

    if (button) button.querySelector('span')!.textContent = 'Opening email…';
    if (note) note.textContent = 'Your project details are ready. Opening your email app now.';

    if (reducedMotion) {
      window.location.href = `mailto:graphicoasisnm@gmail.com?subject=${subject}&body=${body}`;
      return;
    }

    gsap.timeline({ onComplete: () => { window.location.href = `mailto:graphicoasisnm@gmail.com?subject=${subject}&body=${body}`; } })
      .to(button, { scale: 0.96, duration: 0.12, ease: 'power2.out' })
      .to(button, { scale: 1, duration: 0.34, ease: 'back.out(2.3)' })
      .fromTo(note, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 }, 0.08);
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
