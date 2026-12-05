import Link from 'next/link';
import type { SiteSettings } from '@/content/types';
import { whatsappUrl } from '@/lib/format';

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: 'Behance', href: settings.behance },
    { label: 'TikTok', href: settings.tiktok },
    { label: 'Facebook', href: settings.facebook },
  ].filter((s) => s.href);

  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div>
          <Link className="brand" href="/" aria-label="Graphic Oasis home">
            <img src="/brand/logo-horizontal-light.svg" alt="Graphic Oasis" width={190} height={39} />
          </Link>
          <p>{settings.footerText}</p>
        </div>
        <div>
          <h4>Studio</h4>
          <ul>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/packages">Packages</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={whatsappUrl(settings.whatsapp, 'Hello Graphic Oasis!')} target="_blank" rel="noopener">
                {settings.phone}
              </a>
            </li>
            <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
            <li>{settings.location}</li>
          </ul>
        </div>
        {socials.length > 0 && (
          <div>
            <h4>Follow</h4>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {settings.name}. All rights reserved.</span>
        <span>Designed in Sri Lanka</span>
      </div>
    </footer>
  );
}
