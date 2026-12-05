import type { ReactNode } from 'react';

export function SectionHead({ index, label, title, children }: { index: string; label: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <p className="label">
        {index} / {label}
      </p>
      <div>
        <h2 className="h2">{title}</h2>
        {children}
      </div>
    </div>
  );
}
