import type { ReactNode } from 'react';
import type { Package } from '@/content/types';
import { formatNumber, pad } from '@/lib/format';

// Logo packages as columns of a spec sheet. The package with a badge ("Most Popular") is highlighted.
export function TierCards({ packages, action }: { packages: Package[]; action: (pkg: Package, highlighted: boolean) => ReactNode }) {
  return (
    <div className="spec">
      {packages.map((p, i) => {
        const highlighted = Boolean(p.badge);
        return (
          <article className={`spec-col${highlighted ? ' is-hl' : ''}`} key={p._id}>
            <div className="spec-top">
              <span>{pad(i + 1)}</span>
              {p.badge && <span className="spec-badge">{p.badge}</span>}
            </div>
            <h3 className="spec-name">{p.name}</h3>
            <p className="spec-for">{p.recommendedFor}</p>
            <p className="spec-price">
              <small>Rs.</small> {formatNumber(p.price)}
            </p>
            <div className="spec-feats">
              {p.featureGroups.map((g, gi) => (
                <div key={gi}>
                  {g.title && <p className="spec-group">{g.title}</p>}
                  <ul>
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {p.freeItems.length > 0 && (
                <div>
                  <p className="spec-group">Free</p>
                  <ul>
                    {p.freeItems.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {action(p, highlighted)}
          </article>
        );
      })}
    </div>
  );
}
