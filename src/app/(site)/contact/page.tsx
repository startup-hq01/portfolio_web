import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { Behance, Chat, Facebook, Mail, Phone, Pin, TikTok } from '@/components/Icons';
import { getContent } from '@/content/get-content';
import { PageHero } from '@/components/PageHero';
import { whatsappUrl } from '@/lib/format';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Contact' };

type Social = { label: string; account: string; href?: string; icon: ReactNode };

export default async function ContactPage() {
  const { settings, services, about } = await getContent();

  const rows = [
    { label: 'Mobile', value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, '')}`, icon: <Phone /> },
    { label: 'Email', value: settings.email, href: `mailto:${settings.email}`, icon: <Mail /> },
    {
      label: 'Location',
      value: settings.location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`,
      icon: <Pin />,
    },
  ];

  const socials: Social[] = [
    { label: 'Behance', account: 'Nadeeshan Maduranga', href: settings.behance, icon: <Behance /> },
    { label: 'Facebook', account: 'Graphic Oasis', href: settings.facebook, icon: <Facebook /> },
    { label: 'WhatsApp', account: 'Nadeeshan Maduranga', href: whatsappUrl(settings.whatsapp, 'Hello Graphic Oasis!'), icon: <Chat /> },
    { label: 'TikTok', account: 'Graphic Oasis', href: settings.tiktok, icon: <TikTok /> },
  ];

  return (
    <>
      <PageHero label={`Contact / ${settings.location}`} title={settings.contactTitle} />

      <section className="wrap contact-grid">
        <div className="profile-card">
          {about.photo?.url && <img className="profile-photo" src={about.photo.url} alt={about.photo.alt || settings.contactName} />}
          <h2 className="profile-name">{settings.contactName}</h2>
          <p className="profile-bio">{settings.contactBio}</p>

          <ul className="profile-rows">
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                  <span className="p-icon">{r.icon}</span>
                  <span>
                    <span className="p-label">{r.label}</span>
                    <span className="p-value">{r.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="profile-socials">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" title={`${s.label}: ${s.account}`}>
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
          </div>
        </div>

        <ContactForm whatsapp={settings.whatsapp} services={services.map((s) => s.title)} />
      </section>
    </>
  );
}
