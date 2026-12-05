import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { ArrowUpRight } from '@/components/Icons';
import { PageHero } from '@/components/PageHero';
import { ProjectMedia } from '@/components/ProjectMedia';
import { getContent } from '@/content/get-content';
import { pad } from '@/lib/format';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Portfolio' };

export default async function PortfolioPage() {
  const { settings, projects } = await getContent();

  return (
    <>
      <PageHero label={`Portfolio / ${pad(projects.length)} projects`} title={settings.portfolioTitle} lead={settings.portfolioIntro} />

      <div className="wrap">
        {projects.map((p, i) => {
          const sheet = p.gallery.length > 1;
          return (
            <article className={`proof${sheet ? ' proof--sheet' : ' proof--single'}${i % 2 ? ' proof--flip' : ''}`} id={p.slug} key={p._id}>
              <p className="proof-caption">
                <span>Plate {pad(i + 1)}</span>
                <span>{p.type}</span>
                {p.client && <span>{p.client}</span>}
              </p>

              <div className="proof-media">
                {sheet ? (
                  p.gallery.map((img, gi) => (
                    <figure className="crop" key={img.url}>
                      <img src={img.url} alt={img.alt || p.title} loading={gi ? 'lazy' : undefined} />
                    </figure>
                  ))
                ) : (
                  <div className="crop">
                    <ProjectMedia project={p} />
                  </div>
                )}
              </div>

              <div className="proof-info">
                <h2 className="h2">{p.title}</h2>
                <p>{p.description || p.summary}</p>
                {p.services.length > 0 && (
                  <p className="proof-scope">
                    <span className="label">Scope</span>
                    {p.services.join(' / ')}
                  </p>
                )}
                {p.behanceUrl && (
                  <a className="link-arrow" href={p.behanceUrl} target="_blank" rel="noopener">
                    Full case study on Behance <ArrowUpRight />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <CtaBand settings={settings} />
    </>
  );
}
