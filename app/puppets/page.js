import Link from 'next/link';
import styles from './page.module.css';
import { getPuppetsData } from '../../lib/data';
import { plainTextToHtml } from '../../lib/recommendationContent';
import ScrollReveal from '../../components/ScrollReveal';
import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  stripHtmlAndClamp,
  buildBreadcrumbJsonLd,
} from '../../lib/seo';

export async function generateMetadata() {
  const data = await getPuppetsData();
  const title = data?.title || 'לימדו על הבובות — בובותרפיה ותיאטרון בובות';
  const description =
    stripHtmlAndClamp(data?.subtitle || data?.paragraph, 158) ||
    'גלו את עולם הבובותרפיה והכוח הטיפולי והחינוכי של בובות התיאטרון במפגשים, סדנאות והצגות של תיאטרונית — רונית לוז.';

  return {
    title,
    description,
    alternates: { canonical: '/puppets' },
    openGraph: {
      title: `${title} | תיאטרונית`,
      description,
      url: '/puppets',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | תיאטרונית`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function PuppetsPage() {
  const data = await getPuppetsData();
  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'לימדו על הבובות', href: '/puppets' },
  ];

  if (!data) {
    return (
      <main>
        <div className={styles.container}>
          <p style={{ textAlign: 'center' }}>המידע אינו זמין כרגע.</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className={styles.container}>
        <Breadcrumbs items={breadcrumbs} />

        <ScrollReveal immediate as="header" className={styles.header}>
          <span className={styles.eyebrow}>הגישה</span>
          <h1 className={styles.title}>{data.title}</h1>
          {data.subtitle && (
            <p
              className={styles.subtitle}
              dangerouslySetInnerHTML={{ __html: plainTextToHtml(data.subtitle) }}
            />
          )}
        </ScrollReveal>

        {data.youtubeVideoId && (
          <ScrollReveal variant="fade" className={styles.videoSection}>
            <div className={styles.videoWrapper}>
              <iframe
                src={`https://www.youtube.com/embed/${data.youtubeVideoId}`}
                title={`${data.title || 'הסבר על הבובות'} — תיאטרונית`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        )}

        <section className={styles.infoSection}>
          <ScrollReveal className={styles.infoIntro}>
            {data.infoSectionTitle && (
              <h2 className={styles.infoTitle}>{data.infoSectionTitle}</h2>
            )}
            {data.paragraph && (
              <div
                className={styles.paragraph}
                dangerouslySetInnerHTML={{ __html: plainTextToHtml(data.paragraph) }}
              />
            )}
          </ScrollReveal>

          {data.infoList && data.infoList.length > 0 && (
            <>
              <ScrollReveal variant="fade">
                <hr className={styles.divider} />
                {data.infoListTitle && (
                  <h3 className={styles.subTitle} style={{ marginTop: 'var(--sp-6)' }}>
                    {data.infoListTitle}
                  </h3>
                )}
              </ScrollReveal>

              <ul className={styles.infoList}>
                {data.infoList.map((item, index) => (
                  <ScrollReveal
                    key={index}
                    as="li"
                    className={styles.principleCard}
                    delay={Math.min(index * 80, 320)}
                  >
                    <h4 className={styles.principleTitle}>{item.title}</h4>
                    <p className={styles.principleText}>{item.text}</p>
                  </ScrollReveal>
                ))}
              </ul>
            </>
          )}

          {data.summaryQuote && (
            <ScrollReveal variant="fade">
              <div className={styles.summaryBox}>
                <p>{data.summaryQuote}</p>
              </div>
            </ScrollReveal>
          )}
        </section>

        <div className="bottom-cta">
          <Link href="/contact" className="cta-button-large">
            רוצים להזמין סדנא או הצגה? צרו קשר
          </Link>
        </div>
      </div>
    </main>
  );
}
