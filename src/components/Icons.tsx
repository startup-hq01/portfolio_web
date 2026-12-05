type P = { className?: string };

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const Chat = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
    <path d="M9 10.5h6M9 13.5h4" />
  </svg>
);

export const Phone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6.5 3.5h3l1.5 4-2 1.3a10.5 10.5 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const Pin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

const solid = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };

export const Facebook = (p: P) => (
  <svg {...solid} {...p}>
    <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.7c0-.9.3-1.5 1.5-1.5h1.5V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.1H8v3h2.5V21h3Z" />
  </svg>
);

export const TikTok = (p: P) => (
  <svg {...solid} {...p}>
    <path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2a7.4 7.4 0 0 1-4-1.2v6.2a5.6 5.6 0 1 1-5.6-5.6l.8.1v3.3a2.4 2.4 0 1 0 1.6 2.2V3h3.2Z" />
  </svg>
);

export const Behance = (p: P) => (
  <svg {...solid} {...p}>
    <path d="M8.2 11.4c.9-.4 1.4-1.1 1.4-2.1 0-2-1.5-2.5-3.2-2.5H2v10.4h4.5c1.8 0 3.5-.9 3.5-2.9 0-1.2-.6-2.2-1.8-2.9ZM4.1 8.6h1.9c.7 0 1.4.2 1.4 1.1 0 .8-.5 1.1-1.2 1.1H4.1V8.6Zm2.1 6.8H4.1v-2.8h2.2c.9 0 1.5.4 1.5 1.4 0 1-.7 1.4-1.6 1.4ZM15.6 9.7c-2.4 0-4 1.8-4 4.1 0 2.4 1.5 4.1 4 4.1 1.9 0 3.1-.8 3.7-2.6h-1.9c-.2.7-1 1-1.7 1-1.3 0-2-.8-2-2.1h5.7c.1-2.6-1.3-4.5-3.8-4.5Zm-1.9 3.3c.1-1.1.8-1.7 1.8-1.7 1.1 0 1.6.6 1.7 1.7h-3.5ZM13.6 7.2h4.3v1.1h-4.3V7.2Z" />
  </svg>
);

export const Mail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
