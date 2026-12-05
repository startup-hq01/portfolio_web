import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import { SectionHead } from '@/components/SectionHead';
import { getContent } from '@/content/get-content';
import { pad } from '@/lib/format';

export const revalidate = 60;
export const metadata: Metadata = { title: 'About' };

export default async function AboutPage() {
  const { settings, about } = await getContent();

  const facts = [
    { label: 'Founder', value: `${about.founderName}, ${about.role}` },
    { label: 'Work', value: about.skills.join(' / ') },
    { label: 'Tools', value: about.tools.join(' / ') },
    { label: 'Studied', value: about.background.join(' / ') },
    { label: 'Based in', value: settings.location },
  ].filter((f) => f.value);

  return (
    <>
      <PageHero label="About / The studio" title={about.headline} />

      <section className="wrap about-grid">
        <figure className="about-photo crop">
          {about.photo?.url && <img src={about.photo.url} alt={about.photo.alt || about.founderName} />}
        </figure>
        <div className="prose">
          <p className="big">{about.intro}</p>
          {about.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {about.principles.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead index="01" label="Principles" title="How the work is done." />
            <ol className="principles">
              {about.principles.map((p, i) => (
                <li key={p.title}>
                  <span className="principle-n">{pad(i + 1)}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <CtaBand settings={settings} />
    </>
  );
}
