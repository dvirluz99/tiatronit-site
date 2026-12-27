import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  getShowById,
  getAllShows,
  getClips,
  getCustomerClips,
  getRecommendations,
  resolveShowClips,
  resolveShowCustomerClips,
} from '../../../lib/data';
import dynamic from 'next/dynamic';
import ScrollReveal from '../../../components/ScrollReveal';
import Breadcrumbs from '../../../components/Breadcrumbs';
import JsonLd from '../../../components/JsonLd';
import {
  CONTACT,
  DEFAULT_OG_IMAGE,
  stripHtmlAndClamp,
  buildBreadcrumbJsonLd,
  buildShowJsonLd,
} from '../../../lib/seo';

const Gallery = dynamic(() => import('../../../components/Gallery'));
const ShowRecommendations = dynamic(() => import('../../../components/ShowRecommendations'));
const VideoSectionToggle = dynamic(() => import('../../../components/VideoSectionToggle'));

const CATEGORY_LABEL = { kids: 'ילדים', youth: 'בני נוער', adults: 'מבוגרים' };

export async function generateStaticParams() {
  const shows = await getAllShows();
  return Object.keys(shows).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const show = await getShowById(id);

  if (!show) {
    return {
      title: 'הצגה לא נמצאה',
      robots: { index: false, follow: true },
    };
  }

  const baseTitle = show.title || 'הצגה';
  const seoSuffix = (() => {
    if (baseTitle.length > 36) return '';
    if (show.kind === 'workshop' || baseTitle.includes('סדנא') || baseTitle.includes('השתלמות')) {
      return 'סדנת בובותרפיה';
    }
    if (baseTitle.includes('שואה')) return 'הצגה מרגשת ליום השואה';
    if (baseTitle.includes('כיתה א')) return 'הצגת בובות והכנה לכיתה א׳';
    if (show.category === 'kids') return 'הצגת תיאטרון בובות לילדים';
    if (show.category === 'youth') return 'הצגה והרצאה לבני נוער';
    if (show.category === 'adults') return 'מופע תיאטרון בובות למבוגרים וגיל שלישי';
    return 'תיאטרון בובות';
  })();
  const title = seoSuffix ? `${baseTitle} — ${seoSuffix}` : baseTitle;
  const rawDesc = [show.description, show.audience].filter(Boolean).join(' — ');
  const description =
    stripHtmlAndClamp(rawDesc, 158) || 'הצגת תיאטרון בובות רגשי-חברתי מבית תיאטרונית — רונית לוז.';
  const imageUrl = show.mainImg || show.presentationFormats?.[0]?.image || DEFAULT_OG_IMAGE;
  const canonical = `/show/${encodeURIComponent(id)}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | תיאטרונית`,
      description,
      url: canonical,
      images: [{ url: imageUrl, alt: baseTitle }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | תיאטרונית`,
      description,
      images: [imageUrl],
    },
  };
}

const IconAudience = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="7" r="4" /><path d="M3 21v-2a6 6 0 016-6h0a6 6 0 016 6v2" /><circle cx="17" cy="5" r="2" />
  </svg>
);

const IconTag = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41L13.42 20.58a2 2 0 01-2.83 0L3 13V3h10l7.59 7.59a2 2 0 010 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

export default async function ShowPage({ params }) {
  const { id } = await params;
  const show = await getShowById(id);

  if (!show) {
    notFound();
  }

  const formats = show.presentationFormats || [];
  const hasFormats = formats.length >= 2;
  const heroImage = show.mainImg || formats[0]?.image;

  const trailers = show.video?.trailers || [];
  const [clipsLibrary, customerClipsLibrary, allShows, allRecs] = await Promise.all([
    getClips(),
    getCustomerClips(),
    getAllShows(),
    getRecommendations(),
  ]);
  const showReviews = Array.isArray(show.recommendationIds)
    ? show.recommendationIds.map((rid) => allRecs?.[rid]).filter(Boolean)
    : [];
  const clips = resolveShowClips(show, clipsLibrary);
  const customerClips = resolveShowCustomerClips(show, customerClipsLibrary);

  const isWorkshop = show.kind === 'workshop';
  const containedShowIds = Array.isArray(show.containedShowIds) ? show.containedShowIds : [];
  const containedShows = containedShowIds.map((cid) => allShows[cid]).filter(Boolean);

  const categoryLabel = CATEGORY_LABEL[show.category] || show.category;
  const L = show.labels || {};

  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'הסדנאות וההצגות', href: '/#shows-grid' },
    { name: show.title, href: `/show/${show.id}` },
  ];

  return (
    <main className="div_presentation">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildShowJsonLd(show, showReviews)} />

      <Breadcrumbs items={breadcrumbs} />

      <section className="show-hero">
        <ScrollReveal immediate variant="slide-right" className="show-hero-text">
          <span className="show-eyebrow">
            {show.priority === 'featured'
              ? (L.heroEyebrowFeatured || 'ההצגה המועברת ביותר')
              : (L.heroEyebrowDefault || (isWorkshop ? 'סדנא' : 'הצגה / סדנא'))}
          </span>

          <h1 className="presentation-page-title">{show.title}</h1>

          {show.description && (
            <p className="show-hero-description">{show.description}</p>
          )}

          <div className="show-meta">
            {categoryLabel && (
              <span className="show-meta-chip">
                <IconTag />
                <span>{categoryLabel}</span>
              </span>
            )}
            {show.audience && (
              <span className="show-meta-chip">
                <IconAudience />
                <span>{show.audience}</span>
              </span>
            )}
          </div>

          <div className="cta-container">
            {show.recommendationIds && show.recommendationIds.length > 0 && (
              <Link href={`/recommendation/${show.id}`} className="cta-button">
                קראו המלצות
              </Link>
            )}
            <Link href="/contact" className="cta-button invitation-button">
              להזמנה
            </Link>
          </div>
        </ScrollReveal>

        {hasFormats ? (
          <ScrollReveal immediate variant="slide-left" className="show-hero-formats">
            <span className="show-hero-formats-label">{L.formatsLabel || 'שתי מתכונות הצגה'}</span>
            {formats.slice(0, 2).map((f, i) => (
              <div key={i} className="show-format-card">
                <div className="show-format-card-img">
                  <Image
                    src={f.image}
                    alt={f.caption || `${show.title} — מתכונת ${i + 1}`}
                    width={320}
                    height={320}
                    priority={i === 0}
                  />
                </div>
                {f.caption && (
                  <p className="show-format-card-caption">{f.caption}</p>
                )}
              </div>
            ))}
          </ScrollReveal>
        ) : (
          <ScrollReveal immediate variant="slide-left" className="show-hero-media">
            {heroImage && (
              <Image
                src={heroImage}
                alt={show.title}
                width={640}
                height={640}
                priority
              />
            )}
          </ScrollReveal>
        )}
      </section>

      {trailers.length > 0 && (
        <ScrollReveal variant="fade">
          <div className="div_trailer">
            {trailers.map((youtubeId, i) => (
              <iframe
                key={youtubeId}
                className="vidue_iframe"
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={`טריילר ${show.title}${trailers.length > 1 ? ` (${i + 1})` : ''}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            ))}
          </div>
        </ScrollReveal>
      )}

      {isWorkshop && containedShows.length > 0 && (
        <section className="cards-section">
          <ScrollReveal className="cards-section-header" variant="fade">
            <h2 className="cards-title">{L.containedShowsTitle || 'ההצגות שבסדנא'}</h2>
            <div className="cards-divider" aria-hidden="true"></div>
          </ScrollReveal>
          <div className="continer_main_for_all">
            {containedShows.map((item, index) => {
              const importanceClass =
                item.priority === 'featured' ? 'importance-recommended' : '';
              return (
                <ScrollReveal
                  key={item.id}
                  as="div"
                  className={`div_card ${importanceClass}`}
                  delay={Math.min(index * 60, 360)}
                  variant="up"
                >
                  <Link href={`/show/${item.id}`} aria-label={item.title}>
                    <figure>
                      <Image
                        src={item.mainImg || item.presentationFormats?.[0]?.image || ''}
                        alt={item.title}
                        className="img_for_card"
                        width={500}
                        height={500}
                      />
                      <figcaption
                        className={item.priority === 'featured' ? 'caption-highlight' : ''}
                      >
                        {item.title}
                      </figcaption>
                    </figure>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </section>
      )}

      <ScrollReveal className="show-details-container">
        <h2 className="show-title">{L.aboutTitle || (isWorkshop ? 'על הסדנא' : 'על ההצגה')}</h2>
        {show.description && <p className="show-description">{show.description}</p>}

        {(show.creatorName || show.creatorIntro || show.creatorCredentials) && (
          <div className="creator-bio">
            {show.creatorIntro && <p className="creator-intro">{show.creatorIntro}</p>}
            {show.creatorName && <p className="creator-name">{show.creatorName}</p>}
            {show.creatorCredentials && <p className="creator-credentials">{show.creatorCredentials}</p>}
          </div>
        )}

        {show.audience && (
          <p className="audience-highlight"><span>{show.audience}</span></p>
        )}

        {show.socialProof && (
          <div className="social-proof">
            <h4>{L.socialProofTitle || 'ניסיון וקהלים'}</h4>
            <p>{show.socialProof}</p>
          </div>
        )}
      </ScrollReveal>

      <ShowRecommendations
        recommendationIds={show.recommendationIds}
        showId={show.id}
        userVideos={customerClips}
        textTitle={L.textTestimonialsTitle}
        videoTitle={L.videoTestimonialsTitle}
      />

      {clips.length > 0 && (
        <ScrollReveal>
          <VideoSectionToggle
            videos={clips}
            title={L.clipsTitle || 'טעימות מההצגה'}
            defaultCount={2}
          />
        </ScrollReveal>
      )}

      {show.gallery && show.gallery.length > 0 && (
        <ScrollReveal className="section-centered">
          <h3 className="gallery-title">{L.galleryTitle || 'גלריית תמונות'}</h3>
          <Gallery images={show.gallery} title={show.title} />
        </ScrollReveal>
      )}

      <ScrollReveal as="section" className="show-booking-banner" variant="fade">
        <h2>רוצים להזמין את &ldquo;{show.title}&rdquo;?</h2>
        <p>
          דברו ישירות עם רונית לוז לתיאום מועד, התאמה לקהל היעד ופרטים נוספים — בפריסה ארצית.
        </p>
        <div className="show-booking-actions">
          <a
            href={`https://wa.me/972542043429?text=${encodeURIComponent(`שלום רונית, אשמח לפרטים והזמנה לגבי "${show.title}"`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="show-booking-whatsapp"
          >
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
            <span>שליחת הודעה בוואטסאפ</span>
          </a>
          <a href={CONTACT.phoneHref} className="show-booking-phone">
            <i className="fas fa-phone" aria-hidden="true"></i>
            <span>{CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </ScrollReveal>
    </main>
  );
}
