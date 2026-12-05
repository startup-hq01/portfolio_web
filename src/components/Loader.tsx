'use client';

import { useEffect, useState } from 'react';

const MIN_VISIBLE_MS = 700;

// Full-screen loading screen: only the stacked primary logo on #f4f7fa.
// Rendered on the server so it covers the first paint; CSS hides it after a
// few seconds even if JavaScript never runs.
export function Loader() {
  const [state, setState] = useState<'show' | 'leaving' | 'gone'>('show');

  useEffect(() => {
    const start = performance.now();
    let timer: number;
    const hide = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      timer = window.setTimeout(() => {
        setState('leaving');
        document.documentElement.removeAttribute('data-loading'); // starts the page's entrance animations
      }, wait);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    return () => {
      window.removeEventListener('load', hide);
      window.clearTimeout(timer);
    };
  }, []);

  if (state === 'gone') return null;

  return (
    <div
      className={`loader${state === 'leaving' ? ' is-leaving' : ''}`}
      aria-hidden="true"
      onTransitionEnd={() => state === 'leaving' && setState('gone')}
    >
      <img src="/brand/logo-stacked.svg" alt="" width={260} height={151} />
    </div>
  );
}
