import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { ArrowRight } from '@/components/Icons';
import { PageHero } from '@/components/PageHero';
import { SectionHead } from '@/components/SectionHead';
import { getContent } from '@/content/get-content';
import { pad } from '@/lib/format';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const { settings, services } = await getContent();

  return (
    <>
      <PageHero
        label={`Services / ${pad(services.length)} disciplines`}
        title="What Graphic Oasis designs."
        lead="Logos and identity systems first, then the posts, flyers, banners and stationery that carry them."
      />

      <section className="wrap">
        {services.map((s, i) => (
          <article className="service-detail" id={s._id} key={s._id}>
            <span className="num">{pad(i + 1)}</span>
            <div>
              <h2 className="h3">{s.title}</h2>
              <p>{s.description}</p>
              {s.startingFrom && <p className="from">From {s.startingFrom}</p>}
            </div>
            <ul>
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="02" label="Process" title="From the first message to the final files.">
            <p className="mt-s">
              <Link className="link-arrow" href="/packages">
                See packages and prices <ArrowRight />
              </Link>
            </p>
          </SectionHead>
          <ol className="steps">
            {settings.process.map((step, i) => (
              <li key={step.title}>
                <span className="step-n">{pad(i + 1)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand settings={settings} />
    </>
  );
}
