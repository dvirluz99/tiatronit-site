import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import {
  getCategoryById,
  getAllCategories,
  getAllShows,
  getClips,
  getCustomerClips,
} from '../../../lib/data';
import ScrollReveal from '../../../components/ScrollReveal';
import Breadcrumbs from '../../../components/Breadcrumbs';
import JsonLd from '../../../components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  stripHtmlAndClamp,
  buildBreadcrumbJsonLd,
  buildCategoryJsonLd,
} from '../../../lib/seo';

const Gallery = dynamic(() => import('../../../components/Gallery'));
const ShowRecommendations = dynamic(() => import('../../../components/ShowRecommendations'));
const VideoSectionToggle = dynamic(() => import('../../../components/VideoSectionToggle'));

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return Object.keys(categories).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) {
    return {
      title: 'קטגוריה לא נמצאה',
      robots: { index: false, follow: true },
    };
  }

  const title = category.title || 'קטגוריה';
  const description =
    stripHtmlAndClamp(category.description || category.extendedHtml, 158) ||
    `${title} — הצגות וסדנאות בובותרפיה מבית תיאטרונית, רונית לוז.`;
  const imageUrl = category.mainImg || DEFAULT_OG_IMAGE;
  const canonical = `/category/${encodeURIComponent(id)}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | תיאטרונית`,
      description,
      url: canonical,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | תיאטרונית`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { id } = await params;

  const [category, shows, clipsLibrary, customerClipsLibrary] = await Promise.all([
    getCategoryById(id),
    getAllShows(),
    getClips(),
    getCustomerClips(),
  ]);

  if (!category) {
    notFound();
  }

  const itemIds = Array.isArray(category.itemIds) ? category.itemIds : [];
  const items = itemIds.map((sid) => shows[sid]).filter(Boolean);

  const trailers = Array.isArray(category.trailers) ? category.trailers : [];
  const clipIds = Array.isArray(category.clipIds) ? category.clipIds : [];
  const customerClipIds = Array.isArray(category.customerClipIds) ? category.customerClipIds : [];
  const clips = clipIds.map((cid) => clipsLibrary[cid]).filter(Boolean);
  const customerClips = customerClipIds.map((cid) => customerClipsLibrary[cid]).filter(Boolean);
  const gallery = Array.isArray(category.gallery) ? category.gallery : [];
  const recommendationIds = Array.isArray(category.recommendationIds)
    ? category.recommendationIds
    : [];
  const L = category.labels || {};

  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'הסדנאות וההצגות', href: '/#shows-grid' },
    { name: category.title, href: `/category/${category.id}` },
  ];

  return (
    <main className="page-shell">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildCategoryJsonLd(category, items)} />

      <Breadcrumbs items={breadcrumbs} />

      <section className="cards-section">
        <ScrollReveal immediate variant="fade" className="collection-header-wrapper">
          <span className="cards-eyebrow">{L.eyebrow || 'קטגוריה'}</span>
          <h1 className="collection-title">{category.title}</h1>
          {category.description && (
            <p className="collection-description">{category.description}</p>
          )}
        </ScrollReveal>
      </section>

      {items.length > 0 && (
        <section className="cards-section">
          <ScrollReveal className="cards-section-header" variant="fade">
            <h2 className="cards-title">{L.itemsTitle || 'הצגות וסדנאות בקטגוריה'}</h2>
            <div className="cards-divider" aria-hidden="true"></div>
          </ScrollReveal>
          <div className="continer_main_for_all">
            {items.map((item, index) => {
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

      {trailers.length > 0 && (
        <section className="collection-media-section">
          <ScrollReveal>
            <h2 className="collection-section-title">{L.trailersTitle || 'טריילרים'}</h2>
            <div className="div_trailer">
              {trailers.map((youtubeId, i) => (
                <iframe
                  key={youtubeId}
                  className="vidue_iframe"
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  title={`טריילר ${category.title}${trailers.length > 1 ? ` (${i + 1})` : ''}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      {category.extendedHtml && (
        <section className="cards-section">
          <ScrollReveal
            className="collection-text-box"
            dangerouslySetInnerHTML={{ __html: category.extendedHtml }}
          />
        </section>
      )}

      {clips.length > 0 && (
        <ScrollReveal>
          <VideoSectionToggle videos={clips} title={L.clipsTitle || 'טעימות'} defaultCount={2} />
        </ScrollReveal>
      )}

      <ShowRecommendations
        recommendationIds={recommendationIds}
        userVideos={customerClips}
        textTitle={L.textTestimonialsTitle}
        videoTitle={L.videoTestimonialsTitle}
      />

      {gallery.length > 0 && (
        <section className="cards-section section-centered">
          <ScrollReveal>
            <h2 className="gallery-title">{L.galleryTitle || 'גלריית תמונות'}</h2>
            <Gallery images={gallery} title={category.title} />
          </ScrollReveal>
        </section>
      )}

      <div className="bottom-cta">
        <Link href="/contact" className="cta-button-large">
          רוצים להזמין מתוך הקטגוריה? צרו קשר
        </Link>
      </div>
    </main>
  );
}
