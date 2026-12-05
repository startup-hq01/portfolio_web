import Link from 'next/link';
import { ArrowRight } from '@/components/Icons';
import { TierCards } from '@/components/TierCards';
import { getContent } from '@/content/get-content';
import { pad } from '@/lib/format';

export const revalidate = 60;

export default async function Home() {
  const { settings, packages } = await getContent();
  const logo = packages.filter((p) => p.category === 'logo');
  const subline = settings.heroSubline.split('|').map((s) => s.trim()).filter(Boolean);

  return (
    <>
      <section className="home-hero">
        <div className="wrap home-grid">
          {/* Logo plate: the stacked logo on its construction grid, like a page from the brand manual */}
          <figure className="plate crop">
            <svg className="construct" viewBox="0 0 400 400" aria-hidden="true">
              <rect x="24" y="24" width="352" height="320" />
              <line x1="200" y1="0" x2="200" y2="344" />
              <line x1="0" y1="168" x2="400" y2="168" />
              <circle cx="200" cy="168" r="104" />
              <line x1="24" y1="300" x2="376" y2="300" />
            </svg>
            <img className="plate-logo" src="/brand/logo-stacked.svg" alt={settings.name} width={260} height={151} />
            <figcaption className="plate-spec">
              <span><i style={{ background: '#0b1f3b' }} />#0B1F3B</span>
              <span><i style={{ background: '#00c2a8' }} />#00C2A8</span>
              <span>Outfit SemiBold</span>
            </figcaption>
          </figure>

          <div className="home-copy">
            <p className="label">Graphic Oasis / Pitigala, Sri Lanka</p>
            <h1 className="display">{settings.heroTitle}</h1>
            <ol className="home-subline">
              {subline.map((item, i) => (
                <li key={item}>
                  <span>{pad(i + 1)}</span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="actions">
              <Link className="btn btn--primary" href="/portfolio">
                Explore Our Work <ArrowRight />
              </Link>
              <Link className="btn btn--ghost" href="/packages">
                Compare Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="block block--navy" id="logo-packages">
        <div className="wrap">
          <header className="block-head">
            <p className="label">Logo packages / one-time prices</p>
            <h2 className="h2">Four logo packages, from a single mark to a full identity.</h2>
          </header>
          <TierCards
            packages={logo}
            action={(p, highlighted) => (
              <Link className={`btn ${highlighted ? 'btn--teal' : 'btn--ghost'}`} href={`/packages?logo=${p.slug}`}>
                Choose {p.name}
              </Link>
            )}
          />
        </div>
      </section>
    </>
  );
}
