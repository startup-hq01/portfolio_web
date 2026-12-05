import Link from 'next/link';
import type { SiteSettings } from '@/content/types';
import { whatsappUrl } from '@/lib/format';
import { Chat } from './Icons';

export function CtaBand({ settings }: { settings: SiteSettings }) {
  return (
    <section className="block block--navy cta-block">
      <img className="cta-mark" src="/brand/mark-light.svg" alt="" aria-hidden="true" />
      <div className="wrap cta-grid">
        <h2 className="h2">{settings.ctaTitle}</h2>
        <div>
          <p className="cta-text">{settings.ctaText}</p>
          <div className="actions">
            <a
              className="btn btn--teal"
              href={whatsappUrl(settings.whatsapp, 'Hello Graphic Oasis, I would like to talk about a design project.')}
              target="_blank"
              rel="noopener"
            >
              <Chat /> Message on WhatsApp
            </a>
            <Link className="btn btn--ghost" href="/packages">
              Build a package
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
