import type { ReactNode } from 'react';

// Inner page header: big left-aligned title, with the intro set in a narrow column on the right.
export function PageHero({ label, title, lead }: { label: string; title: string; lead?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-grid">
        <div>
          <p className="label">{label}</p>
          <h1 className="display">{title}</h1>
        </div>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
