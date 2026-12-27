import {
  getHomePageStructure,
  getHomeGalleryImages,
  getAllShows,
  getAllCategories,
  getHomepageManifest,
  resolveHomepageItems,
  resolveHomeTestimonials,
} from '../lib/data';
import dynamic from 'next/dynamic';
import ScrollReveal from '../components/ScrollReveal';
import HeroSection from '../components/HeroSection';
import InfoSection from '../components/InfoSection';
import HomeCatalog from '../components/HomeCatalog';
import HomeFaq from '../components/HomeFaq';
import JsonLd from '../components/JsonLd';
import { HOME_FAQ_ITEMS, buildFaqJsonLd } from '../lib/seo';

const TestimonialsCarousel = dynamic(() => import('../components/TestimonialsCarousel'));
const HomeGallery = dynamic(() => import('../components/HomeGallery'));

export const metadata = {
  alternates: {
    canonical: '/',
  },
};

async function buildHomepageCards() {
  const [manifest, shows, categories] = await Promise.all([
    getHomepageManifest(),
    getAllShows(),
    getAllCategories(),
  ]);

  if (manifest) {
    return resolveHomepageItems(manifest, shows, categories).map((item) => {
      if (item.key.startsWith('show:')) {
        const showId = item.key.slice('show:'.length);
        return { ...item, category: shows?.[showId]?.category || '' };
      }
      return item;
    });
  }

  const legacy = await getHomePageStructure();
  return legacy.map((card) => {
    const showId = card.linkedShowId || card.id;
    return {
      key: card.id,
      href:
        card.type === 'collection'
          ? `/category/${card.id}`
          : `/show/${showId}`,
      title: card.title,
      mainImg: card.mainImg,
      priority: card.priority,
      isCategory: card.type === 'collection',
      category: shows?.[showId]?.category || '',
    };
  });
}

export default async function Home() {
  const [cards, testimonialsConfig, galleryImages] = await Promise.all([
    buildHomepageCards(),
    resolveHomeTestimonials(),
    getHomeGalleryImages(),
  ]);

  return (
    <main>
      <JsonLd data={buildFaqJsonLd(HOME_FAQ_ITEMS)} />
      <HeroSection />

      <HomeGallery images={galleryImages} />

      <InfoSection />

      <section id="shows-grid" className="cards-section">
        <ScrollReveal className="cards-section-header">
          <span className="cards-eyebrow">הקטלוג</span>
          <h2 className="cards-title">הסדנאות וההצגות</h2>
          <div className="cards-divider" aria-hidden="true"></div>
          <p className="cards-subtitle">
            מגוון הצגות, סדנאות ומפגשים מרגשים לכל הגילאים.
            לחצו על כרטיסייה לפרטים נוספים.
          </p>
        </ScrollReveal>

        <HomeCatalog cards={cards} />
      </section>

      <TestimonialsCarousel
        testimonials={testimonialsConfig.testimonials}
        autoplaySeconds={testimonialsConfig.autoplaySeconds}
      />

      <HomeFaq />
    </main>
  );
}
