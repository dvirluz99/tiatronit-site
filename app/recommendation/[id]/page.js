import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getRecommendations,
  getAllShows,
  getAllCategories,
  getHomePageStructure,
  linkedTargetTitle,
} from '../../../lib/data';
import { plainTextToHtml } from '../../../lib/recommendationContent';
import ScrollReveal from '../../../components/ScrollReveal';
import RecommendationShareButton from '../../../components/RecommendationShareButton';
import Breadcrumbs from '../../../components/Breadcrumbs';
import JsonLd from '../../../components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  stripHtmlAndClamp,
  buildBreadcrumbJsonLd,
} from '../../../lib/seo';

export async function generateStaticParams() {
  const recommendations = await getRecommendations();
  return Object.keys(recommendations || {}).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const [recommendationsData, shows, categories] = await Promise.all([
    getRecommendations(),
    getAllShows(),
    getAllCategories(),
  ]);

  const canonical = `/recommendation/${encodeURIComponent(id)}`;

  if (id.startsWith('rec') && recommendationsData[id]) {
    const rec = recommendationsData[id];
    const targetTitle = linkedTargetTitle(rec.linkedTarget, shows, categories);
    const title = rec.recommenderName
      ? `המלצה מאת ${rec.recommenderName}${targetTitle ? ` — ${targetTitle}` : ''}`
      : 'המלצה על תיאטרונית';
    const description =
      stripHtmlAndClamp(rec.content, 158) ||
      'קראו המלצה חמה על הצגות תיאטרון הבובות והסדנאות של תיאטרונית — רונית לוז.';

    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title: `${title} | תיאטרונית`,
        description,
        url: canonical,
        images: [rec.recommenderImage || DEFAULT_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | תיאטרונית`,
        description,
        images: [rec.recommenderImage || DEFAULT_OG_IMAGE],
      },
    };
  }

  const target = shows[id] || categories[id];
  if (target) {
    const title = `המלצות על ${target.title}`;
    const description = `קראו המלצות חמות מלקוחות ומוסדות על ${target.title} מבית תיאטרונית — רונית לוז.`;
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title: `${title} | תיאטרונית`,
        description,
        url: canonical,
        images: [target.mainImg || DEFAULT_OG_IMAGE],
      },
    };
  }

  return {
    title: 'המלצה לא נמצאה',
    robots: { index: false, follow: true },
  };
}

export default async function RecommendationsPage({ params }) {
  const { id } = await params;

  const [recommendationsData, shows, categories, homePageStructure] = await Promise.all([
    getRecommendations(),
    getAllShows(),
    getAllCategories(),
    getHomePageStructure(),
  ]);

  const collectionsById = {
    ...Object.fromEntries(homePageStructure.map((c) => [c.id, c])),
    ...categories,
  };

  let relevant = [];
  let mode = 'list';
  let pageTitle = 'המלצות חמות';

  if (id.startsWith('rec')) {
    if (recommendationsData[id]) {
      relevant.push(recommendationsData[id]);
      pageTitle = recommendationsData[id].recommenderName
        ? `המלצה מאת ${recommendationsData[id].recommenderName}`
        : 'המלצה';
    }
    mode = 'single';
  } else if (shows[id] && shows[id].recommendationIds) {
    relevant = shows[id].recommendationIds
      .map((recId) => recommendationsData[recId])
      .filter(Boolean);
    pageTitle = `המלצות על ${shows[id].title}`;
  } else if (collectionsById[id] && collectionsById[id].recommendationIds) {
    relevant = collectionsById[id].recommendationIds
      .map((recId) => recommendationsData[recId])
      .filter(Boolean);
    pageTitle = `המלצות על ${collectionsById[id].title}`;
  }

  if (relevant.length === 0) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'המלצות', href: '/testimonials' },
    { name: pageTitle, href: `/recommendation/${id}` },
  ];

  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className="recommendation-page-wrapper">
        <Breadcrumbs items={breadcrumbs} />

        <ScrollReveal immediate variant="fade" as="h1" className="recommendation-header">
          {pageTitle}
        </ScrollReveal>

        {mode === 'single' && (
          <div className="recommendation-share-row">
            <RecommendationShareButton />
          </div>
        )}

        <div className="recommendations-list-container">
          {relevant.map((rec, index) => {
            const title = linkedTargetTitle(rec.linkedTarget, shows, collectionsById);
            const targetHref =
              rec.linkedTarget?.kind === 'show' && shows[rec.linkedTarget.id]
                ? `/show/${rec.linkedTarget.id}`
                : rec.linkedTarget?.kind === 'collection' && categories[rec.linkedTarget.id]
                  ? `/category/${rec.linkedTarget.id}`
                  : null;

            const cardClass = `recommendation-card-full${
              mode === 'list' ? ' recommendation-card-full--clickable' : ''
            }`;

            const cardInner = (
              <>
                <div className={`rec-meta${rec.recommenderImage ? ' rec-meta--with-avatar' : ''}`}>
                  {rec.recommenderImage && (
                    <img
                      className="rec-avatar"
                      src={rec.recommenderImage}
                      alt={rec.recommenderName || 'תמונת ממליץ'}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className="rec-role">
                    <strong>{rec.recommenderName}</strong>
                    {rec.recommenderRole && (
                      <>
                        <br />
                        <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-text-muted)' }}>
                          {rec.recommenderRole}
                        </span>
                      </>
                    )}
                  </span>
                  {rec.date && <span className="rec-date">{rec.date}</span>}
                </div>

                <div
                  className="rec-content"
                  dangerouslySetInnerHTML={{ __html: plainTextToHtml(rec.content) }}
                />

                {title && (
                  <div className="rec-footer">
                    <strong>מתייחס ל-</strong>
                    {mode === 'single' && targetHref ? (
                      <Link href={targetHref} className="rec-footer-link">
                        {title}
                      </Link>
                    ) : (
                      title
                    )}
                  </div>
                )}
              </>
            );

            if (mode === 'list') {
              return (
                <Link
                  key={rec.id}
                  href={`/recommendation/${rec.id}`}
                  className="rec-card-link-wrapper"
                  aria-label={`קראו את ההמלצה של ${rec.recommenderName || ''}`}
                >
                  <ScrollReveal
                    as="article"
                    className={cardClass}
                    delay={Math.min(index * 80, 320)}
                  >
                    {cardInner}
                  </ScrollReveal>
                </Link>
              );
            }

            return (
              <ScrollReveal
                immediate
                key={rec.id}
                as="article"
                className={cardClass}
              >
                {cardInner}
              </ScrollReveal>
            );
          })}
        </div>

        <div className="rec-cta-container">
          <Link href="/contact" className="cta-button-large">
            להזמנת הצגה / סדנא
          </Link>
        </div>
      </div>
    </main>
  );
}
